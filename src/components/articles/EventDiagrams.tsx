import type { ReactNode } from 'react'
import type { FigureName } from '@/lib/articles/types'

// Diagrams for the event-driven article. They are drawn in SVG with the site's colour variables,
// so they follow the light and dark themes. The svg keeps a minimum width and scrolls on narrow screens.

const SANS = 'var(--font-sans), "Segoe UI", system-ui, sans-serif'
const MONO = 'var(--font-mono), Consolas, monospace'

type Tone = 'plain' | 'accent' | 'amber'

const TONE: Record<Tone, { fill: string; stroke: string; text: string }> = {
  plain: { fill: 'var(--sheet)', stroke: 'var(--rule2)', text: 'var(--ink)' },
  accent: { fill: 'var(--signal-tint)', stroke: 'var(--signal)', text: 'var(--ink)' },
  amber: { fill: 'var(--amber-tint)', stroke: 'var(--amber)', text: 'var(--ink)' },
}

function Box({ x, y, w, h, label, sub, tone = 'plain' }: { x: number; y: number; w: number; h: number; label: string; sub?: string; tone?: Tone }) {
  const t = TONE[tone]
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={3} style={{ fill: t.fill, stroke: t.stroke }} strokeWidth={1.2} />
      <text x={x + w / 2} y={y + h / 2 + (sub ? -3 : 5)} textAnchor="middle" fontSize={13} fontWeight={600} style={{ fill: t.text }} fontFamily={SANS}>
        {label}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 13} textAnchor="middle" fontSize={11} style={{ fill: 'var(--ink3)' }} fontFamily={SANS}>
          {sub}
        </text>
      )}
    </g>
  )
}

function Line({ d, dashed = false }: { d: string; dashed?: boolean }) {
  return <path d={d} fill="none" style={{ stroke: 'var(--ink3)' }} strokeWidth={1.3} strokeDasharray={dashed ? '4 3' : undefined} markerEnd="url(#arrow)" />
}

function Label({ x, y, children, anchor = 'start', mono = false }: { x: number; y: number; children: ReactNode; anchor?: 'start' | 'middle' | 'end'; mono?: boolean }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={11} style={{ fill: 'var(--ink3)' }} fontFamily={mono ? MONO : SANS}>
      {children}
    </text>
  )
}

function Badge({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={9} style={{ fill: 'var(--paper)', stroke: 'var(--signal)' }} strokeWidth={1.2} />
      <text x={x} y={y + 4} textAnchor="middle" fontSize={11} fontWeight={600} style={{ fill: 'var(--signal)' }} fontFamily={MONO}>
        {n}
      </text>
    </g>
  )
}

function Frame({ title, caption, viewBox, label, children }: { title: string; caption?: string; viewBox: string; label: string; children: ReactNode }) {
  return (
    <figure className="my-8 border-y border-rule2 py-5" aria-label={title}>
      <div className="mb-4 text-sm font-semibold text-heading">{title}</div>
      <div className="overflow-x-auto">
        <svg viewBox={viewBox} role="img" aria-label={label} className="h-auto w-full min-w-[480px]">
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" style={{ fill: 'var(--ink3)' }} />
            </marker>
          </defs>
          {children}
        </svg>
      </div>
      {caption && <figcaption className="mt-4 text-sm text-subtext">{caption}</figcaption>}
    </figure>
  )
}

// ---------- 1. The checkout that waits for everything ----------

const CALLS = [
  { name: 'Inventory', ms: 80 },
  { name: 'Payment', ms: 600 },
  { name: 'Notification', ms: 300 },
  { name: 'Shipping', ms: 250 },
]
const TOTAL_MS = CALLS.reduce((sum, c) => sum + c.ms, 0)

