// A plain text map of the site for AI tools that read pages.
import { articlesMetadata } from '@/lib/articles'
import { decisions } from '@/lib/decisions'
import { nowItems, NOW_UPDATED } from '@/lib/now'
import { SITE_URL } from '@/lib/seo'
import { caseStudies } from '@/lib/work'

export const dynamic = 'force-static'

export function GET() {
  const lines = [
    '# Muhammad Talha Atif',
    '',
    'Senior full stack software engineer in Lahore, Pakistan. Web, mobile, backend, AI integrations, agents and infrastructure.',
    '',
    `## Now (${NOW_UPDATED})`,
    ...nowItems.map((n) => `- ${n.kind} ${n.title}. ${n.text}`),
    '',
    '## Work',
    ...caseStudies.map((c) => `- [${c.name}](${SITE_URL}/work/${c.slug}): ${c.tagline}`),
    '',
    '## Decision records',
    ...decisions.map((d) => `- [${d.id} ${d.title}](${SITE_URL}/decisions/${d.id.toLowerCase()})`),
    '',
    '## Writing',
    ...articlesMetadata.map((a) => `- [${a.title}](${SITE_URL}/writing/${a.slug}): ${a.description}`),
    '',
    '## About',
    `- [About](${SITE_URL}/about)`,
    `- [Experience](${SITE_URL}/about/experience)`,
    `- [Open source](${SITE_URL}/about/open-source)`,
    `- [Contact](${SITE_URL}/contact)`,
    '',
  ]
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
