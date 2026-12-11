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
        title={`${openSourceContributions.length} merged pull requests in projects I don’t own`}
      >
        <p className="dek mt-4 max-w-3xl">
          The work here is following someone else&rsquo;s rules and checking what the code really does before changing anything.
        </p>
      </PageHead>
      <section aria-label="Pull requests" className="split border-t border-rule py-8">
        <p className="meta">By project</p>
        <div>
          <PullRequests items={openSourceContributions} />
        </div>
      </section>
      <Footer />
    </main>
  )
}
