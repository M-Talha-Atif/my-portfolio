import { intimecDecisions } from './intimec'
import { otherDecisions } from './other'
import type { Decision, Theme } from './types'

export type { Decision, Theme } from './types'

export const decisions: Decision[] = [...intimecDecisions, ...otherDecisions].sort((a, b) => a.id.localeCompare(b.id))

export const themes: Theme[] = ['Communication', 'Reliability', 'Data', 'Performance', 'Security', 'Structure']

export const decisionSlug = (d: Decision) => d.id.toLowerCase()

export function getDecision(slug: string) {
  return decisions.find((d) => decisionSlug(d) === slug.toLowerCase())
}

export function decisionsFor(work: string) {
  // Moodly shares the modular monolith choice with GovHub.
  return decisions.filter((d) => d.work === work || (work === 'moodly' && d.id === 'DR-012'))
}
