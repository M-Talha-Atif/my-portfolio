import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'
import Image from 'next/image'
import Link from 'next/link'
import Footer from '@/components/Footer'
import WorkTable from '@/components/site/WorkTable'
import { Evidence, PageHead } from '@/components/site/ui'
import { caseStudies } from '@/lib/work'

export const metadata: Metadata = pageMeta({
  title: 'Work and case studies by Talha Atif',
  description: 'Software I built across web, mobile, backend and AI, with my role in each system and what changed because of it.',
  path: '/work',
})

export default function WorkPage() {
  const featured = caseStudies[0]
  const rows = caseStudies.map((c) => ({
    slug: c.slug,
    name: c.name,
    tagline: c.tagline,
    years: c.years,
    role: c.role,
    kind: c.kind,
    value: c.results[0]?.value,
    level: c.results[0]?.level,
  }))

  return (
    <main id="main" className="wrap">
      <PageHead label={<>Work<br />{caseStudies.length} case studies</>} title="Systems I built, and what I did in them">
        <p className="dek mt-4 max-w-3xl">
          Three from jobs and two side projects. Each one starts with my role and the result, then explains the system, the hard parts
          and what I learned.
        </p>
      </PageHead>

      <section aria-label="Featured" className="split border-t border-rule py-10">
        <div className="meta">Featured</div>
        <Link href={`/work/${featured.slug}`} className="group grid gap-6 md:grid-cols-[1.2fr_1fr] md:gap-10">
          <span className="shot block">
            <Image src={featured.screens[1].src} alt={featured.screens[1].caption} width={1400} height={646} sizes="(min-width: 768px) 55vw, 100vw" priority />
          </span>
          <span className="block">
            <span className="meta block">{featured.period}</span>
            <span className="t2 mt-2 block group-hover:underline">{featured.name}</span>
            <span className="dek mt-3 block">{featured.summary}</span>
            <span className="mt-4 flex flex-wrap items-center gap-2">
              <b className="text-sm">{featured.results[0].value}</b>
              <Evidence level={featured.results[0].level} />
            </span>
            <span className="lnk mt-4 inline-block">Read the case study</span>
          </span>
        </Link>
      </section>

      <section aria-label="All work" className="split border-t border-rule py-10">
        <div className="meta">All work</div>
        <div>
          <WorkTable rows={rows} />
        </div>
      </section>

      <Footer />
    </main>
  )
}
