import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const MAX_LENGTHS = {
  name: 120,
  email: 254,
  company: 160,
  role: 120,
  inquiryType: 60,
  subject: 200,
  message: 5000,
} as const

function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return ''
  return value.trim().slice(0, maxLength)
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null)
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
    }

    // Honeypot: bots fill hidden fields humans never see. Pretend success
    // without saving anything so the submission path stays silent.
    if (typeof body.website === 'string' && body.website.trim() !== '') {
      return NextResponse.json({ ok: true, ticketId: 'RECEIVED' })
    }

    const name = cleanString(body.name, MAX_LENGTHS.name)
    const email = cleanString(body.email, MAX_LENGTHS.email).toLowerCase()
    const company = cleanString(body.company, MAX_LENGTHS.company)
    const role = cleanString(body.role, MAX_LENGTHS.role)
    const inquiryType = cleanString(body.inquiryType, MAX_LENGTHS.inquiryType) || 'general'
    const subject = cleanString(body.subject, MAX_LENGTHS.subject)
    const message = cleanString(body.message, MAX_LENGTHS.message)

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Please fill in all required fields.' },
        { status: 400 }
      )
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      )
    }

    const inquiry = await prisma.contactInquiry.create({
      data: {
        name,
        email,
        company: company || null,
        role: role || null,
        inquiryType,
        subject: subject || null,
        message,
      },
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
