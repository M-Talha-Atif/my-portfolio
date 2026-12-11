// The search index is built at build time from the same data the pages use.
import { articles } from '@/lib/articles'
import { caseStudies } from '@/lib/work'
import { decisions } from '@/lib/decisions'
import { openSourceContributions } from '@/lib/opensource'
import { topicName } from '@/lib/writing'

export type SearchItem = {
  group: 'Pages' | 'Work' | 'Decisions' | 'Writing' | 'Open source'
  title: string
  detail: string
  href: string
  text: string
}

export function buildSearchIndex(): SearchItem[] {
  const pages: SearchItem[] = [
    ['Work', 'All case studies', '/work', 'projects'],
    ['AI and agents', 'AI work I have done', '/#ai', 'llm rag langgraph langchain crewai gemini agent'],
    ['Writing', 'All articles', '/writing', 'notes blog'],
    ['Decisions', 'All decision records', '/decisions', 'trade offs'],
    ['About', 'My story and how I work', '/about', 'education awards photo'],
    ['Experience', 'Jobs and dates', '/about/experience', 'resume cv career'],
    ['Open source', 'Merged pull requests', '/about/open-source', 'github'],
    ['Contact', 'Email or book a call', '/contact', 'hire message'],
  ].map(([title, detail, href, extra]) => ({ group: 'Pages', title, detail, href, text: `${title} ${detail} ${extra}` }))

  const work: SearchItem[] = caseStudies.map((c) => ({
    group: 'Work',
    title: c.name,
    detail: c.tagline,
    href: `/work/${c.slug}`,
    text: [c.name, c.tagline, c.summary, c.company, ...c.stack, ...c.owned, ...(c.also ?? [])].join(' '),
  }))

  const records: SearchItem[] = decisions.map((d) => ({
    group: 'Decisions',
    title: d.title,
    detail: d.id,
    href: `/decisions/${d.id.toLowerCase()}`,
    text: [d.id, d.title, d.theme, d.context, d.decision, ...d.options.map((o) => o.name)].join(' '),
  }))

  const posts: SearchItem[] = articles.map((a) => ({
    group: 'Writing',
    title: a.title,
    detail: topicName(a.category),
    href: `/writing/${a.slug}`,
    text: [a.title, a.description, a.category, topicName(a.category), ...a.tags].join(' '),
  }))

  const open: SearchItem[] = openSourceContributions.map((c) => ({
    group: 'Open source',
    title: c.title,
    detail: `${c.repo} ${c.prNumber}`,
    href: '/about/open-source',
    text: [c.title, c.repo, c.prNumber, c.summary, ...c.technologies].join(' '),
  }))

  return [...pages, ...work, ...records, ...posts, ...open]
}
