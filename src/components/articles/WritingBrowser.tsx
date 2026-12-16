'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import Highlight from './Highlight'
import { formatDate } from '@/lib/articles/format'

export type ArticleRow = {
  slug: string
  title: string
  description: string
  date: string
  readingMinutes: number
  topic: string
  topicName: string
  /** Name of the project this article grew out of, when there is one. */
  source?: string
  searchText: string
}

type Sort = 'newest' | 'oldest' | 'shortest'

const SORTS: { value: Sort; label: string }[] = [
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'shortest', label: 'Shortest first' },
]

export default function WritingBrowser({ articles }: { articles: ArticleRow[] }) {
  const [query, setQuery] = useState('')
  const [topic, setTopic] = useState('all')
  const [sort, setSort] = useState<Sort>('newest')
  const [ready, setReady] = useState(false)

  const topics = useMemo(() => {
    const found = new Map<string, { name: string; count: number }>()
    articles.forEach((n) => found.set(n.topic, { name: n.topicName, count: (found.get(n.topic)?.count ?? 0) + 1 }))
    return [...found.entries()]
  }, [articles])

  // Restore a shared or reloaded view from the URL, one tick after hydration.
  useEffect(() => {
    const id = window.setTimeout(() => {
      const params = new URLSearchParams(window.location.search)
      const q = params.get('q')
      const t = params.get('topic')
      const s = params.get('sort') as Sort | null
      if (q) setQuery(q)
      if (t && topics.some(([slug]) => slug === t)) setTopic(t)
      if (s && SORTS.some((x) => x.value === s)) setSort(s)
      setReady(true)
    }, 0)
    return () => window.clearTimeout(id)
  }, [topics])

  useEffect(() => {
    if (!ready) return
    const params = new URLSearchParams()
    if (query.trim()) params.set('q', query.trim())
    if (topic !== 'all') params.set('topic', topic)
    if (sort !== 'newest') params.set('sort', sort)
    const qs = params.toString()
    window.history.replaceState(null, '', qs ? `?${qs}` : window.location.pathname)
  }, [query, topic, sort, ready])

  const words = useMemo(() => query.toLowerCase().split(' ').filter(Boolean), [query])
  const shown = articles
    .filter((n) => (topic === 'all' || n.topic === topic) && words.every((w) => n.searchText.toLowerCase().includes(w)))
    .sort((a, b) =>
      sort === 'oldest' ? a.date.localeCompare(b.date) : sort === 'shortest' ? a.readingMinutes - b.readingMinutes : b.date.localeCompare(a.date),
    )

  const reset = () => {
    setQuery('')
    setTopic('all')
  }

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search articles"
          aria-label="Search articles"
          className="field sm:max-w-md"
        />
        <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label="Sort articles" className="field sm:w-52">
          {SORTS.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </div>
      <div className="chips mt-4" role="group" aria-label="Filter by topic">
        <button type="button" className="chip" aria-pressed={topic === 'all'} onClick={() => setTopic('all')}>
          All<i>{articles.length}</i>
        </button>
        {topics.map(([slug, t]) => (
          <button key={slug} type="button" className="chip" aria-pressed={topic === slug} onClick={() => setTopic(slug)}>
            {t.name}
            <i>{t.count}</i>
          </button>
        ))}
      </div>
      <p className="meta mt-5" aria-live="polite">
        {shown.length} of {articles.length} articles
        {topic !== 'all' && (
          <>
            {', '}
            <Link href={`/writing/topic/${topic}`} className="lnk">
              open the topic page
            </Link>
          </>
        )}
      </p>

      {shown.length > 0 ? (
        <div className="rows mt-3">
          {shown.map((n) => (
            <Link key={n.slug} href={`/writing/${n.slug}`} className="row-link md:grid-cols-[minmax(0,1fr)_200px] md:items-baseline">
              <span>
                <span className="t3 block">
                  <Highlight text={n.title} tokens={words} />
                </span>
                <span className="muted block">
                  <Highlight text={n.description} tokens={words} />
                </span>
                <span className="meta block">
                  {n.topicName}
                  {n.source && `, from the ${n.source} project`}
                </span>
              </span>
              <span className="meta md:text-right">
                {formatDate(n.date)}, {n.readingMinutes} min
              </span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="card mt-3" role="status">
          <p className="t3">No articles match.</p>
          <p className="muted mt-2">Try another word, or show every topic.</p>
          <button type="button" onClick={reset} className="btn btn-s mt-4">
            Show all articles
          </button>
        </div>
      )}
    </div>
  )
}
