'use client'

import { useId, useState } from 'react'
import posthog from 'posthog-js'

/**
 * Newsletter sign up. `where` says which page it sits on, so I can see which one works.
 * `plain` drops the top and bottom rules, for use inside a section that already has them.
 * `stacked` puts the text above the form, for a narrow column.
 */
export default function Subscribe({ where, plain = false, stacked = false }: { where: string; plain?: boolean; stacked?: boolean }) {
  const id = useId()
  const [email, setEmail] = useState('')
  const [website, setWebsite] = useState('') // honeypot, people never see it
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, website, where }),
      })
      if (!res.ok) throw new Error('subscribe failed')
      posthog.capture('newsletter_subscribed', { where })
      setStatus('sent')
      setEmail('')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section
      aria-label="Get new articles by email"
      className={`grid ${stacked ? 'gap-4' : `gap-5 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] md:items-center md:gap-10 ${plain ? '' : 'border-y border-ink'}`}`}
    >
      <div>
        <h2 className="t3">Get new articles by email</h2>
        <p className="muted mt-1">I write about problems I hit in real work. You get an email when something new is out. No spam.</p>
      </div>
      <div>
        <form onSubmit={submit} className={`flex flex-col gap-3 ${stacked ? "" : "sm:flex-row"}`}>
          <label htmlFor={`${id}-email`} className="sr-only">
            Email address
          </label>
          <input
            id={`${id}-email`}
            required
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`field ${stacked ? "" : "sm:flex-1"}`}
          />
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            className="absolute -left-[9999px] h-0 w-0 opacity-0"
          />
          <button type="submit" disabled={status === 'sending'} className="btn btn-p">
            {status === 'sending' ? 'Sending…' : 'Subscribe'}
          </button>
        </form>
        <div aria-live="polite" className="mt-2 text-sm">
          {status === 'sent' && <p className="call">Thank you. Please check your email, and your spam folder, for a message from me.</p>}
          {status === 'error' && <p className="call call-amber">That did not work. Please try again in a minute.</p>}
        </div>
      </div>
    </section>
  )
}
