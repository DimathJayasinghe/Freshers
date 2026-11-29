# Pahasara – UCSC Media: Research Findings

_Research date: 27 November 2026. Sources are public pages only. Facebook, Instagram and X show login walls after the first screen, so post-level detail comes mostly from Instagram post metadata._

---

## 1. Who Pahasara is

| | |
|---|---|
| **Name** | **පැහැසර – Pahasara** · "Pahasara \| UCSC Media" · historically "Pahasara UCSC Students' Group" / "Pahasara – Students' Blog of UCSC" |
| **What it is** | The official **media unit of the University of Colombo School of Computing (UCSC)**, an internal student organisation |
| **Official description (LinkedIn)** | "An internal organization at University of Colombo School of Computing, which engage in media coverage for the events, and provides a platform to UCSC students for creative content writing, graphics designing, photography and videography." |
| **Crafts** | Photography · Videography / editing · Graphic design · Content writing (Sinhala, Tamil and English) · Event live coverage · Web (live event microsites) |
| **Address** | UCSC Building Complex, 35 Reid Avenue, Colombo 07, Sri Lanka |
| **Contact** | pahasara@ucsc.cmb.ac.lk · 074 322 4118 |
| **Leadership roles seen publicly** | President, Vice President, Head of Human Resources, plus a committee and "crew". Elected at an **Annual General Meeting** (AGMs streamed on YouTube). |
| **Recruitment cycle** | Yearly intake. **2026/27 Introductory Session: Thu 26 Nov 2026, 5:00 PM** (venue was posted as S104, then S202 on the day). Campaign tagline: _"become part of a family where creativity is shared, ideas are welcomed, and every voice matters 💛"_ |
| **Hashtags** | `#Pahasara` `#UCSC` `#UCSCMedia` `#PahasaraUCSC` |

### Events and content they cover
- **ICTer International Conference** (UCSC's flagship conference). Covered ICTer 2023, and the **26th ICTer 2026** pre-conference workshop "Build the Business Brain" with Salesforce.
- **රීඩ් හැන්දෑව (Reid Handawa)**: UCSC's musical evening. Full song-by-song video series for 2024, and an album in 2018.
- **Freshers' welcomes and batch events**: Abhidaara (Freshers' Welcome 2017), Excipio 20/21 (welcome of the 19th batch), UCSC Padura 2019, and batch songs. The **15th batch official song is their most-viewed video (~87K views)**.
- **UoC Freshers' Meet 2025** (university sports meet). Pahasara built and ran the **live scores / leaderboard website** for it.
- Club events across UCSC: ISACA **iHack** (Pahasara was the _digital media partner_), WiCSaT 2022, IEEE / ISACA / WiE events, and blood donation (Paramitha).
- **Cultural and festival greetings**: Poya days (Sinhala and English), Deepavali, and others. These are posted with a warm, respectful tone.
- Photo credits on posts follow the format **"Captured by: … / Edited by: … / ©️ Pahasara UCSC Media 2026"**.

---

## 2. Channel audit

