import type { Metadata } from 'next'
import React from 'react'

import { TeamView } from '@/components/TeamView'

type Props = { params: Promise<{ term: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { term } = await params
  return { title: `Team ${term.replace('-', '/')}` }
}

export default async function PastTeamPage({ params }: Props) {
  const { term } = await params
  return <TeamView termSlug={term} />
}
