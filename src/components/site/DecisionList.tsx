'use client'

import { useState } from 'react'
import Link from 'next/link'

export type DecisionRowData = {
  id: string
  title: string
  system: string
  theme: string
  tradeoff: string
}

export default function DecisionList({ rows, themes }: { rows: DecisionRowData[]; themes: string[] }) {
  const [theme, setTheme] = useState('All')
  const shown = rows.filter((r) => theme === 'All' || r.theme === theme)
  const count = (t: string) => (t === 'All' ? rows.length : rows.filter((r) => r.theme === t).length)

  return (
    <>
      <div className="chips" role="group" aria-label="Filter by theme">
        {['All', ...themes].map((t) => (
          <button key={t} type="button" className="chip" aria-pressed={theme === t} onClick={() => setTheme(t)}>
            {t}
            <i>{count(t)}</i>
          </button>
        ))}
      </div>
      <div className="mt-6 hidden border-b border-ink pb-2 md:grid md:grid-cols-[70px_minmax(0,1.5fr)_90px_minmax(0,1.2fr)] md:gap-6">
        <span className="meta">ID</span>
        <span className="meta">Decision</span>
        <span className="meta">System</span>
        <span className="meta">The trade-off</span>
      </div>
      <div className="rows mt-4 md:mt-0">
        {shown.map((r) => (
          <Link
            key={r.id}
            href={`/decisions/${r.id.toLowerCase()}`}
            className="row-link md:grid-cols-[70px_minmax(0,1.5fr)_90px_minmax(0,1.2fr)] md:items-start"
          >
            <span className="dr-id">{r.id}</span>
            <span className="t3">{r.title}</span>
            <span className="meta">{r.system}</span>
            <span className="muted">{r.tradeoff}</span>
          </Link>
        ))}
      </div>
    </>
  )
}
