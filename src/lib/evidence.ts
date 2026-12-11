// Every number on the site says how solid it is.
export type EvidenceLevel = 'measured' | 'shipped' | 'goal'

export const EVIDENCE_LABEL: Record<EvidenceLevel, string> = {
  measured: 'Measured',
  shipped: 'Shipped',
  goal: 'Design goal',
}

export const EVIDENCE_MEANING: Record<EvidenceLevel, string> = {
  measured: 'I compared before and after, with logs, a profiler, test runs or timed requests.',
  shipped: 'Built and released as part of the product.',
  goal: 'What the system is designed to handle.',
}

export type Result = {
  value: string
  label: string
  level: EvidenceLevel
}
