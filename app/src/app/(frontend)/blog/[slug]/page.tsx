import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'

import { asDoc, formatDate, getPayloadClient, image } from '@/lib/payload'

type Props = { params: Promise<{ slug: string }> }

async function getPost(slug: string) {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'posts',
    where: { and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }] },
    depth: 2,
    limit: 1,
  })
  return docs[0]
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug)
  return post ? { title: post.title, description: post.excerpt ?? undefined } : {}
}

export default async function PostPage({ params }: Props) {
  const post = await getPost((await params).slug)
  if (!post) notFound()
  const cover = image(post.cover, 'hero')
  const avenue = asDoc(post.avenue)
  const authors = (post.authors ?? []).map((a) => asDoc(a)).filter((a) => a !== null)

  return (
    <article className="container-px flex max-w-3xl flex-col gap-6 py-16">
      <Link href="/blog" className="text-sm text-px-muted hover:text-px-yellow">
        ← All posts
      </Link>
      {avenue && (
        <Link href={`/avenues/${avenue.slug}`} className="self-start rounded-full bg-px-yellow px-3 py-1 text-xs font-semibold text-px-ink">
          {avenue.name}
        </Link>
      )}
      <h1 className="font-display text-[clamp(40px,6vw,72px)] uppercase leading-[0.95]">{post.title}</h1>
      <p className="text-px-muted">
        {authors.map((a) => a.name).join(', ')}
        {post.publishedAt ? ` · ${formatDate(post.publishedAt)}` : ''}
      </p>
      {cover && (
        <div className="relative aspect-video overflow-hidden rounded-2xl">
          <Image src={cover.src} alt={cover.alt} fill sizes="(min-width: 768px) 768px, 100vw" className="object-cover" priority />
        </div>
      )}
      {post.content && (
        <div className="text-lg leading-relaxed [&_a]:text-px-yellow [&_a]:underline [&_h2]:mt-8 [&_h2]:font-display [&_h2]:text-3xl [&_p+p]:mt-4">
          <RichText data={post.content} />
        </div>
      )}
    </article>
  )
}
