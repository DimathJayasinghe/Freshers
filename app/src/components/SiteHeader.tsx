'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useRef, useState } from 'react'

import { AvenueIcon } from './AvenueIcon'

export type NavAvenue = { slug: string; name: string; oneLiner: string; icon: string; number: string }

const LINKS = [
  { href: '/coverage', label: 'Coverage' },
  { href: '/blog', label: 'Blog' },
  { href: '/team', label: 'Team' },
]

export function SiteHeader({ avenues }: { avenues: NavAvenue[] }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()
  const headerRef = useRef<HTMLElement>(null)

  // Close menus on navigation, Escape and outside click.
  useEffect(() => {
    setMenuOpen(false)
    setMobileOpen(false)
  }, [pathname])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        setMobileOpen(false)
      }
    }
    const onClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [])

  const onAvenue = pathname?.startsWith('/avenues')

  return (
    <header ref={headerRef} className="sticky top-0 z-40 border-b border-white/10 bg-px-ink/95 backdrop-blur">
      <div className="container-px flex items-center gap-6 py-3">
        <Link href="/" className="mr-auto" aria-label="Pahasara UCSC Media, home">
          <Image src="/brand/logo-lockup-640.png" alt="" width={640} height={175} priority className="h-11 w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 text-[15px] font-medium lg:flex">
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="avenues-menu"
            onClick={() => setMenuOpen((v) => !v)}
            className={`flex min-h-11 items-center gap-1.5 font-semibold ${menuOpen || onAvenue ? 'text-px-yellow' : ''}`}
          >
            Avenues
            <svg
              aria-hidden="true"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              className={`transition-transform ${menuOpen ? 'rotate-180' : ''}`}
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`hover:text-px-yellow ${pathname?.startsWith(l.href) ? 'text-px-yellow' : ''}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <a
          href="mailto:pahasara@ucsc.cmb.ac.lk?subject=Coverage%20request"
          className="hidden min-h-11 items-center rounded-full bg-px-yellow px-5 font-bold text-px-ink hover:bg-px-gold lg:flex"
        >
          Request coverage
        </a>

        <button
          type="button"
          className="flex size-11 items-center justify-center rounded-lg border border-white/15 lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label="Menu"
          onClick={() => setMobileOpen((v) => !v)}
        >
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div id="avenues-menu" className="absolute inset-x-0 top-full hidden border-b border-white/10 bg-px-surface shadow-2xl lg:block">
          <div className="container-px flex gap-8 py-7">
            <ul className="grid flex-1 grid-cols-3 gap-1.5">
              {avenues.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/avenues/${a.slug}`}
                    aria-current={pathname === `/avenues/${a.slug}` ? 'page' : undefined}
                    className="flex min-h-11 items-start gap-3.5 rounded-xl p-3.5 hover:bg-white/5 aria-[current=page]:bg-px-yellow/10 aria-[current=page]:ring-1 aria-[current=page]:ring-px-yellow/40"
                  >
                    <AvenueIcon icon={a.icon} size={40} />
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <span className="text-[15px] font-bold">
                        {a.number} · {a.name}
                      </span>
                      <span className="text-[13px] leading-snug text-px-muted">{a.oneLiner}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex w-64 flex-col gap-3.5 border-l border-white/10 pl-7">
              <span className="text-xs font-semibold tracking-[0.25em] text-px-yellow">
                {avenues.length} AVENUES, ONE CREW
              </span>
              <span className="font-display text-3xl leading-none">FIND WHERE YOU FIT.</span>
              <span className="text-sm text-px-muted">
                Every Pahasara member works in one or more avenues, each with its own head, crew and page.
              </span>
              <Link href="/#join" className="self-start rounded-full bg-px-yellow px-5 py-2.5 font-bold text-px-ink">
                Join Pahasara
              </Link>
            </div>
          </div>
        </div>
      )}

      {mobileOpen && (
        <div id="mobile-menu" className="border-t border-white/10 bg-px-surface px-4 pb-6 pt-3 lg:hidden">
          <p className="px-1 py-2 text-xs font-semibold tracking-[0.25em] text-px-yellow">AVENUES</p>
          <ul>
            {avenues.map((a) => (
              <li key={a.slug}>
                <Link href={`/avenues/${a.slug}`} className="flex min-h-11 items-center gap-3 px-1 py-1.5 font-semibold">
                  <AvenueIcon icon={a.icon} size={32} />
                  {a.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="my-3 h-px bg-white/10" />
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="block px-1 py-2.5 font-semibold">
              {l.label}
            </Link>
          ))}
          <a
            href="mailto:pahasara@ucsc.cmb.ac.lk?subject=Coverage%20request"
            className="mt-3 block rounded-full bg-px-yellow px-5 py-3.5 text-center font-bold text-px-ink"
          >
            Request coverage
          </a>
        </div>
      )}
    </header>
  )
}
