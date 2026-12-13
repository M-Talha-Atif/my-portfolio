import type { Article } from './types'

export const eventDrivenArchitecture: Article = {
  slug: 'event-driven-architecture-how-systems-communicate-through-events',
  title: 'Event-Driven Architecture: Understanding How Systems Communicate Through Events',
  description:
    'Services that announce what happened stop waiting on each other. In return they take on backlogs, repeats and gaps that direct calls never had.',
  category: 'Event-driven systems',
  tags: ['Event-Driven Architecture', 'Backend Engineering', 'System Design', 'Messaging', 'Microservices'],
  date: '2026-12-12',
  source: 'Written for this site. The simulation in section 12 is an illustration, not a measurement.',
  ogLines: ['Event-driven architecture', 'How services talk through events'],
  ogDescription: 'One online store order, five services, and what changes when they announce events instead of calling each other.',
  cover: '/covers/event-driven-architecture.png',
  blocks: [
    {
      type: 'p',
      text: `Most backend systems start with services calling each other directly. Service A needs something from service B, so it sends a request and waits for the answer. This works well enough that many teams never question it, until a slow dependency such as the email service starts delaying or failing orders.`,
    },
    {
      type: 'p',
      text: `This article builds the mental model for the alternative, where services announce what happened and other services react to it. We will follow one example throughout, an online store processing an order, and we will stay at the level of concepts and design. Broker internals, failure handling and operations come in later articles. The foundations need to be right first, because most mistakes in event-driven design come from a handful of ideas that sound alike but behave differently, such as events and commands.`,
    },

    { type: 'h2', text: '1. The engineering problem with a checkout that does everything itself' },
    {
      type: 'p',
      text: `A customer presses Place order. The Order Service now has to reserve stock, charge the card, send a confirmation email and ask the warehouse to ship. The most direct design is for the Order Service to call each of those services in turn and wait for every answer before moving on.`,
    },
    {
      type: 'image',
      src: '/articles/event-driven-architecture/figure-1-the-chain.png',
      alt: 'Isometric drawing of the Order Service on the left calling Inventory, Payment, Notification and Shipping one after another along a single route. Each service is labelled with an illustrative delay of 80, 600, 300 and 250 milliseconds.',
      width: 2400,
      height: 1600,
      caption: 'The latencies are illustrative, not measured. The customer waits for the sum of all four, about 1.2 seconds if nothing goes wrong.',
      full: '/articles/event-driven-architecture/figure-1-the-chain-large.png',
    },
    {
      type: 'p',
      text: `The customer waits for the sum of all those calls, and in a typical service that handles one request per thread, the thread is held for the same time. A service has a limited number of threads. Non-blocking frameworks make waiting cheaper, but the customer's request still cannot finish until the last call returns.`,
    },
    {
      type: 'p',
      text: `The Order Service also has to know every service it calls, including its address, its API and what its errors mean. When the business asks for loyalty points, the Order Service gets changed and redeployed to call a fifth service, even though nothing about creating an order has changed.`,
    },
    {
      type: 'p',
      text: `Availability compounds as well. Suppose each of the five services involved, the Order Service and the four it calls, is available 99.9% of the time, which is about 43 minutes of downtime in a 30-day month. If checkout needs all five at the same moment, with no retries, fallbacks or cached answers, and the services fail independently of each other, then checkout is available about 0.999 to the fifth power, roughly 99.5%. That is around 3.6 hours of downtime a month. Real systems differ from this in both directions. Retries and fallbacks improve the figure, while shared databases, shared networks and deploys that go out together make failures correlated, and correlation can push the result either way depending on whether the failures overlap or cascade. The number is an illustration of how a chain of dependencies lowers availability and should not be read as a forecast.`,
    },
    {
      type: 'p',
      text: `A slow service is often harder to deal with than one that is down. A dead dependency usually fails fast with a connection error that the caller can handle, whereas a slow one holds the caller's threads and connections for as long as it takes to answer. Suppose the email service starts taking 20 seconds per request. Threads in the Order Service pile up waiting on it, and once the pool is exhausted the Order Service cannot serve any request, including the ones that never needed email. Timeouts limit the damage, but they have to be chosen carefully, and the retries that follow add more load on top.`,
    },
    {
      type: 'p',
      text: `There is also partial failure. The payment goes through, the email call fails, and the Order Service returns an error. The customer has been charged and is told the order failed. The caller now has to decide between refunding, retrying the email or retrying the whole order, and none of those is clean.`,
    },
    {
      type: 'p',
      text: `Saving the order is the only step required before we can tell the customer we received it. The remaining steps can happen after that point, and event-driven design is a way of organizing them.`,
    },

    { type: 'h2', text: '2. What is an event?' },
    {
      type: 'p',
      text: `An **event** is a record that something happened. It is a fact about the past, which is why events are named in the past tense, like \`OrderCreated\`, \`PaymentAuthorized\` or \`InventoryReserved\`. Once an event is published, the producer does not edit or withdraw it, because the thing it describes has already happened. If the order is cancelled later, that is a new fact and gets a new event, \`OrderCancelled\`.`,
    },
    {
      type: 'p',
      text: `Events fall roughly into two groups. Business events describe something the business cares about, such as an order being created or a payment failing. Technical events describe something the system did, such as a file upload finishing or a service restarting. Services collaborate through business events, so those are the ones this article is about. Technical events mostly feed monitoring.`,
    },
    {
      type: 'p',
      text: `Every event carries an identity made up of a unique ID, a type, a timestamp and the name of the service that produced it. Consumers need these to recognize an event they have already seen, to trace it across services and to reason about order.`,
    },
    {
      type: 'p',
      text: `Events are treated as immutable because other services may already have acted on the original by the time anyone would edit it, and an edited history would leave them with a version of events that never existed for them. What happens when an event turns out to be wrong depends on what was wrong. If the event correctly recorded what was true when it was published and the situation changed afterwards, a new event describes the change, as with \`OrderCancelled\`. If the producer published incorrect data, say a wrong shipping address, the original stays as it is, since it is still an accurate record of what was published, and the producer publishes a correction event such as \`OrderShippingAddressCorrected\` carrying the right value. Consumers apply the correction like any other event, and each of them decides whether earlier work needs to be redone. Immutability applies to the event and not to the handling of it. Processing is something a consumer does, and it can fail, be retried or happen twice, while the event stays exactly as it was published. Brokers do eventually delete old events according to their retention settings, but nothing rewrites them.`,
    },
    {
      type: 'code',
      lang: 'json',
      title: 'OrderCreated',
      code: `{
  "eventId": "7f3c9a52-1d4e-4b88-9c61-0e2a5b7d1f34",
  "type": "OrderCreated",
  "version": 1,
  "occurredAt": "2026-12-12T09:14:03Z",
  "producer": "order-service",
  "data": {
    "orderId": "ord_10482",
    "customerId": "cus_3391",
    "items": [
      { "sku": "KB-75-BLK", "quantity": 1 },
      { "sku": "USB-C-1M", "quantity": 2 }
    ],
    "totalAmountCents": 14850,
    "currency": "USD"
  }
}`,
    },
    {
      type: 'p',
      text: `The top part says who, what and when, and the \`data\` part carries the business content. How to change both safely over time is covered in a later article.`,
    },

    { type: 'h2', text: '3. What is event-driven architecture?' },
    {
      type: 'p',
      text: `**Event-driven architecture** (EDA) is a way of building systems in which services communicate mainly by publishing events and reacting to events from others, instead of calling each other directly. The central idea is that the producer announces a fact without depending on which services will use it.`,
    },
    {
      type: 'image',
      src: '/articles/event-driven-architecture/figure-2-one-event-several-listeners.png',
      alt: 'Isometric drawing of the Order Service sending one OrderCreated event to an event broker, drawn as a long slab holding events. From the broker, three routes lead to the Inventory, Notification and Analytics subscribers.',
      width: 2400,
      height: 1600,
      caption: 'The Order Service publishes once. Each service that subscribed gets the event and decides what it means for itself.',
      full: '/articles/event-driven-architecture/figure-2-one-event-several-listeners-large.png',
    },
    {
      type: 'p',
      text: `Something happens in a service and it builds an event. It hands the event to a broker, which is the infrastructure that receives and delivers events. The broker delivers the event to each service that has subscribed, and each of those services processes it at its own pace and tells the broker when it has finished.`,
    },
    {
      type: 'p',
      text: `Whether the broker writes the event to disk, whether it replicates the event to other nodes, and at what point it confirms to the producer all depend on the broker and how it is configured. A broker set up for durability typically persists and replicates the event before confirming. Other setups confirm earlier and trade durability for speed, and a producer can even choose not to wait for any confirmation. These are settings to choose deliberately and not guarantees that come with the word broker.`,
    },
    {
      type: 'p',
      text: `From the producer's point of view, publishing is complete once the broker has accepted the event to whatever standard of confirmation was configured. In the synchronous design the Order Service decided what every other service should do and waited for the results. Here it states what happened, and each of the other services decides what that means for itself.`,
    },

    { type: 'h2', text: '4. Core components' },
    {
      type: 'table',
      head: ['Component', 'Responsibility', 'In our example'],
      rows: [
        ['Producer (or publisher)', 'Creates events and hands them to the broker. Does not depend on who consumes them.', 'Order Service'],
        ['Consumer (or subscriber)', 'Chooses which events it cares about, processes them and owns its reaction and its failures.', 'Inventory, Notification'],
        ['Broker', 'Receives, stores, routes and delivers events, and records how far each consumer has got.', 'Kafka, RabbitMQ'],
        ['Channel', 'A named path between producers and consumers, usually a topic or a queue.', 'an `orders` topic'],
      ],
    },
    {
      type: 'p',
      text: `Producer and consumer are sometimes called publisher and subscriber. The roles are the same, and the second pair is used more when the emphasis is on broadcasting.`,
    },
    {
      type: 'p',
      text: `The two common kinds of channel are the topic and the queue, and the words are not used the same way everywhere. In general, a topic is a broadcast-style channel where several services each receive every event, and a queue is a work line where each message is handled by one consumer. What the broker does with messages afterwards differs between products. In Kafka a topic is an append-only log. Events stay there until a retention limit by time or size removes them, whether or not anyone has read them, and each consuming service keeps its own position in the log, so several services read the same events independently and can go back and read them again. In RabbitMQ, producers publish to an exchange that routes messages into queues, and a message in a queue is normally removed once a consumer acknowledges it. To broadcast an event to several services you give each service its own queue. RabbitMQ also has a log-like stream type that behaves more like Kafka, which is one more reason to read the documentation of the broker you use and not assume.`,
    },
    {
      type: 'p',
      text: `In practice the two ideas are combined. Each subscribing service gets its own copy of every event, and several running instances of that service share the work on its copy. Later articles look at how specific brokers do this.`,
    },
    {
      type: 'p',
      text: `The broker moves and stores events and has no knowledge of what they mean for the business. The producer does not decide who reacts. Each consumer owns its own reaction, including what happens when that reaction fails.`,
    },

    { type: 'h2', text: '5. Events vs commands vs messages' },
    {
      type: 'p',
      text: `A message is the generic term for a piece of data sent from one system to another, and both commands and events are kinds of message. A command asks a specific service to do something. It is usually named as an instruction, like \`ReserveInventory\`, it has an intended receiver and the receiver can refuse it. The sender owns the decision that the action should happen and cares about the outcome. An event states that something happened in the producer's own domain and is usually named in the past tense, like \`InventoryReserved\`. The producer owns that fact but not what anyone does about it. Any number of services can receive it, including none, and a receiver can ignore it or fail while processing it, but it cannot make the fact untrue.`,
    },
    {
      type: 'table',
      head: ['', 'Command', 'Event'],
      rows: [
        ['Meaning', '"Please do this"', '"This happened"'],
        ['Naming', 'Imperative, `ReserveInventory`', 'Past tense, `InventoryReserved`'],
        ['Receivers', 'One, chosen by the sender', 'Any number, chosen by themselves'],
        ['Receiver may', 'Refuse', 'Ignore it or fail to process it, but the fact stands'],
        ['Who owns the decision', 'The sender', 'Each receiver, for its own reaction'],
      ],
    },
    {
      type: 'p',
      text: `A common mistake is a command disguised as an event. Names like \`SendWelcomeEmailEvent\` give it away, and so does an \`OrderCreated\` event that really means "Inventory, please reserve this". The name is only a symptom. What matters is whether the message states something that happened or asks for something to be done, and who owns that decision. If the payload is shaped around the steps one particular receiver should take, the producer is making that service's decisions for it, and the coupling is back under another name. This is separate from the fact that a workflow may depend on certain services reacting. The Order Service publishes \`OrderCreated\` as a fact, and the business process still needs Inventory to react to it, but that dependency lives in the design of the workflow and not in a message telling Inventory what to do.`,
    },
    {
      type: 'p',
      text: `Commands can also travel through a broker, usually on a queue. What separates them from events is the intent of the message, not the infrastructure underneath.`,
    },

    { type: 'h2', text: '6. Synchronous vs asynchronous communication' },
    {
      type: 'p',
      text: `In synchronous communication the caller sends a request and waits for the response before doing anything else, so both sides must be available at the same time. In asynchronous communication the caller sends a message and continues, and any result arrives later through another route. The difference is whether the caller waits, not which syntax it uses. An HTTP call written with \`async\` and \`await\` still depends on the other side being up and answering, even though the calling thread is free in the meantime. The event-driven version differs because the sender hands the message to a broker and does not wait for the receiver to process it.`,
    },
    {
      type: 'p',
      text: `Acknowledgements show up in two places and mean different things. When a producer publishes an event, the broker can confirm that it accepted it. Depending on the configuration, that may mean the event was written to disk or replicated, or it may only mean it was received, and producers can also choose not to wait for any confirmation, which is faster and less safe.`,
    },
    {
      type: 'p',
      text: `On the other side, a consumer tells the broker how far it has got, either through an explicit acknowledgement or by recording its position, depending on the broker, and some client libraries do this automatically on a timer. That signal tells the broker where to resume. It does not prove that the consumer's business operation was committed. If a consumer acknowledges an event before finishing the work and then crashes, the broker believes the event was handled and will not deliver it again, so the work is lost. If it finishes the work and crashes before acknowledging, the broker delivers the event again, and the work may be done twice. Most systems choose to acknowledge after the work and accept the duplicates, which is why an event can occasionally be processed twice. A later article covers how to handle that.`,
    },
    {
      type: 'p',
      text: `Because the caller does not wait, there is no return value to read. The customer is told the order was received and finds out how it went through a status page, an email or a push notification. That is a real cost on the user experience side, so the status has to be designed and not left as an afterthought.`,
    },
    {
      type: 'p',
      text: `It also means the services will briefly disagree with each other. The Order Service may say pending while Inventory has already reserved stock and Payment has not charged yet. If nothing else goes wrong, the services settle on the same picture after a short time, which is what **eventual consistency** means. How long that window lasts, and whether customers can see it, is partly a product decision.`,
    },

    { type: 'h2', text: '7. Request-response vs event-driven communication' },
    { type: 'p', text: `Putting the two styles side by side shows what actually changes.` },
    {
      type: 'table',
      head: ['', 'Request-response', 'Event-driven'],
      rows: [
        ['Who must be up', 'Caller and callee, at the moment of the call', 'Producer and broker. Consumers can be down for a while'],
        ['Coupling', "Caller knows the callee's address and API", "Producer knows only the event's shape"],
        ['Adding a new reaction', 'Change the caller', 'Add a consumer, producer untouched'],
        ['Latency the user feels', 'Sum of all the calls', 'Time to save and publish'],
        ['Getting an answer', 'Immediately', 'Later, through a status or another event'],
        ['When something fails', 'Failures travel along the call chain', "A consumer's outage does not stop the producer, but a backlog builds"],
        ['Debugging', 'One stack trace', 'A trace across services, which needs tooling'],
        ['Consistency', 'Easier to reason about', 'Eventual'],
        ['Where the flow lives', 'In one place in the code', 'Spread across the consumers'],
      ],
    },
    {
      type: 'p',
      text: `Asynchronous communication changes how failures travel, but it does not isolate services from each other completely. When a consumer is down or slow, the events it has not processed accumulate as a backlog. When it recovers, it has to work through that backlog while new events keep arriving, which means extra load on its own database and on any service it calls, and those can be affected even if they were healthy during the outage. A consumer that shares a database, a CPU quota or a connection pool with other workloads can slow those down while it catches up. The broker itself is also a shared dependency. If it is down, nobody can publish, and if it runs out of storage, it either rejects new events or discards old ones, depending on how it is configured.`,
    },
    {
      type: 'p',
      text: `Request-response gives simple reasoning and immediate answers. Event-driven gives independence in timing, and in return the flow is harder to follow because it is spread across the consumers. Most systems end up using both, with request-response where the caller needs an answer now and events for reactions that can happen afterwards.`,
    },

    { type: 'h2', text: '8. Event communication patterns' },
    {
      type: 'p',
      text: `Two separate choices are often mixed up here. One is how many receivers get a message, and the other is how much information an event carries.`,
    },
    { type: 'h3', text: 'How many receivers' },
    {
      type: 'p',
      text: `In a point-to-point channel each message is delivered to exactly one receiver. Several workers can wait on the same queue to share the load, but any given message is handled by only one of them. This suits tasks such as generating an invoice PDF. In publish-subscribe, every interested subscriber gets its own copy, and subscribers can be added without changing the sender. This suits facts such as \`OrderCreated\`. As mentioned earlier, the two usually combine, with every subscribing service receiving each event and the instances inside a service sharing the work.`,
    },
    {
      type: 'image',
      src: '/articles/event-driven-architecture/figure-3-two-ways-to-deliver.png',
      alt: 'Two isometric drawings side by side. On the left, point to point: a producer sends to a queue and each message goes to one of two workers. On the right, publish and subscribe: a producer sends to a topic and every subscriber, Inventory, Notification and Analytics, gets its own copy.',
      width: 2400,
      height: 1600,
      full: '/articles/event-driven-architecture/figure-3-two-ways-to-deliver-large.png',
    },
    { type: 'h3', text: 'How much an event carries' },
    {
      type: 'p',
      text: `With **event notification** the event is thin. It says that something happened and points to where the details are, and consumers call back to fetch them.`,
    },
    {
      type: 'code',
      lang: 'json',
      title: 'A thin event',
      code: `{ "type": "OrderCreated", "data": { "orderId": "ord_10482" } }`,
    },
    {
      type: 'p',
      text: `These events are small and keep most of the data out of the broker. The consumer also asks for the data at the moment it needs it, though what it gets back is the current state, which may have changed since the event was published and is not necessarily the state at the time of the event. The cost is that consumers now call the Order Service, which brings back the dependency we were trying to remove, and a popular event can trigger a burst of callbacks.`,
    },
    {
      type: 'p',
      text: `With **event-carried state transfer** the event carries the data consumers need, so they do not call back at all. The full \`OrderCreated\` event from section 2 is an example. Consumers keep working even if the producer is down, but there are consequences. The data in the event is a snapshot of what was true when it was published, so a consumer that stores it holds a copy that can become stale if the order changes afterwards, and it stays stale until a later event updates it. Once consumers depend on particular fields, removing or renaming them breaks those consumers, so the payload can only change in careful ways, which a later article covers. And every consumer that receives the event gets all of its data whether or not it needs it, with copies stored in the broker and in each consumer's own database, so carrying personal or sensitive fields spreads them further than the producer may intend.`,
    },
    {
      type: 'p',
      text: `Two questions help decide. Can the consumer do its job with only this event while the producer is down, and does this data belong in the broker at all? Inventory needs the items and quantities, so \`OrderCreated\` carries them. Notification needs a way to reach the customer. Putting an email address in every order event spreads personal data to every consumer of the topic, while carrying only the customer ID means Notification has to look the address up. Either can be right, depending on who else reads the topic and how much a lookup dependency matters.`,
    },
    {
      type: 'p',
      text: `Martin Fowler makes the point that "event-driven" is used for several quite different patterns, these two among them, so it is worth asking which one someone means.`,
    },

    { type: 'h2', text: '9. EDA vs microservices' },
    {
      type: 'p',
      text: `These two ideas answer different questions. Microservices is about how you split a system into services that are deployed independently and owned by separate teams. Event-driven architecture is about how the parts of a system communicate. All four combinations exist.`,
    },
    {
      type: 'table',
      head: ['', 'Direct calls', 'Events'],
      rows: [
        ['One deployable application', 'Most applications', 'Modules reacting to events inside one process'],
        ['Microservices', 'Chains of REST calls', 'Services communicating through a broker'],
      ],
    },
    {
      type: 'p',
      text: `Events help microservices because the services that communicate through them no longer need to be running at the same moment, but events do not produce good service boundaries by themselves. If services exchange events yet always have to change and deploy together, the result is a distributed monolith with extra moving parts. An event-driven monolith is a reasonable and cheaper starting point, and it is easier to split later when the module boundaries are already clean. Events that stay inside one process are lost if the process crashes, unless they are stored somewhere, so it is a different set of guarantees from using a broker.`,
    },

    { type: 'h2', text: '10. Why use event-driven architecture?' },
    {
      type: 'p',
      text: `Each benefit comes from a specific mechanism. Because the broker stores events, a consumer being down means events wait for it and do not fail, for as long as the outage is shorter than the broker's retention. If Notification is unavailable for an hour, orders keep flowing and the emails go out once it comes back. The customer also gets a faster response, since the Order Service only has to save the order and publish the event, and does not wait on every downstream service. The work still has to happen, only later.`,
    },
    {
      type: 'p',
      text: `The system also becomes easier to extend. Adding loyalty points means adding a consumer, and the Order Service stays untouched because it never knew who was listening. Each consumer can scale on its own as well, so during a sale you can run more Inventory workers without touching Payment.`,
    },
    {
      type: 'p',
      text: `The broker also works as a buffer for traffic spikes. If 10,000 orders arrive in one minute, about 167 a second, and Payment can process 100 a second, the broker holds the difference, around 4,000 events by the end of that minute, and Payment works through them once the incoming rate drops below its capacity. Buffering moves the work to a later time. It does not make Payment faster, and the customers whose orders are in the backlog wait longer for their confirmations. If incoming events keep exceeding what the consumer can process, the backlog does not drain. It grows, the delay keeps increasing, and eventually something gives, either the broker reaches its storage or retention limits and events are lost or producers are blocked, or the events get so old that processing them is no longer useful. The fixes are to add consumer capacity, make each event cheaper to process, or reduce what comes in, and which of these is possible depends on what the consumer is waiting on, such as a payment provider's rate limit.`,
    },
    {
      type: 'p',
      text: `Brokers that retain events for a period also give you history. A new service can read what happened before it existed, and you get an audit trail of what the system did. Whether that is available depends on the broker, since some queue-style brokers delete a message once it has been acknowledged. Typical uses include order processing, payment notifications, device telemetry, activity feeds, search index updates and data pipelines.`,
    },

    { type: 'h2', text: '11. When not to use it' },
    {
      type: 'p',
      text: `The clearest case is when the caller needs the answer now. Login, a balance check, input validation and a stock check before showing a page all fit this. On an access-request platform I worked on, approvals and user lifecycle changes went through Kafka, while looking up a user's identity at login stayed a direct gRPC call, because a login cannot wait for an eventual answer.`,
    },
    {
      type: 'p',
      text: `It is also a poor fit when several changes must succeed or fail together. Events give you eventual consistency, so undoing a half-finished flow means designing compensating steps. A simple application with a small team may not justify a broker either, since it is one more system to run, secure, monitor and upgrade, and with two services and a simple flow the cost can outweigh the benefit. A long chain where each step depends on the previous one is another warning sign, because it is a synchronous workflow with its flow scattered across many consumers, which makes it hard to follow. And without the tooling to debug asynchronous flows, such as correlation IDs and ways to watch for events piling up, an incident means reading logs from several services and guessing the order.`,
    },
    {
      type: 'p',
      text: `Before adopting it, a team should be able to say what happens when the broker is down, when a consumer is down and when an event arrives twice. If nobody can answer those, the operational side of the design is not finished.`,
    },
    {
      type: 'p',
      text: `A few misunderstandings come up repeatedly. Asynchronous does not mean less work, since the total work is the same and the customer just stops waiting for it. Events do not remove coupling, they move it from timing to the shape of the data. Putting a queue between two services does not make a system event-driven, because a queue carrying commands is a delayed call. Delivery guarantees are also narrower than they sound. In most setups an event can be delivered more than once, and a later article explains how to deal with that. An event is not a log line either. Logs are written for people to read, while events are read by other services that depend on their structure. And more events are not better. It is worth publishing what has business meaning and a real consumer, and not every field change.`,
    },

    { type: 'h2', text: '12. The complete example with one order and five services' },
    {
      type: 'p',
      text: `In the full flow, each service reacts to what it hears and announces what it did.`,
    },
    {
      type: 'table',
      head: ['Service', 'Reacts to', 'Publishes'],
      rows: [
        ['Order', 'Customer request, `PaymentAuthorized`, `PaymentFailed`, `InventoryRejected`', '`OrderCreated`, `OrderConfirmed`, `OrderCancelled`'],
        ['Inventory', '`OrderCreated`, `OrderCancelled`', '`InventoryReserved` or `InventoryRejected`, `InventoryReleased`'],
        ['Payment', '`InventoryReserved`', '`PaymentAuthorized` or `PaymentFailed`'],
        ['Shipping', '`OrderConfirmed`', '`ShipmentCreated`'],
        ['Notification', '`OrderConfirmed`, `ShipmentCreated`, `OrderCancelled`', 'nothing, it only sends emails'],
      ],
    },
    { type: 'p', text: `The happy path looks like this.` },
    {
      type: 'ol',
      items: [
        `The customer places an order.`,
        `Order saves it as PENDING, publishes \`OrderCreated\`, then replies "received".`,
        `Inventory hears \`OrderCreated\`, reserves stock, publishes \`InventoryReserved\`.`,
        `Payment hears \`InventoryReserved\`, charges the card, publishes \`PaymentAuthorized\`.`,
        `Order hears \`PaymentAuthorized\`, marks the order CONFIRMED, publishes \`OrderConfirmed\`.`,
        `Shipping hears \`OrderConfirmed\`, creates a shipment, publishes \`ShipmentCreated\`.`,
        `Notification hears \`OrderConfirmed\` and \`ShipmentCreated\`, sends two emails.`,
      ],
    },
    {
      type: 'image',
      src: '/articles/event-driven-architecture/figure-4-the-order-flow.png',
      alt: 'Isometric drawing of five services, Order, Inventory, Payment, Shipping and Notification, joined by five numbered event routes in a loop: OrderCreated, InventoryReserved, PaymentAuthorized, OrderConfirmed and ShipmentCreated. A dashed route shows Notification also hearing OrderConfirmed.',
      width: 2400,
      height: 1600,
      caption: 'The numbers follow the order in which the events are published. Notification also hears OrderConfirmed, the same event Shipping reacts to.',
      full: '/articles/event-driven-architecture/figure-4-the-order-flow-large.png',
    },
    {
      type: 'p',
      text: `The Order Service answers the customer at step 2, and everything after that happens without the customer waiting. Here is one event from the chain. The \`causationId\` points to the event that triggered this one, which makes it possible to follow the whole chain later.`,
    },
    {
      type: 'code',
      lang: 'json',
      title: 'PaymentAuthorized',
      code: `{
  "eventId": "b21e6d07-85aa-4f1c-a3d2-6c9e0f4b7a18",
  "type": "PaymentAuthorized",
  "version": 1,
  "occurredAt": "2026-12-12T09:14:05Z",
  "producer": "payment-service",
  "causationId": "3a90c2e4-17b5-42d6-8e0f-91d4c7a65b02",
  "data": {
    "orderId": "ord_10482",
    "paymentId": "pay_88213",
    "amountCents": 14850,
    "currency": "USD"
  }
}`,
    },
    {
      type: 'p',
      text: `Now consider two failures. In the first, Notification is down for an hour. Orders still complete, because nothing waits for Notification. The broker holds the \`OrderConfirmed\` and \`ShipmentCreated\` events, and when Notification comes back it works through them and sends the emails, provided the outage was shorter than the broker's retention period. The customer gets a late email and not a failed checkout, whereas in the synchronous design from section 1 every order placed during that hour would have failed or waited on timeouts.`,
    },
    {
      type: 'p',
      text: `In the second, the card is declined and Payment publishes a \`PaymentFailed\` event.`,
    },
    {
      type: 'code',
      lang: 'json',
      title: 'PaymentFailed',
      code: `{
  "type": "PaymentFailed",
  "producer": "payment-service",
  "data": { "orderId": "ord_10482", "reason": "card_declined" }
}`,
    },
    {
      type: 'p',
      text: `The Order Service hears it, marks the order cancelled and publishes \`OrderCancelled\`. Inventory hears that and checks whether it actually holds a reservation for that order. In this case it does, since the stock was reserved before the payment was attempted, so it releases the stock and publishes \`InventoryReleased\`. Notification emails the customer. Nobody told Inventory to undo anything, because it reacted to the fact that the order was cancelled. The same path covers an \`InventoryRejected\` event, since the Order Service cancels on that too, but there Inventory finds no reservation and does nothing.`,
    },
    {
      type: 'p',
      text: `This is a simple form of a saga, a sequence of local steps where a failure triggers compensating steps. Compensation is not the same as a rollback. Releasing stock is a new action that happens after the reservation, so for a short time the stock was held for an order that would never ship, and some steps cannot be undone at all, such as an email that has already been sent. Compensating steps can also fail, and \`OrderCancelled\` can be delivered more than once, so a compensating action has to be safe to repeat. Inventory releases only when it holds a reservation for that order, and releasing a second time leaves the stock in the same state as releasing once. A later article covers sagas properly.`,
    },
    {
      type: 'p',
      text: `There are also gaps in this flow that the happy path hides. Each service does two things when it handles an event. It records the result in its own database, and it publishes the next event. These are two separate operations, and a crash can land between them. Suppose Inventory reserves the stock and crashes before publishing \`InventoryReserved\`. The stock is held, but Payment never hears about it, and the order stays pending. Suppose Payment charges the card and fails before publishing \`PaymentAuthorized\`. The customer has been charged and the Order Service has no idea, and if the earlier \`InventoryReserved\` event is delivered to Payment again after a restart, it could charge a second time unless it is built to recognize the repeat. The same gap exists in step 2, between saving the order and publishing \`OrderCreated\`. This is why publishing events reliably and recovering from a crash in the middle of a step matter, and each of them gets its own article.`,
    },
    {
      type: 'p',
      text: `The simulation below runs this flow. Try the happy path first, then take Notification down, decline the card, and crash Payment with and without redelivery. Each scenario ends in a different state, and the log shows which services found out and which did not.`,
    },
    { type: 'simulation' },
    {
      type: 'p',
      text: `Events can also arrive out of order or change shape over time, and later articles take these one at a time. From the customer's side, the page says the order was received straight away, shows it as confirmed a couple of seconds later and as shipped some time after that. The page shows a status because the order really is in between states for a short while.`,
    },

    { type: 'h2', text: 'Further reading' },
    {
      type: 'ul',
      items: [
        `Martin Fowler, [What do you mean by "Event-Driven"?](https://www.martinfowler.com/articles/201701-event-driven.html), on why the same label covers several different patterns.`,
        `Gregor Hohpe and Bobby Woolf, [Enterprise Integration Patterns](https://www.enterpriseintegrationpatterns.com/patterns/messaging/), the standard reference for message channels, command messages and event messages.`,
        `[CloudEvents](https://cloudevents.io/), a specification for standard event metadata.`,
        `[Apache Kafka documentation](https://kafka.apache.org/documentation/) and [RabbitMQ documentation](https://www.rabbitmq.com/docs), for the two brokers compared in a later article.`,
      ],
    },
  ],
}
