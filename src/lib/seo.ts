// One place for everything search engines and link previews read.
import type { Metadata } from 'next'

export const SITE_URL = 'https://www.talhaatif.tech'

export const SITE_NAME = 'Talha Atif'

export const PERSON_ID = `${SITE_URL}/#person`

export const SOCIAL_LINKS = {
  github: 'https://github.com/M-Talha-Atif',
  linkedin: 'https://www.linkedin.com/in/muhammad-talha-atif/',
}

export const FEED_URL = `${SITE_URL}/writing/feed.xml`

type ShareImage = { url: string; width?: number; height?: number; alt: string }

export const DEFAULT_OG_IMAGE: ShareImage = {
  url: '/covers/home.jpg',
  width: 2400,
  height: 1260,
  alt: 'Talha Atif, Senior Full Stack Software Engineer',
}

/** Search results cut long descriptions, so end on a whole sentence or word. */
export function clip(text: string, max = 160): string {
  if (text.length <= max) return text
  const sentences = text.match(/[^.?!]+[.?!]+(\s|$)/g) ?? []
  let out = ''
  for (const sentence of sentences) {
    if ((out + sentence).trimEnd().length > max) break
    out += sentence
  }
  if (out.trim().length >= 50) return out.trim()
  const cut = text.slice(0, max - 3)
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;]$/, '')}...`
}

/** Title, description, canonical address and share card for one page. */
export function pageMeta({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
}: {
  title: string
  description: string
  path: string
  image?: ShareImage
}) {
  const url = `${SITE_URL}${path}`
  const short = clip(description)
  return {
    title,
    description: short,
    alternates: { canonical: url, types: { 'application/rss+xml': FEED_URL } },
    openGraph: { type: 'website' as const, url, siteName: SITE_NAME, title, description: short, locale: 'en_US', images: [image] },
    twitter: { card: 'summary_large_image' as const, title, description: short, images: [image.url] },
  } satisfies Metadata
}

/** Breadcrumb data, so search results can show where a page sits. */
export function breadcrumbs(trail: [name: string, path: string][]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [['Home', ''] as [string, string], ...trail].map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: `${SITE_URL}${path}`,
    })),
  }
}
