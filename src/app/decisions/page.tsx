import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'
import Footer from '@/components/Footer'
import DecisionList from '@/components/site/DecisionList'
import { PageHead } from '@/components/site/ui'
import { decisions, themes } from '@/lib/decisions'
import { getCaseStudy } from '@/lib/work'

export const metadata: Metadata = pageMeta({
  title: 'Engineering decisions by Talha Atif',
  description: 'Engineering choices I made on real systems. The problem, the options, what I picked and the trade-off.',
  path: '/decisions',
})

export default function DecisionsPage() {
  const rows = decisions.map((d) => ({
    id: d.id,
    title: d.title,
    system: getCaseStudy(d.work)?.name ?? d.work,
    theme: d.theme,
    tradeoff: d.tradeoff,
  }))

  return (
    <main id="main" className="wrap">
      <PageHead label={<>Decision records<br />{decisions.length} written</>} title="Decision records">
        <p className="dek mt-4 max-w-3xl">
          Choices I made on real systems. Each one says what the problem was, which options I had, what I picked, the trade-off and
          what I learned.
        </p>
      </PageHead>
      <section aria-label="All decisions" className="split border-t border-rule py-10">
        <div className="meta">Register</div>
        <div>
          <DecisionList rows={rows} themes={themes} />
        </div>
      </section>
      <Footer />
    </main>
  )
}
