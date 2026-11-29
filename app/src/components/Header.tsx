import React from 'react'

import { getPayloadClient } from '@/lib/payload'

import { SiteHeader, type NavAvenue } from './SiteHeader'

/** Loads active avenues for the dropdown (added/reordered in the CMS). */
export async function Header() {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'avenues',
    where: { status: { equals: 'active' } },
    sort: 'order',
    depth: 0,
    limit: 50,
  })
  const avenues: NavAvenue[] = docs.map((a, i) => ({
    slug: a.slug,
    name: a.name,
    oneLiner: a.oneLiner ?? '',
    icon: a.icon ?? 'generic',
    number: String(i + 1).padStart(2, '0'),
  }))
  return <SiteHeader avenues={avenues} />
}
