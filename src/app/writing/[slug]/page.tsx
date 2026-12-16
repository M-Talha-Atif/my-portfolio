import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import ArticleBody, { slugify } from '@/components/articles/ArticleBody'
import ReadingProgress from '@/components/articles/ReadingProgress'
import Toc from '@/components/articles/Toc'
import Footer from '@/components/Footer'
import SummarizeWithAI from '@/components/articles/SummarizeWithAI'
import Subscribe from '@/components/site/Subscribe'
import { adjacentArticles, articles, getArticle, getArticleMeta, relatedArticles } from '@/lib/articles'
import { formatDate } from '@/lib/articles/format'
import { articleSource, topicFor, topicName } from '@/lib/writing'
import JsonLd from '@/components/site/JsonLd'
import { breadcrumbs, clip, FEED_URL, PERSON_ID, SITE_NAME, SITE_URL } from '@/lib/seo'
import { PHOTO_PATH } from '@/lib/site'
import { getCaseStudy } from '@/lib/work'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = getArticle(slug)
  if (!article) return {}

  const url = `${SITE_URL}/writing/${article.slug}`
  const image = article.cover
    ? { url: article.cover, width: article.coverWidth ?? 2400, height: article.coverHeight ?? 1260, alt: article.title }
    : { url: `/writing/${article.slug}/og`, width: 1200, height: 630, alt: article.title }

  return {
    title: `${article.title}, by ${SITE_NAME}`,
    description: clip(article.description),
    keywords: article.tags,
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    alternates: { canonical: url, types: { 'application/rss+xml': FEED_URL } },
    openGraph: {
      type: 'article',
      url,
      siteName: SITE_NAME,
      title: `${article.title}, by ${SITE_NAME}`,
      description: clip(article.description),
      publishedTime: article.date,
      authors: [SITE_NAME],
      tags: article.tags,
      images: [image],
    },
    twitter: { card: 'summary_large_image', title: `${article.title}, by ${SITE_NAME}`, description: clip(article.description), images: [image.url] },
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = getArticle(slug)
  const meta = getArticleMeta(slug)
  if (!article || !meta) notFound()

  const toc = article.blocks.filter((b) => b.type === 'h2').map((b) => ({ id: slugify(b.text), text: b.text }))
  const related = relatedArticles(slug, 2)
  const { newer, older } = adjacentArticles(slug)
  const topic = topicFor(article.category)
  const sourceSlug = articleSource[slug]
  const source = sourceSlug ? getCaseStudy(sourceSlug) : undefined
  const url = `${SITE_URL}/writing/${article.slug}`

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    dateModified: article.date,
    keywords: article.tags.join(', '),
    mainEntityOfPage: url,
    image: article.cover ? `${SITE_URL}${article.cover}` : `${SITE_URL}/writing/${article.slug}/og`,
    author: { '@type': 'Person', '@id': PERSON_ID, name: 'Muhammad Talha Atif', url: SITE_URL },
  }

  return (
    <main id="main" className="wrap">
      <JsonLd data={jsonLd} />
      <JsonLd data={breadcrumbs([['Writing', '/writing'], [article.title, `/writing/${article.slug}`]])} />

      <div className="mx-auto max-w-[42.5rem] lg:max-w-[58.5rem]">
        <nav aria-label="Breadcrumb" className="meta pt-6 lg:pl-[16rem]">
          <Link href="/writing">Writing</Link> / {topic ? <Link href={`/writing/topic/${topic.slug}`}>{topic.name}</Link> : article.category}
        </nav>

        <div className="pb-10 pt-5 lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-12">
        <aside className="hidden lg:block">
          <nav aria-label="On this page" className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto">
            <p className="meta mb-2">On this page</p>
            <Toc items={toc} />
          </nav>
        </aside>

        <article className="min-w-0">
          <header>
            <h1 className="t1">{article.title}</h1>
            <p className="dek mt-3 max-w-none">{article.description}</p>
            <div className="mt-5 flex items-center gap-3 border-y border-rule py-3">
              <Image src={PHOTO_PATH} alt="" width={40} height={40} className="rounded-full object-cover" />
              <div>
                <div className="text-sm font-semibold">Muhammad Talha Atif</div>
                <div className="meta">
                  <time dateTime={article.date}>{formatDate(article.date)}</time>, {meta.readingMinutes} min read
                </div>
              </div>
            </div>
            <SummarizeWithAI url={url} title={article.title} />
            <Image
              src={article.cover ?? `/writing/${article.slug}/og`}
              alt={article.title}
              width={article.cover ? (article.coverWidth ?? 1200) : 1200}
              height={article.cover ? (article.coverHeight ?? 630) : 630}
              priority
              unoptimized={!article.cover}
              sizes="(min-width: 720px) 680px, 100vw"
              className="mt-5 h-auto w-full border border-rule2"
            />
            <p className="muted mt-3 max-w-none">{article.source}</p>
          </header>

          {toc.length > 0 && (
            <details className="card mt-5 lg:hidden">
              <summary className="cursor-pointer font-semibold">Contents</summary>
              <div className="mt-3">
                <Toc items={toc} />
              </div>
            </details>
          )}

          <div id="article-body" className="mt-2">
            <ArticleBody blocks={article.blocks} />
          </div>
          <ReadingProgress targetId="article-body" />

          <footer className="mt-12 border-t border-ink pt-2">
            <Subscribe where="article" plain />
            {source && (
              <p className="meta mb-5 mt-6">
                This article comes from{' '}
                <Link href={`/work/${source.slug}`} className="lnk">
                  {source.name} case study
                </Link>
              </p>
            )}
            <p className="t3 mt-8">Working on something similar?</p>
            <p className="muted mt-1">If this problem looks familiar, I would be glad to talk it through.</p>
            <Link href="/contact?intent=talk" className="btn btn-p btn-s mt-4">
              Write to me
            </Link>

            <h2 className="meta mt-10">More articles</h2>
            <div className="mt-3 grid gap-5 sm:grid-cols-2">
              {related.map((a) => (
                <Link key={a.slug} href={`/writing/${a.slug}`} className="group block">
                  {a.cover && (
                    <Image
                      src={a.cover}
                      alt=""
                      width={a.coverWidth ?? 1200}
                      height={a.coverHeight ?? 630}
                      sizes="(min-width: 720px) 330px, 100vw"
                      className="h-auto w-full border border-rule2"
                    />
                  )}
                  <span className="t3 mt-3 block group-hover:underline">{a.title}</span>
                  <span className="meta mt-1 block">
                    {topicName(a.category)}, {a.readingMinutes} min
                  </span>
                </Link>
              ))}
            </div>
            <nav aria-label="Newer and older" className="mt-6 flex justify-between gap-4 text-sm">
              {newer ? (
                <Link href={`/writing/${newer.slug}`} className="lnk">
                  Newer article
                </Link>
              ) : (
                <span />
              )}
              {older && (
                <Link href={`/writing/${older.slug}`} className="lnk">
                  Older article
                </Link>
              )}
            </nav>
          </footer>
        </article>
        </div>
      </div>

      <Footer />
    </main>
  )
}
