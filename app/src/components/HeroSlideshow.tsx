'use client'

import Image from 'next/image'
import Link from 'next/link'
import React, { useCallback, useEffect, useState } from 'react'

export type HeroSlide = { src: string; alt: string; caption?: string | null; href?: string | null }

/**
 * Full-width photo slideshow for the homepage hero. Slides come from the CMS
 * (Site settings → Homepage hero). Accessible: pause button (WCAG 2.2.2), keyboard
 * arrows, slide dots, and no auto-play when the user prefers reduced motion.
 */
export function HeroSlideshow({
  slides,
  intervalMs = 6000,
  children,
}: {
  slides: HeroSlide[]
  intervalMs?: number
  children?: React.ReactNode
}) {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [hovering, setHovering] = useState(false)
  const count = slides.length

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false)
  }, [])

  useEffect(() => {
    if (!playing || hovering || count < 2) return
    const t = window.setTimeout(() => go(index + 1), intervalMs)
    return () => window.clearTimeout(t)
  }, [index, playing, hovering, count, intervalMs, go])

  const current = slides[index]

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Highlights from Pahasara coverage"
      className="relative isolate flex min-h-[560px] items-end overflow-hidden bg-px-black md:h-[min(88vh,860px)]"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(index + 1)
        if (e.key === 'ArrowLeft') go(index - 1)
      }}
    >
      <div aria-live={playing ? 'off' : 'polite'} className="absolute inset-0 -z-10">
        {slides.map((s, i) => (
          <div
            key={s.src + i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            aria-hidden={i !== index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out ${i === index ? 'opacity-100' : 'opacity-0'}`}
          >
            <Image
              src={s.src}
              alt={s.alt}
              fill
              sizes="100vw"
              priority={i === 0}
              loading={i === 0 ? undefined : 'lazy'}
              className={`object-cover transition-transform duration-[8000ms] ease-out ${i === index ? 'scale-105' : 'scale-100'}`}
            />
          </div>
        ))}
        {/* Legibility scrims */}
        <div className="absolute inset-0 bg-gradient-to-t from-px-ink via-px-ink/55 to-px-ink/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-px-ink/80 via-px-ink/20 to-transparent" />
      </div>

      <div className="container-px relative flex w-full flex-col gap-8 pb-10 pt-32 md:pb-14">
        {children}

        {count > 1 && (
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
              className="flex size-11 items-center justify-center rounded-full border border-white/30 bg-px-ink/40 backdrop-blur hover:border-px-yellow"
            >
              {playing ? (
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="6" y="5" width="4" height="14" rx="1" />
                  <rect x="14" y="5" width="4" height="14" rx="1" />
                </svg>
              ) : (
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous photo"
              className="flex size-11 items-center justify-center rounded-full border border-white/30 bg-px-ink/40 backdrop-blur hover:border-px-yellow"
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M15 6l-6 6 6 6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next photo"
              className="flex size-11 items-center justify-center rounded-full border border-white/30 bg-px-ink/40 backdrop-blur hover:border-px-yellow"
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
            <div className="flex items-center gap-1" role="group" aria-label="Choose photo">
              {slides.map((s, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Show photo ${i + 1}${s.caption ? `: ${s.caption}` : ''}`}
                  aria-current={i === index}
                  className="flex h-11 items-center px-1"
                >
                  <span
                    className={`block h-1 rounded-full transition-all ${i === index ? 'w-10 bg-px-yellow' : 'w-5 bg-white/40'}`}
                  />
                </button>
              ))}
            </div>
            {current?.caption &&
              (current.href ? (
                <Link href={current.href} className="ml-auto text-sm font-semibold text-px-cream hover:text-px-yellow">
                  {current.caption} →
                </Link>
              ) : (
                <span className="ml-auto text-sm font-semibold text-px-cream">{current.caption}</span>
              ))}
          </div>
        )}
      </div>
    </section>
  )
}
