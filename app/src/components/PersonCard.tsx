import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

import type { ImageInfo } from '@/lib/payload'

/**
 * Person card in the intro-deck style: cut-out portrait on a cream card, the head
 * rising above the card, name in condensed caps and a taupe role tag.
 */
export function PersonCard({
  name,
  role,
  photo,
  href,
}: {
  name: string
  role: string
  photo: ImageInfo | null
  href?: string
}) {
  const body = (
    <>
      <div className="relative aspect-[4/5.3] w-full max-w-[290px] overflow-hidden rounded-b-[22px]">
        <span className="absolute inset-x-0 bottom-0 top-[14%] rounded-[22px] bg-px-cream" />
        {photo ? (
          <Image
            src={photo.src}
            alt={name}
            fill
            sizes="(min-width: 1024px) 290px, 80vw"
            className="object-contain object-bottom"
          />
        ) : (
          <span className="absolute inset-x-0 bottom-0 top-[14%] flex items-center justify-center font-display text-6xl text-px-taupe">
            {name
              .split(' ')
              .map((p) => p[0])
              .join('')
              .slice(0, 2)}
          </span>
        )}
      </div>
      <span className="text-center font-display text-2xl uppercase leading-tight text-px-cream">{name}</span>
      <span className="bg-px-taupe px-2.5 py-0.5 font-display text-base uppercase tracking-wide text-px-black">{role}</span>
    </>
  )
  return href ? (
    <Link href={href} className="group flex flex-col items-center gap-2.5">
      {body}
    </Link>
  ) : (
    <div className="flex flex-col items-center gap-2.5">{body}</div>
  )
}
