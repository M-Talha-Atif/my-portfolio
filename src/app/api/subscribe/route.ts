import { NextResponse } from 'next/server'
import { SITE_URL } from '@/lib/seo'

// A sign up goes to my Kit form. Kit keeps the list, sends the confirmation email if the form has it
// turned on, and puts an unsubscribe link in every email. No address is stored on this site.
//
// Set these in Vercel (and in .env.local to try it on my machine). Never commit them.
//   KIT_API_KEY  an API key from Kit, Settings, Developer
//   KIT_FORM_ID  the id of the Kit form people are added to
// Two calls, because Kit's add-by-email route does not exist on the live API (it answers 404).
// 1. Create the subscriber as inactive, which means not confirmed yet.
// 2. Add them to the form, so the form's confirmation email goes out.
// Docs: https://developers.kit.com/api-reference/subscribers/create-a-subscriber
//       https://developers.kit.com/api-reference/forms/add-subscriber-to-form

const EMAIL_PATTERN = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const hits = new Map<string, number[]>()

function tooMany(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 500) hits.clear()
  return recent.length > MAX_PER_WINDOW
}

export async function POST(request: Request) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
    if (tooMany(ip)) return NextResponse.json({ success: false }, { status: 429 })

    const body = (await request.json()) as { email?: unknown; website?: unknown; where?: unknown }
    // A real person never fills the hidden field. Pretend it worked so a bot learns nothing.
    if (typeof body.website === 'string' && body.website.trim() !== '') return NextResponse.json({ success: true })

    const email = typeof body.email === 'string' ? body.email.trim() : ''
    if (email.length > 254 || !EMAIL_PATTERN.test(email)) return NextResponse.json({ success: false }, { status: 400 })
    const where = typeof body.where === 'string' ? body.where.slice(0, 40).replace(/[^\w-]/g, '') : 'site'

    const apiKey = process.env.KIT_API_KEY
    const formId = process.env.KIT_FORM_ID
    if (!apiKey || !formId || !/^\d+$/.test(formId)) {
      // Local preview with no Kit settings. Show the flow working, and say so in the terminal.
      if (process.env.NODE_ENV !== 'production') {
        console.log(`[subscribe] preview only, Kit is not set up here, so nothing was sent. ${email} from ${where}`)
        return NextResponse.json({ success: true })
      }
      throw new Error('Kit is not set up')
    }

    const headers = { 'Content-Type': 'application/json', 'X-Kit-Api-Key': apiKey }

    const created = await fetch('https://api.kit.com/v4/subscribers', {
      method: 'POST',
      headers,
      body: JSON.stringify({ email_address: email, state: 'inactive' }),
      signal: AbortSignal.timeout(8000),
    })
    if (!created.ok) throw new Error(`Kit create answered ${created.status}`)
    const subscriberId = ((await created.json()) as { subscriber?: { id?: number } }).subscriber?.id
    if (typeof subscriberId !== 'number') throw new Error('Kit sent no subscriber id')

    const added = await fetch(`https://api.kit.com/v4/forms/${formId}/subscribers/${subscriberId}`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ referrer: `${SITE_URL}/?from=${where}` }),
      signal: AbortSignal.timeout(8000),
    })
    if (!added.ok) throw new Error(`Kit add to form answered ${added.status}`)

    return NextResponse.json({ success: true })
  } catch (error) {
    // Log the reason, never the address or the key.
    console.error('Newsletter sign up failed:', error instanceof Error ? error.message : 'unknown')
    return NextResponse.json({ success: false }, { status: 500 })
  }
}
