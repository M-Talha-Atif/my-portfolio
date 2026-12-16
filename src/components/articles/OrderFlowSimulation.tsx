'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Check } from 'lucide-react'
import {
  HAPPY,
  NO_DOWN,
  SERVICES,
  SERVICE_NAME,
  blockedByOutage,
  canStep,
  initialSim,
  isStuck,
  placeOrder,
  step,
  type Config,
  type Sim,
  type Svc,
} from '@/lib/articles/order-sim'

// Replays the order flow from the article. The model is an illustration of who hears what and when.
// It is not a broker and the steps are not timed.

type Toggle = 'cardDeclined' | 'outOfStock' | 'inventoryCrashes' | 'paymentCrashes' | 'redeliverAfterCrash'

const TOGGLES: { key: Toggle; label: string; detail: string }[] = [
  { key: 'cardDeclined', label: 'Card is declined', detail: 'Payment publishes PaymentFailed' },
  { key: 'outOfStock', label: 'Item is out of stock', detail: 'Inventory publishes InventoryRejected' },
  { key: 'inventoryCrashes', label: 'Inventory crashes before publishing', detail: 'It reserves the stock, then dies before InventoryReserved goes out' },
  { key: 'paymentCrashes', label: 'Payment crashes before publishing', detail: 'It charges the card, then dies before PaymentAuthorized goes out' },
  { key: 'redeliverAfterCrash', label: 'Broker redelivers after a crash', detail: 'The event is handled again, and the service does not check for repeats' },
]

const PRESETS: { name: string; cfg: Config }[] = [
  { name: 'Happy path', cfg: HAPPY },
  { name: 'Notification down', cfg: { ...HAPPY, down: { ...NO_DOWN, notification: true } } },
  { name: 'Card declined', cfg: { ...HAPPY, cardDeclined: true } },
  { name: 'Payment crashes', cfg: { ...HAPPY, paymentCrashes: true } },
  { name: 'Payment crashes and redelivery', cfg: { ...HAPPY, paymentCrashes: true, redeliverAfterCrash: true } },
]

const STEP_MS = 650

function facts(svc: Svc, s: Sim): string {
  switch (svc) {
    case 'order':
      return s.orderStatus === 'none' ? 'no order yet' : `order is ${s.orderStatus}`
    case 'inventory':
      return `${s.reservations} reservation${s.reservations === 1 ? '' : 's'} held`
    case 'payment':
      return `${s.charges} charge${s.charges === 1 ? '' : 's'}`
    case 'shipping':
      return `${s.shipments} shipment${s.shipments === 1 ? '' : 's'}`
    case 'notification':
      return `${s.emails.length} email${s.emails.length === 1 ? '' : 's'} sent`
  }
}

function customerView(s: Sim, cfg: Config): string {
  if (s.orderStatus === 'none') return 'Nothing yet. Press Place order.'
  if (s.orderStatus === 'PENDING') return 'We received your order.'
  if (s.orderStatus === 'CONFIRMED') {
    return s.shipments > 0 ? 'Your order is confirmed and has shipped.' : 'Your order is confirmed.'
  }
  return cfg.cardDeclined ? 'Your payment was declined, so the order was cancelled.' : 'Your order was cancelled.'
}

function problem(s: Sim, cfg: Config): string | null {
  if (s.charges > 1) return `The card was charged ${s.charges} times for one order. Payment handled the same event twice and had no way to notice.`
  if (isStuck(s)) {
    return s.charges > 0
      ? 'The order is stuck as PENDING, but the card has been charged. No event is left that could tell the Order Service.'
      : 'The order is stuck as PENDING. No event is left that could move it forward.'
  }
  if (blockedByOutage(s, cfg)) return 'Events are waiting for a service that is down. They stay in the broker until it comes back.'
  return null
}

