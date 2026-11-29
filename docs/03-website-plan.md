# Pahasara Official Website 2026: Plan & Build Spec

_Version 0.1 · 27 November 2026 · Based on [01-pahasara-research.md](01-pahasara-research.md) and [02-peer-websites-survey.md](02-peer-websites-survey.md)._

---

## 0. TL;DR

- **What:** The first real home for **Pahasara – UCSC Media** at `pahasara.ucsc.cmb.ac.lk`. It is a **portfolio + archive + service desk** for UCSC's media unit.
- **Why:** Today the 17K Facebook audience has no website to land on. The domain serves a one-off sports app, and the old WordPress blog has been frozen since 2019. **No Sri Lankan university media unit has a proper site**, so Pahasara can set the benchmark.
- **Core features:** **9 Avenues**, each with its own page and listed in an "Avenues" dropdown in the main nav · Event Coverage Hub (albums, videos, write-ups with crew credits) · **built-in Blog** that members write in · Coverage Request desk · Join Us pipeline · Team & committee history · Live Event Hub (generalising the Freshers' Meet app) · trilingual EN / සිං / தமி.
- **Members edit the site themselves.** Each member gets a personal CMS account (UCSC Google sign-in) with permissions set by role and avenue. See [04-cms-backend-and-access.md](04-cms-backend-and-access.md).
- **Look:** **Dark-first, black and "Pahasara Yellow"**, condensed uppercase display type, with the red "පැ" mark as the signature accent. This is taken directly from the logo and the 2026/27 social campaign.
- **Stack:** **Next.js (App Router) + TypeScript + Tailwind CSS v4 + Payload CMS 3 (inside the same app) + PostgreSQL + Cloudinary**. Hosted on Vercel, with a Docker option on UCSC servers.
- **Timeline:** MVP in about 5 weeks, full v1 in about 10 weeks.

---

## 1. Goals & audiences

| Audience | What they need from the site |
|---|---|
| **UCSC students** (incl. freshers) | See photos/videos of events they attended, find out how to join, read stories |
| **Event organisers** (UCSC clubs, staff, ICTer, Students' Union) | Request coverage, see what Pahasara can deliver, download approved photos |
| **Pahasara members** | A portfolio with their credits, a recruitment path, internal pride |
| **University / external** (sponsors, media partners, alumni, prospective students) | A professional face of UCSC student life, press kit, partnership contact |

**Success metrics (first year)**
- Every covered event has a page within **72 h**, with a curated album, credits and a link to the full album.
- **100 %** of coverage requests go through the site form (Google Form retired).
- Lighthouse **≥ 90** on Performance, Accessibility, SEO and Best Practices (mobile).
- Recruitment applications go through the site.
- **5 %+** of Facebook post clicks land on site event pages (UTM-tracked).

---

## 2. Brand & visual design system

### 2.1 Direction
**"Night shoot, golden light."** Dark canvases make photos glow, and Pahasara's own campaign already uses black → olive → yellow gradients. Light mode exists for reading-heavy pages and accessibility, but **dark is the default**.

Signature elements to carry over:
- the **yellow disc + red "පැ" mark**
- the **subtle swirl filigree** from the logo, used as a background texture
- **heavy condensed uppercase headlines** ("TODAY IS THE DAY")
- the **countdown** motif
- the **credit line** format "Captured by / Edited by"

### 2.2 Colour tokens
All values are sampled from the logo and social posts (see research doc). Contrast is checked against WCAG 2.2.

| Token | Hex | Use | Contrast |
|---|---|---|---|
| `--px-yellow` | `#E8D805` | **Primary brand**: CTAs, highlights, active states, logo disc | 13.4 : 1 on ink ✅ |
| `--px-gold` | `#C7C60F` | Hover / secondary highlight, campaign gradients | 10.8 : 1 on ink ✅ |
| `--px-olive-700` | `#8C8E09` | Gradient mid-stop, decorative only | 3.1 : 1 on paper (non-text only) |
| `--px-olive-800` | `#4E4F02` | Gradient stop. **Links/headings in light mode** | 7.6 : 1 on paper ✅ |
| `--px-olive-900` | `#313101` | Gradient dark stop, card tints | n/a |
| `--px-ink` | `#0B0B08` | **Dark-mode background** (warm black) | n/a |
| `--px-surface` | `#17170F` | Dark-mode cards / raised surfaces | yellow 12.2 : 1 ✅ |
| `--px-muted` | `#A8A69A` | Dark-mode secondary text | 8.1 : 1 on ink ✅ |
| `--px-paper` | `#F4F1EA` | **Light-mode background** (warm off-white from posts) | ink 17.5 : 1 ✅ |
| `--px-muted-light` | `#5C5A4E` | Light-mode secondary text | 6.2 : 1 on paper ✅ |
| `--px-red` | `#AC2803` | **Accent from the "පැ" glyph**: badges, "LIVE" pill, underline flourishes | ⚠ 2.9 : 1 on ink, so **never use as text on dark**. 6.1 : 1 on paper ✅. White on red 6.9 : 1 ✅ |
| `--px-maroon` | `#7A1405` | Deep accent, glyph outline, hover of red | white on maroon 10.9 : 1 ✅ |
| `--px-amber` | `#FBB22B` | Festive / cultural greeting cards only | 10.8 : 1 on ink ✅ |
| `--px-cream` | `#EBDBC3` | **Display type and person cards on dark**, from the Freshers Intro 2026 deck | ~14 : 1 on ink ✅ |

**Logo lockup (from the official deck):** a yellow **rounded-square** "පැ" mark, then the Sinhala wordmark **පැහැසර** in yellow with **UCSC MEDIA** in white below. The circle seen on Facebook and Instagram is just the avatar crop of the square mark.

**Rules**
- Never put **yellow on paper** as text (1.3 : 1). In light mode, yellow is a *fill* with ink text on top.
- **Brand gradient:** `linear-gradient(160deg, #0B0B08 0%, #313101 45%, #8C8E09 80%, #E8D805 100%)`. Use it for hero bands, OG images and countdowns.
- **LIVE indicator:** red pill, white text, pulsing dot.

### 2.3 Typography (all Google Fonts, free)

| Role | English | Sinhala | Tamil |
|---|---|---|---|
| **Display** (uppercase headlines, countdowns) | **Anton** (or Bebas Neue) | **Gemunu Libre** (condensed, pairs with Anton) | **Noto Sans Tamil** ExtraBold, condensed tracking |
| **Body / UI** | **Inter** (or Manrope) | **Noto Sans Sinhala** | **Noto Sans Tamil** |
| **Long-form reading** (stories, poems) | Inter | **Abhaya Libre** (serif) | Noto Serif Tamil |

Scale (fluid with `clamp()`):
- Display XL 64–112 px / Display 40–64 / H2 28–36 / H3 22–24 / Body 16–18 / Small 14.
- Sinhala and Tamil need **+10–15 % line-height** and no letter-spacing tightening.

### 2.4 Components & motifs
- **Logo lockup:** yellow disc mark + "PAHASARA" wordmark + "UCSC MEDIA". Provide horizontal, stacked and mark-only versions in SVG. **Redraw the logo as vector SVG**, since only raster versions exist publicly.
- **Viewfinder corners** (camera frame brackets) on featured images and the hero.
- **Credit chip:** 📷 _Captured by_ · ✂️ _Edited by_ · 🎨 _Designed by_. Each chip links to the member's profile.
- **Countdown block** (days / hours / minutes) for upcoming events and recruitment.
- **Stat counters** (events covered, photos published, followers, years active).
- **Masonry gallery + lightbox** (PhotoSwipe), dark backdrop, keyboard and swipe navigation.
- **Event card:** cover photo with gradient scrim, category tag, date, and a yellow underline on hover.
- **Motion:** subtle only. Fade/slide on scroll (Motion library), with `prefers-reduced-motion` respected. Never auto-playing sound.

### 2.5 Voice
Warm, inclusive, celebratory: _"a family where creativity is shared, ideas are welcomed, and every voice matters 💛"_. Always credit the crew. Festival greetings are bilingual and respectful.

---

## 3. Sitemap

```
/                       Home
/about                  About Pahasara (story, crafts, timeline, name & logo meaning)
/avenues                All 9 avenues (overview)
/avenues/[slug]         One page per avenue: news-and-content, photography, designing,
                        post-production, marketing, web, announcing, events, videography
/team                   Current committee + crew
/team/[term]            Past teams & avenue heads (e.g. /team/2025-26)
/members/[slug]         Member profile + portfolio (all credited work)
/coverage               Event Coverage Hub (filter: year, category, organiser)
/coverage/[slug]        Event page (album, videos, story, credits)
/gallery                Best-of photography (curated) + design showcase tab
/videos                 Video library (series/playlists, YouTube-backed)
/blog                   Built-in blog written by members (incl. migrated 2015–2019 archive)
/blog/[slug]            Post page
/blog/avenue/[slug]     Posts filtered by avenue · /blog/author/[slug] posts by member
/live                   Live Event Hub index (now live / upcoming / past)
/live/[slug]            Live event microsite (schedule, scores, leaderboard, stream)
/request-coverage       Coverage request form + service guide
/join                   Recruitment: roles, intake status, FAQ, apply form
/partners               Media partnerships & sponsors
/press-kit              Logo, colours, photo usage & credit policy
/contact                Contact, map, socials
/search                 Site search
/admin                  Payload CMS (members only)
```
Every public route is localised: `/en/...` (default, also served at `/`), `/si/...`, `/ta/...`.

---

## 4. Page-by-page spec

### 4.1 Home
1. **Hero:** a **full-width photo slideshow of the best coverage photos**. Admins pick, caption and reorder the slides in *Site settings → Homepage hero*. It crossfades every N seconds and has pause, previous/next and dot controls; it doesn't auto-play when the visitor prefers reduced motion. **No photographer credits are shown anywhere on the public site** (decision 27 Nov 2026); crew is recorded internally on each event only. Headline e.g. **"WE CAPTURE UCSC."**, plus the Sinhala tagline. CTAs: **Explore Coverage** · **Request Coverage**.
2. **Live strip** (only when something is live): red LIVE pill + event name, linking to `/live/[slug]`.
3. **Latest coverage:** 6 event cards.
4. **Stat counters:** events covered, photos, videos, followers (17K+ FB), years since founding.
5. **Our Avenues:** 9 numbered cards (icon, name, one-line summary, "Explore →"), each linking to its avenue page.
6. **Featured video:** latest aftermovie (lite YouTube embed).
7. **Upcoming:** countdown to the next big event or the recruitment intro session.
8. **Join the family:** recruitment CTA, which changes with intake open or closed.
9. **Partners strip** + **social follow row** (FB, IG, YT, LinkedIn, X, Threads).

### 4.2 Event page `/coverage/[slug]` (the most important template)
- Hero cover photo, title (EN/SI/TA), date, venue, organiser (linked), category tags.
- **Curated album:** 20–60 best shots in masonry + lightbox. Button **"View full album ↗"** links out to Google Drive / Facebook album.
- **Videos:** aftermovie / highlights / full-length (YouTube embeds).
- **Story:** short write-up (rich text, trilingual).
- **Design work:** event posters/artwork created by Pahasara.
- **Crew credits:** photographers, videographers, editors, designers, writers. Each auto-appears on that member's portfolio.
- **Photo request / takedown link** (privacy: a student can request removal).
- Share buttons. An auto-generated **OG image** (cover + brand gradient + logo + title) makes Facebook and WhatsApp previews look on-brand.
- Related events (same series, e.g. all Reid Handawa years).

### 4.3 Coverage Hub `/coverage`
Grid of event cards with filters by **year**, **organiser** and **category**. Categories are the ones Pahasara already uses (Freshers Intro 2026 deck):
- **Freshers**
- **UCSC Events**
- **Club Events**
- **Sports**
- **Stage Events**
- **Live Broadcast**
- **Milestones**

Categories are a CMS collection, so admins can add more. The page also has a year-based archive sidebar and search.

**Photo info bar:** every published Pahasara photo already carries a bottom bar with the logo, event name, date and venue, "Captured by / Enhanced by" credits, a copyright line and #PAHASARAUCSC. The site stores the same fields per photo, so the web gallery shows the credits without the burned-in bar. Optionally, the CMS can generate the branded bar automatically on export.

Known 2025–26 coverage, useful for seeding the CMS:
- Freshers' Championship: rowing, kabaddi, boxing, badminton, wrestling, road race, rugby, athletics, closing ceremony on 12 Jan 2026
- Reid Handawa '25 (30 Jan 2026)
- ICTer 2026
- UCSC Pirith Ceremony 2026
- Awurudu 2025
- Rotaract UCSC 5th Installation
- CSSL GenZ Chapter AGM 2026
- IEEE SB "ML Opsidian"
- Pahasara AGM 2025/26
- Battle of the Coders 2026
- Avenora '22
- Padura (live broadcast)
- Champions' Night '25
- Laylat-al-Iftar 2026
- Convocation

Extracted photos and the official logo are in `docs/assets-from-intro-deck/`.

### 4.4 Request Coverage `/request-coverage`
- **Service guide:** what's available (photography, videography, aftermovie, live stream, poster design, article), **lead time** (e.g. ≥ 7 days; ≥ 14 days for video), and what organisers must provide.
- **Form fields:** organiser club/unit · contact name · UCSC email · phone · event name · date & time · venue · expected crowd · services needed (multi-select) · deliverable deadline · approval reference (staff-in-charge) · notes / attachments (brief, agenda).
- **Workflow (in CMS):** `Submitted → Under review → Accepted / Declined → Assigned (crew) → Covered → Delivered`. Each status change emails the organiser (Resend).
- Protected by Cloudflare Turnstile and rate limiting. This replaces the old Google Form.

### 4.5 Join `/join`
- Intake status banner (**Open** with countdown / **Closed**, with "notify me").
- The 9 avenues, each with "what you'll do / what you'll learn" and a link to its avenue page. Applicants pick 1–2 avenues.
- Intro session details (date, time, venue, mapped from CMS).
- Application form: name, student ID, batch, degree (CS/IS/SE), crafts of interest, portfolio link, why Pahasara.
- FAQ (do I need a camera? time commitment? equipment?).

### 4.6 Team `/team` (current) and `/team/[term]` (past)
- **Term switcher:** chips for 2026/27 (current) · 2025/26 · 2024/25 · … back through the archive.
- **Executive committee:** 4 cards.
- **Avenue heads:** one card per active avenue, linking to its avenue page. The layout follows the Freshers Intro deck: cream photo cards, the name in condensed caps, and a dark avenue tag.
- **Past avenue heads:** a table with avenues as rows and terms as columns, plus a **Former presidents** list.
- Each avenue page also shows its own "Past heads".
- Everything is driven by the `Terms` + `Appointments` collections (doc 04 §6.2). At each AGM, admins add a new term, and the old one becomes "past" automatically.

**2026/27 data (from the Freshers Intro 2026 deck):**

| Group | Role / Avenue | Name |
|---|---|---|
| Executive | President | Sahan Gajanayake |
| Executive | Vice President | Nimsara Bogahawatta |
| Executive | Secretary | Jude Hewagamage |
| Executive | Treasurer | Gayan Madusanka |
| Avenue head | News and Content | Sukitha Bovithanthri |
| Avenue head | Photography | Venuk Ransika |
| Avenue head | Designing | Sasiru Hesara |
| Avenue head | Post Production | Yasith Prabath |
| Avenue head | Marketing | Sashik Thivanka |
| Avenue head | Web | Induwara Uthsara |
| Avenue head | Announcing | Dinara Wickrama |
| Avenue head | Events | Sandamina De Silva |
| Avenue head | Videography | Yasiru Lakintha |
| Former president | (term to confirm) | Safran Zahim |

Past avenue heads before 2026/27 aren't in the deck. They need to be collected from the committee or past AGMs.

### 4.7 Member profile `/members/[slug]`
Photo, batch, roles held by year, bio, social links, and **auto-generated portfolio** of all credited work across events. Members opt in to a public profile.

### 4.8 Videos `/videos`
Series rows: Reid Handawa · Freshers' Welcomes · Batch Songs · AGMs · ICTer · Workshops. Data is synced from YouTube (YouTube Data API, nightly) and tagged in the CMS. Uses `lite-youtube-embed` for speed.

### 4.9 Gallery `/gallery`
"Best of" curated photography (editor's picks), plus a **Design** tab with posters and campaign art.

### 4.10 Blog `/blog`
Articles, event recaps, tutorials, poetry (කවි), and knowledge pieces, written by members in the CMS (see §4.13 and doc 04). **Import the 2015–2019 WordPress archive** as "From the archive", trilingual, with authors preserved.

### 4.11 Live Event Hub `/live/[slug]`
This generalises the **UoC Freshers' Meet 2025** app into a reusable module. Each live event can turn on these blocks:
- **Schedule**
- **Fixtures / lineup**
- **Results**
- **Leaderboard** (points by faculty or team, split by category)
- **Live stream embed** (YouTube/Facebook Live)
- **Announcements ticker**

Pahasara crew update scores from the CMS on a phone. The public page refreshes every 10–15 s (SWR polling, cached at the edge). Migrate the Freshers' Meet 2025 data so the current root URL becomes `/live/uoc-freshers-meet-2025`.

### 4.12 Avenues: nav dropdown and avenue pages

Pahasara is organised into **9 avenues**:

| # | Avenue | Slug | One-liner (draft, for avenue leads to edit) |
|---|---|---|---|
| 01 | News and Content | `news-and-content` | Event news, stories, captions and the blog, in three languages |
| 02 | Photography | `photography` | Event coverage, portraits and curated albums |
| 03 | Designing | `designing` | Posters, social creatives and brand identity |
| 04 | Post Production | `post-production` | Photo editing, video editing, colour and motion |
| 05 | Marketing | `marketing` | Social media, campaigns, partnerships and reach |
| 06 | Web | `web` | This website, live event hubs and digital tools |
| 07 | Announcing | `announcing` | Compering, voice-overs, presenting and commentary |
| 08 | Events | `events` | Pahasara's own events, crew planning and logistics |
| 09 | Videography | `videography` | Filming events, live streams and short films |

**Nav dropdown (mega-menu).**
- The "Avenues ▾" item in the header opens a 3 × 3 panel. Each entry shows the avenue's icon, name and one-liner and links to `/avenues/[slug]`.
- A side panel holds "All avenues" and "Join Pahasara".
- Keyboard accessible: `aria-expanded` on the button, Esc closes, and focus moves into the panel.
- On mobile it becomes an accordion inside the hamburger menu.

**Avenue page `/avenues/[slug]`** (one template, all content from the CMS):
1. Breadcrumb (Home / Avenues / Photography)
2. Hero: "AVENUE 02 / 09", the name in display type, a tagline, a photo, and CTAs (Join this avenue · See our work)
3. Avenue switcher: chips for all 9 avenues
4. **About the avenue**
5. **What we do**: 4–6 activity cards
6. **Featured work**, pulled from events, posts and media tagged with this avenue
7. **Skills you'll build**
8. **Team**: avenue lead, co-lead and members, from the Committees and Members collections
9. **From the blog**: the latest posts tagged with this avenue
10. CTA band: join this avenue, plus the related service ("Need photographers for your event? Request coverage")
11. Previous / next avenue

Each avenue lead can edit their own avenue page in the CMS (see doc 04).

### 4.13 Blog (built-in)
- Members write posts in the CMS (`/admin`) with a rich-text editor. The editor supports images, galleries, YouTube embeds, quotes and Sinhala/Tamil text.
- **Workflow:** Draft → In review → Published. Posts can also be scheduled.
- **Post page:** title, cover image, author card(s) linking to member profiles, avenue tag, reading time, body, share buttons, related posts. Auto OG image.
- **Index:** filter by avenue, language and author, with search. The 2015–2019 WordPress archive is imported and tagged "From the archive".

### 4.14 About, Partners, Press kit, Contact
- **About:** story and timeline (blog era 2015 → social era → 2026 site), the meaning of the name පැහැසර, mission and vision, crafts, the faculty advisor.
- **Partners:** past media partnerships (e.g. ISACA iHack digital media partner), plus "Become a media partner".
- **Press kit:** logo files (SVG/PNG, light/dark), colour tokens, fonts, **photo usage & credit policy** ("© Pahasara UCSC Media, credit required"), boilerplate text.
- **Contact:** pahasara@ucsc.cmb.ac.lk, 074 322 4118, UCSC Building Complex, 35 Reid Avenue, Colombo 07 (embedded map), social links.

---

## 5. Tech stack

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js (App Router, latest stable) + React + TypeScript** | SSR/SSG for SEO and link previews (avoids the empty-SPA trap seen at SLIIT FCMU), and image optimisation. The best local peer sites use Next.js. UCSC students already know React (the Freshers' Meet app) |
| Styling | **Tailwind CSS v4** + CSS variables for tokens | Fast to build. Tokens from §2.2 become a Tailwind theme with dark/light variants |
| UI primitives | **shadcn/ui** (Radix-based) | Accessible dialogs, menus, tabs and forms that are owned in the repo |
| CMS / backend | **Payload CMS 3**, running **inside the same Next.js app** at `/admin` | One codebase and one deploy. Gives a typed config, auth and roles, **field-level localisation (en/si/ta)**, uploads, drafts and live preview, plus form/search/SEO plugins. Non-developers on each new committee can post without touching code |
| Database | **PostgreSQL** (Neon or Supabase, free tier, or UCSC-hosted) | Payload's Postgres adapter (Drizzle) |
| Media | **Cloudinary** (free tier) via a Payload storage adapter + a custom `next/image` loader | Automatic AVIF/WebP, responsive sizes and smart crops for OG images. **Only curated photos are hosted; full albums stay on Drive/Facebook**, which keeps storage within the free tier |
| Video | **YouTube** (source of truth) + YouTube Data API v3 sync + `lite-youtube-embed` | Free, and the existing archive (80 videos) is already there |
| i18n | **next-intl** (routing, UI strings) + Payload localisation (content) | `/en` `/si` `/ta` with fallback to English |
| Gallery | **PhotoSwipe 5** + CSS-columns masonry | Lightweight, touch-friendly, accessible |
| Animation | **Motion** (Framer Motion) | Respects reduced-motion |
| Forms | Payload collections + **Zod** validation + **Cloudflare Turnstile** + **Resend** emails | Status workflow for coverage requests and applications |
| Search | Payload Search plugin (Postgres full-text) | Searches events, stories, members and videos |
| Live data | SWR polling against cached route handlers | Simple and robust. Upgrade later to SSE or Supabase Realtime if needed |
| OG images | `next/og` (ImageResponse) | Auto-branded share cards per event and story |
| Analytics | **Umami** (self-host) or Vercel Web Analytics | Privacy-friendly, no cookie banner needed |
| Hosting | **Vercel** (primary) **or** Docker (`output: 'standalone'`) on a UCSC server | Point `pahasara.ucsc.cmb.ac.lk` with a CNAME via UCSC's network team. Confirm Vercel plan terms for a student organisation, and use the UCSC server if they don't fit |
| Quality | ESLint, Prettier, Vitest, Playwright (smoke), Lighthouse CI, lychee link-checker | Prevents the broken-link and stale-page problems seen at peers |
| CI/CD | GitHub (org account owned by Pahasara, not a person) + GitHub Actions + preview deploys | Clean committee handover |

**Lighter alternative.** If the team prefers a pure static site, **Astro + Sanity** fits a content-only site. The Next.js + Payload choice wins because the coverage-request workflow, applications, member logins and the Live Hub all need a real backend.

---

## 6. Content model (Payload collections)

| Collection | Key fields |
|---|---|
| **Events** | title (loc), slug, date/time, venue, organiser → Organisers, category, series (e.g. Reid Handawa), cover, album → Photos[], fullAlbumUrl, videos → Videos[], story (rich text, loc), designs → Media[], credits [{member, role}], status (draft/published), seo |
| **Photos / Media** | file (Cloudinary), alt (loc), photographer → Members, event, featured flag, takedown flag |
| **Videos** | youtubeId, title, series, event, credits, publishedAt (synced) |
| **Stories** | title (loc), slug, author(s) → Members, category, body (loc), cover, isArchive, publishedAt |
| **Avenues** | name (loc), slug, number, icon, tagline (loc), oneLiner (loc), about (rich, loc), activities [{title, body}], skills[], heroImage, featuredWork (rel → Events/Posts/Media), lead → Members, coLead → Members, serviceCta, order |
| **Posts** (blog) | title (loc), slug, authors → Members[], avenue → Avenues, tags, cover, excerpt, body (Lexical rich text with blocks: image, gallery, YouTube, quote, callout), language, status (`draft` / `in_review` / `published`), publishedAt / scheduled, isArchive, seo |
| **Members** | name, slug, photo, batch, degree, bio, socials, publicProfile (bool), avenues → Avenues[], user → Users |
| **Users** | email (UCSC), role, avenues (scope of edit rights), member → Members, active, lastLogin. Auth handled by Payload (see doc 04) |
| **Terms** | label (e.g. 2026/27), startDate, endDate, isCurrent |
| **Appointments** | term → Terms, member → Members, group (executive / avenueHead), title, avenue → Avenues, order. Powers the Team page, past heads and former presidents |
| **Organisers** | name (e.g. ISACA Student Group, IEEE SB), logo, contact |
| **CoverageRequests** | all form fields + status, assignedCrew[], internal notes, history |
| **Applications** | applicant fields + intake → Intakes, status |
| **Intakes** | year, open/closed, opensAt, closesAt, introSession {date, venue} |
| **LiveEvents** | title, slug, enabled blocks, teams[], fixtures[], results[], points table, streamUrl, announcements[] |
| **Partners** | name, logo, url, type, years |
| **Globals** | Site settings (socials, contact, stats overrides), Home layout, Navigation, Footer |

**Roles & access:** see [04-cms-backend-and-access.md](04-cms-backend-and-access.md) for the full role and permission matrix, the sign-in setup, credential management and onboarding/offboarding.

---

## 7. Project structure

```
pahasara-web/
├─ src/
│  ├─ app/
│  │  ├─ (frontend)/[locale]/        # public pages: page.tsx, coverage/, team/, live/ …
│  │  ├─ (payload)/admin/            # Payload admin UI
│  │  ├─ api/                        # route handlers (live data, youtube sync, og)
│  │  └─ og/                         # dynamic OG images
│  ├─ collections/                   # Payload collection configs (Events.ts, Members.ts …)
│  ├─ globals/                       # SiteSettings.ts, Navigation.ts …
│  ├─ components/
│  │  ├─ ui/                         # shadcn primitives
│  │  ├─ brand/                      # Logo, ViewfinderFrame, CreditChip, Countdown, GradientBand
│  │  ├─ coverage/                   # EventCard, Album, Lightbox, CrewCredits
│  │  └─ live/                       # Scoreboard, Fixtures, Leaderboard, LivePill
│  ├─ i18n/                          # next-intl config + messages/en.json si.json ta.json
│  ├─ lib/                           # cloudinary loader, youtube client, validators (zod)
│  └─ styles/                        # globals.css with @theme tokens
├─ scripts/                          # wp-import.ts (legacy blog), youtube-sync.ts, freshers-migrate.ts
├─ public/brand/                     # logo SVGs, favicons, swirl texture
├─ payload.config.ts
├─ Dockerfile
└─ docs/                             # these planning docs + HANDOVER.md
```

---

## 8. Non-functional requirements
- **Performance:** most visitors are on mobile data, so aim for LCP < 2.5 s on 4G, a lean JS bundle, lazy-loaded images, responsive `srcset`, AVIF/WebP, and a poster image instead of a heavy video on slow connections (`Save-Data`).
- **Accessibility:** WCAG 2.2 AA (contrast table in §2.2), keyboard navigation in the lightbox, alt text required in the CMS, and correct `lang="si"` / `lang="ta"` attributes.
- **SEO:** schema.org `Organization`, `Event`, `ImageGallery`, `VideoObject`, `Article`. Sitemap.xml, hreflang for en/si/ta, canonical URLs, and 301 redirects from legacy blog URLs where possible.
- **Privacy & consent:** a photo takedown request flow, no faces of minors in sensitive contexts, a documented credit and usage policy, and no tracking cookies.
- **Security:** Payload access control on every collection, Turnstile and rate limits on forms, secrets in environment variables, Dependabot, and **nightly DB backups**.
- **Continuity:** the domain stays under UCSC, the GitHub org and Cloudinary/Vercel accounts are owned by the shared Pahasara email (not personal accounts), and `HANDOVER.md` is updated at every AGM.

---

## 9. Roadmap

| Phase | Weeks | Deliverables |
|---|---|---|
| **0. Foundations** | 1 | Confirm the open questions (§11), redraw the logo as SVG, set up Figma tokens/styles, repo + CI, Payload + DB + Cloudinary, request DNS access from UCSC |
| **1. MVP** | 2–5 | Design system components · Home · About · **Avenues dropdown + 9 avenue pages** · Coverage Hub + Event page · Team · **Blog (write, review, publish)** · Request Coverage (with workflow + emails) · Join · Contact · **CMS users, roles, UCSC sign-in, secrets setup (doc 04)** · English only · deploy on `pahasara.ucsc.cmb.ac.lk` (move Freshers' Meet to `/live/uoc-freshers-meet-2025`) |
| **2. Content & reach** | 6–8 | Videos (YouTube sync) · Gallery + Design tab · **WordPress archive import** into the blog · Member profiles/portfolios · Sinhala & Tamil localisation · Search · Press kit · Partners · OG images · audit log · scheduled posts |
| **3. Live & internal** | 9–10+ | Live Event Hub module (score entry for scorers) · crew assignment view for coverage requests · analytics dashboard · newsletter (optional) |
| **Ongoing** | | Every covered event gets a page within 72 h · committee page updated at each AGM · quarterly link and Lighthouse audit |

**Suggested web crew:** 1 lead dev / reviewer, 2–3 frontend devs, 1 designer (owns tokens and Figma), 1 content editor per language, 1 QA. The Head of Web is a role on the committee.

---

## 10. Launch checklist
- [ ] At least 15 back-filled events (ICTer 2023/2026, Reid Handawa 2024, Freshers' Meet 2025, recent workshops) with albums and credits
- [ ] Current 2026/27 committee + crew profiles
- [ ] Coverage request form tested end-to-end (emails delivered, statuses work)
- [ ] Lighthouse ≥ 90 mobile on Home, Event and Join pages
- [ ] OG previews checked on Facebook Sharing Debugger and WhatsApp
- [ ] Social bios (FB, IG, YT, LinkedIn) updated to the new site
- [ ] LinkedIn "Website" field changed from the old blog
- [ ] Old blog banner: "We've moved → pahasara.ucsc.cmb.ac.lk"
- [ ] HANDOVER.md written

---

## 11. Open questions for the Pahasara committee
1. **Founding year** and the official meaning of **පැහැසර**, for the About page and timeline.
2. **Domain control:** who at UCSC manages DNS for `pahasara.ucsc.cmb.ac.lk`? Can it point to external hosting (Vercel), or must it be hosted on UCSC servers? What is `pahasara.ucsc.lk`, and is it still owned?
3. Does the **Freshers' Meet 2025** app need to stay at the root URL until a certain date?
4. **Budget:** is anything beyond free tiers available? (The plan works at zero cost.)
5. **Photo policy:** do you have an existing consent / takedown / watermark policy, or should the site define one?
6. **Official logo source files:** is there an original vector? If not, it will be redrawn.
7. **Coverage request approval:** does a staff member or Students' Union have to sign off, like Peradeniya FoM's Dean/HoD step?
8. Access to the **legacy WordPress admin** for a clean export of 2015–2019 posts.
