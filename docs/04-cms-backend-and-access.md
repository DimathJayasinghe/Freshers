# Pahasara Web: CMS, Backend & Member Access

_Version 0.2 · 27 November 2026 · Companion to [03-website-plan.md](03-website-plan.md)._

**Goal:**
- Club members sign in with their own UCSC accounts.
- Members edit the parts of the website their role allows.
- **Avenues can be added from the CMS.**
- Any member can write blog posts, and **an avenue head approves them** before they go live.
- All credentials are owned by the club, not by individuals, so access survives every committee handover.

### Decisions so far (27 Nov 2026)
| Topic | Decision |
|---|---|
| Student emails | `<index>@stu.ucsc.cmb.ac.lk`, e.g. `2024is1@stu.ucsc.cmb.ac.lk` |
| First superadmin | **Induwara Uthsara** (Web avenue head), `2024is105@stu.ucsc.cmb.ac.lk` |
| Blog approval | Non-lead members can write posts. **One avenue head must approve** before a post is published |
| Avenues | Managed in the CMS: add, edit, reorder, archive |
| Team page | Shows the current team and **past avenue heads**, by year |
| Staff advisor account | **Not needed** |

---

## 1. Architecture

```
                 ┌──────────────────────── Next.js app (one codebase, one deploy) ────────────────────────┐
 Visitors ──────▶│  Public site  /[locale]/...   (SSG + ISR, revalidated on publish)                       │
                 │        │                                                                                 │
 Members ───────▶│  /admin  Payload CMS admin UI ──┐                                                        │
 (UCSC sign-in)  │                                 ▼                                                        │
                 │                     Payload Local API  ── access control · hooks · versions/drafts       │
                 └─────────────────────────────────┬─────────────────────────────────────────────────────────┘
                                                   │
             ┌───────────────────┬─────────────────┼──────────────────┬───────────────────┐
             ▼                   ▼                 ▼                  ▼                   ▼
        PostgreSQL          Cloudinary          Resend           YouTube Data API     Google OAuth
   (content, users,     (images: upload,     (invites, review   (video sync,         (UCSC sign-in)
    versions, audit)     resize, AVIF)        & request mails)   nightly job)
```

- **Payload CMS 3** runs inside the Next.js app. `/admin` is the CMS, and the public pages read content through Payload's Local API. There is no separate backend server to host or secure.
- **On-demand revalidation:** each collection's `afterChange` hook calls `revalidateTag`/`revalidatePath`, so a published change appears on the live site within seconds.
- **Scheduled jobs** (YouTube sync, scheduled post publishing) run as Payload Jobs, triggered by a cron route protected by `CRON_SECRET`.

### Environments

| Env | URL | Database | Notes |
|---|---|---|---|
| Local | `localhost:3000` | Docker Postgres + `pnpm seed` (fake data) | Never point local at production |
| Preview | Per pull request | Separate DB (Neon branch or a staging DB) | For review before merge |
| Production | `pahasara.ucsc.cmb.ac.lk` | Production DB | Deploys only from `main`, after review |

---

## 2. Roles

Every member gets **their own account**, and nobody shares logins. A user has one `role`. For avenue heads, the user also has the `avenues` they lead.

| Role | Who (2026/27) | Count |
|---|---|---|
| `superadmin` | **Induwara Uthsara** (Head of Web). Add a second superadmin before launch (e.g. the President) so the club is never locked out | 1 → 2 |
| `admin` | Executive committee: President Sahan Gajanayake, VP Nimsara Bogahawatta, Secretary Jude Hewagamage, Treasurer Gayan Madusanka _(proposed)_ | 4 |
| `avenueHead` | The 9 avenue heads (see Team, doc 03 §4.6) | 9 |
| `member` | Every Pahasara crew member | All |
| `scorer` | Temporary, for live events only, with an expiry date | Per event |

### Permission matrix

