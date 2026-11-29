import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

import { AvenueIcon } from '@/components/AvenueIcon'
import { HeroSlideshow, type HeroSlide } from '@/components/HeroSlideshow'
import { asDoc, formatDate, getPayloadClient, image } from '@/lib/payload'

export default async function HomePage() {
  const payload = await getPayloadClient()
  const [settings, avenues, events] = await Promise.all([
    payload.findGlobal({ slug: 'site-settings', depth: 2 }),
    payload.find({ collection: 'avenues', where: { status: { equals: 'active' } }, sort: 'order', depth: 0, limit: 50 }),
    payload.find({ collection: 'events', where: { _status: { equals: 'published' } }, sort: '-date', depth: 1, limit: 6 }),
  ])

  const slides: HeroSlide[] = (settings.heroSlides ?? [])
    .map((s) => {
      const img = image(s.image, 'hero')
      if (!img) return null
      const event = asDoc(s.event)
      return { src: img.src, alt: img.alt, caption: s.caption ?? event?.title, href: event ? `/coverage/${event.slug}` : null }
    })
    .filter((s): s is NonNullable<typeof s> => s !== null)

  const h = settings.heroHeadline
  const intake = settings.intake
  const live = settings.liveStrip

  const headline = (
    <div className="flex max-w-3xl flex-col gap-5">
      <span className="text-[13px] font-semibold tracking-[0.25em] text-px-yellow">{h?.eyebrow ?? 'UCSC MEDIA UNIT'}</span>
      <h1 className="font-display text-[clamp(56px,9vw,128px)] uppercase leading-[0.92]">
        {h?.line1 ?? 'We capture'}
        <br />
        <span className="text-px-yellow">{h?.line2 ?? 'UCSC.'}</span>
      </h1>
      {h?.body && <p className="max-w-xl text-lg text-px-paper/85">{h.body}</p>}
      <div className="flex flex-wrap gap-3.5">
        <Link href="/coverage" className="flex min-h-12 items-center rounded-full bg-px-yellow px-6 font-bold text-px-ink hover:bg-px-gold">
          Explore coverage
        </Link>
        <Link href="#avenues" className="flex min-h-12 items-center rounded-full border-[1.5px] border-px-paper px-6 font-semibold hover:border-px-yellow hover:text-px-yellow">
          Our avenues
        </Link>
      </div>
    </div>
  )

  return (
    <>
      {slides.length > 0 ? (
        <HeroSlideshow slides={slides} intervalMs={(settings.heroIntervalSeconds ?? 6) * 1000}>
          {headline}
        </HeroSlideshow>
      ) : (
        <section className="bg-spotlights">
          <div className="container-px py-28">{headline}</div>
        </section>
      )}

      {live?.enabled && live.url && (
        <a href={live.url} className="block border-b border-white/10 bg-px-surface">
          <div className="container-px flex flex-wrap items-center gap-3.5 py-3">
            <span className="flex items-center gap-1.5 rounded-full bg-px-red px-2.5 py-1 text-xs font-bold tracking-widest text-white">
              <span className="size-1.5 rounded-full bg-white motion-safe:animate-pulse" /> LIVE
            </span>
            <span className="font-semibold">{live.label}</span>
            <span className="ml-auto font-semibold text-px-yellow">Open live hub →</span>
          </div>
        </a>
      )}

      {/* Avenues */}
      <section id="avenues" className="bg-px-surface">
        <div className="container-px flex flex-col gap-9 py-20 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div className="flex flex-col gap-2">
              <span className="text-[13px] font-semibold tracking-[0.25em] text-px-yellow">
                {avenues.totalDocs} AVENUES, ONE CREW
              </span>
              <h2 className="font-display text-[clamp(36px,5vw,60px)] leading-none">OUR AVENUES</h2>
            </div>
            <p className="max-w-lg text-px-muted">
              Each avenue has its own head, crew and craft. Together they cover every UCSC event, from the first
              poster to the final film.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {avenues.docs.map((a, i) => (
              <li key={a.id}>
                <Link
                  href={`/avenues/${a.slug}`}
                  className="group flex h-full min-h-56 flex-col gap-3 rounded-2xl border border-white/10 bg-px-ink p-6 hover:border-px-yellow/50"
                >
                  <span className="flex items-start justify-between">
                    <AvenueIcon icon={a.icon} size={48} />
                    <span className="font-display text-3xl text-px-muted">{String(i + 1).padStart(2, '0')}</span>
                  </span>
                  <h3 className="mt-1 text-[22px] font-bold">{a.name}</h3>
                  <p className="text-[15px] text-px-muted">{a.oneLiner}</p>
                  <span className="mt-auto text-[15px] font-semibold text-px-yellow">Explore {a.name} →</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Latest coverage */}
      <section className="container-px flex flex-col gap-8 py-20 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <span className="text-[13px] font-semibold tracking-[0.25em] text-px-yellow">FROM THE LENS</span>
            <h2 className="font-display text-[clamp(36px,5vw,60px)] leading-none">LATEST COVERAGE</h2>
          </div>
          <Link href="/coverage" className="font-semibold text-px-yellow">
            All coverage →
          </Link>
        </div>
        <ul className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {events.docs.map((e) => {
            const cover = image(e.cover, 'card')
            const category = asDoc(e.category)
            return (
              <li key={e.id}>
                <Link href={`/coverage/${e.slug}`} className="group flex flex-col gap-3.5">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-px-surface">
                    {cover && (
                      <Image
                        src={cover.src}
                        alt={cover.alt}
                        fill
                        sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                    {category && (
                      <span className="absolute left-3.5 top-3.5 rounded-full bg-px-ink/80 px-3 py-1 text-xs font-semibold tracking-wider text-px-yellow">
                        {category.name.toUpperCase()}
                      </span>
                    )}
                  </div>
                  <span className="text-[13px] text-px-muted">
                    {formatDate(e.date)}
                    {e.venue ? ` · ${e.venue}` : ''}
                  </span>
                  <h3 className="text-xl font-bold leading-snug group-hover:text-px-yellow">{e.title}</h3>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>

      {/* Join */}
      <section id="join" className="bg-brand-gradient">
        <div className="container-px flex flex-wrap items-center gap-10 py-20 md:py-24">
          <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-4">
            <span className="text-[13px] font-semibold tracking-[0.25em] text-px-yellow">RECRUITMENT</span>
            <h2 className="font-display text-[clamp(48px,7vw,96px)] leading-[0.95]">
              JOIN THE
              <br />
              FAMILY.
            </h2>
            <p className="max-w-lg text-lg text-[#d9d6cc]">
              A family where creativity is shared, ideas are welcomed, and every voice matters. No camera needed, just
              curiosity.
            </p>
          </div>
          <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-4 rounded-3xl border border-px-yellow/35 bg-px-ink/90 p-7">
            {intake?.open ? (
              <>
                <span className="font-display text-3xl">APPLICATIONS OPEN</span>
                {intake.closesAt && <span className="text-px-muted">Closes {formatDate(intake.closesAt)}</span>}
                {intake.introSession && <span className="text-px-muted">{intake.introSession}</span>}
                <a
                  href={intake.applyUrl || 'mailto:pahasara@ucsc.cmb.ac.lk?subject=Joining%20Pahasara'}
                  className="flex min-h-12 items-center justify-center rounded-full bg-px-yellow font-bold text-px-ink"
                >
                  Apply to Pahasara
                </a>
              </>
            ) : (
              <>
                <span className="font-display text-3xl">INTAKE CLOSED</span>
                <span className="text-px-muted">
                  We recruit once a year. Follow us on Facebook and Instagram to hear when the next intake opens.
                </span>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
