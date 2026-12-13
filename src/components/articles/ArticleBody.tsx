import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import type { Block, CalloutTone } from '@/lib/articles/types'
import Inline from './Inline'
import FlowDiagram from './FlowDiagram'
import CopyButton from './CopyButton'
import EventDiagram from './EventDiagrams'
import OrderFlowSimulation from './OrderFlowSimulation'

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

const calloutStyle: Record<CalloutTone, string> = {
  decision: 'call',
  tradeoff: 'call call-amber',
  failure: 'call call-amber',
  note: 'call',
}

const prose = 'font-serif text-[1.125rem] leading-[1.7] text-ink'

// Diagrams and the simulation may run a little past the text on the right. Not on the left: the contents list sits there.
const WIDE = 'lg:-mr-14'

function renderBlock(block: Block, i: number) {
  switch (block.type) {
    case 'h2':
      return (
        <h2 key={i} id={slugify(block.text)} className="t2 mb-3 mt-12 scroll-mt-24">
          {block.text}
        </h2>
      )
    case 'h3':
      return (
        <h3 key={i} className="t3 mb-2 mt-8">
          {block.text}
        </h3>
      )
    case 'p':
      return (
        <p key={i} className={`my-5 ${prose}`}>
          <Inline text={block.text} />
        </p>
      )
    case 'ul':
    case 'ol': {
      const List = block.type
      return (
        <List key={i} className={`my-5 space-y-2 pl-6 ${prose} ${block.type === 'ul' ? 'list-disc' : 'list-decimal'}`}>
          {block.items.map((item) => (
            <li key={item}>
              <Inline text={item} />
            </li>
          ))}
        </List>
      )
    }
    case 'code':
      return (
        <figure key={i} className="my-6 overflow-hidden rounded-base" style={{ background: 'var(--code-bg)' }}>
          <figcaption className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2 font-mono text-xs text-[var(--color-subtext-on-dark)]">
            <span>{block.title ?? block.lang}</span>
            <CopyButton text={block.code} />
          </figcaption>
          <pre className="overflow-x-auto p-4 font-mono text-[0.85rem] leading-6 text-[var(--color-text-on-dark)]">
            <code>{block.code}</code>
          </pre>
        </figure>
      )
    case 'callout':
      return (
        <aside key={i} className={`my-6 ${calloutStyle[block.tone]}`}>
          <div className="meta mb-1" style={{ color: 'var(--ink)' }}>
            {block.title}
          </div>
          <p className="leading-7">
            <Inline text={block.text} />
          </p>
        </aside>
      )
    case 'jargon':
      return (
        <aside key={i} className="call my-6">
          <div className="meta mb-1" style={{ color: 'var(--signal)' }}>
            <span aria-hidden="true">🚨 </span>Jaggy jaggy alert: {block.term}
          </div>
          <p className="leading-7">
            <Inline text={block.text} />
          </p>
        </aside>
      )
    case 'diagram':
      return (
        <div key={i} className={WIDE}>
          <FlowDiagram title={block.title} caption={block.caption} rows={block.rows} />
        </div>
      )
    case 'figure':
      return (
        <div key={i} className={WIDE}>
          <EventDiagram name={block.name} title={block.title} caption={block.caption} />
        </div>
      )
    case 'image':
      return (
        <div key={i} className={WIDE}>
          <figure className="my-6">
            <Image src={block.src} alt={block.alt} width={block.width} height={block.height} sizes="(min-width: 1024px) 792px, 100vw" className="h-auto w-full border border-rule2" />
            {(block.caption || block.full) && (
              <figcaption className="mt-2 text-[0.85rem] leading-snug text-ink2">
                {block.caption}
                {block.full && (
                  <>
                    {block.caption ? ' ' : ''}
                    <a href={block.full} target="_blank" rel="noopener noreferrer" className="lnk">
                      Open the larger version
                    </a>
                  </>
                )}
              </figcaption>
            )}
          </figure>
        </div>
      )
    case 'simulation':
      return (
        <div key={i} className={WIDE}>
          <OrderFlowSimulation />
        </div>
      )
    case 'table':
      return (
        <div key={i} className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-left text-[0.92rem]">
            <thead>
              <tr className="border-b border-ink">
                {block.head.map((h) => (
                  <th key={h} className="meta px-3 py-2">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-b border-rule align-top">
                  {row.map((cell, c) => (
                    <td key={c} className={`px-3 py-3 leading-6 ${c === 0 ? 'font-semibold' : 'text-ink2'}`}>
                      <Inline text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    case 'metrics':
      return (
        <div key={i} className="my-6 grid gap-4 sm:grid-cols-2">
          {block.items.map((m) => (
            <div key={m.label} className="card">
              <div className="text-sm font-semibold">{m.label}</div>
              <div className="mt-2 flex items-baseline gap-3">
                <span className="text-sm text-ink3 line-through">{m.before}</span>
                <ArrowRight size={16} className="self-center text-ink3" aria-hidden="true" />
                <span className="t3">{m.after}</span>
              </div>
              {m.note && <div className="mt-2 text-xs text-ink3">{m.note}</div>}
            </div>
          ))}
        </div>
      )
  }
}

export default function ArticleBody({ blocks }: { blocks: Block[] }) {
  return <div>{blocks.map(renderBlock)}</div>
}
