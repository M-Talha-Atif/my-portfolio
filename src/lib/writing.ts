// Plain topic names for the articles, and what each article connects to.
import { articlesMetadata, type ArticleMeta } from '@/lib/articles'
import type { Theme } from '@/lib/decisions'

export type Topic = {
  slug: string
  name: string
  about: string
  category: string
  themes: Theme[]
  work: string[]
}

export const topics: Topic[] = [
  { slug: 'login', name: 'Login and security', about: 'How sign in, tokens and permissions really work.', category: 'Authentication', themes: ['Security'], work: ['intimec', 'cunocovo'] },
  { slug: 'debugging', name: 'Fixing slow systems', about: 'Finding the real cause when something is slow or broken.', category: 'Performance', themes: ['Performance'], work: ['cunocovo', 'intimec'] },
  { slug: 'databases', name: 'Databases', about: 'How databases and caches behave under real use.', category: 'Databases', themes: ['Data'], work: ['intimec', 'memingo'] },
  { slug: 'networking', name: 'Networking', about: 'What happens between your computer and a server.', category: 'Networking', themes: ['Communication'], work: [] },
  { slug: 'events', name: 'Event-driven systems', about: 'How services talk through events, and what goes wrong when they do.', category: 'Event-driven systems', themes: ['Communication', 'Reliability'], work: ['intimec'] },
  { slug: 'product', name: 'Product design', about: 'Small choices that make an app feel right.', category: 'Design', themes: [], work: ['moodly'] },
]

export function topicFor(category: string): Topic | undefined {
  return topics.find((t) => t.category === category)
}

export const topicName = (category: string) => topicFor(category)?.name ?? category

export function getTopic(slug: string) {
  return topics.find((t) => t.slug === slug)
}

export function articlesInTopic(topic: Topic): ArticleMeta[] {
  return articlesMetadata.filter((a) => a.category === topic.category)
}

/** The project a note grew out of, when there is one. */
export const articleSource: Record<string, string> = {
  'oauth-is-not-login': 'cunocovo',
  'silent-design-decisions-mobile-ux': 'moodly',
}
