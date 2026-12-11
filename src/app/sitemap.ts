import type { MetadataRoute } from 'next'
import { articlesMetadata } from '@/lib/articles'
import { decisions } from '@/lib/decisions'
import { topics } from '@/lib/writing'
import { SITE_URL } from '@/lib/seo'
import { caseStudies } from '@/lib/work'

const PAGES = ['', '/work', '/writing', '/decisions', '/about', '/about/experience', '/about/open-source', '/contact']

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...PAGES,
    ...caseStudies.map((c) => `/work/${c.slug}`),
    ...decisions.map((d) => `/decisions/${d.id.toLowerCase()}`),
    ...topics.map((t) => `/writing/topic/${t.slug}`),
  ]

  return [
    ...paths.map((path) => ({ url: `${SITE_URL}${path}`, changeFrequency: 'monthly' as const, priority: path === '' ? 1 : 0.7 })),
    ...articlesMetadata.map((a) => ({
      url: `${SITE_URL}/writing/${a.slug}`,
      lastModified: new Date(`${a.date}T00:00:00Z`),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]
}
