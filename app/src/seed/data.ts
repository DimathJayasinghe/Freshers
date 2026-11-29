/**
 * Seed data from the Freshers Intro 2026 deck and docs/03-website-plan.md.
 * Avenue descriptions are drafts for each avenue head to rewrite in the CMS.
 * Event dates marked "approx" should be checked and corrected in the CMS.
 */

export const rich = (...paragraphs: string[]) => ({
  root: {
    type: 'root',
    format: '' as const,
    indent: 0,
    version: 1,
    direction: 'ltr' as const,
    children: paragraphs.map((text) => ({
      type: 'paragraph',
      format: '' as const,
      indent: 0,
      version: 1,
      direction: 'ltr' as const,
      textFormat: 0,
      textStyle: '',
      children: [{ type: 'text', text, format: 0, detail: 0, mode: 'normal', style: '', version: 1 }],
    })),
  },
})

export const CATEGORIES = [
  'Freshers',
  'UCSC Events',
  'Club Events',
  'Sports',
  'Stage Events',
  'Live Broadcast',
  'Milestones',
]

export type AvenueSeed = {
  slug: string
  icon: string
  name: string
  tagline: string
  oneLiner: string
  about: string[]
  activities: [string, string][]
  skills: string[]
  hero: string
  service: { title: string; body: string; ctaLabel: string }
}

