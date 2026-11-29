# Hosting Pahasara Web on Vercel

_27 November 2026 · Covers the code in `app/` (Next.js 16 + Payload 3)._

## The setup

```
                    ┌──────────────── Vercel (region: Singapore, sin1) ────────────────┐
  Visitors  ───────▶│  Next.js site + Payload CMS (/admin, /api)                        │
  Members   ───────▶│  Build step: `payload migrate` → `next build`                     │
                    └──────────┬───────────────────────────────┬────────────────────────┘
                               │ DATABASE_URL (pooled)         │ BLOB_READ_WRITE_TOKEN
                               ▼                               ▼
                    Neon Postgres                       Vercel Blob
                    (AWS Singapore, ap-southeast-1)     (photos, served from CDN;
                    content, users, versions            browser uploads go straight here)
```

| Piece | Service | Plan to start | Why |
|---|---|---|---|
| Website + CMS | **Vercel** | Hobby (free) | Built for Next.js. Deploys on every push, with preview links per branch |
| Database | **Neon Postgres** (added through Vercel's Storage tab) | Free | Serverless Postgres with a connection pooler, one-click Vercel integration, a Singapore region, and a separate database branch for preview deployments |
| Photos | **Vercel Blob** | Included in Hobby | Vercel's disk is **not** persistent, so uploads must live in object storage. Blob is the simplest option and Payload has an official adapter |
| Email (invites, review notifications) | **Resend** (optional at first) | Free tier | Without it, emails only appear in Vercel's logs |

**Why Singapore:** Vercel functions and Neon both run in Singapore, the closest region to Sri Lanka. Keeping them in the same region keeps database calls fast. `app/vercel.json` already pins `sin1`.

### Limits to know (Hobby / Free)
- **Vercel Hobby is for personal, non-commercial use.** A student club site is non-commercial, but read Vercel's terms. If Vercel asks you to upgrade, Pro costs **$20 per member per month** ([pricing overview](https://flexprice.io/blog/vercel-pricing-breakdown), [Hobby limits](https://www.promptstoproduct.com/vercel-free-tier-limits)). On Hobby, going over a limit pauses the feature instead of charging you.
- **Vercel Blob on Hobby: about 1 GB storage and 10 GB transfer per month** ([source](https://infrafree.dev/en-us/provider/vercel)). That's a few hundred web-sized photos. Keep only **curated** photos in the CMS and link full albums to Drive or Facebook (as the plan says). When you outgrow it, move to Cloudflare R2 using Payload's S3 adapter.
- **Image optimization: about 5,000 transformations per month on Hobby** ([source](https://www.promptstoproduct.com/vercel-free-tier-limits)). Payload already makes 400/900/1920 px versions of every photo, so this lasts a long time. Check usage in Vercel → Usage.
- **Neon Free: 1 GB storage per project**, and the database sleeps after 5 minutes idle, so the first request after a quiet spell takes about 1 s longer ([Neon FAQ](https://neon.com/faqs/free-plan-limits-and-quotas), [Neon pricing](https://neon.com/pricing)). Text content is small; photos aren't in the database.
- **Request size: 4.5 MB per request on Vercel functions.** The app already uses Payload's `clientUploads`, so photos upload straight from the browser to Blob and aren't affected ([Payload storage adapters](https://payloadcms.com/docs/upload/storage-adapters)).

---

## What's already prepared in the code

| File | What it does |
|---|---|
| `app/vercel.json` | Build command `npm run vercel-build` and region `sin1` |
| `package.json` → `vercel-build` | Runs `payload migrate`, then `next build`. The database schema is updated on every deploy |
| `src/migrations/` | The initial schema (tested: it creates all 45 tables on an empty database) |
| `src/payload.config.ts` | Vercel Blob storage switches on automatically when `BLOB_READ_WRITE_TOKEN` exists. It uses client uploads and serves photos from Blob's CDN. Locally it still uses `/media` |
| `src/env.ts` | Uses the Vercel deployment URL automatically if `NEXT_PUBLIC_SITE_URL` isn't set, and allows all of this deployment's Vercel URLs for admin logins |
| `next.config.ts` | Allows images from `*.public.blob.vercel-storage.com`. Uses standalone output only outside Vercel |

---

## Step by step

### 1. Put the code on GitHub (private)
1. Create a **private** repository, ideally under a **Pahasara GitHub organisation** owned by `pahasara@ucsc.cmb.ac.lk` rather than a personal account (docs/04 §4).
2. Push the existing repo:
   ```powershell
   git remote add origin https://github.com/<org>/pahasara-web.git
   ```
   ```powershell
   git push -u origin main
   ```

### 2. Create the Vercel project
1. Sign up or log in at vercel.com. Create a **team** for Pahasara using the club email, and add yourself and at least one other superadmin.
2. **Add New → Project →** import the GitHub repo.
3. Settings on the import screen:
   - **Root Directory: `app`** ← important, the Next.js app is in the `app/` folder
   - Framework preset: Next.js (auto-detected). The build command comes from `vercel.json`.
   - **Node.js version: 26.x** (Project → Settings → Build and Deployment). Node 26 is the current LTS and matches `engines` in `package.json`
4. Don't deploy yet. Click through, or cancel the first build if it starts. It will fail until the database and secrets exist.

### 3. Add the database (Neon)
1. In the project, open **Storage → Create Database → Neon (Serverless Postgres)**.
2. Region: **AWS Asia Pacific (Singapore)**. Plan: **Free**.
3. **Connect** it to the project for **Production and Preview** (and Development if you want). Vercel adds `DATABASE_URL` (pooled) and other `PG*` / `DATABASE_URL_UNPOOLED` variables. The app also accepts `POSTGRES_URL` or a `NEON_` prefix (`NEON_DATABASE_URL`). The live project was set up with `vercel integration add neon --prefix NEON --meta region=sin1`, so it doesn't clash with the self-hosting `POSTGRES_*` variables.
4. In the Neon integration settings, turn on **a separate database branch for each Preview deployment**. Preview links then never touch real data.

### 4. Add photo storage (Vercel Blob)
1. **Storage → Create → Blob**, name it `pahasara-media`, connect it to the project.
2. Vercel adds `BLOB_READ_WRITE_TOKEN`. That's all the app needs to switch to Blob.

### 5. Set the environment variables
Go to Project → Settings → **Environment Variables**:

| Name | Production | Preview | Notes |
|---|---|---|---|
| `PAYLOAD_SECRET` | ✅ new random value | ✅ a **different** value | Generate with the command below. Never reuse the local one |
| `ALLOWED_EMAIL_DOMAINS` | `stu.ucsc.cmb.ac.lk,ucsc.cmb.ac.lk` | same | Who may have CMS accounts |
| `NEXT_PUBLIC_SITE_URL` | `https://<project>.vercel.app` (later `https://pahasara.ucsc.cmb.ac.lk`) | leave empty | Empty means the deployment's own URL is used automatically |
| `HEADS_NEED_PEER_APPROVAL` | `false` | `false` | |
| `EMAIL_FROM_ADDRESS` / `EMAIL_FROM_NAME` | when Resend is set up | | See step 9 |
| `RESEND_API_KEY` | when Resend is set up | | |
| `DATABASE_URL`, `BLOB_READ_WRITE_TOKEN` | added by step 3/4 | added by step 3/4 | Don't type these by hand |

Generate a secret:
```powershell
node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
```
Save each production secret in the club password vault (docs/04 §4). **Don't** add any `SEED_*` variables on Vercel.

### 6. Deploy
- Go to **Deployments → Redeploy**, or push a commit. The build log should show `Migrating: 20261127_165734_initial` → `Migrated`, then the Next.js build.
- Open `https://<project>.vercel.app`. The site loads but is empty, because the database has the schema but no content yet.

### 7. Load the content and your account (one time, from your laptop)
The seed script uploads the deck photos to Blob and fills the production database. Run it locally with the **production** values set **only in this terminal session**:

1. Copy `DATABASE_URL` and `BLOB_READ_WRITE_TOKEN` from Vercel → Settings → Environment Variables (Production).
2. In PowerShell, from the `app` folder:
   ```powershell
   $env:NODE_ENV = 'production'
   ```
   ```powershell
   $env:DATABASE_URL = '<paste the Neon DATABASE_URL>'
   ```
   ```powershell
   $env:BLOB_READ_WRITE_TOKEN = '<paste the Blob token>'
   ```
   ```powershell
   npm run seed
   ```
   ```powershell
   npm run reset-password -- 2024is105@stu.ucsc.cmb.ac.lk
   ```
3. **Close that terminal** afterwards so the production values don't stay around.

> `NODE_ENV=production` matters. It makes Payload use migrations instead of "dev push" mode against the production database.

Then sign in at `https://<project>.vercel.app/admin` with the password the last command printed, and change it.

### 8. Use the UCSC domain (when ready)
1. Vercel → Project → Settings → **Domains** → add `pahasara.ucsc.cmb.ac.lk`.
2. Vercel shows a **CNAME** record. Ask UCSC's network team to add it (the subdomain currently points to the Freshers' Meet app).
3. Set `NEXT_PUBLIC_SITE_URL=https://pahasara.ucsc.cmb.ac.lk` for Production and redeploy.

### 9. Email (before you invite members)
New accounts must click a **verification email** before they can sign in, so set up email before inviting the team:
1. Create a Resend account with the club email, and add **Domains → `pahasara.ucsc.cmb.ac.lk`** (or a domain the club controls).
2. Resend shows DNS records (SPF, DKIM, MX for bounces). UCSC IT has to add them, so ask in the same request as the CNAME in step 8.
3. Set `RESEND_API_KEY`, `EMAIL_FROM_ADDRESS=noreply@pahasara.ucsc.cmb.ac.lk` and `EMAIL_FROM_NAME=Pahasara UCSC Media` on Vercel, then redeploy.

**Until email works:** create members' accounts in `/admin`, then run `npm run reset-password -- <their email>` (with the step 7 production values) to verify the account and get a one-time password. Give it to them in person, and they change it at first sign-in.

---

## Day-to-day after launch

| Task | How |
|---|---|
| **Change a collection or field** | Edit it in code. Locally run `npm run migrate:create -- <short-name>`, commit the new file in `src/migrations/` and push. The deploy applies it. **Never** run the dev server against the production database |
| **Try a change safely** | Push a branch. Vercel gives it a preview URL with its own Neon branch database |
| **Content edits** | In `/admin`. No deploy needed (pages render on request) |
| **Hero slideshow** | `/admin` → Site settings → Homepage hero |
| **Backups** | Neon keeps a short restore window. Once a month, also download a copy: `pg_dump "<DATABASE_URL>" > backup.sql` (store it in the club Drive) |
| **Watch limits** | Vercel → Usage (Blob storage, image optimizations), Neon console → storage |
| **AGM handover** | docs/04 §3.3. Rotate `PAYLOAD_SECRET` and the Blob token, and swap the Vercel team members |

## Troubleshooting

| Symptom | Fix |
|---|---|
| Build fails with `Invalid environment variables` | `PAYLOAD_SECRET` is missing or shorter than 32 characters, or `DATABASE_URL` isn't connected to that environment |
| Build fails at `payload migrate` | Check that `DATABASE_URL` is set for that environment. If the pooled URL is rejected, set the build-time `DATABASE_URL` to Neon's **unpooled** URL |
| Admin login fails with 403 / CSRF | `NEXT_PUBLIC_SITE_URL` doesn't match the address in the browser. Fix it, or leave it empty on Preview |
| Photos don't show | Make sure `BLOB_READ_WRITE_TOKEN` is set and the Blob store is connected. Photos uploaded **before** Blob was connected stay on the old disk and must be re-uploaded |
| Uploading a big photo fails | It should upload directly to Blob. If it fails, redeploy after `npm run generate:importmap` and check the browser console |
| First page load after a quiet period is slow | Neon Free sleeps after 5 minutes. This is normal; Neon's paid plans can keep it awake |
