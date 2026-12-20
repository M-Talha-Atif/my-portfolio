import type { Article } from './types'

export const duplicateEvents: Article = {
  slug: 'duplicate-events-in-event-driven-systems-and-how-to-handle-them',
  title: 'Duplicate Events in Event-Driven Systems, and How to Handle Them',
  description:
    'A broker that is unsure delivers an event again, so a service that charges a card has to hear the same event twice and act once.',
  category: 'Event-driven systems',
  tags: ['Event-Driven Architecture', 'Idempotency', 'Backend Engineering', 'System Design', 'Messaging'],
  date: '2026-12-20',
  source: 'Written for this site. It follows the online store from the first article. The amounts and ids are examples.',
  ogLines: ['Duplicate events', 'Why the same event arrives twice'],
  ogDescription: 'Why a broker delivers the same event again, and how a Payment service can hear it twice and charge once.',
  cover: '/covers/duplicate-events.png',
  blocks: [
    {
      type: 'p',
      text: `In [the first article](/writing/event-driven-architecture-how-systems-communicate-through-events) we followed one order through five services and saw that most brokers can deliver the same event more than once. That sounds like a small detail. It is not. If Payment hears the same event twice and charges the card both times, the customer has paid twice for one order.`,
    },
    {
      type: 'p',
      text: `This article explains why duplicates happen, why you cannot simply switch them off, and how to build a service that stays correct when they arrive. We keep the same online store, and we stay on one service, Payment, because it is the one where a repeat costs real money.`,
    },

    { type: 'h2', text: '1. The engineering problem with a customer charged twice' },
    {
      type: 'p',
      text: `Payment hears \`InventoryReserved\` for order \`ord_10482\`. It charges the card $148.50 and is about to tell the broker it is done. Then the Payment instance crashes. The broker never got that confirmation, so it does what it is built to do and delivers the event again. A new instance starts, hears \`InventoryReserved\`, and charges the card a second time.`,
    },
    {
      type: 'image',
      src: '/articles/duplicate-events/figure-1-delivered-twice.png',
      alt: 'Isometric drawing of an event broker on the left delivering the same event twice, once to a Payment instance shown in red that charges and then crashes, and once to a second Payment instance. Both send a charge to the card provider on the right, and the second charge is drawn in red.',
      width: 2400,
      height: 1600,
      caption: 'The broker cannot tell whether the crash came before the work, during it or after it. It only knows that no confirmation arrived.',
      full: '/articles/duplicate-events/figure-1-delivered-twice-large.png',
    },
    {
      type: 'p',
      text: `Nothing here is a broker bug. When the broker is unsure, delivering again is the safe choice, because the other choice is to drop the event and leave the order stuck.`,
    },

    { type: 'h2', text: '2. Why the same event arrives twice' },
    { type: 'p', text: `There are three common causes.` },
    {
      type: 'ul',
      items: [
        `**The consumer crashes before it confirms.** The work is done, the confirmation is never sent, and the broker delivers again. This is the story above.`,
        `**The confirmation is late or lost.** The consumer is slow, or the network drops its reply. The broker decides the consumer is gone and hands the event to another instance while the first one is still working.`,
        `**The producer publishes twice.** The producer sends an event, the broker's confirmation is lost, and the producer sends it again. The broker now holds two copies.`,
      ],
    },
    {
      type: 'p',
      text: `You can also cause it yourself. If you replay old events to rebuild a table or fix a bug, every service that hears them handles them a second time.`,
    },
    {
      type: 'image',
      src: '/articles/duplicate-events/figure-2-three-causes.png',
      alt: 'Isometric drawing with a producer on the left, an event broker in the middle and two consumers on the right. Three numbered marks show the three causes. The consumer at the top is red because it crashes before it confirms. The consumer at the bottom has a dashed confirmation line back to the broker that arrives late or not at all. A red line from the producer shows the same event being sent a second time.',
      width: 2400,
      height: 1600,
      caption: 'Each cause ends the same way. A service sees an event it has already seen.',
      full: '/articles/duplicate-events/figure-2-three-causes-large.png',
    },

    { type: 'h2', text: '3. Why not just ask for exactly once' },
    {
      type: 'p',
      text: `A consumer chooses when to confirm. If it confirms after the work, a crash means the event comes again, so the work may happen twice. This is called at least once. If it confirms before the work, a crash means the event is lost. This is called at most once. Most systems choose at least once, because a repeat can be handled and a lost event usually cannot.`,
    },
    {
      type: 'p',
      text: `Some brokers advertise exactly once, and it is worth reading what that covers. Kafka, for example, offers it for work that starts and ends inside Kafka, such as reading from one topic and writing to another. It cannot undo a card charge or an email, because those happen in other systems. So the rule for your own service is simple. Expect at least once delivery, and make the handler safe to run twice.`,
    },

    { type: 'h2', text: '4. Safe to run twice' },
    {
      type: 'jargon',
      term: 'Idempotent',
      text: `An action is idempotent when doing it twice leaves the system exactly as it would be after doing it once.`,
    },
    {
      type: 'p',
      text: `Some actions already are. Setting an order to CONFIRMED is one, and so is releasing the stock held for an order, since the second time there is nothing left to release. Some are not. Charging a card, adding 100 loyalty points, sending an email and adding 1 to a counter all change something every time.`,
    },
    {
      type: 'p',
      text: `For the second group there are two tools. One is to remember which events you have handled. The other is to give the outside world a key so that it recognizes a repeat. Most real handlers need both.`,
    },

    { type: 'h2', text: '5. Remember what you already handled' },
    {
      type: 'p',
      text: `Every event has an \`eventId\`, as we saw in the first article. Keep a table of the ids you have handled, and check it before doing any work.`,
    },
    {
      type: 'code',
      lang: 'sql',
      title: 'Record the id and the result together',
      code: `BEGIN;
INSERT INTO processed_events (event_id) VALUES ('b21e6d07-85aa-4f1c-a3d2-6c9e0f4b7a18');
INSERT INTO payments (order_id, status) VALUES ('ord_10482', 'AUTHORIZED');
COMMIT;`,
    },
    {
      type: 'p',
      text: `The \`event_id\` column has a unique constraint. If the id is already there, the first insert fails, and the service knows it has handled this event before. It skips the work and confirms the event.`,
    },
    {
      type: 'p',
      text: `The check and the work must sit in one database transaction. If they were two steps, a crash between them would leave either an id with no work done, which loses the work, or work with no id, which repeats it next time. In one transaction, both happen or neither does.`,
    },

    { type: 'h2', text: '6. Give the outside world a key' },
    {
      type: 'p',
      text: `The table only protects your own database. The card charge happens at the payment provider, outside the transaction. Suppose Payment charges the card and crashes before the commit. The table has no record, so when the event returns, Payment charges again.`,
    },
    {
      type: 'p',
      text: `The fix is an **idempotency key**, an id you send with the request so the provider can tell it is a repeat. Many payment providers accept one. Stripe, for example, takes an \`Idempotency-Key\` header. If the same key arrives twice, the provider returns the result of the first call and does not charge again.`,
    },
    {
      type: 'p',
      text: `The key has to stay the same on every retry. Build it from something in the event, such as the order id, and not from a new random value each time. A random key per attempt tells the provider every attempt is new, which is the opposite of what you want.`,
    },
    {
      type: 'image',
      src: '/articles/duplicate-events/figure-3-remembers.png',
      alt: 'Isometric drawing of an event broker on the left, a Payment service in the middle, a database cylinder labelled Processed events below it and a card provider on the right. A solid line carries the first delivery through Payment to the card provider. A dashed line carries the repeat delivery to Payment, which finds its id in the table and skips it.',
      width: 2400,
      height: 1600,
      caption: 'The table catches repeats of the event. The key catches repeats of the charge. Payment needs both.',
      full: '/articles/duplicate-events/figure-3-remembers-large.png',
    },

    { type: 'h2', text: '7. Where this still falls short' },
    {
      type: 'ul',
      items: [
        `**Not every action can take a key.** An email cannot be un-sent. If you send and then record, a crash can send it twice. If you record and then send, a crash can send it never. Choose by cost. A second "your order shipped" email is a small annoyance, and a second charge is not.`,
        `**The table grows.** Keep ids for as long as a duplicate can still arrive, which is at least as long as the broker keeps events, and delete older rows.`,
        `**The producer must reuse the same \`eventId\` when it retries.** If it builds a new event with a new id on every retry, two copies look like two different events.`,
        `**Duplicates are only one gap.** Events can also arrive out of order, and a producer can crash between saving and publishing. Later articles take those on.`,
      ],
    },

    { type: 'h2', text: '8. The same order, with the fix' },
    {
      type: 'p',
      text: `Replay the crash from section 1. Payment hears \`InventoryReserved\` and charges the card with the key \`pay-ord_10482\`. It crashes before it commits. The broker delivers the event again.`,
    },
    {
      type: 'p',
      text: `The new instance checks the table and finds no record, so it asks the provider to charge again, with the same key. The provider sees the key, returns the first charge's result and charges nothing. Payment then records the payment and the event id in one transaction and confirms the event.`,
    },
    {
      type: 'p',
      text: `If the event comes a third time, the table already has its id. Payment skips the work and confirms. The same event arrived three times, and the card was charged once.`,
    },
    {
      type: 'p',
      text: `If you want to watch an event being handled again after a crash, [the simulation in the first article](/writing/event-driven-architecture-how-systems-communicate-through-events#order-sim-title) has a switch for it. Turn on redelivery after a crash and run the flow.`,
    },
    {
      type: 'p',
      text: `Before you ship a consumer, ask four questions. Which field identifies an event? What happens if the handler runs twice? Does every outside call carry a key? How long do we keep the ids?`,
    },

    { type: 'h2', text: 'Further reading' },
    {
      type: 'ul',
      items: [
        `Gregor Hohpe and Bobby Woolf, [Idempotent Receiver](https://www.enterpriseintegrationpatterns.com/patterns/messaging/IdempotentReceiver.html), the standard description of this pattern.`,
        `Stripe, [Idempotent requests](https://docs.stripe.com/api/idempotent_requests), how one provider handles the key.`,
        `Apache Kafka documentation, [Message delivery semantics](https://kafka.apache.org/documentation/#semantics), for what at least once and exactly once mean in Kafka.`,
      ],
    },
  ],
}