export const AVENUES: AvenueSeed[] = [
  {
    slug: 'news-and-content', icon: 'news', name: 'News & Content', tagline: 'The words behind every frame.',
    oneLiner: 'Event news, stories, captions and the blog, in English, සිංහල and தமிழ்.',
    about: [
      "News & Content is Pahasara's newsroom. The avenue turns every event we cover into something people can read: news reports, feature stories, interviews, captions and the copy behind our social posts.",
      'Writers work in English, Sinhala and Tamil, and the avenue looks after the Pahasara blog.',
    ],
    activities: [
      ['Event news & recaps', 'Timely reports and recaps for the events Pahasara covers.'],
      ['Features & interviews', 'Longer stories about the people, clubs and achievements of UCSC.'],
      ['Captions & social copy', 'The words that go with every album, reel and poster.'],
      ['The Pahasara blog', 'Editing and publishing posts from all nine avenues.'],
      ['Trilingual content', 'Writing and translating across English, සිංහල and தமிழ்.'],
      ['Editorial standards', 'Fact-checking and style rules for everything we publish.'],
    ],
    skills: ['News writing', 'Feature writing', 'Interviewing', 'Copy editing', 'Translation', 'SEO basics'],
    hero: 'e-icter26-day2.jpg',
    service: { title: 'Need a write-up for your event?', body: 'Ask for an article when you request coverage.', ctaLabel: 'Request coverage' },
  },
  {
    slug: 'photography', icon: 'photography', name: 'Photography', tagline: 'Every moment, framed.',
    oneLiner: 'Event coverage, portraits and curated albums.',
    about: [
      'Photography is the eye of Pahasara. Photographers cover lectures, ceremonies, cultural nights, sports meets and club events across UCSC, then work with Post Production to deliver curated albums.',
      'New members learn on the job alongside experienced shooters.',
    ],
    activities: [
      ['Event coverage', 'Ceremonies, conferences, cultural nights, sports and club events.'],
      ['Curated albums', 'The best frames from every event.'],
      ['Portraits & profiles', 'Committee, speaker and team photos for UCSC clubs.'],
      ['Quick-turn social', 'Fast selects during an event for same-day posts.'],
      ['Photo walks & practice', 'Sessions to build skills and try new techniques.'],
      ['The photo archive', "Keeping UCSC's event photography organised and findable."],
    ],
    skills: ['Composition', 'Low-light shooting', 'Event workflow', 'Portraiture', 'Visual storytelling', 'Gear handling'],
    hero: 'e-wrestling.jpg',
    service: { title: 'Need photographers for your event?', body: 'Tell us the date, venue and what you need at least 7 days ahead.', ctaLabel: 'Request coverage' },
  },
  {
    slug: 'designing', icon: 'designing', name: 'Designing', tagline: 'The look of every event.',
    oneLiner: 'Posters, countdowns, social creatives and the Pahasara look.',
    about: [
      'Designing creates the visual identity of Pahasara and the events it supports: announcement posters, countdown series, festive greetings, thumbnails and full event branding.',
      'Designers keep the Pahasara look consistent across Facebook, Instagram, YouTube and this website.',
    ],
    activities: [
      ['Event posters', 'Announcements and key visuals for UCSC events.'],
      ['Social creatives', 'Countdowns, carousels, story frames and reel covers.'],
      ['Festive & greeting cards', 'Poya, Deepavali and other celebrations, in three languages.'],
      ['Event branding', 'Logos, colours and templates for flagship events.'],
      ['Thumbnails & covers', 'YouTube thumbnails, album covers and blog artwork.'],
      ['Brand guardianship', 'Keeping the Pahasara identity consistent everywhere.'],
    ],
    skills: ['Layout', 'Typography', 'Colour', 'Branding', 'Illustration', 'Sinhala & Tamil type'],
    hero: 'e-awurudu-25.jpg',
    service: { title: 'Need artwork for your event?', body: 'Posters, social creatives or full event branding.', ctaLabel: 'Request design' },
  },
  {
    slug: 'post-production', icon: 'postproduction', name: 'Post Production', tagline: 'Where raw footage becomes the story.',
    oneLiner: 'Photo and video editing, colour grading, sound and motion.',
    about: [
      'Post Production turns raw photos and footage into finished work. Editors cull and retouch albums, cut aftermovies and highlight reels, grade colour, mix sound and add motion graphics.',
      'The avenue sets the consistent Pahasara finish on everything we release.',
    ],
    activities: [
      ['Photo culling & retouching', 'Selecting and finishing the best frames for each album.'],
      ['Aftermovies & highlights', 'Cutting the story of an event into a few minutes.'],
      ['Colour grading', 'A consistent, cinematic Pahasara look.'],
      ['Sound & music', 'Clean audio, mixing and licensed music.'],
      ['Motion graphics & titles', 'Animated titles, lower thirds and intros.'],
      ['Delivery & archiving', 'Exports for every platform and an organised source archive.'],
    ],
    skills: ['Editing rhythm', 'Colour grading', 'Retouching', 'Audio mixing', 'Motion design', 'File management'],
    hero: 'e-reid-handawa-25.jpg',
    service: { title: 'Need an aftermovie?', body: 'Request videography and post production together, at least 14 days ahead.', ctaLabel: 'Request coverage' },
  },
  {
    slug: 'marketing', icon: 'marketing', name: 'Marketing', tagline: 'Getting the work seen.',
    oneLiner: 'Social media, campaigns, media partnerships and reach.',
    about: [
      "Marketing makes sure Pahasara's work reaches people. The avenue runs the social media calendar, plans campaigns like the recruitment countdown, and builds media partnerships with clubs and sponsors.",
    ],
    activities: [
      ['Social media', 'Planning and scheduling posts across every Pahasara channel.'],
      ['Campaigns', 'Recruitment drives, event countdowns and launches.'],
      ['Media partnerships', 'Partnering with clubs, events and sponsors.'],
      ['Audience insights', 'Reading analytics and sharing what works.'],
      ['Brand voice', 'Keeping our tone warm, inclusive and consistent.'],
      ['Promotion for clubs', 'Helping UCSC events reach the right people.'],
    ],
    skills: ['Content strategy', 'Copywriting', 'Analytics', 'Partnerships', 'Scheduling', 'Community management'],
    hero: 'e-champions-night.jpg',
    service: { title: 'Want Pahasara as your media partner?', body: 'We partner with UCSC clubs and events for coverage and promotion.', ctaLabel: 'Partner with us' },
  },
  {
    slug: 'web', icon: 'web', name: 'Web', tagline: 'Pahasara, online and live.',
    oneLiner: 'This website, live event hubs and the tools behind them.',
    about: [
      "Web builds and runs Pahasara's digital platforms: this website and its CMS, live event microsites like the UoC Freshers' Meet scores hub, and the tools other avenues use.",
    ],
    activities: [
      ['Website & CMS', 'Building and maintaining this site and its content system.'],
      ['Live event hubs', 'Scoreboards, schedules and leaderboards for live events.'],
      ['Internal tools', 'Coverage requests, crew schedules and member accounts.'],
      ['UI & UX design', 'Designing interfaces with the Designing avenue.'],
      ['Performance & accessibility', 'Fast, accessible pages on every phone.'],
      ['Docs & handover', 'Documented systems that survive every AGM.'],
    ],
    skills: ['Next.js & React', 'TypeScript', 'UI/UX', 'Databases', 'DevOps', 'Accessibility'],
    hero: 'e-freshers-closing.jpg',
    service: { title: 'Need a live hub for your event?', body: 'Live scores, schedules and leaderboards for sports meets and competitions.', ctaLabel: 'Talk to the Web team' },
  },
  {
    slug: 'announcing', icon: 'announcing', name: 'Announcing', tagline: 'The voice of Pahasara.',
    oneLiner: 'Compering, voice-overs, presenting and live commentary.',
    about: [
      'Announcing gives Pahasara its voice. Announcers compère events, present video segments, record voice-overs for reels and aftermovies, and commentate live at sports meets and streams.',
    ],
    activities: [
      ['Compering & MC', 'Hosting ceremonies, nights and competitions.'],
      ['Voice-overs', 'Narration for reels, aftermovies and promos.'],
      ['On-camera presenting', 'Presenting Pahasara video segments.'],
      ['Live commentary', 'Calling the action at sports meets and streams.'],
      ['Interviews', 'Talking to speakers, winners and organisers.'],
      ['Scripting & rehearsal', 'Preparing scripts and running practice sessions.'],
    ],
    skills: ['Public speaking', 'Voice control', 'Scripting', 'Interviewing', 'Improvisation', 'Trilingual delivery'],
    hero: 'e-padura-live.jpg',
    service: { title: 'Need a compère for your event?', body: 'Ask for an MC, presenter or commentator when you request coverage.', ctaLabel: 'Request an announcer' },
  },
  {
    slug: 'events', icon: 'events', name: 'Events', tagline: 'Behind every successful shoot.',
    oneLiner: "Pahasara's own events, crew planning and logistics.",
    about: [
      "Events organises Pahasara's own programmes, such as the introductory session, workshops and the AGM, and coordinates the logistics behind every coverage: schedules, crew assignments, equipment and on-site planning.",
    ],
    activities: [
      ['Pahasara events', 'Intro sessions, workshops, the AGM and team days.'],
      ['Coverage planning', 'Reviewing coverage requests and planning each shoot.'],
      ['Crew scheduling', 'Assigning the right people from each avenue.'],
      ['Equipment & logistics', 'Gear, venues, passes and transport.'],
      ['Workshops & training', 'Skill sessions run with the other avenues.'],
      ['Member engagement', 'Keeping the Pahasara family connected.'],
    ],
    skills: ['Planning', 'Coordination', 'Budgeting', 'Leadership', 'Communication', 'Problem solving'],
    hero: 'e-pahasara-agm.jpg',
    service: { title: 'Organising an event at UCSC?', body: 'The Events avenue reviews every coverage request and assigns a crew.', ctaLabel: 'Request coverage' },
  },
  {
    slug: 'videography', icon: 'videography', name: 'Videography', tagline: 'UCSC, in motion.',
    oneLiner: 'Filming events, live streams, reels and short films.',
    about: [
      'Videography captures UCSC in motion. Videographers film events from ceremonies and conferences to musical evenings like රීඩ් හැන්දෑව, run live streams, and shoot reels and short films.',
    ],
    activities: [
      ['Event filming', 'Single and multi-camera coverage of UCSC events.'],
      ['Live streaming', 'Streaming ceremonies, finals and AGMs.'],
      ['Reels & shorts', 'Vertical video for Instagram and Facebook.'],
      ['Aftermovie shooting', 'Capturing the moments that tell the story.'],
      ['Interviews & documentaries', 'Longer pieces about people and clubs.'],
      ['Full-length recordings', 'Complete recordings for the archive.'],
    ],
    skills: ['Camera operation', 'Framing & movement', 'Lighting', 'Audio capture', 'Multi-cam', 'Live production'],
    hero: 'e-stage-drama.jpg',
    service: { title: 'Need your event filmed?', body: 'Request videography at least 14 days ahead.', ctaLabel: 'Request coverage' },
  },
]