function SyncChain() {
  const left = 112
  const width = 360
  const scale = width / TOTAL_MS
  return (
    <>
      <Label x={left} y={14}>0</Label>
      <Label x={left + width} y={14} anchor="end">{`${(TOTAL_MS / 1000).toFixed(2)} s`}</Label>
      {CALLS.map((c, i) => {
        const start = CALLS.slice(0, i).reduce((sum, x) => sum + x.ms, 0)
        const y = 28 + i * 36
        return (
          <g key={c.name}>
            <text x={0} y={y + 12} fontSize={13} fontWeight={600} style={{ fill: 'var(--ink)' }} fontFamily={SANS}>
              {c.name}
            </text>
            <text x={0} y={y + 26} fontSize={11} style={{ fill: 'var(--ink3)' }} fontFamily={MONO}>
              {c.ms} ms
            </text>
            <line x1={left} x2={left + width} y1={y + 16} y2={y + 16} style={{ stroke: 'var(--rule)' }} strokeDasharray="3 3" />
            <rect x={left + start * scale} y={y + 6} width={c.ms * scale} height={20} rx={2} style={{ fill: 'var(--signal-tint)', stroke: 'var(--signal)' }} strokeWidth={1.2} />
          </g>
        )
      })}
      <line x1={left} x2={left + width} y1={186} y2={186} style={{ stroke: 'var(--ink3)' }} strokeWidth={1.3} />
      <line x1={left} x2={left} y1={180} y2={192} style={{ stroke: 'var(--ink3)' }} strokeWidth={1.3} />
      <line x1={left + width} x2={left + width} y1={180} y2={192} style={{ stroke: 'var(--ink3)' }} strokeWidth={1.3} />
      <text x={left + width / 2} y={208} textAnchor="middle" fontSize={12} fontWeight={600} style={{ fill: 'var(--ink)' }} fontFamily={SANS}>
        the customer waits for all four, one after another
      </text>
    </>
  )
}

// ---------- 2. One event, several listeners ----------

function BrokerFanout() {
  return (
    <>
      <Box x={0} y={68} w={100} h={46} label="Order Service" tone="accent" />
      <Line d="M100 91 L186 91" />
      <Label x={143} y={83} anchor="middle" mono>OrderCreated</Label>
      <rect x={190} y={16} width={100} height={150} rx={3} style={{ fill: 'var(--sheet)', stroke: 'var(--rule2)' }} strokeWidth={1.2} />
      <text x={240} y={86} textAnchor="middle" fontSize={13} fontWeight={600} style={{ fill: 'var(--ink)' }} fontFamily={SANS}>
        Event broker
      </text>
      <Label x={240} y={104} anchor="middle">stores, then delivers</Label>
      <Box x={370} y={16} w={110} h={40} label="Inventory" />
      <Box x={370} y={71} w={110} h={40} label="Notification" />
      <Box x={370} y={126} w={110} h={40} label="Analytics" />
      <Line d="M290 41 L366 36" />
      <Line d="M290 91 L366 91" />
      <Line d="M290 141 L366 146" />
      <Label x={0} y={188}>The producer does not know who is listening. Adding a listener does not change it.</Label>
    </>
  )
}

// ---------- 3. Point to point and publish subscribe ----------

function Channels() {
  return (
    <>
      <text x={0} y={14} fontSize={12} fontWeight={600} style={{ fill: 'var(--ink)' }} fontFamily={SANS}>
        Point to point
      </text>
      <Box x={0} y={34} w={90} h={40} label="Producer" />
      <Line d="M90 54 L166 54" />
      <rect x={170} y={34} width={110} height={40} rx={3} style={{ fill: 'var(--sheet)', stroke: 'var(--rule2)' }} strokeWidth={1.2} />
      <text x={225} y={59} textAnchor="middle" fontSize={13} fontWeight={600} style={{ fill: 'var(--ink)' }} fontFamily={SANS}>
        Queue
      </text>
      <Box x={370} y={20} w={110} h={32} label="Worker A" tone="accent" />
      <Box x={370} y={58} w={110} h={32} label="Worker B" />
      <Line d="M280 46 L366 38" />
      <Line d="M280 62 L366 72" dashed />
      <Label x={0} y={112}>Each message goes to one worker. Several workers share the load.</Label>

      <line x1={0} x2={480} y1={134} y2={134} style={{ stroke: 'var(--rule)' }} />

      <text x={0} y={162} fontSize={12} fontWeight={600} style={{ fill: 'var(--ink)' }} fontFamily={SANS}>
        Publish and subscribe
      </text>
      <Box x={0} y={192} w={90} h={40} label="Producer" />
      <Line d="M90 212 L166 212" />
      <rect x={170} y={192} width={110} height={40} rx={3} style={{ fill: 'var(--sheet)', stroke: 'var(--rule2)' }} strokeWidth={1.2} />
      <text x={225} y={217} textAnchor="middle" fontSize={13} fontWeight={600} style={{ fill: 'var(--ink)' }} fontFamily={SANS}>
        Topic
      </text>
      <Box x={370} y={170} w={110} h={32} label="Inventory" tone="accent" />
      <Box x={370} y={208} w={110} h={32} label="Notification" tone="accent" />
      <Box x={370} y={246} w={110} h={32} label="Analytics" tone="accent" />
      <Line d="M280 202 L366 186" />
      <Line d="M280 212 L366 224" />
      <Line d="M280 222 L366 262" />
      <Label x={0} y={300}>Every subscriber gets its own copy of every event.</Label>
    </>
  )
}

