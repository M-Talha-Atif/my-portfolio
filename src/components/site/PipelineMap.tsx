import { Fragment } from 'react'
import Link from 'next/link'
import { ArrowDown, ArrowRight } from 'lucide-react'
import type { MapLane } from '@/lib/work'

export type PipelineCallout = { lane: number; text: string; href: string }

/**
 * The same lanes as the case study system map, laid out left to right on wide screens and top to bottom on a phone.
 * Boxes I built are filled. Callouts sit under the lane they belong to and link to the decision behind them.
 */
export default function PipelineMap({ lanes, callouts = [] }: { lanes: MapLane[]; callouts?: PipelineCallout[] }) {
  return (
    <ol aria-label="How the system fits together, read from the first lane to the last" className="flex flex-col gap-2 lg:flex-row lg:items-center lg:gap-0">
      {lanes.map((lane, i) => {
        const amber = lane.tone === 'amber'
        const notes = callouts.filter((c) => c.lane === i)
        return (
          <Fragment key={i}>
            {i > 0 && (
              <li aria-hidden="true" className="flex items-center justify-center gap-2 py-0.5 text-ink3 lg:w-[5.5rem] lg:shrink-0 lg:flex-col lg:gap-1 lg:py-0" style={amber ? { color: 'var(--amber)' } : lane.tone ? { color: 'var(--signal)' } : undefined}>
                <span className="font-mono text-[0.68rem] uppercase leading-tight tracking-wide lg:text-center">{lane.link}</span>
                <ArrowDown size={16} className="lg:hidden" />
                <ArrowRight size={18} className="hidden lg:block" />
              </li>
            )}
            <li className="flex min-w-0 flex-col gap-2 lg:flex-1">
              <ul className="flex flex-col gap-2">
                {lane.boxes.map((box) => (
                  <li
                    key={box.name}
                    className="rounded-base border px-3 py-2"
                    style={
                      box.mine
                        ? { background: 'var(--accent)', borderColor: 'var(--accent)', color: 'var(--color-on-accent)' }
                        : amber
                          ? { background: 'var(--amber-tint)', borderColor: 'var(--amber-rule)', color: 'var(--ink)' }
                          : { background: 'var(--paper)', borderColor: 'var(--rule2)', color: 'var(--ink)' }
                    }
                  >
                    <span className="block text-[0.9rem] font-semibold leading-snug">{box.name}</span>
                    {box.note && (
                      <span className="block text-xs leading-snug" style={{ opacity: 0.8 }}>
                        {box.note}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
              {notes.map((n) => (
                <Link key={n.text} href={n.href} className="ev ev-measured whitespace-normal leading-snug hover:underline">
                  {n.text}
                </Link>
              ))}
            </li>
          </Fragment>
        )
      })}
    </ol>
  )
}
