import { NextResponse } from 'next/server'
import { isValidEmail, normalizeEmail, prismaNewsletterStore, unsubscribeEmail } from '@/lib/forms'
import { checkRateLimit, getClientIp, rateLimitResponse } from '@/lib/rate-limit'

const HOUR_MS = 60 * 60 * 1000

export async function POST(request: Request) {
  try {
    const ipLimit = await checkRateLimit('unsubscribe-ip', getClientIp(request), 5, HOUR_MS)
    if (!ipLimit.allowed) {
      return rateLimitResponse(ipLimit.retryAfterSeconds)
    }

    const body = await request.json().catch(() => null)
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
    }

    const email = normalizeEmail(body.email)

    if (!email || !isValidEmail(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      )
    }

    const emailLimit = await checkRateLimit('unsubscribe-email', email, 3, HOUR_MS)
    if (!emailLimit.allowed) {
      return rateLimitResponse(emailLimit.retryAfterSeconds)
    }

    // Always report success so the endpoint does not reveal whether an
    // address was subscribed.
    const result = await unsubscribeEmail(prismaNewsletterStore, email)

    return NextResponse.json(result)
  } catch (error) {
    console.error('Error unsubscribing from newsletter:', error)
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    )
  }
}
