import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Footer from '@/components/Footer'
import WritingBrowser from '@/components/articles/WritingBrowser'
import Subscribe from '@/components/site/Subscribe'
import { DecisionCard, MoreLink, PageHead } from '@/components/site/ui'
import { articlesForBrowser, articlesMetadata, externalPosts } from '@/lib/articles'
import { formatDate } from '@/lib/articles/format'
import { decisions } from '@/lib/decisions'
import { getCaseStudy } from '@/lib/work'
import { articleSource, topicFor, topicName } from '@/lib/writing'
import { pageMeta } from '@/lib/seo'

const DESCRIPTION = 'Articles and decision records from systems I built and fixed, in plain English. When one grew out of a project, it links to that project.'

export const metadata: Metadata = pageMeta({ title: 'Writing by Talha Atif', description: DESCRIPTION, path: '/writing' })

export default function WritingPage() {
  const latest = articlesMetadata[0]
  const cover = latest.cover ?? `/writing/${latest.slug}/og`
  const rows = articlesForBrowser.map((a) => ({
    slug: a.slug,
    title: a.title,
    description: a.description,
    date: a.date,
    readingMinutes: a.readingMinutes,
    topic: topicFor(a.category)?.slug ?? 'other',
    topicName: topicName(a.category),
    source: getCaseStudy(articleSource[a.slug] ?? '')?.name,
    searchText: a.searchText,
  }))

  return (
    <main id="main" className="wrap">
      <PageHead label={<>{rows.length} articles<br />{decisions.length} decision records</>} title="Writing">
        <p className="dek mt-4 max-w-3xl">{DESCRIPTION}</p>
        <p className="mt-3 text-sm">
          <a href="/writing/feed.xml" className="lnk">
            Follow by RSS
          </a>
        </p>
      </PageHead>

      <Subscribe where="writing" />

      <section aria-label="Latest article" className="split border-t border-rule py-10">
        <div className="meta">Latest</div>
        <Link href={`/writing/${latest.slug}`} className="group grid gap-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:gap-10">
          <span>
            <span className="t2 block group-hover:underline">{latest.title}</span>
            <span className="dek mt-3 block">{latest.description}</span>
            <span className="meta mt-3 block">
              {topicName(latest.category)}, {formatDate(latest.date)}, {latest.readingMinutes} min read
            </span>
          </span>
          <span className="shot block self-start">
            <Image
              src={cover}
              alt=""
              width={latest.coverWidth ?? 1200}
              height={latest.coverHeight ?? 630}
              unoptimized={!latest.cover}
              sizes="(min-width: 768px) 40vw, 100vw"
              priority
            />
          </span>
        </Link>
      </section>

      <section aria-label="Decision records" className="split border-t border-rule py-10">
        <div>
          <div className="meta">Decision records</div>
          <p className="muted mt-2">The choices behind the work, with what each one cost.</p>
        </div>
        <div>
          <div className="grid gap-4 md:grid-cols-3">
            {['DR-002', 'DR-003', 'DR-010'].flatMap((id) => decisions.find((d) => d.id === id) ?? []).map((d) => (
              <DecisionCard key={d.id} decision={d} />
            ))}
          </div>
          <MoreLink href="/decisions">{`All ${decisions.length} decision records`}</MoreLink>
        </div>
      </section>

      <section aria-label="All articles" className="split border-t border-rule py-10">
        <div className="meta">All articles</div>
        <div>
          <WritingBrowser articles={rows} />
          {externalPosts.length > 0 && (
            <ul className="mt-8 space-y-2">
              {externalPosts.map((p) => (
                <li key={p.link}>
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className="lnk">
                    {p.title} ({p.platform})
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
