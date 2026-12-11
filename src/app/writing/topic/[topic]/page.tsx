import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Footer from '@/components/Footer'
import { PageHead, Section } from '@/components/site/ui'
import { formatDate } from '@/lib/articles/format'
import { decisions } from '@/lib/decisions'
import { getTopic, articlesInTopic, topics } from '@/lib/writing'
import JsonLd from '@/components/site/JsonLd'
import { breadcrumbs, pageMeta, SITE_NAME } from '@/lib/seo'
import { getCaseStudy } from '@/lib/work'

type Props = { params: Promise<{ topic: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return topics.map((t) => ({ topic: t.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic: slug } = await params
  const topic = getTopic(slug)
  if (!topic) return {}
  return pageMeta({
    title: `${topic.name} articles by ${SITE_NAME}`,
    description: `${topic.about} Articles and decisions by ${SITE_NAME}.`,
    path: `/writing/topic/${topic.slug}`,
  })
}

export default async function TopicPage({ params }: Props) {
  const { topic: slug } = await params
  const topic = getTopic(slug)
  if (!topic) notFound()

  const posts = articlesInTopic(topic)
  const related = decisions.filter((d) => topic.themes.includes(d.theme)).slice(0, 5)
  const work = topic.work.map((w) => getCaseStudy(w)).filter((w) => w !== undefined)

  return (
    <main id="main" className="wrap">
      <JsonLd data={breadcrumbs([['Writing', '/writing'], [topic.name, `/writing/topic/${topic.slug}`]])} />
      <PageHead
        label={
          <>
            <Link href="/writing">Writing</Link> / topic
          </>
        }
        title={topic.name}
      >
        <p className="dek mt-4 max-w-2xl">{topic.about}</p>
      </PageHead>

      <Section name="Articles">
        <div className="rows">
          {posts.map((a) => (
            <Link key={a.slug} href={`/writing/${a.slug}`} className="row-link md:grid-cols-[minmax(0,1fr)_200px] md:items-baseline">
              <span>
                <span className="t3 block">{a.title}</span>
                <span className="muted block">{a.description}</span>
              </span>
              <span className="meta md:text-right">{formatDate(a.date)}</span>
            </Link>
          ))}
        </div>
      </Section>

      {related.length > 0 && (
        <Section name="Related decisions">
          <div className="rows">
            {related.map((d) => (
              <Link key={d.id} href={`/decisions/${d.id.toLowerCase()}`} className="row-link md:grid-cols-[80px_1fr] md:items-baseline">
                <span className="dr-id">{d.id}</span>
                <span className="t3">{d.title}</span>
              </Link>
            ))}
          </div>
        </Section>
      )}

      {work.length > 0 && (
        <Section name="Related work">
          <div className="rows">
            {work.map((c) => (
              <Link key={c.slug} href={`/work/${c.slug}`} className="row-link md:grid-cols-[180px_1fr] md:items-baseline">
                <span className="t3">{c.name}</span>
                <span className="muted">{c.tagline}</span>
              </Link>
            ))}
          </div>
        </Section>
      )}

      <Footer />
    </main>
  )
}