/** 2026/27 committee from the Freshers Intro 2026 deck. */
export const EXECUTIVE = [
  { name: 'Sahan Gajanayake', title: 'President', photo: 'p-sahan.png' },
  { name: 'Nimsara Bogahawatta', title: 'Vice President', photo: 'p-nimsara.png' },
  { name: 'Jude Hewagamage', title: 'Secretary', photo: 'p-jude.png' },
  { name: 'Gayan Madusanka', title: 'Treasurer', photo: 'p-gayan.png' },
]

export const HEADS = [
  { name: 'Sukitha Bovithanthri', avenue: 'news-and-content', photo: 'p-sukitha.png' },
  { name: 'Venuk Ransika', avenue: 'photography', photo: 'p-venuk.png' },
  { name: 'Sasiru Hesara', avenue: 'designing', photo: 'p-sasiru.png' },
  { name: 'Yasith Prabath', avenue: 'post-production', photo: 'p-yasith.png' },
  { name: 'Sashik Thivanka', avenue: 'marketing', photo: 'p-sashik.png' },
  { name: 'Induwara Uthsara', avenue: 'web', photo: 'p-induwara.png' },
  { name: 'Dinara Wickrama', avenue: 'announcing', photo: 'p-dinara.png' },
  { name: 'Sandamina De Silva', avenue: 'events', photo: 'p-sandamina.png' },
  { name: 'Yasiru Lakintha', avenue: 'videography', photo: 'p-yasiru.png' },
]

