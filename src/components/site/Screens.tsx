import Image from 'next/image'
import type { Screen } from '@/lib/work'

export default function Screens({ screens }: { screens: Screen[] }) {
  const wide = screens.filter((s) => !s.phone)
  const phones = screens.filter((s) => s.phone)

  return (
    <div className="space-y-6">
      {wide.length > 0 && (
        <div className="grid gap-6 md:grid-cols-2">
          {wide.map((s) => (
            <figure key={s.src}>
              <a href={s.src} target="_blank" rel="noopener noreferrer" className="shot block" aria-label={`Open full size: ${s.caption}`}>
                <Image src={s.src} alt={s.caption} width={s.width} height={s.height} sizes="(min-width: 768px) 45vw, 100vw" />
              </a>
              <figcaption className="meta mt-2">{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
      {phones.length > 0 && (
        <div className="grid grid-cols-2 items-start gap-4 sm:grid-cols-3 lg:max-w-3xl">
          {phones.map((s) => (
            <figure key={s.src}>
              <span className="shot block">
                <Image src={s.src} alt={s.caption} width={s.width} height={s.height} sizes="(min-width: 640px) 240px, 45vw" />
              </span>
              <figcaption className="meta mt-2">{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
    </div>
  )
}
