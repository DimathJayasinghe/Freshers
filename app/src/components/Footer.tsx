import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

import { getPayloadClient } from '@/lib/payload'

export async function Footer() {
  const payload = await getPayloadClient()
  const [settings, avenues] = await Promise.all([
    payload.findGlobal({ slug: 'site-settings', depth: 0 }),
    payload.find({ collection: 'avenues', where: { status: { equals: 'active' } }, sort: 'order', depth: 0, limit: 50 }),
  ])
  const socials = Object.entries(settings.socials ?? {}).filter(
    (e): e is [string, string] => typeof e[1] === 'string' && e[1].length > 0 && e[0] !== 'id',
  )
  const contact = settings.contact

  return (
    <footer className="border-t border-white/10 bg-px-surface">
      <div className="container-px grid gap-9 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-4">
          <Image src="/brand/logo-lockup-640.png" alt="Pahasara UCSC Media" width={640} height={175} className="h-14 w-auto self-start" />
          <p className="text-sm text-px-muted">The media unit of the University of Colombo School of Computing.</p>
          <ul className="flex flex-wrap gap-2">
            {socials.map(([name, url]) => (
              <li key={name}>
                <a
                  href={url}
                  className="flex min-h-11 items-center rounded-full border border-white/15 px-3.5 text-sm capitalize hover:border-px-yellow hover:text-px-yellow"
                >
                  {name === 'x' ? 'X' : name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Avenues" className="flex flex-col gap-2 text-[15px]">
          <span className="text-xs font-semibold tracking-[0.2em] text-px-muted">AVENUES</span>
          {avenues.docs.map((a) => (
            <Link key={a.id} href={`/avenues/${a.slug}`} className="hover:text-px-yellow">
              {a.name}
            </Link>
          ))}
        </nav>
        <nav aria-label="Explore" className="flex flex-col gap-2 text-[15px]">
          <span className="text-xs font-semibold tracking-[0.2em] text-px-muted">EXPLORE</span>
          <Link href="/coverage" className="hover:text-px-yellow">Coverage</Link>
          <Link href="/blog" className="hover:text-px-yellow">Blog</Link>
          <Link href="/team" className="hover:text-px-yellow">Team &amp; past heads</Link>
          <Link href="/#join" className="hover:text-px-yellow">Join Pahasara</Link>
        </nav>
        <div className="flex flex-col gap-2 text-[15px]">
          <span className="text-xs font-semibold tracking-[0.2em] text-px-muted">CONTACT</span>
          {contact?.address && <span className="whitespace-pre-line">{contact.address}</span>}
          {contact?.email && (
            <a href={`mailto:${contact.email}`} className="hover:text-px-yellow">
              {contact.email}
            </a>
          )}
          {contact?.phone && (
            <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="hover:text-px-yellow">
              {contact.phone}
            </a>
          )}
          <Link href="/admin" className="mt-2 text-sm text-px-muted hover:text-px-yellow">
            Member sign-in →
          </Link>
        </div>
      </div>
      <div className="container-px flex flex-wrap justify-between gap-3 border-t border-white/10 py-6 text-sm text-px-muted">
        <span>© {new Date().getFullYear()} Pahasara UCSC Media · University of Colombo School of Computing</span>
        <span>#PAHASARAUCSC</span>
      </div>
    </footer>
  )
}
