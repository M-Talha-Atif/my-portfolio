import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Footer from '@/components/Footer'
import Now from '@/components/site/Now'
import { Impact, PeopleSkills, WorkedWith } from '@/components/site/People'
import { DecisionCard, Evidence, MoreLink, ResultRow, Section } from '@/components/site/ui'
import { articlesMetadata } from '@/lib/articles'
import { aiTools, aiWork, capabilities } from '@/lib/capabilities'
import { formatDate } from '@/lib/articles/format'
import { decisions, getDecision } from '@/lib/decisions'
import type { Result } from '@/lib/evidence'
import { recognition, roles } from '@/lib/experience'
import { topicName } from '@/lib/writing'
import { NOW_UPDATED } from '@/lib/now'
import { openSourceContributions } from '@/lib/opensource'
import { pageMeta } from '@/lib/seo'
import { PHOTO_PATH, RESUME_PATH } from '@/lib/site'
import { caseStudies } from '@/lib/work'

export const metadata: Metadata = pageMeta({
  title: 'Talha Atif, Senior Full Stack Software Engineer',
  description:
    'Senior full stack software engineer. I turn business needs into reliable products across web, mobile, backend, AI agents and infrastructure.',
  path: '',
})

// Strongest results first. These three are shown large under the headline.
const HEADLINE: (Result & { lead: string; detail: string; href: string })[] = [
  { lead: 'About', value: '50%', label: 'faster calls between services', detail: 'Moved from REST to gRPC at Intimec', level: 'measured', href: '/decisions/dr-002' },
  { lead: 'Over', value: '5M', label: 'documents moved with no downtime', detail: 'New search index at Intimec', level: 'measured', href: '/decisions/dr-003' },
  { lead: '3s down to', value: '700ms', label: 'main feed load time', detail: 'Live social app at Cunocovo', level: 'measured', href: '/work/cunocovo' },
]

const MORE_PROOF: (Result & { href: string })[] = [
  { value: '60 pages', label: 'The whole Next.js dashboard of an enterprise product, built by me. Intimec', level: 'shipped', href: '/work/intimec' },
  { value: 'Face, voice, text', label: 'AI that reads mood and drafts listings from speech. Moodly, a side project', level: 'shipped', href: '/#ai' },
]

