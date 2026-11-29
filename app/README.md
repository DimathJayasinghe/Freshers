# Pahasara Web

The official website and CMS for **Pahasara – UCSC Media**, the media unit of the University of Colombo School of Computing.

- **Stack:** Next.js 16 (App Router) · Payload CMS 3 (inside the same app, at `/admin`) · PostgreSQL · Tailwind CSS v4 · TypeScript
- **Planning docs:** `../docs/`. Start with `03-website-plan.md` (site plan) and `04-cms-backend-and-access.md` (roles, sign-in, secrets, blog workflow).

## Run it locally

You need **Node.js 26 LTS** (see `.nvmrc`; with NVM for Windows: `nvm install 26` then `nvm use 26`) and Docker Desktop.

```bash
cp .env.example .env          # then set PAYLOAD_SECRET (command is in the file)
npm install
npm run db:up                 # Postgres 17 in Docker, on localhost:5432
npm run seed                  # real avenues, team, events, hero slides + your superadmin
npm run dev                   # http://localhost:3000  (CMS: /admin)
```

**The seed** is safe to run again: it skips anything that already exists. It reads photos from `../docs/assets-from-intro-deck`.
- It creates the superadmin from `SEED_SUPERADMIN_EMAIL` / `SEED_SUPERADMIN_NAME`.
- If you leave `SEED_SUPERADMIN_PASSWORD` empty, it prints a one-time password.

**Lost a password?** Run this on the server or your own machine:

```bash
npm run reset-password -- 2024is105@stu.ucsc.cmb.ac.lk
```

It prints a new password, and also unlocks and verifies the account.

## What's in the CMS

| Group | Collection / global | Notes |
|---|---|---|
| Content | **Posts** | Built-in blog. Members draft, set status **In review** and save. **Any one avenue head approves and publishes.** |
| Content | **Events** | Coverage pages: cover, curated album, videos, story, category, avenues. |
| Content | Categories, Media | The 7 coverage categories; image uploads (EXIF stripped, 3 sizes). |
| Team | **Avenues** | Add, reorder or archive avenues. Each gets a page, a dropdown entry and a homepage card automatically. Heads edit their own avenue. |
| Team | Members, **Terms**, **Appointments** | Profiles; committee years; who held which role. These power `/team`, `/team/[term]`, past heads and presidents. |
| Admin | Users, Audit log, **Site settings** | Accounts (UCSC emails only); change history; **hero slideshow**, live strip, recruitment, contact. |

**Change the homepage slideshow:** go to *Admin → Site settings → Homepage hero*. Add, remove or drag photos into order, add an optional caption or linked event, and set the seconds per slide.

## Roles (server-enforced)

| Role | Can |
|---|---|
| `superadmin` | Everything, including creating superadmins |
| `admin` | Everything except superadmin accounts |
| `avenueHead` | Edit own avenue page; approve and publish any member's post and events |
| `member` | Write own posts and draft events, edit own profile |
| `scorer` | Reserved for the live scores hub (later) |

The approval rule lives in `src/lib/workflow.ts` and is unit-tested in `tests/unit/workflow.spec.ts`. Set `HEADS_NEED_PEER_APPROVAL=true` if heads' own posts should also need another head's approval.

## Scripts

| Script | What it does |
|---|---|
| `npm run dev` / `build` / `start` | Next.js |
| `npm run db:up` / `db:down` | Local Postgres |
| `npm run seed` | Seed data (see above) |
| `npm run reset-password -- <email>` | Emergency password reset |
| `npm run typecheck` · `npm run test:int` | TypeScript · unit tests |
| `npm run generate:types` | Regenerate `src/payload-types.ts` after changing collections |
| `npm run generate:importmap` | Regenerate the admin import map after adding admin components |
| `npm run migrate:create` / `migrate` | Production DB migrations (dev uses automatic schema push) |

## Project layout

```
src/
├─ access/roles.ts          roles + reusable access rules
├─ collections/             Posts, Events, Avenues, Members, Terms, Appointments, Users, Media, …
├─ globals/SiteSettings.ts  hero slideshow, live strip, intake, contact
├─ hooks/                   workflow (approval), audit log, slugs
├─ lib/                     workflow rules, student-email parsing, payload helpers
├─ components/              Header (Avenues dropdown), HeroSlideshow, PersonCard, TeamView, …
├─ app/(frontend)/          public site: /, /avenues/[slug], /team, /blog, /coverage
├─ app/(payload)/           Payload admin + API (generated)
├─ seed/                    seed data, seed script, reset-password script
└─ env.ts                   validated environment variables
```

## Deploying

Two supported options. Both use the same migrations: after changing collections, run `npm run migrate:create -- <name>` and commit the file.

- **Vercel:** [`../docs/05-hosting-on-vercel.md`](../docs/05-hosting-on-vercel.md). Vercel + Neon Postgres + Vercel Blob in Singapore. Migrations run in the build (`npm run vercel-build`).
- **UCSC server (Docker):** [`../docs/06-hosting-on-ucsc-server.md`](../docs/06-hosting-on-ucsc-server.md). `docker-compose.prod.yml` runs the app, Postgres and Caddy (automatic HTTPS); photos go in a Docker volume. Migrations run when the app starts. Day-to-day commands go through `./deploy/pahasara.sh`.

## Before production (not done yet)
- [x] Media storage: Vercel Blob adapter (switches on with `BLOB_READ_WRITE_TOKEN`)
- [ ] Email: set `RESEND_API_KEY` so invites and review notifications are sent
- [ ] UCSC Google (or Microsoft) sign-in: confirm which provider `stu.ucsc.cmb.ac.lk` uses
- [ ] Create a migration (`npm run migrate:create`) and run `npm run migrate` on deploy
- [ ] Second superadmin, hosting decision, DNS for `pahasara.ucsc.cmb.ac.lk`
- [ ] Coverage request form, join form, Sinhala/Tamil UI strings, live scores hub
- [ ] Check seed event dates marked "approx" in the CMS
