import Image from 'next/image'
import Link from 'next/link'
import PipelineMap, { type PipelineCallout } from './PipelineMap'
import { Evidence } from './ui'
import type { Result } from '@/lib/evidence'
import { NAV, PHOTO_PATH, RESUME_PATH } from '@/lib/site'
import { getCaseStudy } from '@/lib/work'

type Headline = Result & { lead: string; detail: string; href: string }

// Strongest results first. Each links to the decision or case study that explains it.
const HEADLINE: Headline[] = [
  { lead: 'About', value: '50%', label: 'faster calls between services', detail: 'Moved from REST to gRPC at Intimec', level: 'measured', href: '/decisions/dr-002' },
  { lead: 'Over', value: '5M', label: 'documents moved with no downtime', detail: 'New search index at Intimec', level: 'measured', href: '/decisions/dr-003' },
  { lead: '3s down to', value: '700ms', label: 'main feed load time', detail: 'Live social app at Cunocovo', level: 'measured', href: '/work/cunocovo' },
]

// Short labels that sit under the lane they describe. Both come from the Intimec decisions.
const CALLOUTS: PipelineCallout[] = [
  { lane: 2, text: 'REST to gRPC, about 50% faster', href: '/decisions/dr-002' },
  { lane: 4, text: '5M documents moved, no downtime', href: '/decisions/dr-003' },
]

export default function Hero() {
  const intimec = getCaseStudy('intimec')

  return (
    <section aria-labelledby="hero-title" className="py-5 lg:py-6">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_26rem] lg:gap-12">
        <div>
          <div className="flex items-center gap-3">
            <Image src={PHOTO_PATH} alt="Talha Atif" width={96} height={96} className="h-12 w-12 rounded-full object-cover" priority />
            <p className="meta leading-snug">
              Senior full stack software engineer
              <br />
              Lahore, Pakistan
            </p>
          </div>
          <h1 id="hero-title" className="disp mt-3 max-w-4xl" style={{ fontSize: 'clamp(1.9rem, 1rem + 2.6vw, 3rem)' }}>
            I’m Talha, a senior full stack engineer. I took one live app’s feed from three seconds to 700 milliseconds and built the access
            portal at Intimec.
          </h1>
          <p className="dek mt-4 max-w-2xl">
            I started with Android apps for clients and built Moodly on my own. My recent work is mostly Spring Boot and NestJS services
            with the Next.js screens on top. I have worked remotely with teams and clients on five continents.
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/work" className="btn btn-p">
              See my work
            </Link>
            <Link href="/decisions" className="btn">
              Read my decisions
            </Link>
            <a href={RESUME_PATH} target="_blank" rel="noopener noreferrer" className="btn">
              Résumé (PDF)
            </a>
          </div>
        </div>

        <div>
          <ul aria-label="Biggest results" className="border-y-2 border-ink">
            {HEADLINE.map((p) => (
              <li key={p.value} className="border-b border-rule2 last:border-b-0">
                <Link href={p.href} className="grid grid-cols-[8.75rem_minmax(0,1fr)] items-center gap-3 py-3 hover:bg-sheet">
                  <span className="stat">{p.value}</span>
                  <span className="block">
                    <span className="block font-semibold leading-snug">
                      <span className="font-normal text-ink3">{p.lead} </span>
                      {p.label}
                    </span>
                    <span className="mt-0.5 block text-sm leading-snug text-ink2">{p.detail}</span>
                    <span className="mt-1.5 block">
                      <Evidence level={p.level} />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-sm">
            <Link href="/about#numbers" className="lnk">
              How I measured these
            </Link>
          </p>
        </div>
      </div>

      {intimec && (
        <figure className="mt-5 rounded-base border border-rule2 bg-sheet p-4 lg:mt-6">
          <figcaption className="mb-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <span className="meta">
              <span className="font-semibold text-ink">Intimec IGA</span>, how the system fits together
            </span>
            <span className="meta flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="inline-flex items-center gap-1.5">
                <span aria-hidden="true" className="inline-block h-3 w-3 rounded-base" style={{ background: 'var(--accent)' }} />I built these
              </span>
              <Link href="/work/intimec" className="lnk">
                Read the case study
              </Link>
            </span>
          </figcaption>
          <PipelineMap lanes={intimec.map} callouts={CALLOUTS} />
        </figure>
      )}

      <nav aria-label="Sections" className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-base border border-ink bg-ink sm:grid-cols-3 lg:mt-5 lg:grid-cols-5">
        {NAV.map((n, i) => (
          <Link
            key={n.href}
            href={n.href}
            className={`flex min-h-[4.5rem] flex-col justify-between gap-1 p-3 ${i === 0 ? 'bg-[var(--accent)] text-onaccent' : 'bg-paper hover:bg-sheet'} ${i === NAV.length - 1 ? 'col-span-2 sm:col-span-1' : ''}`}
          >
            <span className="font-mono text-[0.7rem] tracking-wide" style={{ opacity: 0.7 }}>
              {String(i + 1).padStart(2, '0')}
            </span>
            <span>
              <span className="t3 block">{n.label}</span>
              <span className="block text-xs leading-snug" style={{ opacity: 0.8 }}>
                {n.hint}
              </span>
            </span>
          </Link>
        ))}
      </nav>
    </section>
  )
}
