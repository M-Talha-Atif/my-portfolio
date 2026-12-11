import type { Result } from '@/lib/evidence'

export type Theme = 'Communication' | 'Reliability' | 'Data' | 'Performance' | 'Security' | 'Structure'

export type Decision = {
  id: string
  title: string
  /** Case study slug. */
  work: string
  theme: Theme
  context: string
  /** The last entry is the one that was chosen. */
  options: { name: string; note: string }[]
  decision: string
  tradeoff: string
  failure?: string
  result?: Result
  learned?: string[]
  changeMind?: string
}