| Area | superadmin | admin | avenueHead | member | scorer |
|---|---|---|---|---|---|
| **Blog: write** | ✅ | ✅ | ✅ | ✅ create & edit **own** posts | n/a |
| **Blog: approve & publish** | ✅ | ✅ | ✅ **any member's post** (notified first for their own avenue) | ❌ submit for review only | n/a |
| **Blog: own posts** | Publish directly | Publish directly | Publish directly _(proposed, see §5)_ | Needs an avenue head's approval | n/a |
| **Avenues: add / archive / reorder** | ✅ | ✅ | ❌ | ❌ | n/a |
| **Avenue page content** | ✅ | ✅ | ✅ **own avenue** | Read | n/a |
| **Team & past heads (Terms, Appointments)** | ✅ | ✅ | Read | Read | n/a |
| **Events & albums** | ✅ | ✅ | Create/edit/publish | Draft events, upload photos where credited | n/a |
| **Homepage, nav, footer, settings** | ✅ | ✅ | ❌ | ❌ | n/a |
| **Coverage requests** | ✅ | ✅ | View + assign crew (Events head manages) | View assigned | n/a |
| **Applications** | ✅ | ✅ | View applicants for own avenue | ❌ | n/a |
| **Own member profile** | ✅ | ✅ | ✅ | ✅ | ❌ |
| **Users & roles** | ✅ all | Create/deactivate members & heads (not superadmins) | ❌ | ❌ | ❌ |
| **Live hub scores** | ✅ | ✅ | ❌ | ❌ | Assigned event only |
| **Audit log** | Read | Read | ❌ | ❌ | ❌ |

### How it's enforced in Payload
Access control runs on the server for every request, both in `/admin` and the API, so hiding buttons is never the only protection.

```ts
// src/access/roles.ts
export const isRole = (...roles: Role[]) => ({ req: { user } }) =>
  Boolean(user && user.active && roles.includes(user.role))
export const canApprove = (user) =>
  Boolean(user?.active && ['superadmin', 'admin', 'avenueHead'].includes(user.role))

// src/collections/Posts.ts (excerpt)
access: {
  read: ({ req: { user } }) =>
    user ? true : { _status: { equals: 'published' } },          // public sees published only
  create: ({ req: { user } }) => Boolean(user?.active),            // any active member can write
  update: ({ req: { user } }) => {
    if (!user?.active) return false
    if (canApprove(user)) return true                              // heads/admins can review any post
    return { authors: { contains: user.member } }                  // members: own posts only
  },
  delete: isRole('superadmin', 'admin'),
},
fields: [
  // …
  { name: 'workflowStatus', type: 'select', defaultValue: 'draft',
    options: ['draft', 'in_review', 'changes_requested', 'approved', 'published'],
    access: { update: ({ req: { user } }) => Boolean(user?.active) } },   // transitions checked in hook
  { name: 'approvedBy', type: 'relationship', relationTo: 'users',
    access: { update: () => false } },                                  // set only by the hook
  { name: 'reviewNotes', type: 'textarea', admin: { condition: (_, __, { user }) => Boolean(user) } },
],
hooks: {
  beforeChange: [enforceWorkflow],   // see below
  afterChange: [notifyReviewers, revalidatePost],
},
```

```ts
// src/hooks/enforceWorkflow.ts: the approval rule lives here
export const enforceWorkflow = ({ data, originalDoc, req: { user } }) => {
  const from = originalDoc?.workflowStatus ?? 'draft'
  const to = data.workflowStatus ?? from
  const approver = canApprove(user)
  const isOwnPost = originalDoc?.authors?.includes(user.member) ?? true

  // Members may only move their own post between draft ⇄ in_review
  if (!approver && !['draft', 'in_review'].includes(to)) throw new Forbidden('Needs an avenue head')
  // Approving/publishing someone else's post requires an approver
  if (['approved', 'published'].includes(to) && !approver) throw new Forbidden()
  if (to === 'published' || to === 'approved') data.approvedBy = user.id

  // Only "published" makes the Payload version public
  data._status = to === 'published' ? 'published' : 'draft'
  return data
}
```

