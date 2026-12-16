import Image from 'next/image'
import Link from 'next/link'
import { companies, countries, impact, peopleSkills, recommendation } from '@/lib/impact'

export function WorkedWith() {
  return (
    <div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {companies.map((c) => (
          <li key={c.name} className="flex items-center gap-3">
            <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-base border border-rule2 bg-white">
              <Image src={c.logo} alt="" width={40} height={40} className="h-10 w-10 object-contain" />
            </span>
            <span>
              <span className="block text-[0.95rem] font-semibold leading-snug">{c.name}</span>
              <span className="block text-xs text-ink3">{c.country}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="meta mt-6">Remote work with companies and clients in {countries.length} countries</p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {countries.map((c) => (
          <li key={c} className="rounded-base border border-rule2 bg-sheet px-3 py-1.5 text-sm text-ink2">
            {c}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Impact() {
  return (
    <div className="rows border-t border-ink">
      {impact.map((i) => (
        <Link key={i.name} href={i.href} className="row-link md:grid-cols-[130px_minmax(0,1fr)_minmax(0,1fr)] md:gap-8 md:items-baseline">
          <span>
            <span className="t3 block">{i.name}</span>
            {i.tag && <span className="meta block">{i.tag}</span>}
          </span>
          <span className="muted">
            <span className="meta block">Before</span>
            {i.before}
          </span>
          <span className="text-[0.95rem]">
            <span className="meta block" style={{ color: 'var(--signal)' }}>
              After
            </span>
            {i.after}
          </span>
        </Link>
      ))}
    </div>
  )
}

export function PeopleSkills() {
  return (
    <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
      {peopleSkills.map((s) => (
        <Link key={s.title} href={s.href} className="block border-t border-ink pt-3 hover:bg-sheet">
          <span className="t3 block">{s.title}</span>
          <span className="muted mt-2 block">{s.proof}</span>
        </Link>
      ))}
    </div>
  )
}

/** What a teammate wrote. It appears only on the Intimec case study, in the quiet form. */
export function Recommendation({ full = false }: { full?: boolean }) {
  return (
    <figure className="sec split">
      <div aria-hidden="true" />
      <div className="max-w-3xl">
        <blockquote cite={recommendation.profile} className="max-w-[62ch] space-y-3 text-[1.05rem] leading-relaxed">
          {full ? recommendation.full.map((p) => <p key={p}>{p}</p>) : <p>&ldquo;{recommendation.short}&rdquo;</p>}
        </blockquote>
        <figcaption className="mt-4 text-sm text-ink2">
          <a href={recommendation.profile} target="_blank" rel="noopener noreferrer" className="lnk">
            {recommendation.name}
          </a>
          , {recommendation.role}. {recommendation.note}
        </figcaption>
      </div>
    </figure>
  )
}