| Channel | Handle / URL | Audience | Activity | Notes |
|---|---|---|---|---|
| **Facebook** (main channel) | [facebook.com/PahasaraUCSC](https://www.facebook.com/PahasaraUCSC/) | **17K followers**, 98% recommend (75 reviews) | Active (posted 26 Nov 2026) | Page category "Media". Bio: "පැහැසර - Pahasara · UCSC Media Unit". Links to pahasara.ucsc.cmb.ac.lk |
| **Instagram** | [@ucscmedia](https://www.instagram.com/ucscmedia/) | 777 followers, 271 posts | Very active (about one post a day in Nov 2026) | Bio: "The Media Unit of University of Colombo School of Computing". Highlights: _රීඩ් හැන්දෑව_, _ICTer 2023_, _Albums_. Also on Threads (@ucscmedia) |
| **YouTube** | [@pahasaraucsc](https://www.youtube.com/@pahasaraucsc) | 1.43K subscribers, 80 videos | **Dormant**: last upload about 2 years ago (Reid Handawa 2024) | Strong archive: AGMs, Freshers' welcomes, Padura, Reid Handawa, batch songs |
| **LinkedIn** | [company/ucscmedia](https://www.linkedin.com/company/ucscmedia) (alias `pahasara-ucsc`) | 460 followers, 25 linked members | Low | Industry: "Broadcast Media Production and Distribution". Website field still points to the old blog |
| **X / Twitter** | [@pahasaraucsc](https://twitter.com/pahasaraucsc) | n/a | Not checked (login wall) | Linked from the current website footer |
| **Legacy blog** | [ucsc.cmb.ac.lk/students/blog](https://ucsc.cmb.ac.lk/students/blog/) | n/a | **Abandoned since Dec 2019** | Details below |
| **Current domain** | [pahasara.ucsc.cmb.ac.lk](https://pahasara.ucsc.cmb.ac.lk) | n/a | Live | Currently serves the **UoC Freshers' Meet 2025** scores app, not a Pahasara homepage |
| **Other domain** | `pahasara.ucsc.lk` | n/a | **Did not load** during research | Linked from the Freshers' Meet footer |

**Takeaway:** Facebook is the audience (17K). Instagram is where the design work shows. YouTube holds the video archive but has gone quiet. **There is no real official website today**: the domain hosts a one-off sports app, and the old blog has been frozen since 2019. The new site has a clear job: become the single home that ties these channels together and keeps the archive.

---

## 3. Legacy blog: what it had (useful precedent)

- **Stack:** WordPress 5.4.2, `bresponzive_pro` theme, light layout with a red script logotype ("Pahasara – Students' Blog of UCSC").
- **Navigation:** Home · Clubs & Societies (IEEE, ISACA, WiE, Firefox Club, Apache, Linux UG, Exploration Club) · Competitions (Imagine Cup, IEEEXtreme, NBQSA, GSoC…) · Albums · Achievements · News & Events · Links (UCSC, ICTer, BIT, SCoRe Lab, Theekshana…) · About Us → Committee, Crew · **Reservation Form**.
- **Content:** about 57 pages of posts (2015–2019) in **Sinhala, Tamil and English**. Categories include IT, Science & Tech, Tutorials, Short Stories, Travel, Photography, කවි සිතුවිලි (poetry), දැනුම පොත (knowledge).
- **Reservation Form** = an embedded Google Form for **requesting media coverage**. This is a core workflow the new site should own properly.
- **Problems:** the About page is empty, the Crew page shows a raw broken shortcode, the Google+ / RSS icons are dead, the newsletter is a dead end, and there have been no posts since 2019.

## 4. Current domain: Freshers' Meet 2025 app

- **Stack:** client-side React SPA built with **Vite** (`/assets/index-<hash>.js`), using hash routing (`/#/sports`).
- **Pages:** Home · Sports · Lineup · Results · Leaderboard. Shows live points by faculty (Men's / Women's / Total), today's matches and the full schedule.
- **Look:** dark background with University of Colombo maroon/red and gold, and the Pahasara logo badge in the corner.
- **Lesson:** Pahasara already builds **live event microsites**. The new site should turn this into a reusable **"Live Event Hub"** module, so each meet or conference doesn't take over the root domain.

---

## 5. Visual identity (extracted)

Colours were sampled pixel by pixel from the logo and Facebook/Instagram post images (Nov 2026 campaign).

### Logo
A **bright yellow disc** with a faint swirl/filigree texture. The centre has the Sinhala letter mark **"පැ"** in deep **red with a dark maroon outline**, with **"පැ · හැ · සර"** set small underneath.

### Sampled colours

| Role | Sampled value(s) | Where |
|---|---|---|
| **Pahasara Yellow** | `#E7D402` – `#E9E802` (avg `#E7DB05`) | Logo disc (FB + IG) |
| **Logo Red** | `#AC2803` (anti-aliased avg), `#8D1506` | "පැ" glyph |
| **Maroon outline** | `#490C00` | Glyph stroke/shadow |
| **Campaign gold** | `#C7C60F`, `#CCC820`, `#C0BB03` | Highlights on the 2026/27 countdown posts |
| **Olive gradient** | `#8C8E09` → `#6F6F03` → `#4E4F02` → `#313101` → `#0D0C01` | Post backgrounds (black → olive → yellow) |
| **Near-black** | `#060606`, `#11110E` | Facebook cover, video frames |
| **Warm off-white** | `#EDEAE6`, `#F5F5F7` | Clock faces, festive posts |
| **Festive amber** | `#FBB22B` | Poya / Deepavali posts |

### Design language seen on social
- **Dark-first**: black and deep olive backgrounds, glowing yellow-gold gradients, gold bar/ingot props.
- **Typography**: heavy **condensed uppercase sans** headlines ("TODAY IS THE DAY", "2 DAYS TO GO") in a Bebas/Anton style, with a small centred logo lockup at the top.
- **Formats**: countdown series (3 → 2 → 1 → Today), event reels, photo albums with credits, and festive greeting cards (light background, line illustration, Sinhala and English text).
- **Facebook cover**: grayscale photo of the UCSC building with **#PAHASARAUCSC** in yellow and social icons.
- **Voice**: warm and inclusive ("family", 💛), trilingual, celebratory, with credits always given to the crew.

---

## 6. From the Freshers Intro 2026 deck (provided by the club, 27 Nov 2026)

- **Executive committee:** President Sahan Gajanayake · Vice President Nimsara Bogahawatta · Secretary Jude Hewagamage · Treasurer Gayan Madusanka.
- **The 9 avenues and their heads:**

  | Avenue | Head |
  |---|---|
  | News and Content | Sukitha Bovithanthri |
  | Photography | Venuk Ransika |
  | Designing | Sasiru Hesara |
  | Post Production | Yasith Prabath |
  | Marketing | Sashik Thivanka |
  | Web | Induwara Uthsara |
  | Announcing | Dinara Wickrama |
  | Events | Sandamina De Silva |
  | Videography | Yasiru Lakintha |

  The deck groups the heads in threes:
  - "Digital strategists & executioners": Marketing, Events, Web
  - "Crafting words & graphic narratives": Design, Announcing, Content
  - "From lens to visuals, the visual storytellers": Videography, Photography, Post Production
- **Former president:** Safran Zahim (guest speaker).
- **Coverage categories in the deck:** Freshers · UCSC Events · Club Events · Sports · Stage Events · Live Broadcast · Milestones (convocations, batch photos).
- **Deck style:**
  - Near-black `#0E0E0E` with spotlight cones from the top.
  - **Cream `#EBDBC3`** condensed display type, with outline-text variants.
  - Person photos sit on cream rounded cards, with a name in caps and a small dark tag `#5C564E` for the role.
  - Footer bar: UCSC logo · #PAHASARAUCSC · Pahasara lockup.
- **Official logo lockup:** a yellow rounded-square "පැ" mark plus the yellow Sinhala wordmark "පැහැසර" and "UCSC MEDIA".

---

## Sources
- Facebook: https://www.facebook.com/PahasaraUCSC/
- Instagram: https://www.instagram.com/ucscmedia/ (posts DgMfQqgJkyj, Df_KTU_w7kb, DfKYkryjVH1, DfePerGJqf4, DgGCkw4TK4f)
- YouTube: https://www.youtube.com/@pahasaraucsc/videos
- LinkedIn: https://www.linkedin.com/company/ucscmedia
- Legacy blog: https://ucsc.cmb.ac.lk/students/blog/ (+ /about-us/, /about-us/crew/, /reservation-form/)
- Current site: https://pahasara.ucsc.cmb.ac.lk/
- Kottu (iHack, "digital media partner UCSC Pahasara"): https://kottu.org/blog/12282/popular/1