---

## 3. Sign-in & accounts

### 3.1 Sign-in methods
1. **Primary: "Sign in with Google"**, restricted to UCSC email domains:
   - **Students:** `stu.ucsc.cmb.ac.lk` (format `2024is105@stu.ucsc.cmb.ac.lk`)
   - **Staff:** `ucsc.cmb.ac.lk`, only if ever needed

   How it works:
   - Implemented as a custom Payload auth strategy (or a maintained OAuth plugin).
   - Sign-in is allowed only if the email is on an allowed domain **and** a matching active user already exists. Members can't self-register; an admin invites them.
   - Google provides 2-step verification, so Pahasara never stores those passwords.
   - ⚠ **Still to confirm:** do `stu.ucsc.cmb.ac.lk` accounts sign in through Google (Google Workspace)? If they're Microsoft 365, use Microsoft Entra ID sign-in instead. The rest of this design stays the same.
2. **Fallback: email + password** (Payload built-in auth):
   - email verification on
   - minimum 12-character passwords
   - `maxLoginAttempts: 5`, `lockTime: 10 min`
   - HTTP-only secure cookies
3. **No shared logins.**

**Bonus from the email format:** the index number gives batch and degree. `2024is105` → batch **2024**, degree **IS**, index **105**. The invite form fills `Member.batch` and `Member.degree` automatically:
```ts
const m = email.match(/^(\d{4})([a-z]+)(\d+)@stu\.ucsc\.cmb\.ac\.lk$/i) // ['2024','is','105']
```

### 3.2 First accounts (seed)
The seed script creates **one superadmin from environment variables**. No email is hard-coded in the repo:
```bash
SEED_SUPERADMIN_EMAIL=2024is105@stu.ucsc.cmb.ac.lk
SEED_SUPERADMIN_NAME="Induwara Uthsara"
```
The superadmin then invites the executive committee (`admin`), the 9 avenue heads (`avenueHead`) and members from `/admin`.

### 3.3 Account lifecycle

```
Application accepted ─▶ Admin creates User (role, avenues, linked Member) ─▶ Invite email (Resend)
      ─▶ Member signs in (Google) or sets password ─▶ Completes own profile ─▶ Starts writing / uploading

Leaves Pahasara ─▶ Admin sets active = false (login blocked, authorship kept) ─▶ Member profile → "Alumni"
```
- **Deactivate, don't delete.** Posts, photo credits and past-head records keep their person.
- **Per-semester access review** by a superadmin.
- **AGM handover checklist** (in `HANDOVER.md`):
  - [ ] Create the new **Term** (e.g. 2027/28) and its **Appointments** (exec + avenue heads). The previous term automatically becomes "past" on the Team page.
  - [ ] Outgoing heads → `member` or deactivated. Incoming heads → `avenueHead` with their `avenues`.
  - [ ] Superadmins reassigned (always keep ≥ 2)
  - [ ] Secrets rotated and vault ownership transferred (§4)

---

## 4. Credentials & secrets management

### 4.1 Principles
1. **The club owns every account.** Register every external service (GitHub org, hosting, database, Cloudinary, Resend, Google Cloud, Cloudflare) with **pahasara@ucsc.cmb.ac.lk**, with **at least two owners** each.
2. **Secrets never go in Git**, chats, Google Docs or screenshots. The repo holds only `.env.example` with variable names.
3. **One shared password vault** (e.g. Bitwarden or 1Password organisation) owned by the club email. Only superadmins can open the "Infrastructure" collection. 2FA recovery codes are stored there.
4. **2FA everywhere** that supports it.
5. **Least privilege:** use scoped API keys (e.g. the YouTube key restricted to the YouTube Data API).
6. **Rotate** at every AGM handover, and immediately on any leak.

### 4.2 Secret inventory

