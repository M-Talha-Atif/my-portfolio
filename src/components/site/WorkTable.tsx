'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Evidence } from './ui'
import type { EvidenceLevel } from '@/lib/evidence'

export type WorkRowData = {
  slug: string
  name: string
  tagline: string
  years: string
  role: string
  kind: 'work' | 'personal'
  value?: string
  level?: EvidenceLevel
}

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'work', label: 'Jobs' },
  { key: 'personal', label: 'Side projects' },
] as const

export default function WorkTable({ rows }: { rows: WorkRowData[] }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]['key']>('all')
  const count = (key: string) => (key === 'all' ? rows.length : rows.filter((r) => r.kind === key).length)
  const shown = rows.filter((r) => filter === 'all' || r.kind === filter)

  return (
    <>
      <div className="chips" role="group" aria-label="Filter work">
        {FILTERS.map((f) => (
          <button key={f.key} type="button" className="chip" aria-pressed={filter === f.key} onClick={() => setFilter(f.key)}>
            {f.label}
            <i>{count(f.key)}</i>
          </button>
        ))}
      </div>
      <div className="rows mt-6">
        {shown.map((r) => (
          <Link
            key={r.slug}
            href={`/work/${r.slug}`}
            className="row-link md:grid-cols-[130px_minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,0.9fr)] md:items-start"
          >
            <span className="meta">{r.years}</span>
            <span>
              <span className="t3 block">{r.name}</span>
              <span className="muted block">{r.tagline}</span>
            </span>
            <span className="text-sm">{r.role}</span>
            <span className="flex flex-wrap items-center gap-2">
              {r.value && <b className="text-sm font-semibold">{r.value}</b>}
              {r.level && <Evidence level={r.level} />}
            </span>
          </Link>
        ))}
      </div>
    </>
  )
}
