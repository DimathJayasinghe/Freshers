import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

import { asDoc, formatDate, getPayloadClient, image } from '@/lib/payload'

export const metadata: Metadata = { title: 'Blog', description: 'Stories written by Pahasara members.' }

export default async function BlogPage() {
  const payload = await getPayloadClient()
  const posts = await payload.find({
    collection: 'posts',
    where: { _status: { equals: 'published' } },
    sort: '-publishedAt',
    depth: 1,
    limit: 24,
  })

  return (
    <div className="container-px flex flex-col gap-10 py-16">
      <div className="flex flex-col gap-2">
        <span className="text-[13px] font-semibold tracking-[0.25em] text-px-yellow">WRITTEN BY THE CREW</span>
        <h1 className="font-display text-[clamp(52px,8vw,104px)] leading-none">BLOG</h1>
      </div>
      {posts.docs.length === 0 ? (
        <p className="text-px-muted">No posts yet. Members can write the first one in the CMS.</p>
      ) : (
        <ul className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {posts.docs.map((p) => {
            const cover = image(p.cover, 'card')
            const avenue = asDoc(p.avenue)
            const authors = (p.authors ?? []).map((a) => asDoc(a)?.name).filter(Boolean).join(', ')
            return (
              <li key={p.id}>
                <Link href={`/blog/${p.slug}`} className="group flex flex-col gap-3">
                  <div className="relative aspect-video overflow-hidden rounded-2xl bg-px-surface">
                    {cover && <Image src={cover.src} alt={cover.alt} fill sizes="400px" className="object-cover" />}
                  </div>
                  {avenue && (
                    <span className="self-start rounded-full bg-px-yellow px-2.5 py-0.5 text-xs font-semibold text-px-ink">
                      {avenue.name}
                    </span>
                  )}
                  <h2 className="text-xl font-bold leading-snug group-hover:text-px-yellow">{p.title}</h2>
                  {p.excerpt && <p className="text-[15px] text-px-muted">{p.excerpt}</p>}
                  <span className="text-sm text-px-muted">
                    {authors}
                    {authors && p.publishedAt ? ' · ' : ''}
                    {formatDate(p.publishedAt)}
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
