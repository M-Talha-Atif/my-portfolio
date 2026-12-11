import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'
import Link from 'next/link'
import Footer from '@/components/Footer'
import { PageHead } from '@/components/site/ui'
import { education, roles } from '@/lib/experience'
import { RESUME_PATH } from '@/lib/site'

export const metadata: Metadata = pageMeta({
  title: 'Work experience of Talha Atif',
  description: 'Four remote software jobs since September 2023, covering web, mobile, backend and AI work, with what I did in each.',
  path: '/about/experience',
})

export default function ExperiencePage() {
  return (
    <main id="main" className="wrap">
      <PageHead
        label={
          <>
            <Link href="/about">About</Link> / experience
          </>
        }
        title="Experience"
      >
        <p className="dek mt-3">3+ years, since September 2023. Four jobs, all remote.</p>
        <a href={RESUME_PATH} target="_blank" rel="noopener noreferrer" className="btn btn-p mt-5">
          Download résumé (PDF)
        </a>
      </PageHead>

      {roles.map((r) => (
        <section key={r.company} className="split border-t border-rule py-8">
          <div>
            <p className="meta">{r.period}</p>
            <p className="meta mt-1">{r.place}</p>
          </div>
          <div>
            <h2 className="t3">
              {r.title}, {r.company}
            </h2>
            <ul className="bullets mt-3 max-w-3xl">
              {r.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            {r.links.length > 0 && (
              <p className="mt-3 flex flex-wrap gap-5 text-sm">
                {r.links.map((l) => (
                  <Link key={l.href} href={l.href} className="lnk">
                    {l.label}
                  </Link>
                ))}
              </p>
            )}
          </div>
        </section>
      ))}

      <section className="split border-t border-rule py-8">
        <p className="meta">Education</p>
        <div>
          <h2 className="t3">{education.degree}</h2>
          <p className="muted">
            {education.school}, {education.period}
          </p>
        </div>
      </section>

      <Footer />
    </main>
  )
}
