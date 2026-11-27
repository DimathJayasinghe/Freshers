import type { Metadata } from 'next'
import { Anton, Gemunu_Libre, Inter, Noto_Sans_Sinhala } from 'next/font/google'
import React from 'react'

import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'

import './globals.css'

// Content comes from the CMS; render on request so edits show immediately.
export const dynamic = 'force-dynamic'

const anton = Anton({ weight: '400', subsets: ['latin'], variable: '--font-anton', display: 'swap' })
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const sinhala = Noto_Sans_Sinhala({
  weight: ['400', '600', '800'],
  subsets: ['sinhala'],
  variable: '--font-sinhala',
  display: 'swap',
})
const gemunu = Gemunu_Libre({
  weight: ['600', '800'],
  subsets: ['sinhala', 'latin'],
  variable: '--font-gemunu',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Pahasara · UCSC Media', template: '%s · Pahasara UCSC Media' },
  description:
    'Pahasara (පැහැසර) is the media unit of the University of Colombo School of Computing: photography, film, design and stories from UCSC.',
}

export default function FrontendLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${anton.variable} ${inter.variable} ${sinhala.variable} ${gemunu.variable}`}>
      <body className="min-h-screen">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-px-yellow focus:px-4 focus:py-2 focus:text-px-ink"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
