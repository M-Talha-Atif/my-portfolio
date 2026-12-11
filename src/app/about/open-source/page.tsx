import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'
import Link from 'next/link'
import Footer from '@/components/Footer'
import PullRequests from '@/components/site/PullRequests'
import { PageHead } from '@/components/site/ui'
import { openSourceContributions } from '@/lib/opensource'

export const metadata: Metadata = pageMeta({
  title: 'Open source work by Talha Atif',
  description: 'My merged pull requests in Apache Checkstyle and OpenSRE, with what each one changed and why.',
  path: '/about/open-source',
})

export default function OpenSourcePage() {
  return (
    <main id="main" className="wrap">
      <PageHead
        label={
          <>
            <Link href="/about">About</Link> / open source
          </>
        }
        title={`${openSourceContributions.length} merged pull requests in open source projects`}
      >
        <p className="dek mt-4">
          Accepted by the maintainers of Apache Checkstyle and OpenSRE. I check how the code is really used before I change it.
        </p>
      </PageHead>
      <section aria-label="Pull requests" className="split border-t border-rule py-8">
        <div className="lg:col-start-2">
          <PullRequests items={[...openSourceContributions].sort((a, b) => Number(b.featured) - Number(a.featured))} />
        </div>
      </section>
      <Footer />
    </main>
  )
}
