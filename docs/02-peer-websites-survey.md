# Peer Survey: University Media Club Websites

_Checked 27 November 2026. Sites were read live. Platform details come from page source. Items marked ⚠ could not be verified (site down or blocked)._

## Headline finding

**None of the Sri Lankan university media units has a real standalone website.** Each has one of the following:
- a single page inside a faculty or university CMS,
- a footer credit,
- a client-only app that search engines can't read.

A current, dedicated Pahasara site would lead every local peer from day one.

---

## 1. Sri Lankan media units

| Unit | URL | Platform | What's there | Verdict |
|---|---|---|---|---|
| **Japura Media** (USJ) | sjp.ac.lk/japuramedia | WordPress 6.9 (Kingster theme, WPBakery) | One paragraph and links to YouTube. Gold `#c99e48` on white | A page, not a portfolio |
| **Techno Media** (FoT, UoC) | tech.cmb.ac.lk/techno-media | WordPress 6.2 (outdated) | One About paragraph. Crafts: photo, video, live broadcast, sound, graphics, writing, public speaking. Latest news from 2024 | Buried in the faculty template |
| **FOS Media** (FoS, UoC) | science.cmb.ac.lk | WordPress 7.1 + Elementor | Only a "Powered by FOS Media" footer credit. Runs the faculty site and YouTube. `/fos-media/` returns 404 | Strong output, invisible brand |
| **Kelaniya CMU** ⚠ | units.kln.ac.lk/cmu | Joomla-style | (from search results) Our Team, History, UoK Media News, the _Vidulakara_ newspaper and Vidulakara TV | Only local unit with its own subdomain and a newspaper/TV brand |
| **NSBM Media & Photography Club** | nsbm.ac.lk/club/media-photography-club | WP club template | Four teams, office bearers, a 2-image gallery from 2023 | Thin and stale |
| **SLIIT FCMU** | sliit.lk/… and fcmu.vercel.app | WP page + **Vite React SPA** | The official page has blank office-bearer names. The SPA serves an **empty shell to crawlers** (title "FCMU", no text) | Example of SEO to avoid |
| **Peradeniya FoM Media Unit** | mgt.pdn.ac.lk/pages/media_unit.php | Custom PHP | Four pillars, 12-person team with tenures, e-newsletters, and a **Google Form for coverage requests after Dean/HoD approval** | Only local coverage-request process found. Has placeholder `#` links |
| UoM, Rajarata, Jaffna, IIT, Ruhuna, Sabaragamuwa | n/a | n/a | No dedicated media-unit site found | n/a |

## 2. Best local design benchmarks (student IEEE branches)

| Site | Stack | Worth copying |
|---|---|---|
| **IEEE SB Wayamba** (ieee.wyb.ac.lk) ✅ verified | Next.js | Nav: Home · About · Events · Gallery · Team · News · Join Us. Hero with two CTAs, stat counters, cards, dark-navy accent. **Closest structural template for Pahasara** |
| **IEEE SB IIT** (ieee.iit.ac.lk) | Next.js | "Claim your spot" join form, contact form + map, project cards |
| IEEE SLTC (ieee.sltc.ac.lk) | Next.js | Registration page |

## 3. International references

| Site | Stack | Lesson |
|---|---|---|
| **The Harvard Crimson**: Multimedia | Custom (SvelteKit/Astro) | **"In Photos" photo essays** with staff credits. The gold standard for event coverage |
| **Columbia Spectator** | Custom | **Weekly "in photos" roundups**, plus videos, graphics, podcasts, newsletter |
| **ICTV** (Ithaca College TV) | WP + WpStream | **Video-first**: shows by series, a **Live page** with a schedule, VOD archive, Executive Staff, Awards |
| **YSTV** (York) ⚠ | Custom Go/TypeScript stack (GitHub, active) | Student-built streaming and graphics tooling, a model for Pahasara's dev crew |
| **NUSPS** (NUS Photographic Society) | WP 4.9 (old) | **Year-by-year archives and committee history** (49th–55th committees) |
| **Insight IIT Bombay** | WP + Elementor | Editorial categories, newsletters, search, regular posting |
| **The Fifth Estate** IIT Madras | WP | **Custom artwork per article**, which suits a unit with designers |
| ⚠ **LSTV / STOIC TV** | n/a | **Cautionary**: domains lapsed and were taken over or parked |

---

## 4. Synthesis

### (a) Baseline every site has
About / mission and crafts · Team / committee · News / posts · Social links (YouTube as the video archive) · Contact · Search · Responsive layout.

### (b) What would make Pahasara stand out
1. **Event Coverage Hub.** One page per event with hero, curated album, aftermovie embed, write-up and **crew credits**. Browsable by year and category.
2. **Year archives and committee history**, from about 2015 to today.
3. **Video section** with series/playlists and a **Live page** for streamed events.
4. **Coverage Request form with a status workflow.** This is the biggest local gap.
5. **Recruitment pipeline**: roles by craft, intake open/closed state, an application form.
6. **Member portfolios**: credits roll up into each member's profile, so the site works as a CV.
7. **Design showcase** (posters, campaign artwork).
8. **Stat counters and social proof**: events covered, photos published, followers.
9. **Native trilingual content** (English / සිංහල / தமிழ்). Nobody else does this properly.
10. **Dark-first gallery theme.** It suits photos, and Pahasara's brand is already dark and gold.
11. **Server-rendered pages with per-event Open Graph images**, so Facebook/WhatsApp link previews look great. Avoid the client-only SPA trap.
12. **Press kit**: logo, colours, photo usage and credit policy.
13. **Live Event Hub** (Pahasara already built the Freshers' Meet scores app). No peer has this.

### (c) Weaknesses to avoid
- **Stale content.** Show "last updated" dates and assign a content owner each committee year.
- **Identity buried in a parent CMS.**
- **Work living only on Facebook.**
- **Broken links / 404s.** Run a link checker in CI.
- **Outdated WordPress and heavy page builders.** These bring security risk and slow galleries.
- **Full-resolution image dumps.** Use an image CDN with AVIF/WebP, lazy-loading and a lightbox.
- **Losing the domain or hosting.** Keep it under UCSC with a documented handover.
- **Uptime and bot-blocking problems** that break link previews.