export default function OrderFlowSimulation() {
  const [cfg, setCfg] = useState<Config>(HAPPY)
  const [sim, setSim] = useState<Sim>(initialSim)
  const [running, setRunning] = useState(false)
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)
  const cfgRef = useRef(cfg)
  const logEnd = useRef<HTMLOListElement | null>(null)

  useEffect(() => {
    cfgRef.current = cfg
  }, [cfg])

  const stopTimer = useCallback(() => {
    if (timer.current !== null) clearInterval(timer.current)
    timer.current = null
  }, [])

  useEffect(() => stopTimer, [stopTimer])

  useEffect(() => {
    const el = logEnd.current
    if (el) el.scrollTop = el.scrollHeight
  }, [sim.log.length])

  const reset = useCallback(
    (next?: Config) => {
      stopTimer()
      setRunning(false)
      setSim(initialSim())
      if (next) setCfg(next)
    },
    [stopTimer],
  )

  const place = () => setSim((s) => placeOrder(s, cfg))
  const advance = () => setSim((s) => step(s, cfg))

  const play = () => {
    stopTimer()
    setRunning(true)
    timer.current = setInterval(() => {
      setSim((s) => {
        if (!canStep(s, cfgRef.current)) {
          stopTimer()
          setRunning(false)
          return s
        }
        return step(s, cfgRef.current)
      })
    }, STEP_MS)
  }

  const flip = (key: Toggle) => {
    if (sim.orderStatus !== 'none') return
    setCfg((c) => ({ ...c, [key]: !c[key] }))
  }

  const toggleDown = (svc: Svc) => setCfg((c) => ({ ...c, down: { ...c.down, [svc]: !c.down[svc] } }))

  const started = sim.orderStatus !== 'none'
  const msg = problem(sim, cfg)

  return (
    <section className="card my-8" aria-labelledby="order-sim-title">
      <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 id="order-sim-title" className="t3">
          Run the order flow
        </h3>
        <span className="font-mono text-xs text-subtext">an illustration, not a measurement</span>
      </div>
      <p className="mb-5 max-w-3xl text-sm leading-relaxed text-subtext">
        Place an order and press Step to let every service that is up handle one waiting event. Take a service down, decline the
        card or crash a service between its two jobs, and watch which services find out and which do not.
      </p>

      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="meta mr-1">Scenario</span>
        {PRESETS.map((p) => (
          <button key={p.name} type="button" className="chip" onClick={() => reset(p.cfg)}>
            {p.name}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          <div className="meta mb-2">Things that go wrong</div>
          <ul className="mb-4 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
            {TOGGLES.map((t) => {
              const on = cfg[t.key]
              return (
                <li key={t.key}>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={on}
                    disabled={started}
                    onClick={() => flip(t.key)}
                    className="flex w-full items-start gap-3 px-3 py-2.5 text-left transition-colors hover:bg-[var(--color-surface)] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <span
                      aria-hidden
                      className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border ${
                        on ? 'border-[var(--color-accent-solid)] bg-[var(--color-accent-solid)] text-[var(--color-on-accent)]' : 'border-[var(--color-border-strong)] text-transparent'
                      }`}
                    >
                      <Check size={12} strokeWidth={3} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-medium text-heading">{t.label}</span>
                      <span className="block text-xs leading-snug text-subtext">{t.detail}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>

          <div className="meta mb-2">Services that are down</div>
          <div className="mb-5 flex flex-wrap gap-2">
            {SERVICES.map((svc) => (
              <button
                key={svc}
                type="button"
                role="switch"
                aria-checked={cfg.down[svc]}
                onClick={() => toggleDown(svc)}
                className={`chip ${cfg.down[svc] ? 'border-[var(--red)] text-[var(--red)]' : ''}`}
              >
                {SERVICE_NAME[svc]}
                {cfg.down[svc] ? ' is down' : ' is up'}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="btn btn-p btn-s" onClick={place} disabled={started || cfg.down.order}>
              Place order
            </button>
            <button type="button" className="btn btn-s" onClick={advance} disabled={!canStep(sim, cfg) || running}>
              Step
            </button>
            <button type="button" className="btn btn-s" onClick={play} disabled={!canStep(sim, cfg) || running}>
              {running ? 'Running' : 'Run to the end'}
            </button>
            <button type="button" className="btn btn-s" onClick={() => reset()}>
              Reset
            </button>
          </div>
          {cfg.down.order && !started && <p className="mt-2 text-xs text-subtext">The Order Service is down, so no order can be placed.</p>}
        </div>

        <div className="min-w-0">
          <div className="meta mb-2">The services</div>
          <ul className="mb-4 space-y-2">
            {SERVICES.map((svc) => (
              <li
                key={svc}
                className={`flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-base border px-3 py-2 ${
                  cfg.down[svc] ? 'border-dashed border-[var(--red)]' : 'border-[var(--color-border)]'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-heading">
                    {SERVICE_NAME[svc]}
                    <span className={`ml-2 font-mono text-xs font-normal ${cfg.down[svc] ? 'text-[var(--red)]' : 'text-subtext'}`}>
                      {cfg.down[svc] ? 'down' : 'up'}
                    </span>
                  </div>
                  <div className="font-mono text-xs tabular-nums text-subtext">{facts(svc, sim)}</div>
                </div>
                <div className="flex min-h-[1.5rem] flex-wrap items-center gap-1" aria-label={`${SERVICE_NAME[svc]} has ${sim.queues[svc].length} waiting`}>
                  {sim.queues[svc].length === 0 ? (
                    <span className="font-mono text-xs text-subtext">nothing waiting</span>
                  ) : (
                    sim.queues[svc].map((e, i) => (
                      <span key={`${e}-${i}`} className="rounded-[2px] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-1.5 py-0.5 font-mono text-[11px] text-heading">
                        {e}
                      </span>
                    ))
                  )}
                </div>
              </li>
            ))}
          </ul>

          <div className="meta mb-1">What the customer sees</div>
          <p className="mb-3 font-serif text-lg text-heading" aria-live="polite">
            {customerView(sim, cfg)}
          </p>
          {msg && (
            <p className="call call-amber mb-3 text-sm leading-6" role="status">
              {msg}
            </p>
          )}
        </div>
      </div>

      <div className="meta mb-2 mt-5">What happened</div>
      <ol ref={logEnd} className="max-h-56 space-y-1 overflow-y-auto border-y border-[var(--color-border)] py-2 font-mono text-xs leading-5" aria-live="polite">
        {sim.log.length === 0 ? (
          <li className="text-subtext">Nothing has happened yet.</li>
        ) : (
          sim.log.map((l, i) => (
            <li key={i} className={`grid grid-cols-[2rem_minmax(0,1fr)] gap-2 ${l.kind === 'warn' ? 'text-[var(--red)]' : l.kind === 'event' ? 'text-heading' : 'text-subtext'}`}>
              <span className="tabular-nums text-subtext">{l.n === 0 ? '--' : `#${l.n}`}</span>
              <span>{l.text}</span>
            </li>
          ))
        )}
      </ol>
      <p className="mt-3 text-xs leading-relaxed text-subtext">
        The simulation lets each service handle one event per step and has no retries, duplicate checks or outbox. It shows the gaps the
        article describes. It does not show how a real broker behaves.
      </p>
    </section>
  )
}
