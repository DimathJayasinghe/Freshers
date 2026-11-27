/**
 * Seeds a fresh database with real Pahasara content. Safe to run more than once:
 * existing records (matched by slug / name / filename) are reused, not duplicated.
 *
 *   npm run db:up      # start Postgres
 *   npm run seed       # this script
 *
 * Photos are read from ../docs/assets-from-intro-deck (override with SEED_ASSETS_DIR).
 */
import config from '@payload-config'
import crypto from 'crypto'
import fs from 'fs'
import path from 'path'
import { getPayload } from 'payload'

import { slugify } from '../hooks/slug'
import { ALT_TEXT, ALUMNI, AVENUES, CATEGORIES, EVENTS, EXECUTIVE, HEADS, HERO_SLIDES, rich } from './data'

const payload = await getPayload({ config })
const log = (msg: string) => payload.logger.info(`[seed] ${msg}`)

const assetsDir = path.resolve(process.env.SEED_ASSETS_DIR || path.join(process.cwd(), '..', 'docs', 'assets-from-intro-deck'))
const hasAssets = fs.existsSync(assetsDir)
if (!hasAssets) log(`No assets folder at ${assetsDir}. Continuing without photos.`)

// ---- Media ------------------------------------------------------------------
const mediaCache = new Map<string, number>()
async function media(file: string, alt?: string): Promise<number | undefined> {
  if (mediaCache.has(file)) return mediaCache.get(file)
  const filePath = path.join(assetsDir, file)
  if (!hasAssets || !fs.existsSync(filePath)) return undefined
  const existing = await payload.find({ collection: 'media', where: { filename: { equals: file } }, limit: 1, depth: 0 })
  const id =
    existing.docs[0]?.id ??
    (await payload.create({ collection: 'media', data: { alt: alt ?? ALT_TEXT[file] ?? file }, filePath })).id
  mediaCache.set(file, id)
  return id
}

// ---- Categories ----------------------------------------------------------------
const categoryIds = new Map<string, number>()
for (const [i, name] of CATEGORIES.entries()) {
  const slug = slugify(name)
  const found = await payload.find({ collection: 'categories', where: { slug: { equals: slug } }, limit: 1, depth: 0 })
  const id = found.docs[0]?.id ?? (await payload.create({ collection: 'categories', data: { name, slug, order: i + 1 } })).id
  categoryIds.set(name, id)
}
log(`${categoryIds.size} categories`)

// ---- Avenues -------------------------------------------------------------------
const avenueIds = new Map<string, number>()
for (const [i, a] of AVENUES.entries()) {
  const found = await payload.find({ collection: 'avenues', where: { slug: { equals: a.slug } }, limit: 1, depth: 0 })
  if (found.docs[0]) {
    avenueIds.set(a.slug, found.docs[0].id)
    continue
  }
  const doc = await payload.create({
    collection: 'avenues',
    data: {
      name: a.name,
      slug: a.slug,
      order: i + 1,
      icon: a.icon as 'news',
      status: 'active',
      tagline: a.tagline,
      oneLiner: a.oneLiner,
      about: rich(...a.about),
      activities: a.activities.map(([title, body]) => ({ title, body })),
      skills: a.skills.map((skill) => ({ skill })),
      heroImage: await media(a.hero),
      service: a.service,
    },
  })
  avenueIds.set(a.slug, doc.id)
}
log(`${avenueIds.size} avenues`)

// ---- Members ---------------------------------------------------------------------
const memberIds = new Map<string, number>()
async function member(name: string, photo: string, extra: { avenues?: number[]; status?: 'current' | 'alumni' } = {}) {
  const slug = slugify(name)
  const found = await payload.find({ collection: 'members', where: { slug: { equals: slug } }, limit: 1, depth: 0 })
  const id =
    found.docs[0]?.id ??
    (
      await payload.create({
        collection: 'members',
        data: { name, slug, photo: await media(photo, `Portrait of ${name}`), publicProfile: true, ...extra },
      })
    ).id
  memberIds.set(name, id)
  return id
}
for (const e of EXECUTIVE) await member(e.name, e.photo)
for (const h of HEADS) await member(h.name, h.photo, { avenues: [avenueIds.get(h.avenue)!] })
for (const a of ALUMNI) await member(a.name, a.photo, { status: 'alumni' })
log(`${memberIds.size} members`)

// ---- Term & appointments --------------------------------------------------------
const termFound = await payload.find({ collection: 'terms', where: { slug: { equals: '2026-27' } }, limit: 1, depth: 0 })
const termId =
  termFound.docs[0]?.id ??
  (await payload.create({ collection: 'terms', data: { label: '2026/27', slug: '2026-27', startDate: '2026-07-27', isCurrent: true } })).id

