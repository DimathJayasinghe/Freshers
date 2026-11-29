import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'

import { AvenueIcon } from '@/components/AvenueIcon'
import { asDoc, formatDate, getPayloadClient, image } from '@/lib/payload'

type Props = { params: Promise<{ slug: string }> }

async function load(slug: string) {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({ collection: 'avenues', where: { slug: { equals: slug } }, depth: 1, limit: 1 })
  return { payload, avenue: docs[0] }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { avenue } = await load((await params).slug)
  return avenue ? { title: avenue.name, description: avenue.oneLiner ?? undefined } : {}
}

export default async function AvenuePage({ params }: Props) {
  const { slug } = await params
  const { payload, avenue } = await load(slug)
  if (!avenue) notFound()

  const [all, terms, appointments, posts, tagged, latest] = await Promise.all([
    payload.find({ collection: 'avenues', where: { status: { equals: 'active' } }, sort: 'order', depth: 0, limit: 50 }),
    payload.find({ collection: 'terms', sort: '-startDate', depth: 0, limit: 50 }),
    payload.find({ collection: 'appointments', where: { avenue: { equals: avenue.id } }, depth: 2, limit: 100 }),
    payload.find({
      collection: 'posts',
      where: { and: [{ avenue: { equals: avenue.id } }, { _status: { equals: 'published' } }] },
      sort: '-publishedAt',
      depth: 1,
      limit: 3,
    }),
    payload.find({
      collection: 'events',
      where: { and: [{ avenues: { in: [avenue.id] } }, { _status: { equals: 'published' } }] },
      sort: '-date',
      depth: 1,
      limit: 6,
    }),
    payload.find({ collection: 'events', where: { _status: { equals: 'published' } }, sort: '-date', depth: 1, limit: 6 }),
  ])

  const index = all.docs.findIndex((a) => a.id === avenue.id)
  const number = String(index + 1).padStart(2, '0')
  const prev = all.docs[(index - 1 + all.docs.length) % all.docs.length]
  const next = all.docs[(index + 1) % all.docs.length]
  const currentTerm = terms.docs.find((t) => t.isCurrent) ?? terms.docs[0]
  const termOrder = new Map(terms.docs.map((t, i) => [t.id, i]))
  const heads = appointments.docs
    .map((a) => ({ a, term: asDoc(a.term), member: asDoc(a.member) }))
    .filter((x) => x.term && x.member)
    .sort((x, y) => (termOrder.get(x.term!.id) ?? 99) - (termOrder.get(y.term!.id) ?? 99))
  const currentHead = heads.find((h) => h.term!.id === currentTerm?.id)
  const pastHeads = heads.filter((h) => h.term!.id !== currentTerm?.id)
  const work = tagged.docs.length ? tagged.docs : latest.docs
  const hero = image(avenue.heroImage, 'hero')
  const headPhoto = currentHead ? image(currentHead.member!.photo, 'card') : null

  return (
    <>
      <section className="bg-[radial-gradient(ellipse_70%_90%_at_90%_100%,rgb(140_142_9/0.45),transparent_60%)]">
        <div className="container-px flex flex-col gap-10 pb-20 pt-6">
          <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-px-muted">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/#avenues">Avenues</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-px-paper">
              {avenue.name}
            </span>
          </nav>
          <div className="flex flex-wrap items-center gap-12">
            <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-5">
              <div className="flex items-center gap-4">
                <AvenueIcon icon={avenue.icon} size={64} />
                <span className="text-[13px] font-semibold tracking-[0.25em] text-px-yellow">
                  AVENUE {number} / {String(all.docs.length).padStart(2, '0')}
                </span>
              </div>
              <h1 className="font-display text-[clamp(52px,8vw,112px)] uppercase leading-[0.92]">{avenue.name}</h1>
              {avenue.tagline && (
                <p className="font-display text-[clamp(22px,2.4vw,30px)] uppercase text-px-yellow">{avenue.tagline}</p>
              )}
              {avenue.oneLiner && <p className="max-w-xl text-lg text-px-muted">{avenue.oneLiner}</p>}
              <div className="flex flex-wrap gap-3.5">
                <Link href="/#join" className="flex min-h-12 items-center rounded-full bg-px-yellow px-6 font-bold text-px-ink">
                  Join this avenue
                </Link>
                <Link href="#work" className="flex min-h-12 items-center rounded-full border-[1.5px] border-px-paper px-6 font-semibold">
                  See our work
                </Link>
              </div>
            </div>
            {hero && (
              <div className="relative aspect-[5/4] min-w-0 max-w-[540px] flex-[1_1_380px] overflow-hidden rounded-2xl">
                <Image src={hero.src} alt={hero.alt} fill sizes="540px" className="object-cover" priority />
              </div>
            )}
          </div>
        </div>
      </section>

      <nav aria-label="All avenues" className="border-y border-white/10">
        <div className="container-px flex flex-wrap gap-2 py-4">
          {all.docs.map((a, i) => (
            <Link
              key={a.id}
              href={`/avenues/${a.slug}`}
              aria-current={a.id === avenue.id ? 'page' : undefined}
              className="flex min-h-10 items-center rounded-full border border-white/15 px-4 text-sm font-semibold aria-[current=page]:border-px-yellow aria-[current=page]:bg-px-yellow aria-[current=page]:text-px-ink"
            >
              {String(i + 1).padStart(2, '0')} {a.name}
            </Link>
          ))}
        </div>
      </nav>

      {avenue.about && (
        <section className="container-px flex flex-wrap gap-x-16 gap-y-6 pt-20">
          <h2 className="flex-[1_1_300px] font-display text-[clamp(36px,4.5vw,56px)] leading-none">ABOUT THE AVENUE</h2>
          <div className="prose-invert min-w-0 flex-[999_1_560px] text-lg leading-relaxed [&_p+p]:mt-4">
            <RichText data={avenue.about} />
          </div>
        </section>
      )}

      {avenue.activities && avenue.activities.length > 0 && (
        <section className="container-px flex flex-col gap-7 pt-20">
          <h2 className="font-display text-[clamp(36px,4.5vw,56px)] leading-none">WHAT WE DO</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {avenue.activities.map((t, i) => (
              <li key={t.id ?? i} className="flex flex-col gap-2.5 rounded-2xl bg-px-surface p-6">
                <span className="font-display text-2xl text-px-yellow">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-lg font-bold">{t.title}</span>
                {t.body && <span className="text-[15px] text-px-muted">{t.body}</span>}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section id="work" className="container-px flex flex-col gap-7 pt-20">
        <h2 className="font-display text-[clamp(36px,4.5vw,56px)] leading-none">FEATURED WORK</h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {work.map((e) => {
            const cover = image(e.cover, 'card')
            return (
              <li key={e.id}>
                <Link href={`/coverage/${e.slug}`} className="group flex flex-col gap-2.5">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-px-surface">
                    {cover && <Image src={cover.src} alt={cover.alt} fill sizes="400px" className="object-cover transition-transform group-hover:scale-105" />}
                  </div>
                  <span className="font-bold group-hover:text-px-yellow">{e.title}</span>
                  <span className="text-[13px] text-px-muted">
                    {formatDate(e.date)}
                    {e.venue ? ` · ${e.venue}` : ''}
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="container-px flex flex-wrap gap-6 pt-20">
        {avenue.skills && avenue.skills.length > 0 && (
          <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-4 rounded-3xl bg-px-surface p-8">
            <h2 className="font-display text-4xl leading-none">SKILLS YOU&apos;LL BUILD</h2>
            <ul className="flex flex-wrap gap-2.5">
              {avenue.skills.map((s, i) => (
                <li key={s.id ?? i} className="rounded-full border border-white/15 px-4 py-2 text-[15px]">
                  {s.skill}
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-5 rounded-3xl bg-px-surface p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-4xl leading-none">THE TEAM{currentTerm ? ` · ${currentTerm.label}` : ''}</h2>
            <Link href="/team" className="text-sm font-semibold text-px-yellow">
              Full team →
            </Link>
          </div>
          {currentHead ? (
            <div className="flex items-center gap-5">
              <span className="relative size-28 shrink-0 overflow-hidden rounded-3xl bg-px-cream">
                {headPhoto && <Image src={headPhoto.src} alt={currentHead.member!.name} fill sizes="112px" className="object-cover object-top" />}
              </span>
              <span className="flex flex-col gap-1.5">
                <span className="font-display text-3xl uppercase leading-tight">{currentHead.member!.name}</span>
                <span className="self-start bg-px-taupe px-2.5 py-0.5 font-display text-sm uppercase text-px-black">
                  Avenue head
                </span>
              </span>
            </div>
          ) : (
            <p className="text-px-muted">The avenue head for this term will appear here.</p>
          )}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-4 text-sm text-px-muted">
            <span className="text-xs font-bold tracking-[0.2em]">PAST HEADS</span>
            {pastHeads.length ? (
              pastHeads.map((h) => (
                <span key={h.a.id}>
                  {h.term!.label} · <span className="text-px-paper">{h.member!.name}</span>
                </span>
              ))
            ) : (
              <span>Not recorded yet</span>
            )}
          </div>
        </div>
      </section>

      {posts.docs.length > 0 && (
        <section className="container-px flex flex-col gap-7 pt-20">
          <h2 className="font-display text-[clamp(36px,4.5vw,56px)] leading-none">FROM THE BLOG</h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.docs.map((p) => {
              const cover = image(p.cover, 'card')
              return (
                <li key={p.id}>
                  <Link href={`/blog/${p.slug}`} className="flex flex-col gap-3 rounded-2xl border border-white/10 p-3.5 pb-5 hover:border-px-yellow/50">
                    <div className="relative aspect-video overflow-hidden rounded-xl bg-px-surface">
                      {cover && <Image src={cover.src} alt={cover.alt} fill sizes="400px" className="object-cover" />}
                    </div>
                    <span className="text-lg font-bold leading-snug">{p.title}</span>
                    <span className="text-sm text-px-muted">{formatDate(p.publishedAt)}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </section>
      )}

      <section className="bg-brand-gradient mt-20">
        <div className="container-px flex flex-wrap items-center gap-8 py-20">
          <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-4">
            <h2 className="font-display text-[clamp(44px,6vw,84px)] uppercase leading-[0.95]">Join {avenue.name}.</h2>
            <p className="max-w-lg text-lg text-[#d9d6cc]">
              Choose {avenue.name} as one of your avenues when you apply to Pahasara. No experience needed.
            </p>
          </div>
          {avenue.service?.title && (
            <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-3.5 rounded-3xl border border-px-yellow/35 bg-px-ink/90 p-7">
              <span className="font-display text-2xl uppercase">{avenue.service.title}</span>
              {avenue.service.body && <span className="text-px-muted">{avenue.service.body}</span>}
              <a
                href="mailto:pahasara@ucsc.cmb.ac.lk?subject=Coverage%20request"
                className="self-start rounded-full border-[1.5px] border-px-yellow px-5 py-2.5 font-bold text-px-yellow"
              >
                {avenue.service.ctaLabel || 'Request coverage'}
              </a>
            </div>
          )}
        </div>
      </section>

      {all.docs.length > 1 && (
        <nav aria-label="Previous and next avenue" className="container-px flex flex-wrap justify-between gap-4 py-8">
          <Link href={`/avenues/${prev.slug}`} className="flex flex-col gap-1">
            <span className="text-sm text-px-muted">← Previous avenue</span>
            <span className="font-display text-3xl uppercase">{prev.name}</span>
          </Link>
          <Link href={`/avenues/${next.slug}`} className="flex flex-col items-end gap-1">
            <span className="text-sm text-px-muted">Next avenue →</span>
            <span className="font-display text-3xl uppercase">{next.name}</span>
          </Link>
        </nav>
      )}
    </>
  )
}