| Variable | Used for | Where it lives | Rotate |
|---|---|---|---|
| `PAYLOAD_SECRET` | Signs CMS sessions/tokens | Hosting env vars (prod / preview / dev differ) | Each AGM (logs everyone out) |
| `DATABASE_URL` | Postgres connection | Hosting env vars | Each AGM / on leak |
| `BLOB_READ_WRITE_TOKEN` | Photo storage (Vercel Blob), added automatically by Vercel | Vercel env vars | Each AGM (regenerate in Vercel → Storage) |
| `RESEND_API_KEY` | Invite, review & request emails | Hosting env vars | Each AGM |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | UCSC sign-in | Hosting env vars; OAuth app in the club's Google Cloud project | Each AGM |
| `TURNSTILE_SECRET_KEY` | Spam protection on public forms | Hosting env vars | Yearly |
| `YOUTUBE_API_KEY` | Nightly video sync | Hosting env vars | Yearly |
| `CRON_SECRET` / `REVALIDATE_SECRET` | Protect job & revalidation endpoints | Hosting env vars | Each AGM |

**Where they live:**
- **Vercel:** Project → Settings → Environment Variables, per environment. Only superadmins are team members.
- **UCSC server (Docker):** a root-only `.env` file or Docker secrets, outside the web root. Never baked into the image.
- **Local development:** `.env.local` (git-ignored) with **development-only** keys and a local DB.

```bash
# .env.example  (committed; names only, no values)
PAYLOAD_SECRET=
DATABASE_URL=
CLOUDINARY_URL=
RESEND_API_KEY=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
ALLOWED_EMAIL_DOMAINS=stu.ucsc.cmb.ac.lk,ucsc.cmb.ac.lk
SEED_SUPERADMIN_EMAIL=
SEED_SUPERADMIN_NAME=
TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
YOUTUBE_API_KEY=
CRON_SECRET=
REVALIDATE_SECRET=
NEXT_PUBLIC_SITE_URL=https://pahasara.ucsc.cmb.ac.lk
```

### 4.3 Guard rails in the repo
- `gitleaks` runs in CI. GitHub secret scanning and push protection are on.
- Environment variables are validated with Zod on boot; the app refuses to start if any are missing.
- Dependabot is on. Merging to `main` requires one approving review.

---

## 5. Built-in blog: writing & approval

```
 member writes ─▶ DRAFT (autosave, live preview)
                    │  "Submit for review"
                    ▼
                IN REVIEW ── email + admin badge to: head of the post's avenue first, then all avenue heads
                    │
      ┌─────────────┼───────────────────────────────┐
      ▼             ▼                               ▼
 CHANGES        APPROVED → PUBLISHED now      APPROVED → SCHEDULED
 REQUESTED      (by any ONE avenue head)      (date & time)
 (back to author with review notes)
```

- **Who approves:** **any one avenue head** (or an admin/superadmin). The head of the post's avenue is notified first, but any head can act, so posts never get stuck when one head is busy.
- **Avenue heads' own posts:** proposed that they publish directly. Set `HEADS_NEED_PEER_APPROVAL=true` if the committee wants another head to approve them too.
- **The approval is recorded.** `approvedBy` and the time are saved, and the post page can show "Reviewed by [Head], [Avenue]".
- **Editor:** Payload Lexical rich text with blocks for Image (alt text required), Gallery, YouTube, Quote, Callout and Credits. Posts can be written in English, සිංහල and தமிழ்.
- **Metadata:** avenue (required), tags, cover, excerpt and SEO fields. The OG image is generated automatically.
- **Versions:** compare and restore earlier versions. Editing a published post creates a new draft, which goes through review again (for members).
- **Where a published post appears:** `/blog`, its avenue page ("From the blog"), the author's profile, and the homepage if featured.

---

## 6. Avenues, Team & site content in the CMS

### 6.1 Avenues: add from the CMS
`Avenues` collection (superadmin/admin can add, edit, reorder and archive):

