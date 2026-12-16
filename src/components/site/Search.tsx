'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Search as SearchIcon } from 'lucide-react'
import type { SearchItem } from '@/lib/search'

const GROUPS: SearchItem['group'][] = ['Pages', 'Work', 'Decisions', 'Writing', 'Open source']
const SUGGESTIONS = ['Kafka', 'gRPC', 'PostgreSQL', 'OAuth', 'Redis']

function match(items: SearchItem[], query: string): SearchItem[] {
  const words = query.toLowerCase().split(' ').filter(Boolean)
  if (words.length === 0) return items.filter((i) => i.group === 'Pages')
  const score = (i: SearchItem) => (words.every((w) => i.title.toLowerCase().includes(w)) ? 0 : 1)
  const found = items
    .filter((i) => words.every((w) => i.text.toLowerCase().includes(w)))
    .sort((a, b) => score(a) - score(b))
  return GROUPS.flatMap((g) => found.filter((i) => i.group === g).slice(0, 5))
}

export default function Search({ items }: { items: SearchItem[] }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const router = useRouter()
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const results = useMemo(() => match(items, query), [items, query])

  const open = useCallback(() => {
    setQuery('')
    setActive(0)
    if (!dialog.current?.open) dialog.current?.showModal()
  }, [])
  const close = () => dialog.current?.close()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Browser autofill sends a keydown with no key. Ignore it.
      if (typeof e.key !== 'string') return
      const el = e.target as HTMLElement | null
      const typing = !!el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable)
      if (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        open()
      } else if (e.key === '/' && !typing) {
        e.preventDefault()
        open()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((i) => Math.min(i + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter' && results[active]) {
      e.preventDefault()
      close()
      router.push(results[active].href)
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label="Search the site"
        className="flex h-10 shrink-0 items-center gap-3 rounded-base border border-rule2 bg-sheet px-3 text-sm text-ink3 hover:border-ink xl:min-w-40 xl:justify-between"
      >
        <span className="flex items-center gap-2">
          <SearchIcon className="h-4 w-4" aria-hidden="true" />
          <span className="hidden xl:inline">Search</span>
        </span>
        <kbd className="kbd hidden xl:inline">Ctrl K</kbd>
      </button>

      <dialog
        ref={dialog}
        aria-label="Search"
        onClick={(e) => e.target === dialog.current && close()}
        className="mx-auto mt-[8vh] w-[min(40rem,calc(100vw-2rem))] border border-ink p-0"
      >
        <div className="flex items-center gap-3 border-b border-rule px-4">
          <SearchIcon className="h-4 w-4 text-ink3" aria-hidden="true" />
          <input
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActive(0)
            }}
            onKeyDown={onInputKey}
            placeholder="Search work, decisions and writing"
            aria-label="Search work, decisions and writing"
            className="min-w-0 flex-1 bg-transparent py-4 text-lg outline-none"
          />
          <button type="button" onClick={close} className="kbd">
            Esc
          </button>
        </div>
        <p className="sr-only" aria-live="polite">
          {query ? `${results.length} results` : ''}
        </p>
        <div className="max-h-[60vh] overflow-y-auto px-4 pb-4">
          {results.length === 0 && (
            <div className="py-6">
              <p className="t3">Nothing found for &ldquo;{query}&rdquo;.</p>
              <p className="muted mt-2">Try one of these:</p>
              <div className="chips mt-3">
                {SUGGESTIONS.map((s) => (
                  <button key={s} type="button" className="chip" onClick={() => setQuery(s)}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
          {results.map((r, i) => (
            <div key={`${r.group}-${r.href}-${r.title}`}>
              {(i === 0 || results[i - 1].group !== r.group) && <div className="meta pb-1 pt-4">{query ? r.group : 'Go to'}</div>}
              <Link
                href={r.href}
                onClick={close}
                onMouseEnter={() => setActive(i)}
                className="-mx-2 block px-2 py-2"
                style={i === active ? { background: 'var(--signal-tint)' } : undefined}
              >
                <span className="block text-[0.95rem]">{r.title}</span>
                <span className="block text-xs text-ink3">{r.detail}</span>
              </Link>
            </div>
          ))}
        </div>
      </dialog>
    </>
  )
}
