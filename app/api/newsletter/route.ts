import { NextResponse } from 'next/server'
import { isValidEmail, normalizeEmail, prismaNewsletterStore, subscribeEmail } from '@/lib/forms'
import { checkRateLimit, getClientIp, rateLimitResponse } from '@/lib/rate-limit'

const HOUR_MS = 60 * 60 * 1000

export async function POST(request: Request) {
  try {
    const ipLimit = await checkRateLimit('newsletter-ip', getClientIp(request), 5, HOUR_MS)
    if (!ipLimit.allowed) {
      return rateLimitResponse(ipLimit.retryAfterSeconds)
    }

    const body = await request.json().catch(() => null)
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
    }

    // Honeypot: silently accept bot submissions without saving.
    if (typeof body.website === 'string' && body.website.trim() !== '') {
      return NextResponse.json({ ok: true })
    }

    const email = normalizeEmail(body.email)
    const source =
      typeof body.source === 'string' ? body.source.trim().slice(0, 60) : 'website'

    if (!email || !isValidEmail(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      )
    }

    const emailLimit = await checkRateLimit('newsletter-email', email, 3, HOUR_MS)
    if (!emailLimit.allowed) {
      return rateLimitResponse(emailLimit.retryAfterSeconds)
    }

    // The response is identical whether the address is new or already
    // subscribed, and the upsert makes simultaneous signups safe.
    const result = await subscribeEmail(prismaNewsletterStore, email, source || 'website')

    return NextResponse.json(result)
  } catch (error) {
    console.error('Error subscribing to newsletter:', error)
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    )
  }
}
