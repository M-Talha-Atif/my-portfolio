import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Footer from '@/components/Footer'
import Now from '@/components/site/Now'
import { Impact, WorkedWith } from '@/components/site/People'
import Subscribe from '@/components/site/Subscribe'
import { DecisionCard, Evidence, MoreLink, Section } from '@/components/site/ui'
import { articlesMetadata } from '@/lib/articles'
import { aiTools, aiWork } from '@/lib/capabilities'
import { formatDate } from '@/lib/articles/format'
import { decisions } from '@/lib/decisions'
import type { Result } from '@/lib/evidence'
import { topicName } from '@/lib/writing'
import { NOW_UPDATED } from '@/lib/now'
import { pageMeta } from '@/lib/seo'
import { PHOTO_PATH, RESUME_PATH } from '@/lib/site'
import { caseStudies } from '@/lib/work'

export const metadata: Metadata = pageMeta({
  title: 'Talha Atif, Senior Full Stack Engineer',
  description:
    'Senior full stack engineer in Lahore. Recent work includes access and approval software at Intimec and an HR platform for a South African municipality.',
  path: '',
})

// Strongest results first. Each links to the decision or case study that explains it.
const HEADLINE: (Result & { lead: string; detail: string; href: string })[] = [
  { lead: 'About', value: '50%', label: 'faster calls between services', detail: 'Moved from REST to gRPC at Intimec', level: 'measured', href: '/decisions/dr-002' },
  { lead: 'Over', value: '5M', label: 'documents moved with no downtime', detail: 'New search index at Intimec', level: 'measured', href: '/decisions/dr-003' },
  { lead: '3s down to', value: '700ms', label: 'main feed load time', detail: 'Live social app at Cunocovo', level: 'measured', href: '/work/cunocovo' },
]