/** Former president (term to be confirmed, so no appointment is created). */
export const ALUMNI = [{ name: 'Safran Zahim', photo: 'p-safran.png' }]

export type EventSeed = {
  title: string
  date: string
  venue: string
  category: string
  photo: string
  avenues?: string[]
  gallery?: string[]
  summary: string
}

export const EVENTS: EventSeed[] = [
  { title: "Freshers' Championship · Closing Ceremony", date: '2026-01-12', venue: 'New Arts Theatre', category: 'Freshers', photo: 'e-freshers-closing.jpg', avenues: ['photography', 'web'], gallery: ['e-wrestling.jpg'], summary: "UCSC lifts the trophies at the inter-faculty Freshers' Championship." },
  { title: "Reid Handawa '25", date: '2026-01-30', venue: 'New Arts Theatre', category: 'Stage Events', photo: 'e-reid-handawa-25.jpg', avenues: ['videography', 'post-production', 'photography'], summary: "UCSC's musical night on Reid Avenue." },
  { title: 'ICTer 2026 · International Conference', date: '2026-11-01', venue: 'Cinnamon Life', category: 'UCSC Events', photo: 'e-icter26-day1.jpg', avenues: ['news-and-content', 'photography'], gallery: ['e-icter26-day2.jpg'], summary: 'Keynotes, sessions and the cultural show at the 26th ICTer (date approx).' },
  { title: "Freshers' Championship · Wrestling", date: '2025-12-20', venue: 'UOC Indoor Gymnasium', category: 'Sports', photo: 'e-wrestling.jpg', avenues: ['photography'], summary: 'Ringside at the UOC Indoor Gymnasium.' },
  { title: "Champions' Night '25", date: '2026-02-13', venue: 'UCFM Tower', category: 'Milestones', photo: 'e-champions-night.jpg', avenues: ['marketing'], summary: "Celebrating UCSC's sporting champions of the year." },
  { title: 'Battle of the Coders 2026', date: '2026-07-02', venue: 'UOC Grounds', category: 'Sports', photo: 'e-battle-of-coders.jpg', avenues: ['photography'], summary: 'The computing faculties face off on the cricket field.' },
  { title: 'UCSC Pirith Ceremony 2026', date: '2026-06-12', venue: 'UCSC premises', category: 'UCSC Events', photo: 'e-pirith-26.jpg', summary: 'A night of blessings and tradition at UCSC.' },
  { title: "Avenora '22", date: '2026-06-06', venue: 'UCSC', category: 'Stage Events', photo: 'e-avenora.jpg', avenues: ['videography'], summary: 'A night of music and dance on the UCSC stage.' },
  { title: 'Rotaract UCSC · 5th Installation Ceremony', date: '2026-06-01', venue: 'New Arts Theatre', category: 'Club Events', photo: 'e-rotaract-install.jpg', summary: 'The new Rotaract board takes office (date approx).' },
  { title: 'CSSL GenZ Chapter of UCSC · AGM 2026', date: '2026-06-09', venue: 'New Arts Theatre', category: 'Club Events', photo: 'e-cssl-genz-agm.jpg', summary: 'Annual general meeting of the CSSL GenZ Chapter.' },
  { title: 'ML Opsidian · UCSC IEEE Student Branch', date: '2026-07-15', venue: 'UCSC', category: 'Club Events', photo: 'e-ieee-ml-opsidian.jpg', summary: 'A machine-learning session by the IEEE Student Branch (date approx).' },
  { title: 'Pahasara UCSC Media · AGM 2025/26', date: '2026-07-27', venue: 'WSO2', category: 'Club Events', photo: 'e-pahasara-agm.jpg', avenues: ['events'], summary: "Pahasara's annual general meeting." },
  { title: 'පැදුර · Padura', date: '2026-03-01', venue: 'UCSC premises', category: 'Live Broadcast', photo: 'e-padura-live.jpg', avenues: ['announcing', 'videography'], summary: 'An open-air night of music, streamed live by Pahasara (date approx).' },
  { title: 'Awurudu 2025', date: '2025-05-16', venue: 'UOC Grounds', category: 'UCSC Events', photo: 'e-awurudu-25.jpg', avenues: ['designing'], summary: 'Sinhala and Tamil New Year celebrations at the UOC grounds.' },
  { title: 'UCSC Convocation', date: '2026-04-01', venue: '', category: 'Milestones', photo: 'e-convocation.jpg', summary: 'Graduates cross the stage (date and venue to confirm).' },
  { title: 'Stage drama · New Arts Theatre', date: '2026-01-27', venue: 'New Arts Theatre', category: 'Stage Events', photo: 'e-stage-drama.jpg', avenues: ['videography'], summary: 'A drama night at the New Arts Theatre (title to confirm).' },
]