| Field | Notes |
|---|---|
| name, slug | e.g. "Post Production", `post-production`. The slug sets the URL `/avenues/post-production` |
| order | Position in the nav dropdown, homepage grid and Team page |
| icon | Pick from the brand icon set (or upload an SVG) |
| tagline, oneLiner, about, activities[], skills[] | Localised (en/si/ta) |
| heroImage, featuredWork | |
| serviceCta | e.g. "Need photographers for your event?" → coverage form |
| status | `active` / `archived`. Archived avenues leave the nav but keep their history and past heads |

**Adding a new avenue automatically creates:**
- its page at `/avenues/[slug]`
- its entry in the **Avenues dropdown**
- its card on the homepage grid
- a slot on the **Team page**
- an option in the join form and the blog's avenue field

There's no code change and no redeploy. An avenue is never hard-deleted, only archived.

### 6.2 Team & past avenue heads
Instead of one "Committees" document per year, use two collections so history is queryable:

| Collection | Fields |
|---|---|
| **Terms** | label (`2026/27`), startDate, endDate, isCurrent (only one at a time) |
| **Appointments** | term → Terms, member → Members, group (`executive` / `avenueHead`), title (President, VP…), avenue → Avenues (for heads), order |

From these the site builds:
- **`/team`**: the current term's executive committee and avenue heads.
- **`/team/[term]`**: any past term.
- **"Past heads"** on each avenue page: every Appointment for that avenue, newest first.
- **Former presidents** list.

The 2026/27 data from the Freshers Intro deck is in doc 03 §4.6.

### 6.3 Other editable content
| What | How | Who |
|---|---|---|
| Homepage | `Pages` document built from blocks (Hero, Live strip, Stats, Avenues grid, Latest coverage, Featured video, Join band, Request coverage, Organisers) | admin |
| Navigation, footer | Globals. **The Avenues dropdown is generated from the `Avenues` collection** | admin |
| Site settings | Socials, contact, intake open/closed + dates, LIVE strip toggle | admin |
| Events & albums | `Events` + `Media` | avenue heads, members (drafts) |

Every change has **drafts and live preview**.

---

## 7. Security & privacy checklist
- HTTPS only, secure HTTP-only cookies, and Payload `csrf` / `cors` limited to the site domain.
- Rate limiting on login and public forms, in addition to Payload's lockout.
- Uploads: images and PDFs only, ≤ 15 MB, **EXIF/GPS stripped**, alt text required.
- `/admin` is `noindex`.
- **Never publish member emails or index numbers** on the public site.
- **Audit log:** `afterChange`, `afterDelete` and `afterLogin` hooks record who, what and when, including every approval. Only superadmins and admins can read it, and it is kept for 1 year.
- **Backups:** provider snapshots plus a nightly `pg_dump` to private storage, with a restore test each semester.
- **Photo takedown requests** are handled within 48 h.

---

## 8. Files this adds to the project

```
src/
├─ access/            roles.ts · canApprove.ts · isAvenueHeadFor.ts · isSelf.ts
├─ auth/              googleStrategy.ts (domain allow-list) · beforeLogin.ts (active check)
├─ collections/       Users · Members · Avenues · Terms · Appointments · Posts · Events · Media · AuditLog …
├─ globals/           SiteSettings · Navigation · Footer
├─ hooks/             enforceWorkflow.ts · notifyReviewers.ts · revalidate.ts · audit.ts
├─ jobs/              youtubeSync.ts · schedulePublish.ts
├─ seed/              superadmin.ts (from env) · avenues.ts (9 avenues) · term-2026-27.ts
└─ env.ts             Zod-validated environment variables
.env.example
docs/HANDOVER.md
```

## 9. Open questions
1. Do `stu.ucsc.cmb.ac.lk` accounts use **Google** or **Microsoft** sign-in?
2. Who is the **second superadmin** (recommended: the President)?
3. Should avenue heads publish their **own** posts directly, or need another head's approval?
4. Hosting decision (Vercel vs UCSC server). This decides where secrets live.
5. Term label for the current committee: is it **2026/27**?