const existingAppts = await payload.find({ collection: 'appointments', where: { term: { equals: termId } }, limit: 1, depth: 0 })
if (!existingAppts.totalDocs) {
  for (const [i, e] of EXECUTIVE.entries()) {
    await payload.create({
      collection: 'appointments',
      data: { term: termId, member: memberIds.get(e.name)!, group: 'executive', title: e.title, order: i + 1 },
    })
  }
  for (const [i, h] of HEADS.entries()) {
    await payload.create({
      collection: 'appointments',
      data: {
        term: termId,
        member: memberIds.get(h.name)!,
        group: 'avenueHead',
        title: 'Avenue Head',
        avenue: avenueIds.get(h.avenue)!,
        order: i + 1,
      },
    })
  }
}
log('term 2026/27 with executive committee and avenue heads')

// ---- Events ------------------------------------------------------------------------
const eventIds = new Map<string, number>()
for (const e of EVENTS) {
  const slug = slugify(e.title)
  const found = await payload.find({ collection: 'events', where: { slug: { equals: slug } }, limit: 1, depth: 0, draft: true })
  if (found.docs[0]) {
    eventIds.set(e.title, found.docs[0].id)
    continue
  }
  const cover = await media(e.photo)
  if (!cover) continue
  const gallery = [cover, ...(await Promise.all((e.gallery ?? []).map((g) => media(g))))].filter((g): g is number => Boolean(g))
  const doc = await payload.create({
    collection: 'events',
    data: {
      title: e.title,
      slug,
      date: e.date,
      venue: e.venue,
      summary: e.summary,
      cover,
      gallery,
      category: categoryIds.get(e.category),
      avenues: (e.avenues ?? []).map((s) => avenueIds.get(s)!).filter(Boolean),
      _status: 'published',
    },
  })
  eventIds.set(e.title, doc.id)
}
log(`${eventIds.size} events`)

// ---- Superadmin ----------------------------------------------------------------------
const adminEmail = process.env.SEED_SUPERADMIN_EMAIL?.trim().toLowerCase()
if (adminEmail) {
  const found = await payload.find({ collection: 'users', where: { email: { equals: adminEmail } }, limit: 1, depth: 0 })
  if (!found.docs[0]) {
    const name = process.env.SEED_SUPERADMIN_NAME?.trim() || 'Superadmin'
    const password = process.env.SEED_SUPERADMIN_PASSWORD || crypto.randomBytes(12).toString('base64url')
    await payload.create({
      collection: 'users',
      data: {
        email: adminEmail,
        password,
        name,
        role: 'superadmin',
        active: true,
        member: memberIds.get(name),
        avenues: [],
        _verified: true,
      },
      disableVerificationEmail: true,
    })
    log(`superadmin created: ${adminEmail}`)
    if (!process.env.SEED_SUPERADMIN_PASSWORD) {
      log(`one-time password: ${password}   <- sign in at /admin and change it now`)
    }
  } else {
    log(`superadmin already exists: ${adminEmail}`)
  }
} else {
  log('SEED_SUPERADMIN_EMAIL not set: skipped creating the superadmin')
}

// ---- Welcome post --------------------------------------------------------------------
const postSlug = 'welcome-to-the-new-pahasara-website'
const postFound = await payload.find({ collection: 'posts', where: { slug: { equals: postSlug } }, limit: 1, depth: 0, draft: true })
const author = memberIds.get('Induwara Uthsara')
if (!postFound.docs[0] && author) {
  await payload.create({
    collection: 'posts',
    data: {
      title: 'Welcome to the new Pahasara website',
      slug: postSlug,
      excerpt: 'One home for our coverage, our nine avenues, our team and our stories.',
      avenue: avenueIds.get('web')!,
      authors: [author],
      cover: await media('e-freshers-closing.jpg'),
      content: rich(
        'For years, Pahasara lived on Facebook, Instagram and YouTube. Now we have a home of our own: every event we cover gets its own page, every avenue has its own page, and every member can write for this blog.',
        'Members write posts in the CMS and submit them for review. An avenue head approves and publishes them.',
      ),
      workflowStatus: 'published',
      publishedAt: new Date().toISOString(),
      _status: 'published',
    },
  })
  log('welcome post')
}

// ---- Site settings: hero slideshow ----------------------------------------------------
const slides = (
  await Promise.all(
    HERO_SLIDES.map(async (s) => {
      const image = await media(s.photo)
      return image ? { image, caption: s.event, event: eventIds.get(s.event) } : null
    }),
  )
).filter((s): s is NonNullable<typeof s> => s !== null)

if (slides.length) {
  await payload.updateGlobal({
    slug: 'site-settings',
    data: { heroSlides: slides, heroIntervalSeconds: 6, intake: { open: false } },
  })
  log(`${slides.length} hero slides`)
}

log('done ✔')
process.exit(0)
