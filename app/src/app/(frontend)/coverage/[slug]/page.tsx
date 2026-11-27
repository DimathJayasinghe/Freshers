import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'

import { asDoc, formatDate, getPayloadClient, image } from '@/lib/payload'

type Props = { params: Promise<{ slug: string }> }

async function getEvent(slug: string) {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'events',
    where: { and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }] },
    depth: 1,
    limit: 1,
  })
  return docs[0]
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const event = await getEvent((await params).slug)
  if (!event) return {}
  const cover = image(event.cover, 'card')
  return { title: event.title, description: event.summary ?? undefined, openGraph: cover ? { images: [cover.src] } : undefined }
}

export default async function EventPage({ params }: Props) {
  const event = await getEvent((await params).slug)
  if (!event) notFound()
  const cover = image(event.cover, 'hero')
  const category = asDoc(event.category)
  const gallery = (event.gallery ?? []).map((g) => image(g, 'card')).filter((g) => g !== null)

  return (
    <article>
      <header className="relative flex min-h-[60vh] items-end overflow-hidden">
        {cover && <Image src={cover.src} alt={cover.alt} fill priority sizes="100vw" className="-z-10 object-cover" />}
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-px-ink via-px-ink/50 to-transparent" />
        <div className="container-px flex flex-col gap-3 pb-12 pt-40">
          <Link href="/coverage" className="text-sm text-px-cream hover:text-px-yellow">
            ← All coverage
          </Link>
          {category && <span className="text-[13px] font-semibold tracking-[0.25em] text-px-yellow">{category.name.toUpperCase()}</span>}
          <h1 className="font-display text-[clamp(44px,7vw,96px)] uppercase leading-[0.92]">{event.title}</h1>
          <p className="text-px-cream">
            {formatDate(event.date)}
            {event.venue ? ` · ${event.venue}` : ''}
          </p>
        </div>
      </header>

      <div className="container-px flex flex-col gap-12 py-14">
        {event.summary && <p className="max-w-3xl text-xl leading-relaxed">{event.summary}</p>}
        {event.story && (
          <div className="max-w-3xl text-lg leading-relaxed [&_p+p]:mt-4">
            <RichText data={event.story} />
          </div>
        )}

        {event.videos && event.videos.length > 0 && (
          <section className="flex flex-col gap-5">
            <h2 className="font-display text-4xl">VIDEOS</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {event.videos.map((v, i) => (
                <iframe
                  key={v.id ?? i}
                  className="aspect-video w-full rounded-2xl"
                  src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.youtubeId)}`}
                  title={v.title ?? event.title}
                  loading="lazy"
                  allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ))}
            </div>
          </section>
        )}

        {gallery.length > 0 && (
          <section className="flex flex-col gap-5">
            <h2 className="font-display text-4xl">ALBUM</h2>
            <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3">
              {gallery.map((g, i) => (
                <li key={i} className="mb-4 break-inside-avoid overflow-hidden rounded-xl">
                  <Image src={g.src} alt={g.alt} width={g.width ?? 900} height={g.height ?? 600} sizes="(min-width: 1024px) 400px, 100vw" className="h-auto w-full" />
                </li>
              ))}
            </ul>
          </section>
        )}

        {event.fullAlbumUrl && (
          <a href={event.fullAlbumUrl} className="self-start rounded-full border-[1.5px] border-px-yellow px-6 py-3 font-bold text-px-yellow">
            View the full album ↗
          </a>
        )}
      </div>
    </article>
  )
}
