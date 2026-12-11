// Every number on the site says how solid it is.
export type EvidenceLevel = 'measured' | 'shipped' | 'goal'

export const EVIDENCE_LABEL: Record<EvidenceLevel, string> = {
  measured: 'Measured',
  shipped: 'Shipped',
  goal: 'Design goal',
}

export const EVIDENCE_MEANING: Record<EvidenceLevel, string> = {
  measured: 'I compared before and after, with logs, a profiler, test runs or timed requests.',
  shipped: 'It is built and released. There is no before and after number for it.',
  goal: 'It is what the system is designed for, not a number I have measured in use.',
}

export type Result = {
  value: string
  label: string
  level: EvidenceLevel
}
