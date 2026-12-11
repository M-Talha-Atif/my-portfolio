import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'
import Image from 'next/image'
import Link from 'next/link'
import Footer from '@/components/Footer'
import { PeopleSkills, Recommendation, WorkedWith } from '@/components/site/People'
import { Evidence, MoreLink, Section } from '@/components/site/ui'
import { capabilities } from '@/lib/capabilities'
import { EVIDENCE_MEANING } from '@/lib/evidence'
import { education, recognition } from '@/lib/experience'
import { PHOTO_PATH } from '@/lib/site'
import JsonLd from '@/components/site/JsonLd'
import { PERSON_ID, SITE_URL } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'About Talha Atif, Senior Full Stack Engineer',
  description: 'My story as a software engineer in Lahore, how I work with people and how I measured the numbers on this site.',
  path: '/about',
})

const principles = [
  {
    title: 'Decide what happens when it fails',
    text: 'At Intimec an approval waits in Kafka if a service is down. An identity lookup that cannot be answered returns an error instead of a guess. During the Fly.io move, AWS stayed up until the new setup held.',
    links: [
      ['DR-001', '/decisions/dr-001'],
      ['DR-008', '/decisions/dr-008'],
      ['DR-007', '/decisions/dr-007'],
    ],
  },
  {
    title: 'Say how a number was measured',
    text: 'The feed figure is an average over about 50 requests, before and after. Where something is only a design target, the page says so.',
    links: [['How I measure', '#numbers']],
  },
  {
    title: 'Keep rules that change out of the code',
    text: 'In GovHub, approval chains are data, so HR changes them without a release. A test fails the build if a route has no permission check.',
    links: [
      ['DR-010', '/decisions/dr-010'],
      ['DR-011', '/decisions/dr-011'],
    ],
  },
]

const numbers = [
  ['About 50% faster', 'Service calls at Intimec', 'Real sign in flows, REST before and gRPC after.'],
  ['5M+ documents', 'Search index move at Intimec', 'Document counts, field types and real queries checked before switching.'],
  ['3s to 700ms', 'Cunocovo main feed', 'Average of about 50 requests from the app, before and after.'],
  ['About 50% faster', 'Role check at Intimec', 'A profiler, comparing the old nested loop with the set lookup.'],
  ['5,000+ people', 'One batch at Intimec', 'Test runs with pages of 100, 500 and 1,000.'],
]

export default function AboutPage() {
  return (
    <main id="main" className="wrap">
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'ProfilePage', url: `${SITE_URL}/about`, mainEntity: { '@id': PERSON_ID } }} />
      <div className="split py-10 lg:py-14 xl:grid-cols-[170px_minmax(0,1fr)_300px] xl:gap-12">
        <nav aria-label="About sections" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink2 lg:block lg:space-y-2">
          <p className="meta w-full">About</p>
          <a href="#people" className="block">
            Working with people
          </a>
          <a href="#how" className="block">
            How I work
          </a>
          <a href="#numbers" className="block">
            How I measure
          </a>
          <Link href="/about/experience" className="block">
            Experience
          </Link>
          <Link href="/about/open-source" className="block">
            Open source
          </Link>
        </nav>

        <div>
          <h1 className="t1">I&rsquo;m Talha, a senior full stack software engineer.</h1>
          <div className="read mt-6">
            <p>
              I started with Android at HannSoft, building apps for clients in different countries. I joined the client
              meetings myself to understand what they needed. That is where I learned to build things that real people depend on.
            </p>
            <p>
              Then I built <Link href="/work/moodly" className="lnk">Moodly</Link> on my own. Building it taught me how services talk through
              queues. It also showed me that fewer taps often help more than another screen.
            </p>
            <p>
              At Digital Upgraders I worked on <Link href="/work/cunocovo" className="lnk">Cunocovo</Link>, a live social app. I made its
              feed faster and moved it off AWS.
            </p>
            <p>
              At <Link href="/work/intimec" className="lnk">Intimec</Link> I built the Access Portal, where one request can involve many
              people, steps and items. I connected it to the approval service with Kafka events and moved the calls between Auth, Identity
              and the portal to gRPC. After that I worked on <Link href="/work/govhub" className="lnk">GovHub</Link>, HR software for a
              South African municipality, mostly on the API.
            </p>
          </div>
        </div>

        <aside className="lg:col-start-2 xl:col-start-3">
          <Image src={PHOTO_PATH} alt="Talha Atif" width={800} height={800} className="w-full max-w-xs border border-rule2" priority />
          <p className="meta mt-2">Lahore, Pakistan</p>
          <p className="muted mt-3">Outside work I like reading about systems, backend design and databases.</p>
        </aside>
      </div>

      <Recommendation full />

      <Section name="What I use">
        <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c) => (
            <div key={c.title} className="border-t border-ink pt-3">
              <h3 className="t3">{c.title}</h3>
              <p className="muted mt-2">{c.text}</p>
              <p className="mt-2 text-sm">
                <Link href={c.proof.href} className="lnk">
                  {c.proof.label}
                </Link>
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="people" name="Working with people">
        <PeopleSkills />
      </Section>

      <Section name="Where I have worked">
        <WorkedWith />
      </Section>

      <Section id="how" name="How I work">
        <div className="grid gap-x-10 gap-y-7 md:grid-cols-2">
          {principles.map((p) => (
            <div key={p.title}>
              <h3 className="t3">{p.title}</h3>
              <p className="muted mt-1">{p.text}</p>
              <p className="mt-2 flex gap-4 text-sm">
                {p.links.map(([label, href]) => (
                  <Link key={href} href={href} className="lnk">
                    {label}
                  </Link>
                ))}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="numbers" name="How I measure">
        <div className="rows border-t border-ink">
          {numbers.map(([value, what, how]) => (
            <div key={what} className="grid gap-1 py-3 md:grid-cols-[190px_220px_1fr] md:items-baseline md:gap-5">
              <span className="t3">{value}</span>
              <span className="text-sm font-semibold">{what}</span>
              <span className="muted">{how}</span>
            </div>
          ))}
        </div>
        <dl className="mt-6 space-y-2">
          {(['measured', 'shipped', 'goal'] as const).map((level) => (
            <div key={level} className="flex items-baseline gap-3">
              <dt className="w-28 shrink-0">
                <Evidence level={level} />
              </dt>
              <dd className="muted">{EVIDENCE_MEANING[level]}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section name="Education">
        <p className="t3">{education.degree}</p>
        <p className="muted">{education.school}</p>
        <p className="meta mt-1">{education.period}</p>
      </Section>

      <Section name="Awards and contests">
        <div className="rows">
          {recognition.map((r) => (
            <div key={r.name} className="grid gap-1 py-3 md:grid-cols-[300px_1fr] md:items-baseline">
              <span className="t3">{r.name}</span>
              <span className="muted">{r.detail}</span>
            </div>
          ))}
        </div>
        <MoreLink href="/contact">Get in touch</MoreLink>
      </Section>

      <Footer />
    </main>
  )
}
