// A small model of the order flow from the event-driven article. It is an illustration, not a broker.
// Each service has a queue of events waiting for it. One step lets every service that is up handle
// the oldest event in its own queue. Nothing here is measured. It only shows who hears what, and when.

export type Svc = 'order' | 'inventory' | 'payment' | 'shipping' | 'notification'

export const SERVICES: Svc[] = ['order', 'inventory', 'payment', 'shipping', 'notification']

export const SERVICE_NAME: Record<Svc, string> = {
  order: 'Order',
  inventory: 'Inventory',
  payment: 'Payment',
  shipping: 'Shipping',
  notification: 'Notification',
}

const SUBSCRIPTIONS: Record<Svc, string[]> = {
  order: ['PaymentAuthorized', 'PaymentFailed', 'InventoryRejected'],
  inventory: ['OrderCreated', 'OrderCancelled'],
  payment: ['InventoryReserved'],
  shipping: ['OrderConfirmed'],
  notification: ['OrderConfirmed', 'ShipmentCreated', 'OrderCancelled'],
}

export type Config = {
  down: Record<Svc, boolean>
  cardDeclined: boolean
  outOfStock: boolean
  inventoryCrashes: boolean
  paymentCrashes: boolean
  redeliverAfterCrash: boolean
}

export type OrderStatus = 'none' | 'PENDING' | 'CONFIRMED' | 'CANCELLED'

export type LogLine = { n: number; kind: 'event' | 'note' | 'warn'; text: string }

export type Sim = {
  tick: number
  eventCount: number
  queues: Record<Svc, string[]>
  orderStatus: OrderStatus
  reservations: number
  charges: number
  shipments: number
  emails: string[]
  inventoryCrashSpent: boolean
  paymentCrashSpent: boolean
  log: LogLine[]
}

export const NO_DOWN: Record<Svc, boolean> = {
  order: false,
  inventory: false,
  payment: false,
  shipping: false,
  notification: false,
}

export const HAPPY: Config = {
  down: NO_DOWN,
  cardDeclined: false,
  outOfStock: false,
  inventoryCrashes: false,
  paymentCrashes: false,
  redeliverAfterCrash: false,
}

export function initialSim(): Sim {
  return {
    tick: 0,
    eventCount: 0,
    queues: { order: [], inventory: [], payment: [], shipping: [], notification: [] },
    orderStatus: 'none',
    reservations: 0,
    charges: 0,
    shipments: 0,
    emails: [],
    inventoryCrashSpent: false,
    paymentCrashSpent: false,
    log: [],
  }
}

function note(s: Sim, kind: LogLine['kind'], text: string): Sim {
  return { ...s, log: [...s.log, { n: s.tick, kind, text }] }
}

function publish(s: Sim, from: Svc, type: string): Sim {
  const queues = { ...s.queues }
  const heard: string[] = []
  for (const svc of SERVICES) {
    if (SUBSCRIPTIONS[svc].includes(type)) {
      queues[svc] = [...queues[svc], type]
      heard.push(SERVICE_NAME[svc])
    }
  }
  const to = heard.length > 0 ? `heard by ${heard.join(' and ')}` : 'nobody is subscribed'
  return note({ ...s, queues, eventCount: s.eventCount + 1 }, 'event', `${SERVICE_NAME[from]} published ${type}, ${to}.`)
}

export function placeOrder(s: Sim, cfg: Config): Sim {
  if (s.orderStatus !== 'none' || cfg.down.order) return s
  const next = note({ ...s, orderStatus: 'PENDING' }, 'note', 'Order saved the order as PENDING.')
  return publish(next, 'order', 'OrderCreated')
}

