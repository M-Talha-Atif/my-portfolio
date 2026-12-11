import { intimec } from './intimec'
import { govhub } from './govhub'
import { cunocovo } from './cunocovo'
import { moodly } from './moodly'
import { memingo } from './memingo'

export type { CaseStudy, Screen, MapLane } from './types'

// Order shown on the Work page. The first one is featured.
export const caseStudies = [intimec, govhub, cunocovo, moodly, memingo]

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug)
}
