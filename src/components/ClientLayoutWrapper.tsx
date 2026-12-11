'use client'

import { usePathname } from 'next/navigation'
import Header from './site/Header'
import type { SearchItem } from '@/lib/search'

export default function ClientLayoutWrapper({
  children,
  searchItems,
}: {
  children: React.ReactNode
  searchItems: SearchItem[]
}) {
  const pathname = usePathname()
  // Outreach pages are private one-to-one pages and keep their own layout.
  const hideHeader = pathname.startsWith('/r/')

  return (
    <>
      {!hideHeader && <Header searchItems={searchItems} />}
      {children}
    </>
  )
}