// ---------- 4. The order flow ----------

const FLOW_LEGEND = [
  { n: 1, text: 'OrderCreated', x: 0, y: 252 },
  { n: 2, text: 'InventoryReserved', x: 165, y: 252 },
  { n: 3, text: 'PaymentAuthorized', x: 330, y: 252 },
  { n: 4, text: 'OrderConfirmed', x: 0, y: 276 },
  { n: 5, text: 'ShipmentCreated', x: 165, y: 276 },
]

function OrderFlow() {
  return (
    <>
      <Box x={0} y={100} w={110} h={40} label="Order" tone="accent" />
      <Box x={185} y={20} w={110} h={40} label="Inventory" />
      <Box x={370} y={20} w={110} h={40} label="Payment" />
      <Box x={185} y={180} w={110} h={40} label="Shipping" />
      <Box x={370} y={180} w={110} h={40} label="Notification" />

      <Line d="M55 100 L55 40 L183 40" />
      <Badge x={119} y={40} n={1} />
      <Line d="M295 40 L368 40" />
      <Badge x={331} y={40} n={2} />
      <Line d="M425 60 L425 120 L112 120" />
      <Badge x={268} y={120} n={3} />
      <Line d="M55 140 L55 200 L183 200" />
      <Badge x={119} y={200} n={4} />
      <Line d="M295 200 L368 200" />
      <Badge x={331} y={200} n={5} />

      {FLOW_LEGEND.map((item) => (
        <g key={item.n}>
          <Badge x={item.x + 9} y={item.y - 4} n={item.n} />
          <text x={item.x + 24} y={item.y} fontSize={12} style={{ fill: 'var(--ink2)' }} fontFamily={MONO}>
            {item.text}
          </text>
        </g>
      ))}
    </>
  )
}

const FIGURES: Record<FigureName, { viewBox: string; label: string; body: () => ReactNode }> = {
  'sync-chain': {
    viewBox: '0 0 480 218',
    label: 'Four service calls drawn one after another on a time axis. The customer waits for the total.',
    body: SyncChain,
  },
  'broker-fanout': {
    viewBox: '0 0 480 198',
    label: 'The Order Service publishes OrderCreated to a broker, and the broker delivers it to Inventory, Notification and Analytics.',
    body: BrokerFanout,
  },
  channels: {
    viewBox: '0 0 480 310',
    label: 'Point to point delivers each message to one worker. Publish and subscribe delivers a copy to every subscriber.',
    body: Channels,
  },
  'order-flow': {
    viewBox: '0 0 480 288',
    label: 'Five services reacting to each other through five events, numbered in the order they are published.',
    body: OrderFlow,
  },
}

export default function EventDiagram({ name, title, caption }: { name: FigureName; title: string; caption?: string }) {
  const figure = FIGURES[name]
  return (
    <Frame title={title} caption={caption} viewBox={figure.viewBox} label={figure.label}>
      {figure.body()}
    </Frame>
  )
}
