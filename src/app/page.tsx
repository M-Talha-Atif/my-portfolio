import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Footer from '@/components/Footer'
import Now from '@/components/site/Now'
import { Impact, Recommendation, WorkedWith } from '@/components/site/People'
import { Evidence, MoreLink, Section } from '@/components/site/ui'
import { articlesMetadata } from '@/lib/articles'
import { aiTools, aiWork } from '@/lib/capabilities'
import { formatDate } from '@/lib/articles/format'
import type { Result } from '@/lib/evidence'
import { topicName } from '@/lib/writing'
import { NOW_UPDATED } from '@/lib/now'
import { pageMeta } from '@/lib/seo'
import { PHOTO_PATH, RESUME_PATH } from '@/lib/site'
import { caseStudies } from '@/lib/work'

export const metadata: Metadata = pageMeta({
  title: 'Talha Atif, Senior Full Stack Software Engineer',
  description:
    'Senior full stack software engineer in Lahore. Recent work includes access and approval software at Intimec and an HR platform for a South African municipality.',
  path: '',
})

// Strongest results first. These three are shown large under the headline.
const HEADLINE: (Result & { lead: string; detail: string; href: string })[] = [
  { lead: 'About', value: '50%', label: 'faster calls between services', detail: 'Moved from REST to gRPC at Intimec', level: 'measured', href: '/decisions/dr-002' },
  { lead: 'Over', value: '5M', label: 'documents moved with no downtime', detail: 'New search index at Intimec', level: 'measured', href: '/decisions/dr-003' },
  { lead: '3s down to', value: '700ms', label: 'main feed load time', detail: 'Live social app at Cunocovo', level: 'measured', href: '/work/cunocovo' },
]

export default function Home() {
  const [featured, ...others] = caseStudies
  
  return (
    <main id="main" className="wrap">
      {/* First screen: who, what, proof, where next */}
      <div className="split py-10 lg:py-16">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 lg:block lg:space-y-3">
          <Image src={PHOTO_PATH} alt="Talha Atif" width={96} height={96} className="h-14 w-14 rounded-full object-cover lg:h-24 lg:w-24" priority />
          <p className="meta">Senior full stack software engineer</p>
          <p className="meta">Lahore, Pakistan</p>
        </div>

        <div className="max-w-4xl">
          <h1 className="disp">I’m Talha, a senior full stack engineer. I took one live app’s feed from three seconds to 700 milliseconds and built the access portal at Intimec.</h1>
          <ul aria-label="Biggest results" className="mt-8 grid border-y-2 border-ink sm:grid-cols-3 sm:divide-x sm:divide-rule2">
            {HEADLINE.map((p) => (
              <li key={p.value} className="border-b border-rule2 last:border-b-0 sm:border-b-0">
                <Link href={p.href} className="flex h-full flex-col py-4 hover:bg-sheet sm:px-4">
                  <span className="meta">{p.lead}</span>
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
          <p className="mt-2 text-sm">
            <Link href="/about#numbers" className="lnk">
              How I measured these
            </Link>
          </p>
          <p className="dek mt-6 max-w-2xl">
            I started with Android apps for clients and built Moodly on my own. My recent work is mostly Spring Boot and NestJS
            services with the Next.js screens on top. I have worked remotely with teams and clients on five continents.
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

      </div>

      <Recommendation />

      <Section id="now" name="What I am doing now" note={`Updated ${NOW_UPDATED}.`}>
        <Now />
      </Section>

      <Section name="Selected work">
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

      <Section name="Writing">
        <div className="rows">
          {articlesMetadata.slice(0, 3).map((a) => (
            <Link key={a.slug} href={`/writing/${a.slug}`} className="row-link md:grid-cols-[1fr_200px] md:items-baseline">
              <span>
                <span className="t3 block">{a.title}</span>
                <span className="meta block">{topicName(a.category)}</span>
              </span>
              <span className="meta md:text-right">
                {formatDate(a.date)}, {a.readingMinutes} min
              </span>
            </Link>
          ))}
        </div>
        <MoreLink href="/writing">All articles</MoreLink>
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