export default function Home() {
  const [featured, ...others] = caseStudies
  const picked = ['dr-002', 'dr-003', 'dr-007'].map((id) => getDecision(id)).filter((d) => d !== undefined)

  return (
    <main id="main" className="wrap">
      {/* First screen: who, what, proof, where next */}
      <div className="split py-10 lg:py-16 2xl:grid-cols-[200px_minmax(0,1fr)_340px] xl:grid-cols-[170px_minmax(0,1fr)_300px] xl:gap-10">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 lg:block lg:space-y-3">
          <Image src={PHOTO_PATH} alt="Talha Atif" width={96} height={96} className="h-14 w-14 rounded-full object-cover lg:h-24 lg:w-24" priority />
          <p className="meta">Senior full stack software engineer</p>
          <p className="meta">Lahore, Pakistan</p>
        </div>

        <div>
          <h1 className="disp">I turn business needs into reliable products, from the screen to the servers, with AI built in.</h1>
          <ul aria-label="Biggest results" className="mt-8 grid border-y-2 border-ink sm:grid-cols-3 sm:divide-x sm:divide-rule2">
            {HEADLINE.map((p) => (
              <li key={p.value} className="border-b border-rule2 last:border-b-0 sm:border-b-0">
                <Link href={p.href} className="flex h-full flex-col py-4 hover:bg-sheet sm:px-4">
                  <span className="meta normal-case">{p.lead}</span>
                  <span className="stat">{p.value}</span>
                  <span className="mt-1 font-semibold leading-snug">{p.label}</span>
                  <span className="mt-1 text-sm leading-snug text-ink2">{p.detail}</span>
                  <span className="mt-auto pt-3">
                    <Evidence level={p.level} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="dek mt-6 max-w-2xl">
            I am a senior full stack software engineer. I learn what the client and the business really need. Then I design and ship
            web apps, mobile apps, APIs, AI agents and the infrastructure they run on. I have worked remotely with companies and
            clients across five continents.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/work" className="btn btn-p">
              See my work
            </Link>
            <Link href="/decisions" className="btn">
              Read my decisions
            </Link>
            <a href={RESUME_PATH} target="_blank" rel="noopener noreferrer" className="btn">
              Résumé (PDF)
            </a>
          </div>
        </div>

        <aside aria-label="More results" className="mt-6 border-t border-ink pt-3 lg:col-start-2 xl:col-start-3 xl:mt-0">
          <p className="meta">Also built</p>
          <div className="rows sm:grid sm:grid-cols-2 sm:gap-x-6 xl:block">
            {MORE_PROOF.map((p) => (
              <Link key={p.label} href={p.href} className="block hover:bg-sheet">
                <ResultRow result={p} />
              </Link>
            ))}
          </div>
          <p className="mt-3 text-sm">
            <Link href="/about#numbers" className="lnk">
              How I measured these
            </Link>
          </p>
        </aside>
      </div>

      <Section id="now" name="What I am doing now" note={`Updated ${NOW_UPDATED}.`}>
        <Now />
      </Section>

      <Section name="Where I have worked" note="Remote teams, companies and clients.">
        <WorkedWith />
      </Section>

      <Section num="01" name="What I do" note="One engineer from the first meeting to the live system.">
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

      <Section num="02" name="Business impact" note="What changed for the people using it.">
        <Impact />
      </Section>

      <Section num="03" name="Selected work" note="Real systems, and what I did in each one.">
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
          {others.map((c) => (
            <Link key={c.slug} href={`/work/${c.slug}`} className="row-link md:grid-cols-[130px_180px_1fr] md:items-baseline">
              <span className="meta">{c.years}</span>
              <span className="t3">{c.name}</span>
              <span className="muted">{c.tagline}</span>
            </Link>
          ))}
        </div>
        <MoreLink href="/work">All work</MoreLink>
      </Section>

      <Section id="ai" num="04" name="AI and agents" note="AI inside real products, with a person or a safe fallback in the loop.">
        <div className="grid gap-4 md:grid-cols-2">
          {aiWork.map((a) => (
            <Link key={a.title} href={a.href} className="card block">
              <span className="meta block">{a.name}</span>
              <span className="t3 mt-2 block">{a.title}</span>
              <span className="muted mt-2 block">{a.text}</span>
            </Link>
          ))}
        </div>
        <ul aria-label="AI tools I work with" className="mt-5 flex flex-wrap gap-2">
          {aiTools.map((t) => (
            <li key={t} className="ev">
              {t}
            </li>
          ))}
        </ul>
      </Section>

      <Section num="05" name="Working with people" note="Soft skills, with the moment that shows each one.">
        <PeopleSkills />
      </Section>

      <Section num="06" name="Decision records" note="Choices I made on real systems, and what they cost.">
        <div className="grid gap-4 md:grid-cols-3">
          {picked.map((d) => (
            <DecisionCard key={d.id} decision={d} />
          ))}
        </div>
        <MoreLink href="/decisions">All {decisions.length} decisions</MoreLink>
      </Section>

      <Section num="07" name="Writing" note="My articles on engineering, in plain English.">
        <div className="rows">
          {articlesMetadata.slice(0, 3).map((a) => (
            <Link key={a.slug} href={`/writing/${a.slug}`} className="row-link md:grid-cols-[1fr_200px] md:items-baseline">
              <span>
                <span className="meta block" style={{ color: 'var(--signal)' }}>
                  {topicName(a.category)}
                </span>
                <span className="t3">{a.title}</span>
              </span>
              <span className="meta md:text-right">
                {formatDate(a.date)}, {a.readingMinutes} min
              </span>
            </Link>
          ))}
        </div>
        <MoreLink href="/writing">All articles</MoreLink>
      </Section>

      <Section num="08" name="Experience">
        <div className="rows">
          {roles.map((r) => (
            <div key={r.company} className="grid gap-1 py-4 md:grid-cols-[200px_1fr]">
              <span className="meta">{r.period}</span>
              <span>
                <b className="font-semibold">{r.title}</b>, {r.company}
              </span>
            </div>
          ))}
        </div>
        <MoreLink href="/about/experience">What I did in each job</MoreLink>
      </Section>

      <Section num="09" name="Open source and awards">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <p className="t3">{openSourceContributions.length} merged pull requests</p>
            <p className="muted mt-2">In Apache Checkstyle and OpenSRE, projects I do not own.</p>
            <MoreLink href="/about/open-source">See each one</MoreLink>
          </div>
          <ul className="bullets">
            {recognition.map((r) => (
              <li key={r.name}>
                <b className="font-semibold text-ink">{r.name}.</b> {r.detail}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section num="10" name="About">
        <div className="grid gap-6 sm:grid-cols-[180px_1fr] sm:gap-10">
          <Image src={PHOTO_PATH} alt="Talha Atif" width={180} height={180} className="border border-rule2 object-cover" />
          <div>
            <p className="t2" style={{ fontStyle: 'italic' }}>
              &ldquo;If you build a feature in a vacuum, you end up in a vacuum too.&rdquo;
            </p>
            <p className="muted mt-4 max-w-2xl">
              I started with Android apps, built AI products with Moodly, and designed distributed systems at Intimec. I try to be the
              user first, understand the business, and then bring the tech.
            </p>
            <MoreLink href="/about">My story</MoreLink>
          </div>
        </div>
      </Section>

      <Section num="11" name="Contact" note="Pick what fits. Each one reaches me.">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ['hire', 'I am hiring', 'Résumé, experience and a direct line.'],
            ['build', 'I am building a product', 'Tell me what you want to make.'],
            ['talk', 'I want to talk engineering', 'A question about an article or a decision.'],
          ].map(([intent, title, text]) => (
            <Link key={intent} href={`/contact?intent=${intent}`} className="card block">
              <span className="t3 block">{title}</span>
              <span className="muted mt-2 block">{text}</span>
            </Link>
          ))}
        </div>
      </Section>

      <Footer />
    </main>
  )
}
