# Content voice

How the words on this site are written. Read it before adding or editing copy. For where copy lives, see
[architecture.md](./architecture.md).

## The voice

An engineer explaining their own work to another engineer. Plain, specific and a little reserved.

- **First person, past tense for finished work.** "Moved calls between Auth, Identity and the portal from REST to gRPC."
  Present tense only for things that are still true.
- **Say what happened.** A sentence should name a system, a change or a decision. If it could describe any engineer, cut it.
- **Give the reason for a decision.** "Kafka, because an approval must survive a service being down" beats "event driven".
- **Short paragraphs.** Two to four sentences. Mix short and long sentences. Do not force every section into one pattern.
- **Technical terms stay.** Kafka, gRPC and circuit breaker are fine. Explain one the first time if a recruiter would stop at it.
- **No colons, arrows, middle dots or em dashes in copy.** Use full stops and commas.

## Claims

- Name the part you did. Reading a service is not owning it. A team result is not a personal one.
- Every number says what it measures, before and after, and how. Design targets are labelled as targets.
- Side projects are called side projects. The skills list on the About page matches the résumé. Anything not on the résumé that is still being learned goes under "Studying" on the home page.
- If a detail is not in the code, a pull request or the career notes, do not publish it. Ask.

## Words to avoid

robust, scalable, seamless, powerful, innovative, cutting edge, sophisticated, comprehensive, enterprise grade,
production grade, intelligent, revolutionary, next generation, impactful, passionate, leverage, empower, solutions,
journey, magic, crucial, lightning fast.

A technical term is fine when it is true and shown by the work, for example "multi tenant" for a system that is.

## Do not write

- A slogan or a quote about engineering in general.
- Three adjectives or three nouns in a row as a habit.
- "Not just X, but Y".
- A closing line that tells the reader how to feel.
- A statistic you cannot trace. A made up number is worse than no number.
- A struggle or lesson that did not happen.

## Before you publish

Read it as a recruiter with thirty seconds, then as a senior engineer looking for gaps. If a sentence survives both, keep it.
