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
      text: `This article explains why duplicates happen, why you cannot simply switch them off, and then walks through seven ways to handle them. Each way comes with a small scenario from the same online store, some code, and a note on when it is the right choice. There is no single fix. The right one depends on what the handler does.`,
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
      text: `Some actions already are. Setting an order to CONFIRMED is one. Some are not. Charging a card, adding 100 loyalty points, sending an email and subtracting 2 from a stock count all change something every time.`,
    },
    {
      type: 'p',
      text: `Everything below is a way to turn the second kind into the first kind. The ways fall into three groups. Some change the action itself. Some use your own database to catch the repeat. Some deal with the outside world, where your database cannot help.`,
    },
    {
      type: 'image',
      src: '/articles/duplicate-events/figure-4-where-each-way-sits.png',
      alt: 'Isometric drawing with a producer on the left, an event broker in the middle, a Payment service beside it, a database cylinder below Payment and an outside service stack on the right. Numbered labels mark where each fix lives. One marks the producer, two the Payment handler, three the database that belongs to the consumer for ways one to five, and four the outside service for ways six and seven.',
      width: 2400,
      height: 1600,
      caption: 'Seven ways, shown where they sit. Most live in the consumer and its own database.',
      full: '/articles/duplicate-events/figure-4-where-each-way-sits-large.png',
    },

    { type: 'h2', text: '5. Five ways to stay safe inside your own database' },

    { type: 'h3', text: 'Way 1. Change the action so a repeat does nothing' },
    {
      type: 'p',
      text: `**Scenario.** Inventory hears \`OrderPlaced\` and reserves 2 units of \`SKU-77\`. The first version subtracts from the stock count.`,
    },
    {
      type: 'code',
      lang: 'sql',
      title: 'Not safe. Two events remove 4 units',
      code: `UPDATE stock SET quantity = quantity - 2 WHERE sku = 'SKU-77';`,
    },
    {
      type: 'p',
      text: `Hear the event twice and 4 units are gone. Change the data instead. Record what each order holds, and work out the available stock from those records.`,
    },
    {
      type: 'code',
      lang: 'sql',
      title: 'Safe. The second insert finds the row and does nothing',
      code: `INSERT INTO reservations (order_id, sku, quantity)
VALUES ('ord_10482', 'SKU-77', 2)
ON CONFLICT (order_id, sku) DO NOTHING;`,
    },
    {
      type: 'p',
      text: `Available stock is the stock on hand minus the sum of the reservations, so it is right however many times the event arrives. **Use it when** you can describe the result as "this order holds 2 units" and not as "subtract 2". Set a value. Do not add to one.`,
    },

    { type: 'h3', text: 'Way 2. Let the database refuse the repeat' },
    {
      type: 'p',
      text: `**Scenario.** Loyalty hears \`OrderPaid\` and adds 100 points. A repeat would add another 100. Keep a ledger with one row for each reason a customer earned points, and make the pair unique.`,
    },
    {
      type: 'code',
      lang: 'sql',
      title: 'One row for each order and reason',
      code: `CREATE TABLE loyalty_ledger (
  customer_id TEXT,
  order_id    TEXT,
  reason      TEXT,
  points      INT,
  UNIQUE (order_id, reason)
);

INSERT INTO loyalty_ledger (customer_id, order_id, reason, points)
VALUES ('cus_881', 'ord_10482', 'purchase', 100)
ON CONFLICT (order_id, reason) DO NOTHING;`,
    },
    {
      type: 'p',
      text: `The balance is the sum of the ledger. The database enforces the rule, so even a bug in the handler cannot award the same order twice. **Use it when** each business fact, such as "points for order X", should exist exactly once. The key comes from the business and not from the event.`,
    },

    { type: 'h3', text: 'Way 3. Remember which events you have handled' },
    {
      type: 'p',
      text: `**Scenario.** Payment records a payment for an order. There is no natural key to lean on, so keep a table of the event ids you have handled and check it before doing any work. Every event has an \`eventId\`, as we saw in the first article.`,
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
      text: `The check and the work must sit in one database transaction. If they were two steps, a crash between them would leave either an id with no work done, which loses the work, or work with no id, which repeats it next time. In one transaction, both happen or neither does. **Use it when** the handler has no natural key, or when you want one rule that covers every handler in the service.`,
    },

    { type: 'h3', text: 'Way 4. Check the state before you act' },
    {
      type: 'p',
      text: `**Scenario.** Shipping hears \`OrderPaid\` and moves the order to READY_TO_SHIP. The same event arrives twice. A late one even arrives after the customer cancelled. Let the update say what it expects.`,
    },
    {
      type: 'code',
      lang: 'sql',
      title: 'Only move forward from the step you expect',
      code: `UPDATE orders
SET status = 'READY_TO_SHIP'
WHERE id = 'ord_10482' AND status = 'PAID';`,
    },
    {
      type: 'p',
      text: `If the update changes one row, this was the first time, so go on and print the label. If it changes none, the order is already past that step, or was cancelled, so skip. A repeat does nothing, and a cancelled order never gets a label. Log the skipped case, because "changed nothing" can also mean something is wrong.`,
    },
    {
      type: 'p',
      text: `**Use it when** the event moves a thing through known steps. The order's own status is the memory.`,
    },

    { type: 'h3', text: 'Way 5. Put a version on the data' },
    {
      type: 'p',
      text: `**Scenario.** A customer changes their delivery address twice in a minute. The events arrive as version 2, then version 1, then version 2 again. Give each change a version number and apply it only if it is newer than what you hold.`,
    },
    {
      type: 'code',
      lang: 'sql',
      title: 'Apply only a newer version',
      code: `UPDATE addresses
SET street = 'Mall Road 12', version = 2
WHERE customer_id = 'cus_881' AND version < 2;`,
    },
    {
      type: 'p',
      text: `Version 2 applies once. The late version 1 changes nothing. The second copy of version 2 changes nothing. One rule handles repeats and old events together. **Use it when** the newest value must win, such as a profile, a price or an address. The producer has to number its changes, and the number has to go up.`,
    },

    { type: 'h2', text: '6. Two ways to stay safe when the outside world is involved' },
    {
      type: 'p',
      text: `Everything so far lives inside your database. A card charge or an email happens somewhere else, outside your transaction, so your table cannot protect it. Suppose Payment charges the card and crashes before the commit. The table has no record, so when the event returns, Payment charges again.`,
    },

    { type: 'h3', text: 'Way 6. Give the outside service a key' },
    {
      type: 'p',
      text: `An **idempotency key** is an id you send with the request so the other service can tell a repeat from a new request. Many payment providers accept one. Stripe, for example, takes an \`Idempotency-Key\` header. If the same key arrives twice, the provider returns the saved result of the first call and does not charge again.`,
    },
    {
      type: 'code',
      lang: 'js',
      title: 'The same key on every try',
      code: `await stripe.paymentIntents.create(
  { amount: 14850, currency: 'usd', customer: 'cus_881' },
  { idempotencyKey: 'pay-' + event.orderId }
);`,
    },
    {
      type: 'p',
      text: `The key has to stay the same on every retry. Build it from something in the event, such as the order id, or make one once and save it with the order. A new random key on each attempt tells the provider every attempt is new, which is the opposite of what you want.`,
    },
    {
      type: 'p',
      text: `Two limits worth knowing. Stripe keeps a key for at least 24 hours, so it protects against quick retries and not against a repeat a week later. And it returns an error if you reuse a key with a different request, so the key must always go with the same amount and customer.`,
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
    {
      type: 'p',
      text: `**Use it when** the other service supports a key, and the action costs money or cannot be undone.`,
    },

    { type: 'h3', text: 'Way 7. Claim first, or send first, and choose by cost' },
    {
      type: 'p',
      text: `**Scenario.** Notifications hears \`OrderShipped\` and sends an email. Most email services have no key, so you pick which mistake you can live with.`,
    },
    {
      type: 'p',
      text: `*Claim first.* Write a row that says the email is yours to send, and send only if the row was new.`,
    },
    {
      type: 'code',
      lang: 'sql',
      title: 'Claim the email, then send it',
      code: `INSERT INTO email_log (order_id, kind)
VALUES ('ord_10482', 'shipped')
ON CONFLICT (order_id, kind) DO NOTHING
RETURNING order_id;`,
    },
    {
      type: 'p',
      text: `If a row comes back, send the email. If nothing comes back, someone already did. The risk is a crash after the claim and before the send, so the customer never gets the email.`,
    },
    {
      type: 'p',
      text: `*Send first.* Send the email, then record it. The risk flips. A crash between the send and the record means the email goes out twice.`,
    },
    {
      type: 'p',
      text: `A second "your order shipped" email is a small annoyance, so send first is fine there. A missing receipt can cost a support ticket, so claim first, and add a retry job for rows that were claimed but never sent. Pick by what hurts less. **Use it when** the outside action has no key and nothing in your control can make it safe.`,
    },

    { type: 'h2', text: '7. Stop the duplicates at the source' },
    {
      type: 'p',
      text: `Handling a duplicate is the last line of defence. It is cheaper if fewer arrive.`,
    },
    {
      type: 'ul',
      items: [
        `**The producer reuses the same id.** Order publishes \`OrderPlaced\`, never hears back, and publishes again. If the second attempt builds a new event with a new id, two copies look like two different events, and none of the ways above can tell. Create the id once, save it with the order, and send the same id on every retry.`,
        `**Some brokers drop producer repeats for you.** Amazon SQS FIFO queues, for example, do not add a message again if you retry the send with the same deduplication id within five minutes. Kafka's idempotent producer, on by default since version 3.0, stops a retry from writing the same message twice. Both help only with the producer cause. A restarted producer, or a consumer that crashes, still needs the ways above.`,
        `**Replays need their own plan.** Say you replay last month's events to rebuild a report, and Notifications is listening. It sends last month's emails again. Run a replay through consumers that only update read data, or give the replay its own queue.`,
      ],
    },

    { type: 'h2', text: '8. Which way to use' },
    {
      type: 'table',
      head: ['The handler does', 'Use', 'Example'],
      rows: [
        ['Something you can write as "set"', 'Way 1, change the action', 'Order status, reservations'],
        ['Records one thing for each business fact', 'Way 2, unique constraint', 'Loyalty points for an order'],
        ['Has no natural key, inside your database', 'Way 3, processed ids', 'Recording a payment'],
        ['Moves a thing through steps', 'Way 4, state check', 'PAID to READY_TO_SHIP'],
        ['Must keep the newest value', 'Way 5, version', 'Delivery address'],
        ['Calls a service that charges money', 'Way 6, idempotency key', 'Card charge'],
        ['Calls a service with no key', 'Way 7, claim or send first', 'Shipped email'],
        ['Costs almost nothing when repeated', 'Accept it', 'A page view counter'],
      ],
    },
    {
      type: 'p',
      text: `The last row is real. Protect the handlers where a repeat costs money, trust or a stuck order. Real handlers often use more than one. Payment uses Way 3 for its own database and Way 6 for the provider. Shipping uses Way 4 and Way 7.`,
    },

    { type: 'h2', text: '9. Where this still falls short' },
    {
      type: 'ul',
      items: [
        `**The table grows.** Keep ids for as long as a duplicate can still arrive, which is at least as long as the broker keeps events, and delete older rows.`,
        `**Skipping must still confirm.** When the handler finds a repeat and does nothing, it still has to confirm the event. Otherwise the broker keeps sending it.`,
        `**Duplicates are only one gap.** Events can also arrive out of order, and a producer can crash between saving and publishing. Version numbers help a little with order. Later articles take both on properly.`,
      ],
    },

    { type: 'h2', text: '10. The same order, with the fix' },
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
      text: `Before you ship a consumer, ask five questions. Which field identifies an event? What happens if the handler runs twice? Does every outside call carry a key? What does the handler do with an event that is older than the data it holds? How long do we keep the ids?`,
    },

    { type: 'h2', text: 'Further reading' },
    {
      type: 'ul',
      items: [
        `Gregor Hohpe and Bobby Woolf, [Idempotent Receiver](https://www.enterpriseintegrationpatterns.com/patterns/messaging/IdempotentReceiver.html), the standard description of this pattern.`,
        `Stripe, [Idempotent requests](https://docs.stripe.com/api/idempotent_requests), how one provider handles the key.`,
        `Apache Kafka documentation, [Message delivery semantics](https://kafka.apache.org/documentation/#semantics), for what at least once and exactly once mean in Kafka.`,
        `Amazon SQS, [Exactly-once processing in FIFO queues](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-exactly-once-processing.html), for the five minute deduplication window.`,
      ],
    },
  ],
}
