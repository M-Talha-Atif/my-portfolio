import Link from 'next/link'
import { nowItems } from '@/lib/now'

export default function Now() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {nowItems.map((item) => {
        const outside = item.href.startsWith('http')
        const body = (
          <>
            <span className="meta block" style={{ color: 'var(--signal)' }}>
              {item.kind}
            </span>
            <span className="t3 mt-2 block">{item.title}</span>
            <span className="muted mt-2 block">{item.text}</span>
            <span className="lnk mt-3 inline-block text-sm">{item.link}</span>
          </>
        )
        return outside ? (
          <a key={item.title} href={item.href} target="_blank" rel="noopener noreferrer" className="card block">
            {body}
          </a>
        ) : (
          <Link key={item.title} href={item.href} className="card block">
            {body}
          </Link>
        )
      })}
    </div>
  )
}
