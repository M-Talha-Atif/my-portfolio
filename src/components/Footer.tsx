import Link from 'next/link'
import { ELSEWHERE, EMAIL, RESUME_PATH } from '@/lib/site'

const columns = [
  {
    title: 'Site',
    links: [
      { label: 'Work', href: '/work' },
      { label: 'Writing', href: '/writing' },
      { label: 'Decisions', href: '/decisions' },
      { label: 'Experience', href: '/about/experience' },
      { label: 'Open source', href: '/about/open-source' },
    ],
  },
  { title: 'Elsewhere', links: ELSEWHERE },
  {
    title: 'Files',
    links: [
      { label: 'Résumé (PDF)', href: RESUME_PATH },
      { label: 'RSS feed', href: '/writing/feed.xml' },
      { label: 'llms.txt', href: '/llms.txt' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-ink">
      <div className="grid gap-8 py-10 text-sm text-ink2 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="font-serif text-xl text-ink">Talha Atif</div>
          <p className="mt-2 max-w-[34ch]">Senior full stack software engineer in Lahore, Pakistan. Web, mobile, backend, AI and infrastructure.</p>
          <p className="mt-3">
            <a href={`mailto:${EMAIL}`} className="lnk">
              {EMAIL}
            </a>
          </p>
        </div>
        {columns.map((c) => (
          <div key={c.title}>
            <div className="meta mb-3">{c.title}</div>
            <ul className="space-y-2">
              {c.links.map((l) => (
                <li key={l.href}>
                  {l.href.startsWith('/') && !l.href.includes('.') ? (
                    <Link href={l.href} className="hover:text-ink hover:underline">
                      {l.label}
                    </Link>
                  ) : (
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className="hover:text-ink hover:underline">
                      {l.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="meta pb-8">© 2026 M. Talha Atif</p>
    </footer>
  )
}
