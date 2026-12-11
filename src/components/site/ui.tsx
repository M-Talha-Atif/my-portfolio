import Link from 'next/link'
import { EVIDENCE_LABEL, type EvidenceLevel, type Result } from '@/lib/evidence'
import type { Decision } from '@/lib/decisions'
import { getCaseStudy } from '@/lib/work'

export function Evidence({ level }: { level: EvidenceLevel }) {
  return <span className={`ev ${level === 'measured' ? 'ev-measured' : level === 'goal' ? 'ev-goal' : ''}`}>{EVIDENCE_LABEL[level]}</span>
}

/** Page opener: small label in the margin column, title and intro beside it. */
export function PageHead({ label, title, children }: { label: React.ReactNode; title: string; children?: React.ReactNode }) {
  return (
    <header className="split pb-8 pt-10 lg:pt-14">
      <div className="meta">{label}</div>
      <div>
        <h1 className="t1 max-w-3xl">{title}</h1>
        {children}
      </div>
    </header>
  )
}

/** A section with its name in the margin column. */
export function Section({
  id,
  num,
  name,
  note,
  children,
}: {
  id?: string
  num?: string
  name: string
  note?: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="sec split scroll-mt-20">
      <div className="sec-label">
        {num && <div className="num">{num}</div>}
        <h2 className="name">{name}</h2>
        {note && <p className="note">{note}</p>}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  )
}

export function ResultRow({ result }: { result: Result }) {
  return (
    <div className="py-3.5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="t3">{result.value}</span>
        <Evidence level={result.level} />
      </div>
      <p className="mt-1 text-sm leading-snug text-ink2">{result.label}</p>
    </div>
  )
}

export function DecisionCard({ decision }: { decision: Decision }) {
  return (
    <Link href={`/decisions/${decision.id.toLowerCase()}`} className="card flex flex-col gap-3">
      <span className="t3">{decision.title}</span>
      <span className="text-sm leading-snug text-ink2">
        <span className="meta block">The trade-off</span>
        {decision.tradeoff}
      </span>
      <span className="mt-auto flex items-center justify-between gap-3">
        <span className="dr-id">{decision.id}</span>
        <span className="meta">{getCaseStudy(decision.work)?.name}</span>
      </span>
    </Link>
  )
}

export function MoreLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <p className="mt-5">
      <Link href={href} className="lnk">
        {children}
      </Link>
    </p>
  )
}
