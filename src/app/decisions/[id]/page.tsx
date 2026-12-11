import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Footer from '@/components/Footer'
import { Evidence } from '@/components/site/ui'
import { decisions, decisionSlug, getDecision } from '@/lib/decisions'
import JsonLd from '@/components/site/JsonLd'
import { breadcrumbs, pageMeta, SITE_NAME } from '@/lib/seo'
import { getCaseStudy } from '@/lib/work'

type Props = { params: Promise<{ id: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return decisions.map((d) => ({ id: decisionSlug(d) }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const d = getDecision(id)
  if (!d) return {}
  return pageMeta({ title: `${d.title}, by ${SITE_NAME}`, description: d.context, path: `/decisions/${decisionSlug(d)}` })
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-9">
      <h2 className="t3 mb-3">{title}</h2>
      {children}
    </section>
  )
}

export default async function DecisionPage({ params }: Props) {
  const { id } = await params
  const d = getDecision(id)
  if (!d) notFound()

  const study = getCaseStudy(d.work)
  const i = decisions.indexOf(d)
  const previous = decisions[i - 1]
  const next = decisions[i + 1]
  const related = decisions.filter((o) => o.id !== d.id && o.work === d.work).slice(0, 3)

  return (
    <main id="main" className="wrap">
      <JsonLd data={breadcrumbs([['Decisions', '/decisions'], [d.title, `/decisions/${decisionSlug(d)}`]])} />
      <nav aria-label="Breadcrumb" className="meta pt-8">
        <Link href="/decisions">Decisions</Link> / {d.id}
      </nav>

      <div className="split py-8 xl:grid-cols-[170px_minmax(0,1fr)_280px] xl:gap-10">
        <div className="flex flex-wrap gap-x-6 gap-y-2 lg:block lg:space-y-4">
          <p className="dr-id" style={{ fontSize: 16 }}>
            {d.id}
          </p>
          <p className="meta">
            System
            <br />
            <span className="text-ink">{study?.name}</span>
          </p>
          <p className="meta">
            Theme
            <br />
            <span className="text-ink">{d.theme}</span>
          </p>
        </div>

        <article className="min-w-0">
          <h1 className="t1">{d.title}</h1>

          <Block title="The problem">
            <div className="read">
              <p>{d.context}</p>
            </div>
          </Block>

          <Block title="The options">
            <ul className="rows border-t border-ink">
              {d.options.map((o, n) => {
                const chosen = n === d.options.length - 1
                return (
                  <li
                    key={o.name}
                    className="grid gap-1 px-3 py-3 md:grid-cols-[240px_1fr] md:gap-4"
                    style={chosen ? { background: 'var(--signal-tint)' } : undefined}
                  >
                    <span className="font-semibold">
                      {o.name}
                      {chosen && (
                        <span className="meta block" style={{ color: 'var(--signal)' }}>
                          chosen
                        </span>
                      )}
                    </span>
                    <span className="muted">{o.note}</span>
                  </li>
                )
              })}
            </ul>
          </Block>

          <Block title="What I decided">
            <p className="call text-[1.05rem] leading-relaxed">{d.decision}</p>
          </Block>

          <Block title="The trade-off">
            <p className="call call-amber text-[1.05rem] leading-relaxed">{d.tradeoff}</p>
          </Block>

          {d.failure && (
            <Block title="When something fails">
              <div className="read">
                <p>{d.failure}</p>
              </div>
            </Block>
          )}

          {d.result && (
            <Block title="Result">
              <div className="flex flex-wrap items-baseline gap-3 border-y border-rule py-4">
                <span className="t2">{d.result.value}</span>
                <span className="muted">{d.result.label}</span>
                <Evidence level={d.result.level} />
              </div>
            </Block>
          )}

          {d.learned && (
            <Block title="What I learned">
              <ul className="bullets">
                {d.learned.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </Block>
          )}

          {d.changeMind && (
            <Block title="What would change my mind">
              <div className="read">
                <p>{d.changeMind}</p>
              </div>
            </Block>
          )}

          <nav aria-label="More decisions" className="mt-10 flex justify-between gap-4 border-t border-rule pt-4 text-sm">
            {previous ? (
              <Link href={`/decisions/${decisionSlug(previous)}`} className="lnk">
                Previous {previous.id}
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link href={`/decisions/${decisionSlug(next)}`} className="lnk">
                Next {next.id}
              </Link>
            )}
          </nav>
        </article>

        <aside aria-label="Related" className="lg:col-start-2 xl:col-start-3">
          <p className="meta">Related</p>
          <div className="rows mt-2">
            {study && (
              <Link href={`/work/${study.slug}`} className="block py-3 text-sm">
                Case study
                <b className="block font-semibold">{study.name}</b>
              </Link>
            )}
            {related.map((r) => (
              <Link key={r.id} href={`/decisions/${decisionSlug(r)}`} className="block py-3 text-sm">
                <span className="dr-id">{r.id}</span>
                <b className="block font-semibold">{r.title}</b>
              </Link>
            ))}
          </div>
        </aside>
      </div>

      <Footer />
    </main>
  )
}
