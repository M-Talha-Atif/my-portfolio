import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'
import Footer from '@/components/Footer'
import ContactPanel, { type Intent } from '@/components/site/ContactPanel'
import { PageHead } from '@/components/site/ui'

export const metadata: Metadata = pageMeta({
  title: 'Contact Talha Atif',
  description: 'Hiring, building a product or talking about engineering. Send a message or book a call.',
  path: '/contact',
})

type Props = { searchParams: Promise<{ intent?: string }> }

export default async function ContactPage({ searchParams }: Props) {
  const { intent } = await searchParams
  const initial: Intent = intent === 'build' || intent === 'talk' ? intent : 'hire'

  return (
    <main id="main" className="wrap">
      <PageHead
        label="Contact"
        title="What can I help with?"
      >
        <p className="dek mt-3">Pick one so I can reply with what you need. Every option reaches my email.</p>
      </PageHead>
      <section aria-label="Contact form" className="split border-t border-rule py-8">
        <p className="meta">Message</p>
        <div>
          <ContactPanel key={initial} initial={initial} />
        </div>
      </section>
      <Footer />
    </main>
  )
}