/** Best landscape photos for the homepage hero slideshow (editable in Site settings). */
export const HERO_SLIDES = [
  { photo: 'e-freshers-closing.jpg', event: "Freshers' Championship · Closing Ceremony" },
  { photo: 'e-reid-handawa-25.jpg', event: "Reid Handawa '25" },
  { photo: 'e-icter26-day1.jpg', event: 'ICTer 2026 · International Conference' },
  { photo: 'e-champions-night.jpg', event: "Champions' Night '25" },
  { photo: 'e-stage-drama.jpg', event: 'Stage drama · New Arts Theatre' },
  { photo: 'e-avenora.jpg', event: "Avenora '22" },
]

export const ALT_TEXT: Record<string, string> = {
  'e-freshers-closing.jpg': "UCSC team celebrating with trophies at the Freshers' Championship closing ceremony",
  'e-reid-handawa-25.jpg': "Dancers performing on stage at Reid Handawa '25",
  'e-icter26-day1.jpg': 'Kandyan dancers performing at ICTer 2026',
  'e-icter26-day2.jpg': 'Delegates in conversation at ICTer 2026',
  'e-wrestling.jpg': "Wrestlers mid-throw at the Freshers' Championship",
  'e-champions-night.jpg': "UCSC sports champions with trophies at Champions' Night '25",
  'e-battle-of-coders.jpg': 'Cricket players huddling at Battle of the Coders 2026',
  'e-pirith-26.jpg': 'Traditional drummers and dancers at the UCSC Pirith Ceremony',
  'e-avenora.jpg': "Dancers on stage at Avenora '22",
  'e-rotaract-install.jpg': 'Rotaract UCSC board at the 5th Installation Ceremony',
  'e-cssl-genz-agm.jpg': 'A speaker at the CSSL GenZ Chapter AGM',
  'e-ieee-ml-opsidian.jpg': 'Participants at the IEEE Student Branch ML Opsidian session',
  'e-pahasara-agm.jpg': 'Pahasara members at the AGM 2025/26',
  'e-padura-live.jpg': 'Presenters on the Padura live broadcast set',
  'e-awurudu-25.jpg': 'Colourful Awurudu 2025 entrance arch at the UOC grounds',
  'e-convocation.jpg': 'A graduate crossing the stage at the UCSC convocation',
  'e-stage-drama.jpg': 'Two actors in costume during a stage drama at the New Arts Theatre',
}