function handle(s: Sim, svc: Svc, type: string, cfg: Config): Sim {
  switch (svc) {
    case 'order': {
      if (type === 'PaymentAuthorized') {
        const next = note({ ...s, orderStatus: 'CONFIRMED' }, 'note', 'Order marked the order CONFIRMED.')
        return publish(next, 'order', 'OrderConfirmed')
      }
      const next = note({ ...s, orderStatus: 'CANCELLED' }, 'note', `Order marked the order CANCELLED after ${type}.`)
      return publish(next, 'order', 'OrderCancelled')
    }
    case 'inventory': {
      if (type === 'OrderCancelled') {
        if (s.reservations > 0) {
          const next = note({ ...s, reservations: s.reservations - 1 }, 'note', 'Inventory found a reservation and released the stock.')
          return publish(next, 'inventory', 'InventoryReleased')
        }
        return note(s, 'note', 'Inventory holds no reservation for this order, so there is nothing to release.')
      }
      if (cfg.outOfStock) return publish(s, 'inventory', 'InventoryRejected')
      if (cfg.inventoryCrashes && !s.inventoryCrashSpent) {
        const next = note(
          { ...s, reservations: s.reservations + 1, inventoryCrashSpent: true },
          'warn',
          'Inventory reserved the stock, then crashed before it could publish InventoryReserved.',
        )
        return cfg.redeliverAfterCrash
          ? note({ ...next, queues: { ...next.queues, inventory: [type, ...next.queues.inventory] } }, 'note', 'The broker redelivers OrderCreated to Inventory after the restart.')
          : next
      }
      return publish({ ...s, reservations: s.reservations + 1 }, 'inventory', 'InventoryReserved')
    }
    case 'payment': {
      if (cfg.paymentCrashes && !s.paymentCrashSpent) {
        const next = note(
          { ...s, charges: s.charges + 1, paymentCrashSpent: true },
          'warn',
          'Payment charged the card, then crashed before it could publish PaymentAuthorized.',
        )
        return cfg.redeliverAfterCrash
          ? note({ ...next, queues: { ...next.queues, payment: [type, ...next.queues.payment] } }, 'note', 'The broker redelivers InventoryReserved to Payment after the restart.')
          : next
      }
      if (cfg.cardDeclined) return publish(s, 'payment', 'PaymentFailed')
      return publish({ ...s, charges: s.charges + 1 }, 'payment', 'PaymentAuthorized')
    }
    case 'shipping': {
      return publish({ ...s, shipments: s.shipments + 1 }, 'shipping', 'ShipmentCreated')
    }
    case 'notification': {
      const mail =
        type === 'OrderConfirmed' ? 'order confirmed' : type === 'ShipmentCreated' ? 'order shipped' : 'order cancelled'
      return note({ ...s, emails: [...s.emails, mail] }, 'note', `Notification sent the "${mail}" email.`)
    }
  }
}

export function step(s: Sim, cfg: Config): Sim {
  // Work out who can act this round from the queues as they stand now,
  // so an event published during the round is picked up in the next one.
  const ready = SERVICES.filter((svc) => !cfg.down[svc] && s.queues[svc].length > 0)
  if (ready.length === 0) return s
  let next: Sim = { ...s, tick: s.tick + 1 }
  for (const svc of ready) {
    const [type, ...rest] = next.queues[svc]
    next = { ...next, queues: { ...next.queues, [svc]: rest } }
    next = handle(next, svc, type, cfg)
  }
  return next
}

export function waiting(s: Sim): number {
  return SERVICES.reduce((sum, svc) => sum + s.queues[svc].length, 0)
}

/** True when events are waiting, but only for services that are down. */
export function blockedByOutage(s: Sim, cfg: Config): boolean {
  return waiting(s) > 0 && SERVICES.every((svc) => cfg.down[svc] || s.queues[svc].length === 0)
}

export function isStuck(s: Sim): boolean {
  return s.orderStatus === 'PENDING' && waiting(s) === 0
}

export function canStep(s: Sim, cfg: Config): boolean {
  return SERVICES.some((svc) => !cfg.down[svc] && s.queues[svc].length > 0)
}
