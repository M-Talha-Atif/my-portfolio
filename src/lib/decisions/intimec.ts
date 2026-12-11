import type { Decision } from './types'

export const intimecDecisions: Decision[] = [
  {
    id: 'DR-001',
    title: 'Use Kafka for approvals, not direct calls',
    work: 'intimec',
    theme: 'Communication',
    context:
      'When someone asks for access, the portal must start the approval in the workflow service and hear back about progress. Any service could be down for a while, and approvals can take hours.',
    options: [
      { name: 'REST calls', note: 'Simple, but if one service is down the whole chain breaks and nothing can be replayed.' },
      { name: 'WebSockets', note: 'Keeps a connection open for something that takes hours.' },
      { name: 'Kafka', note: 'Messages are stored, can be replayed, and sender and receiver do not need to be up together.' },
    ],
    decision: 'Send one event per requested role through Kafka, and only confirm a message after the work is done.',
    tradeoff: 'A cluster to run and watch, results arrive a bit later, and the same message can arrive twice, so every receiver must be safe to repeat.',
    failure: 'If a service is down when an approval happens, the message waits in Kafka and is processed when the service is back.',
    learned: [
      'Choose delivery guarantees from the cost of the failure. Losing an approval is worse than repeating one.',
      'A retry setting does nothing if the code catches the error before it gets there. Check that the failure path really runs.',
    ],
    changeMind: 'With very little traffic and one receiver, a simple database queue or RabbitMQ would be cheaper.',
  },
  {
    id: 'DR-002',
    title: 'Use gRPC for identity lookups, keep Kafka for changes',
    work: 'intimec',
    theme: 'Communication',
    context:
      'Sign in needs identity and manager details right away, on every request. At the same time, other services need to hear about people being added, changed or removed.',
    options: [
      { name: 'REST for everything', note: 'Easy, but JSON and headers add cost on every single sign in.' },
      { name: 'Kafka for everything', note: 'Sign in needs an answer now, and an event cannot give one.' },
      { name: 'gRPC for lookups, Kafka for changes', note: 'Each job gets the tool that fits it.' },
    ],
    decision: 'gRPC with Protocol Buffers for the lookups that need an answer now. Kafka for the changes that can arrive a little later.',
    tradeoff: 'Two ways of talking to maintain, and gRPC messages are not readable by eye without the shared schema file.',
    failure: 'If the sign in service is down, identity changes still wait in Kafka and are applied when it is back.',
    result: { value: 'About 50% faster', label: 'calls between services, measured on real sign in flows', level: 'measured' },
    learned: ['Say exactly what an improvement number measures.'],
  },
  {
    id: 'DR-003',
    title: 'Fix the search index with a new copy and a name switch',
    work: 'intimec',
    theme: 'Data',
    context:
      'Reports failed because some fields in the production index had the wrong types. OpenSearch cannot change the type of an existing field, and there were more than 5 million documents.',
    options: [
      { name: 'Change it in place', note: 'Not possible.' },
      { name: 'Take the system down and rebuild', note: 'Simple, but users feel it.' },
      { name: 'New index, copy, check, switch', note: 'The old index keeps serving until the new one is proven.' },
    ],
    decision: 'Build a new index with correct types, copy in the background, check counts and queries, then point the shared name at the new index in one step.',
    tradeoff: 'Double storage for a while, and a short pause in writing new logs at the end to copy the last ones.',
    failure: 'If copying had failed halfway, the name still pointed at the old index, so users were not affected.',
    result: { value: '5M+ documents', label: 'moved with no downtime for users', level: 'measured' },
    learned: [
      'Set field types on purpose from day one. Do not let the database guess in production.',
      'Plan what happens to data that arrives during the copy before you start.',
    ],
    changeMind: 'If new logs were very heavy, I would write to both indexes during the copy.',
  },
  {
    id: 'DR-004',
    title: 'Handle large rule runs 500 people at a time',
    work: 'intimec',
    theme: 'Performance',
    context:
      'One access rule can match thousands of people. Loading them all at once makes memory and queries grow with the size of the company.',
    options: [
      { name: 'Load everyone at once', note: 'One big query and a big list in memory.' },
      { name: 'One database trip per person', note: 'Easy to follow but far too many trips.' },
      { name: 'Pages of 500', note: 'Ask for 500, process them, ask for the next 500.' },
    ],
    decision: 'Read matches in pages of 500. I tested 100, 500 and 1,000, and 500 kept timing flat with no database lock trouble.',
    tradeoff: 'More trips to the database than one big read.',
    result: { value: '5,000+ people', label: 'handled in one batch', level: 'measured' },
    learned: ['Let the database do the filtering, and keep memory flat.'],
  },
  {
    id: 'DR-005',
    title: 'Check duplicates with a set, not a loop inside a loop',
    work: 'intimec',
    theme: 'Performance',
    context:
      'Approving a request sometimes timed out. A profiler showed most of the time went into checking whether each requested role was already given, by looping over every existing role for every new one.',
    options: [
      { name: 'Exit the loop early', note: 'A little faster, same shape of problem.' },
      { name: 'One database query per role', note: 'Moves the work, adds many trips.' },
      { name: 'Build a set once, then look up', note: 'Each check becomes instant.' },
    ],
    decision: 'Put the existing role ids in a set once, then check each requested role against it.',
    tradeoff: 'A little more memory while the check runs.',
    result: { value: 'About 50% faster', label: 'role check, measured with a profiler', level: 'measured' },
  },
  {
    id: 'DR-006',
    title: 'Move audited work into its own class',
    work: 'intimec',
    theme: 'Security',
    context:
      'Some audit records were missing and nothing failed. A method was calling another method of the same class, which skips the Spring wrapper that writes the record.',
    options: [
      { name: 'Inject the class into itself', note: 'Works, but confusing to read.' },
      { name: 'Switch to compile time weaving', note: 'Fixes the cause everywhere, but changes the build for the whole codebase.' },
      { name: 'Move the work into a separate class', note: 'A small, clear change.' },
    ],
    decision: 'Put the audited methods in their own Spring bean, so every call goes through the wrapper.',
    tradeoff: 'A few more classes.',
    failure: 'The audit trail can no longer be skipped by accident because of how a method happens to be called.',
    learned: [
      'Behaviour added by a framework can silently not apply. Test that it happened.',
      'Silent failures are the dangerous ones. Look for the record, not for an error.',
    ],
  },
  {
    id: 'DR-008',
    title: 'If identity is down, say no instead of guessing',
    work: 'intimec',
    theme: 'Reliability',
    context: 'In an access system, an old cached "yes" can give the wrong person access.',
    options: [
      { name: 'Use cached identity data during an outage', note: 'Stays up, but may be wrong.' },
      { name: 'Fail closed', note: 'Stops until the truth is available again.' },
    ],
    decision: 'Retry short errors, use a circuit breaker so failure is fast and visible, and return a clear "identity service unavailable" error. No cached answer.',
    tradeoff: 'Less availability while the Identity service is down. That is on purpose.',
    learned: ['Choose between consistency and availability on purpose, from the cost of being wrong.', 'Retry what can change, and do not retry what cannot.'],
    changeMind: 'For low risk reads, like showing a name, staying available matters more.',
  },
  {
    id: 'DR-009',
    title: 'Keep access rules as data and let the database check them',
    work: 'intimec',
    theme: 'Structure',
    context: 'Access policy changes more often than the code is released.',
    options: [
      { name: 'Write rules in code', note: 'Every change needs a release.' },
      { name: 'A general rules engine', note: 'Powerful, but a lot to run for this job.' },
      { name: 'Rules as data, turned into safe SQL', note: 'Admins edit rules and PostgreSQL does the matching.' },
    ],
    decision: 'Store rules as groups of conditions, turn them into parameterised SQL, and run them on events and on a schedule.',
    tradeoff: 'Safe SQL building has to be maintained, some fields need indexes, and a new operator still needs code.',
    learned: ['A rule that is clean when saved is cheap to run.', 'A guarantee in the database beats a promise in application code.'],
    changeMind: 'With far larger companies I would revisit indexes and possibly compute some answers ahead of time.',
  },
]
