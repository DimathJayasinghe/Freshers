import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import type { Where } from 'payload'
import React from 'react'

import { asDoc, formatDate, getPayloadClient, image } from '@/lib/payload'

export const metadata: Metadata = { title: 'Coverage', description: 'Every UCSC event Pahasara has covered.' }

type Props = { searchParams: Promise<{ category?: string }> }

export default async function CoveragePage({ searchParams }: Props) {
  const { category } = await searchParams
  const payload = await getPayloadClient()
  const categories = await payload.find({ collection: 'categories', sort: 'order', depth: 0, limit: 50 })
  const active = categories.docs.find((c) => c.slug === category)

  const where: Where = {
    and: [{ _status: { equals: 'published' } }, ...(active ? [{ category: { equals: active.id } }] : [])],
  }
  const events = await payload.find({ collection: 'events', where, sort: '-date', depth: 1, limit: 48 })

  const chip =
    'flex min-h-10 items-center rounded-full border border-white/15 px-4 text-sm font-semibold aria-[current=page]:border-px-yellow aria-[current=page]:bg-px-yellow aria-[current=page]:text-px-ink'

  return (
    <div className="container-px flex flex-col gap-10 py-16">
      <div className="flex flex-col gap-2">
        <span className="text-[13px] font-semibold tracking-[0.25em] text-px-yellow">FROM THE LENS</span>
        <h1 className="font-display text-[clamp(52px,8vw,104px)] leading-none">COVERAGE</h1>
      </div>
      <nav aria-label="Filter by category" className="flex flex-wrap gap-2">
        <Link href="/coverage" aria-current={!active ? 'page' : undefined} className={chip}>
          All
        </Link>
        {categories.docs.map((c) => (
          <Link key={c.id} href={`/coverage?category=${c.slug}`} aria-current={active?.id === c.id ? 'page' : undefined} className={chip}>
            {c.name}
          </Link>
        ))}
      </nav>
      {events.docs.length === 0 ? (
        <p className="text-px-muted">Nothing here yet.</p>
      ) : (
        <ul className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {events.docs.map((e) => {
            const cover = image(e.cover, 'card')
            const cat = asDoc(e.category)
            return (
              <li key={e.id}>
                <Link href={`/coverage/${e.slug}`} className="group flex flex-col gap-3">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-px-surface">
                    {cover && <Image src={cover.src} alt={cover.alt} fill sizes="400px" className="object-cover transition-transform group-hover:scale-105" />}
                    {cat && (
                      <span className="absolute left-3.5 top-3.5 rounded-full bg-px-ink/80 px-3 py-1 text-xs font-semibold tracking-wider text-px-yellow">
                        {cat.name.toUpperCase()}
                      </span>
                    )}
                  </div>
                  <span className="text-[13px] text-px-muted">
                    {formatDate(e.date)}
                    {e.venue ? ` · ${e.venue}` : ''}
                  </span>
                  <h2 className="text-xl font-bold leading-snug group-hover:text-px-yellow">{e.title}</h2>
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
