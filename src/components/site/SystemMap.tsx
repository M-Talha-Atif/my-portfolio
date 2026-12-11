import { ArrowDown } from 'lucide-react'
import type { MapLane } from '@/lib/work'

const TONE = { signal: 'var(--signal)', amber: 'var(--amber)' } as const

/** The system drawn as layers. It reads the same on a phone and on a wide screen. */
export default function SystemMap({ lanes }: { lanes: MapLane[] }) {
  return (
    <figure className="card" aria-label="How the system fits together">
      {lanes.map((lane, i) => {
        const color = lane.tone ? TONE[lane.tone] : 'var(--ink3)'
        return (
          <div key={i}>
            {lane.link && (
              <div className="meta flex items-center gap-2 py-2" style={{ color }}>
                <ArrowDown size={14} aria-hidden="true" />
                {lane.link}
              </div>
            )}
            <ul className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              {lane.boxes.map((box) => (
                <li
                  key={box.name}
                  className="flex-1 rounded-base border px-3 py-2"
                  style={{ borderColor: lane.tone ? color : 'var(--rule2)', borderWidth: box.mine ? 2 : 1, minWidth: '10rem' }}
                >
                  <span className="block font-mono text-[0.85rem]">{box.name}</span>
                  {box.note && <span className="block text-xs text-ink3">{box.note}</span>}
                  {box.mine && (
                    <span className="meta block" style={{ color: 'var(--signal)' }}>
                      my work
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )
      })}
      <figcaption className="mt-4 text-xs text-ink3">Boxes with a thicker border are parts I built or changed. Read from top to bottom.</figcaption>
    </figure>
  )
}
