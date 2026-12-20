import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { validateContactBody } from '@/lib/forms'
import { checkRateLimit, getClientIp, rateLimitResponse } from '@/lib/rate-limit'

const MAX_BODY_BYTES = 32 * 1024
const HOUR_MS = 60 * 60 * 1000

export async function POST(request: Request) {
  try {
    const contentLength = Number(request.headers.get('content-length') ?? 0)
    if (contentLength > MAX_BODY_BYTES) {
      return NextResponse.json({ error: 'Request too large.' }, { status: 413 })
    }

    const ipLimit = await checkRateLimit('contact-ip', getClientIp(request), 5, HOUR_MS)
    if (!ipLimit.allowed) {
      return rateLimitResponse(ipLimit.retryAfterSeconds)
    }

    const body = await request.json().catch(() => null)
    const validation = validateContactBody(body)
    if (!validation.ok) {
      return NextResponse.json({ error: validation.error }, { status: 400 })
    }
    if (validation.honeypot) {
      return NextResponse.json({ ok: true, ticketId: 'RECEIVED' })
    }

    const { input } = validation

    const emailLimit = await checkRateLimit('contact-email', input.email, 3, HOUR_MS)
    if (!emailLimit.allowed) {
      return rateLimitResponse(emailLimit.retryAfterSeconds)
    }

    const inquiry = await prisma.contactInquiry.create({
      data: input,
      select: { id: true },
    })

    const ticketId = inquiry.id.slice(-6).toUpperCase()

    return NextResponse.json({ ok: true, ticketId })
  } catch (error) {
    console.error('Error creating contact inquiry:', error)
    return NextResponse.json(
      { error: 'Something went wrong. Please try again or email us directly.' },
      { status: 500 }
    )
  }
}