export default function Home() {
  const [featured, ...otherWork] = caseStudies.filter((c) => c.kind === 'work')
  const projects = caseStudies.filter((c) => c.kind === 'personal')
  const [latest, ...moreArticles] = articlesMetadata
  // The three decisions that carry the most weight, in the order I would tell them.
  const topDecisions = ['DR-002', 'DR-003', 'DR-010'].flatMap((id) => decisions.find((d) => d.id === id) ?? [])

  return (
    <main id="main" className="wrap">
      {/* First screen: who I am on the left, my writing and the newsletter on the right */}
      <section aria-labelledby="hero-title" className="grid gap-10 py-8 lg:grid-cols-[minmax(0,1fr)_25rem] lg:gap-14 lg:py-12">
        <div className="min-w-0">
          <div className="flex items-center gap-4">
            <Image src={PHOTO_PATH} alt="Talha Atif" width={96} height={96} className="h-16 w-16 rounded-full object-cover" priority />
            <p className="meta leading-relaxed">
              <span className="block font-semibold text-ink">Talha Atif</span>
              Senior full stack engineer
              <br />
              Lahore, Pakistan
            </p>
          </div>
          <h1 id="hero-title" className="t2 mt-6 max-w-2xl">
            I’m Talha, a senior full stack engineer. I took one live app’s feed from three seconds to 700 milliseconds and built the access
            portal at Intimec.
          </h1>
          <div className="mt-5 max-w-2xl space-y-3">
            <p className="dek">
              I build the systems behind business software where a wrong answer is expensive. At Intimec I owned the access portal and a
              60 page dashboard for an identity governance product, moved a search index of more than 5 million documents with no
              downtime, and made calls between services about 50% faster.
            </p>
            <p className="muted">
              I write about the problems I hit and the decisions behind them, so you can check how I think. Open to senior full stack
              roles, remote.
            </p>
          </div>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/writing" className="btn btn-p">
              Read my writing
            </Link>
            <Link href="/decisions" className="btn">
              Read my decisions
            </Link>
            <Link href="/work" className="btn">
              See my work
            </Link>
            <a href={RESUME_PATH} target="_blank" rel="noopener noreferrer" className="btn">
              Résumé (PDF)
            </a>
          </div>

          <ul aria-label="Biggest results" className="mt-8 grid max-w-2xl divide-y divide-rule2 border-y-2 border-ink sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {HEADLINE.map((p, i) => (
              <li key={p.value}>
                <Link href={p.href} className={`flex h-full flex-col py-4 pr-1 hover:bg-sheet sm:pr-4 ${i === 0 ? "sm:pl-0" : "sm:pl-4"}`}>
                  <span className="meta">{p.lead}</span>
                  <span className="stat !text-[2.25rem]">{p.value}</span>
                  <span className="mt-1 text-sm font-semibold leading-snug">{p.label}</span>
                  <span className="mt-auto pt-3">
                    <Evidence level={p.level} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-sm">
            <Link href="/about#numbers" className="lnk">
              How I measured these
            </Link>
          </p>
        </div>

        <div id="writing" className="min-w-0 scroll-mt-20 lg:border-l lg:border-rule lg:pl-10">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="t3">Writing</h2>
            <Link href="/writing" className="lnk text-sm">
              All articles
            </Link>
          </div>
          <div className="rows mt-3 border-t border-ink">
            {[latest, ...moreArticles.slice(0, 2)].map((a, i) => (
              <Link key={a.slug} href={`/writing/${a.slug}`} className="row-link">
                <span className="t3 block">{a.title}</span>
                <span className="meta mt-1 block">
                  {i === 0 && 'Latest, '}
                  {topicName(a.category)}, {formatDate(a.date)}, {a.readingMinutes} min
                </span>
              </Link>
            ))}
          </div>
          <div id="newsletter" className="mt-5 scroll-mt-20 border border-ink p-5">
            <Subscribe where="home" stacked />
          </div>
        </div>
      </section>

      <Section id="decisions" name="Decisions" note="Why I built it that way.">
        <p className="dek max-w-2xl">
          Each one says what the problem was, the options I had, what I picked and what it cost. These are the three I would start with.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {topDecisions.map((d) => (
            <DecisionCard key={d.id} decision={d} />
          ))}
        </div>
        <MoreLink href="/decisions">{`All ${decisions.length} decision records`}</MoreLink>
      </Section>

      <Section id="work" name="Work" note="Jobs and clients.">
        <Link href={`/work/${featured.slug}`} className="group grid gap-6 md:grid-cols-[1.2fr_1fr] md:gap-10">
          <span className="shot block">
            <Image src={featured.hero} alt={`${featured.name} screens`} width={1366} height={768} sizes="(min-width: 768px) 55vw, 100vw" />
          </span>
          <span className="block">
            <span className="meta block">{featured.period}</span>
            <span className="t2 mt-2 block group-hover:underline">{featured.name}</span>
            <span className="dek mt-3 block">{featured.summary}</span>
            <span className="mt-4 flex flex-wrap gap-2">
              <span className="ev ev-owned">I owned the portal and its dashboard</span>
              <Evidence level="measured" />
            </span>
          </span>
        </Link>
        <div className="rows mt-8">
          {otherWork.map((c) => (
            <Link key={c.slug} href={`/work/${c.slug}`} className="row-link md:grid-cols-[130px_180px_1fr] md:items-baseline">
              <span className="meta">{c.years}</span>
              <span className="t3">{c.name}</span>
              <span className="muted">{c.tagline}</span>
            </Link>
          ))}
        </div>
        <MoreLink href="/work">All work</MoreLink>
      </Section>

      <Section id="projects" name="Projects" note="Built on my own, outside work.">
        <div className="rows">
          {projects.map((c) => (
            <Link key={c.slug} href={`/work/${c.slug}`} className="row-link md:grid-cols-[130px_180px_1fr] md:items-baseline">
              <span className="meta">{c.years}</span>
              <span className="t3">{c.name}</span>
              <span className="muted">{c.tagline}</span>
            </Link>
          ))}
        </div>
        <MoreLink href="/work">All work and projects</MoreLink>
      </Section>

      <Section id="now" name="What I am doing now" note={`Updated ${NOW_UPDATED}.`}>
        <Now />
      </Section>

      <Section name="Before and after">
        <Impact />
      </Section>

      <Section id="ai" name="AI and agents">
        <div className="grid gap-4 md:grid-cols-2">
          {aiWork.map((a) => (
            <Link key={a.title} href={a.href} className="card block">
              <span className="t3 block">{a.title}</span>
              <span className="muted mt-2 block">{a.text}</span>
              <span className="meta mt-3 block">{a.name}</span>
            </Link>
          ))}
        </div>
        <ul aria-label="AI tools used in my projects" className="mt-5 flex flex-wrap gap-2">
          {aiTools.map((t) => (
            <li key={t} className="ev">
              {t}
            </li>
          ))}
        </ul>
      </Section>

      <Section name="Where I have worked">
        <WorkedWith />
      </Section>

      <Section name="Contact">
        <div className="rows border-t border-ink">
          {[
            ['hire', 'I am hiring', 'Résumé, experience and a direct line.'],
            ['build', 'I am building a product', 'Tell me what you want to make.'],
            ['talk', 'I want to talk engineering', 'A question about an article or a decision.'],
          ].map(([intent, title, text]) => (
            <Link key={intent} href={`/contact?intent=${intent}`} className="row-link md:grid-cols-[320px_minmax(0,1fr)] md:items-baseline md:gap-8">
              <span className="t3">{title}</span>
              <span className="muted">{text}</span>
            </Link>
          ))}
        </div>
      </Section>

      <Footer />
    </main>
  )
}
