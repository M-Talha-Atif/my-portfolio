import type { Result } from '@/lib/evidence'

export type Screen = {
  src: string
  caption: string
  width: number
  height: number
  phone?: boolean
}

export type MapBox = { name: string; note?: string; mine?: boolean }

export type MapLane = {
  /** How this lane is reached, shown above it. */
  link?: string
  tone?: 'signal' | 'amber'
  boxes: MapBox[]
}

export type CaseStudy = {
  slug: string
  /** Slug in lib/projects, used for the reference tables. */
  projectSlug: string
  name: string
  title: string
  tagline: string
  kind: 'work' | 'personal'
  years: string
  period: string
  role: string
  company: string
  team?: string
  summary: string
  problem: string
  ownedTitle: string
  owned: string[]
  also?: string[]
  results: Result[]
  problems: { title: string; text: string }[]
  lessons: string[]
  stack: string[]
  /** Plain labels shown on the page instead of tool names. */
  areas: string[]
  links: { label: string; href: string }[]
  hero: string
  /** YouTube video id of a demo, shown on the case study. */
  video?: string
  screens: Screen[]
  map: MapLane[]
  showArchitectureTable?: boolean
}
