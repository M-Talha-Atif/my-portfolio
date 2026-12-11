'use client'

import { useState } from 'react'
import posthog from 'posthog-js'
import CalendlyModal from '@/components/CalendlyModal'
import { ELSEWHERE, EMAIL, RESUME_PATH } from '@/lib/site'

export type Intent = 'hire' | 'build' | 'talk'

const INTENTS: Record<Intent, { who: string; title: string; text: string; extra?: string; placeholder: string }> = {
  hire: {
    who: 'Recruiters and managers',
    title: 'I am hiring for a team',
    text: 'Tell me the role. My résumé is one click away.',
    extra: 'Role and company',
    placeholder: 'What the team builds and what you are looking for',
  },
  build: {
    who: 'Founders and clients',
    title: 'I am building a product',
    text: 'A short description gets you a better first reply.',
    extra: 'What are you building?',
    placeholder: 'What you need, and when you need it',
  },
  talk: {
    who: 'Engineers and readers',
    title: 'I want to talk engineering',
    text: 'A question about an article, a decision or open source.',
    placeholder: 'Your message',
  },
}

export default function ContactPanel({ initial }: { initial: Intent }) {
  const [intent, setIntent] = useState<Intent>(initial)
  const [form, setForm] = useState({ name: '', email: '', extra: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [booking, setBooking] = useState(false)
  const current = INTENTS[intent]

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    const details = form.extra ? `${current.extra}: ${form.extra}. ` : ''
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, message: `[${current.title}] ${details}${form.message}` }),
      })
      if (!res.ok) throw new Error('send failed')
      posthog.capture('contact_form_submitted', { intent, message_length: form.message.length })
      setStatus('sent')
      setForm({ name: '', email: '', extra: '', message: '' })
    } catch {
      posthog.capture('contact_form_failed', { intent })
      setStatus('error')
    }
  }

  return (
    <>
      <div className="grid gap-4 md:grid-cols-3" role="group" aria-label="What is this about?">
        {(Object.keys(INTENTS) as Intent[]).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={intent === key}
            onClick={() => {
              setIntent(key)
              setStatus('idle')
            }}
            className="card text-left"
            style={intent === key ? { borderColor: 'var(--ink)', boxShadow: 'inset 0 0 0 1px var(--ink)' } : undefined}
          >
            <span className="meta block">{INTENTS[key].who}</span>
            <span className="t3 mt-2 block">{INTENTS[key].title}</span>
            <span className="muted mt-2 block">{INTENTS[key].text}</span>
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-10 border-t border-ink pt-6 lg:grid-cols-[1.3fr_1fr]">
        <form onSubmit={submit} className="space-y-4">
          <label className="block">
            <span className="meta mb-1 block">Your name</span>
            <input required name="name" autoComplete="name" value={form.name} onChange={set('name')} className="field" />
          </label>
          <label className="block">
            <span className="meta mb-1 block">Your email</span>
            <input required type="email" name="email" autoComplete="email" value={form.email} onChange={set('email')} className="field" />
          </label>
          {current.extra && (
            <label className="block">
              <span className="meta mb-1 block">{current.extra}</span>
              <input name="extra" value={form.extra} onChange={set('extra')} className="field" />
            </label>
          )}
          <label className="block">
            <span className="meta mb-1 block">Message</span>
            <textarea required name="message" rows={6} placeholder={current.placeholder} value={form.message} onChange={set('message')} className="field" />
          </label>
          <button type="submit" disabled={status === 'sending'} className="btn btn-p">
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          <div aria-live="polite">
            {status === 'sent' && <p className="call">Sent. Thank you, I will reply by email.</p>}
            {status === 'error' && (
              <p className="call call-amber">
                The message did not send. Please email me at{' '}
                <a href={`mailto:${EMAIL}`} className="lnk">
                  {EMAIL}
                </a>
                .
              </p>
            )}
          </div>
        </form>

        <div>
          <p className="meta">Direct</p>
          <dl className="rows mt-2">
            <div className="grid grid-cols-[90px_1fr] gap-3 py-3">
              <dt className="meta">Email</dt>
              <dd className="break-all">
                <a href={`mailto:${EMAIL}`} className="lnk">
                  {EMAIL}
                </a>
              </dd>
            </div>
            <div className="grid grid-cols-[90px_1fr] gap-3 py-3">
              <dt className="meta">Call</dt>
              <dd>
                <button type="button" onClick={() => setBooking(true)} className="lnk">
                  Book a time
                </button>
              </dd>
            </div>
            <div className="grid grid-cols-[90px_1fr] gap-3 py-3">
              <dt className="meta">Résumé</dt>
              <dd>
                <a href={RESUME_PATH} target="_blank" rel="noopener noreferrer" className="lnk">
                  Open the PDF
                </a>
              </dd>
            </div>
            {ELSEWHERE.map((e) => (
              <div key={e.href} className="grid grid-cols-[90px_1fr] gap-3 py-3">
                <dt className="meta">{e.label}</dt>
                <dd className="break-all">
                  <a href={e.href} target="_blank" rel="noopener noreferrer" className="lnk">
                    {e.href.replace('https://', '').replace('www.', '')}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-sm text-ink3">I am in Lahore (UTC+5) and work remotely with teams around the world.</p>
        </div>
      </div>

      <CalendlyModal open={booking} onClose={() => setBooking(false)} subtext="Pick a time that works for you." />
    </>
  )
}
