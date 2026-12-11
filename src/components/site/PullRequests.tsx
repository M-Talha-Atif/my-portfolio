'use client'

import { useState } from 'react'
import type { OpenSourceContribution } from '@/lib/opensource/types'

const kindOf = (category: string) => (category === 'Documentation' ? 'Docs' : category === 'Refactor' ? 'Refactor' : 'Cleanup')
const KINDS = ['All', 'Refactor', 'Cleanup', 'Docs']

export default function PullRequests({ items }: { items: OpenSourceContribution[] }) {
  const [kind, setKind] = useState('All')
  const shown = items.filter((c) => kind === 'All' || kindOf(c.category) === kind)
  const repos = [...new Set(shown.map((c) => c.repo))]
  const count = (k: string) => (k === 'All' ? items.length : items.filter((c) => kindOf(c.category) === k).length)

  return (
    <>
      <div className="chips" role="group" aria-label="Filter by kind">
        {KINDS.map((k) => (
          <button key={k} type="button" className="chip" aria-pressed={kind === k} onClick={() => setKind(k)}>
            {k}
            <i>{count(k)}</i>
          </button>
        ))}
      </div>
      {repos.map((repo) => (
        <section key={repo} className="mt-8 grid gap-3 border-t border-ink pt-4 xl:grid-cols-[220px_1fr] xl:gap-8">
          <div>
            <h2 className="t3">{repo}</h2>
            <p className="meta">{shown.filter((c) => c.repo === repo).length} merged</p>
          </div>
          <div className="rows">
            {shown
              .filter((c) => c.repo === repo)
              .map((c) => (
                <a
                  key={c.slug}
                  href={c.prUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="row-link md:grid-cols-[80px_minmax(0,1fr)_90px]"
                >
                  <span className="font-mono text-sm" style={{ color: 'var(--signal)' }}>
                    {c.prNumber}
                  </span>
                  <span>
                    <b className="block font-semibold">{c.title}</b>
                    <span className="muted block">{c.impact}</span>
                  </span>
                  <span className="meta md:text-right">
                    {kindOf(c.category)}
                    <br />
                    {c.linesAdded} added
                    <br />
                    {c.linesRemoved} removed
                  </span>
                </a>
              ))}
          </div>
        </section>
      ))}
    </>
  )
}
