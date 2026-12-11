'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import posthog from 'posthog-js'
import ThemeToggle from '@/components/ThemeToggle'
import Search from './Search'
import { ELSEWHERE, NAV, RESUME_PATH } from '@/lib/site'
import type { SearchItem } from '@/lib/search'

export default function Header({ searchItems }: { searchItems: SearchItem[] }) {
  const pathname = usePathname()
  const menu = useRef<HTMLDialogElement>(null)
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)
  const resumeClicked = () => posthog.capture('resume_downloaded', { from: 'header' })

  return (
    <header className="sticky top-0 z-40 border-b border-rule" style={{ background: 'var(--color-nav-bg)' }}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:bg-sheet focus:px-3 focus:py-2">
        Skip to content
      </a>
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex shrink-0 items-baseline gap-3">
          <span className="font-serif text-[1.4rem] font-medium leading-none">Talha Atif</span>
          <span className="meta hidden 2xl:inline">Engineering record</span>
        </Link>

        <div className="flex items-center gap-2 lg:gap-6">
          <nav aria-label="Main" className="hidden lg:flex lg:gap-6">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                aria-current={isActive(n.href) ? 'page' : undefined}
                className={`border-b-2 py-1 text-[0.95rem] ${isActive(n.href) ? 'border-ink text-ink' : 'border-transparent text-ink2 hover:text-ink'}`}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <Search items={searchItems} />
          <ThemeToggle />
          <a href={RESUME_PATH} target="_blank" rel="noopener noreferrer" onClick={resumeClicked} className="btn btn-s hidden h-10 sm:inline-flex">
            Résumé
          </a>
          <button type="button" onClick={() => menu.current?.showModal()} className="h-10 px-2 text-[0.95rem] font-semibold lg:hidden">
            Menu
          </button>
        </div>
      </div>

      <dialog ref={menu} aria-label="Menu" className="m-0 h-[100dvh] max-h-none w-screen max-w-none p-0">
        <div className="wrap flex h-16 items-center justify-between border-b border-rule">
          <span className="font-serif text-[1.4rem] font-medium">Talha Atif</span>
          <button type="button" onClick={() => menu.current?.close()} className="h-10 px-2 font-semibold">
            Close
          </button>
        </div>
        <div className="wrap py-2">
          <nav aria-label="Main" className="rows">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => menu.current?.close()} className="block py-4">
                <span className="t2 block">{n.label}</span>
                <span className="text-xs text-ink3">{n.hint}</span>
              </Link>
            ))}
          </nav>
          <a href={RESUME_PATH} target="_blank" rel="noopener noreferrer" onClick={resumeClicked} className="btn btn-p mt-6 w-full">
            Résumé (PDF)
          </a>
          <p className="mt-5 flex flex-wrap justify-center gap-5 text-sm text-ink2">
            {ELSEWHERE.map((e) => (
              <a key={e.href} href={e.href} target="_blank" rel="noopener noreferrer">
                {e.label}
              </a>
            ))}
          </p>
        </div>
      </dialog>
    </header>
  )
}
