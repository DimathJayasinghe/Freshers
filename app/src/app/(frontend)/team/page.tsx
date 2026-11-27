import type { Metadata } from 'next'
import React from 'react'

import { TeamView } from '@/components/TeamView'

export const metadata: Metadata = {
  title: 'Team',
  description: 'The Pahasara executive committee, avenue heads, and every past avenue head.',
}

export default function TeamPage() {
  return <TeamView />
}
