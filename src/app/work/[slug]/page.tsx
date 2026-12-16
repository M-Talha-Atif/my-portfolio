import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Footer from '@/components/Footer'
import FeedLatencyDemo from '@/components/FeedLatencyDemo'
import Screens from '@/components/site/Screens'
import SystemMap from '@/components/site/SystemMap'
import { Recommendation } from '@/components/site/People'
import { DecisionCard, Evidence, ResultRow, Section } from '@/components/site/ui'
import { articlesMetadata } from '@/lib/articles'
import { decisionsFor } from '@/lib/decisions'
import { articleSource } from '@/lib/writing'
import { getProject } from '@/lib/projects/index'
import JsonLd from '@/components/site/JsonLd'
import { breadcrumbs, pageMeta, SITE_NAME } from '@/lib/seo'
import { caseStudies, getCaseStudy } from '@/lib/work'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const study = getCaseStudy(slug)
  if (!study) return {}
  return pageMeta({
    title: `${study.name} case study by ${SITE_NAME}`,
    description: study.summary,
    path: `/work/${study.slug}`,
    image: { url: study.hero, alt: `${study.name} screens` },
  })
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params
  const study = getCaseStudy(slug)
  if (!study) notFound()

  const records = decisionsFor(study.slug)
  const notes = articlesMetadata.filter((a) => articleSource[a.slug] === study.slug)
  const layers = study.showArchitectureTable ? (await getProject(study.projectSlug))?.architectureDetails : undefined
  const index = caseStudies.findIndex((c) => c.slug === study.slug)
  const next = caseStudies[(index + 1) % caseStudies.length]

  const contents = [
    ['overview', 'Overview'],
    ...(study.video ? [['video', 'Watch the demo']] : []),
    ['problem', 'The problem'],
    ['role', study.ownedTitle],
    ...(study.map || layers ? [['system', 'How it fits together']] : []),
    ['hard', 'Hard parts'],
    ...(records.length ? [['decisions', 'Decisions']] : []),
    ['lessons', 'What I learned'],
    ['screens', 'Screens'],
  ]

  const facts = [
    ['Role', study.role],
    [study.kind === 'personal' ? 'Type' : 'Company', study.company],
    ['Period', study.period],
    ['Tools', study.stack.join(', ')],
  ].filter(([, value]) => value)

  return (
    <main id="main" className="wrap">
      <JsonLd data={breadcrumbs([['Work', '/work'], [study.name, `/work/${study.slug}`]])} />
      <nav aria-label="Breadcrumb" className="meta pt-8">
        <Link href="/work">Work</Link> / {study.name}
      </nav>

      <div id="overview" className="split scroll-mt-20 py-8 xl:grid-cols-[170px_minmax(0,1fr)_320px] xl:gap-10">
        <nav aria-label="On this page" className="toc hidden lg:row-span-3 lg:block xl:row-span-2">
          <div className="meta mb-2">On this page</div>
          <div className="lg:sticky lg:top-24">
            {contents.map(([id, label]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </div>
        </nav>

        <div>
          <h1 className="t1">{study.title}</h1>
          <p className="dek mt-5 max-w-2xl">{study.summary}</p>
          <p className="mt-5 flex flex-wrap gap-5">
            {study.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="lnk">
                {l.label}
              </a>
            ))}
          </p>
        </div>

        <aside aria-label="Facts and results" className="lg:col-start-2 xl:col-start-3">
          <dl className="rows border-t border-ink">
            {facts.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[90px_1fr] gap-3 py-2.5">
                <dt className="meta">{k}</dt>
                <dd className="text-[0.9rem] leading-snug">{v}</dd>
              </div>
            ))}
          </dl>
        </aside>

        <section aria-label="Results" className="lg:col-start-2 xl:col-span-2">
          <p className="meta">Results</p>
          <div className="mt-2 grid gap-x-10 border-t border-ink sm:grid-cols-2 xl:grid-cols-3">
            {study.results.map((r) => (
              <div key={r.label} className="border-b border-rule">
                <ResultRow result={r} />
              </div>
            ))}
          </div>
        </section>
      </div>

      {study.video && (
        <Section id="video" name="Watch the demo">
          <div className="shot aspect-video max-w-3xl">
            <iframe
              src={`https://www.youtube.com/embed/${study.video}`}
              title={`${study.name} demo video`}
              loading="lazy"
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full"
            />
          </div>
        </Section>
      )}

      <Section id="problem" name="The problem">
        <div className="read">
          <p>{study.problem}</p>
        </div>
      </Section>

      <Section id="role" name={study.ownedTitle}>
        <div className="grid gap-8 md:grid-cols-2">
          <div className="border-t-2 border-ink pt-4">
            {study.also && <span className="ev ev-owned">Owned</span>}
            <ul className="bullets mt-3">
              {study.owned.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          {study.also && (
            <div className="border-t border-rule2 pt-4">
              <span className="ev">Also worked on</span>
              <ul className="bullets mt-3">
                {study.also.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Section>

      {(study.map || layers) && (
        <Section id="system" name="How it fits together">
          {study.map && <SystemMap lanes={study.map} />}
          {layers && (
            <details className="mt-4">
              <summary className="lnk cursor-pointer">Show every layer of the platform</summary>
              <dl className="rows mt-3">
                {layers.map((l) => (
                  <div key={l.layer} className="grid gap-1 py-3 md:grid-cols-[220px_220px_1fr] md:gap-4">
                    <dt className="font-semibold">{l.layer}</dt>
                    <dd className="font-mono text-[0.8rem]">{l.technology}</dd>
                    <dd className="muted">{l.purpose}</dd>
                  </div>
                ))}
              </dl>
            </details>
          )}
        </Section>
      )}

      <Section id="hard" name="Hard parts">
        <div className="space-y-8">
          {study.problems.map((p) => (
            <div key={p.title}>
              <h3 className="t3">{p.title}</h3>
              <div className="read mt-2">
                <p>{p.text}</p>
              </div>
            </div>
          ))}
        </div>
        {study.slug === 'cunocovo' && (
          <div className="mt-8">
            <FeedLatencyDemo />
          </div>
        )}
      </Section>

      {records.length > 0 && (
        <Section id="decisions" name="Decisions" note="Why it was built this way, and the trade-offs.">
          <div className="grid gap-4 md:grid-cols-2">
            {records.map((d) => (
              <DecisionCard key={d.id} decision={d} />
            ))}
          </div>
        </Section>
      )}

      {study.slug === 'intimec' && <Recommendation />}

      <Section id="lessons" name="What I learned">
        <div className="call max-w-3xl">
          <ul className="bullets">
            {study.lessons.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
        {notes.length > 0 && (
          <p className="mt-5">
            Related article{' '}
            {notes.map((n) => (
              <Link key={n.slug} href={`/writing/${n.slug}`} className="lnk">
                {n.title}
              </Link>
            ))}
          </p>
        )}
      </Section>

      <Section id="screens" name="Screens">
        <Screens screens={study.screens} />
      </Section>

      <Section name="Next">
        <Link href={`/work/${next.slug}`} className="card flex items-center justify-between gap-4">
          <span>
            <span className="t3 block">{next.name}</span>
            <span className="muted">{next.tagline}</span>
          </span>
        </Link>
        <p className="mt-4 flex flex-wrap items-center gap-3 text-sm text-ink3">
          <Evidence level="measured" /> compared before and after.
          <Evidence level="shipped" /> built and released.
          <Evidence level="goal" /> what it is designed for.
        </p>
      </Section>

      <Footer />
    </main>
  )
}
