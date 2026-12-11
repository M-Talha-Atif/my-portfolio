import Link from 'next/link'
import { nowItems } from '@/lib/now'

export default function Now() {
  return (
    <div className="rows border-t border-ink">
      {nowItems.map((item) => {
        const outside = item.href.startsWith('http')
        const body = (
          <>
            <span>
              <span className="t3 block">{item.title}</span>
              <span className="meta block">{item.kind}</span>
            </span>
            <span>
              <span className="muted block">{item.text}</span>
              <span className="lnk mt-1 inline-block text-sm">{item.link}</span>
            </span>
          </>
        )
        return outside ? (
          <a key={item.title} href={item.href} target="_blank" rel="noopener noreferrer" className="row-link md:grid-cols-[180px_minmax(0,1fr)] md:gap-8">
            {body}
          </a>
        ) : (
          <Link key={item.title} href={item.href} className="row-link md:grid-cols-[180px_minmax(0,1fr)] md:gap-8">
            {body}
          </Link>
        )
      })}
    </div>
  )
}
