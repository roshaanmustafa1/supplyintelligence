import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null)
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
    }

    // Honeypot: silently accept bot submissions without saving.
    if (typeof body.website === 'string' && body.website.trim() !== '') {
      return NextResponse.json({ ok: true, alreadySubscribed: false })
    }

    const email =
      typeof body.email === 'string' ? body.email.trim().toLowerCase().slice(0, 254) : ''
    const source =
      typeof body.source === 'string' ? body.source.trim().slice(0, 60) : 'website'

    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid business email address.' },
        { status: 400 }
      )
    }

    const existing = await prisma.newsletterSubscriber.findUnique({
      where: { email },
      select: { id: true },
    })

    if (existing) {
      return NextResponse.json({ ok: true, alreadySubscribed: true })
    }

    await prisma.newsletterSubscriber.create({
      data: { email, source: source || 'website' },
    })

    return NextResponse.json({ ok: true, alreadySubscribed: false })
  } catch (error) {
    console.error('Error subscribing to newsletter:', error)
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    )
  }
}
