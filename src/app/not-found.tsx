import Link from 'next/link'
import Footer from '@/components/Footer'
import { PageHead } from '@/components/site/ui'

export default function NotFound() {
  return (
    <main id="main" className="wrap">
      <PageHead label="Error 404" title="This page is not on the record.">
        <p className="dek mt-4 max-w-2xl">
          The link may be old or mistyped. Press Ctrl K to search, or pick a section below.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-p">
            Home
          </Link>
          <Link href="/work" className="btn">
            Work
          </Link>
          <Link href="/writing" className="btn">
            Writing
          </Link>
          <Link href="/decisions" className="btn">
            Decisions
          </Link>
        </div>
      </PageHead>
      <Footer />
    </main>
  )
}
