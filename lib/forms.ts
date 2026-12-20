/**
 * Shared validation and storage logic for the public forms
 * (contact, newsletter subscribe/unsubscribe).
 *
 * Storage goes through small interfaces so the logic can be unit
 * tested with in-memory fakes. The Prisma implementations below use
 * single-statement writes only (upsert / deleteMany / create): the
 * Neon HTTP driver used in lib/db.ts does not support interactive
 * multi-statement transactions, so nothing here relies on them.
 * The newsletter upsert is atomic at the database level, which makes
 * simultaneous signups with the same email safe without a transaction.
 */
import { prisma } from '@/lib/db'

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function normalizeEmail(value: unknown): string {
  return typeof value === 'string' ? value.trim().toLowerCase().slice(0, 254) : ''
}

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email)
}

export const ALLOWED_INQUIRY_TYPES = new Set([
  'editorial',
  'advisory',
  'research',
  'press',
  'general',
])

export const CONTACT_MAX_LENGTHS = {
  name: 120,
  email: 254,
  company: 160,
  role: 120,
  inquiryType: 60,
  subject: 200,
  message: 5000,
} as const

export interface ContactInput {
  name: string
  email: string
  company: string | null
  role: string | null
  inquiryType: string
  subject: string | null
  message: string
}

export type ContactValidation =
  | { ok: true; honeypot: true }
  | { ok: true; honeypot: false; input: ContactInput }
  | { ok: false; error: string }

function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return ''
  return value.trim().slice(0, maxLength)
}

export function validateContactBody(body: unknown): ContactValidation {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Invalid request body.' }
  }
  const record = body as Record<string, unknown>

  // Honeypot: bots fill hidden fields humans never see. Callers pretend
  // success without saving anything so the submission path stays silent.
  if (typeof record.website === 'string' && record.website.trim() !== '') {
    return { ok: true, honeypot: true }
  }

  const name = cleanString(record.name, CONTACT_MAX_LENGTHS.name)
  const email = normalizeEmail(record.email)
  const company = cleanString(record.company, CONTACT_MAX_LENGTHS.company)
  const role = cleanString(record.role, CONTACT_MAX_LENGTHS.role)
  const rawInquiryType = cleanString(record.inquiryType, CONTACT_MAX_LENGTHS.inquiryType)
  const inquiryType = ALLOWED_INQUIRY_TYPES.has(rawInquiryType) ? rawInquiryType : 'general'
  const subject = cleanString(record.subject, CONTACT_MAX_LENGTHS.subject)
  const message = cleanString(record.message, CONTACT_MAX_LENGTHS.message)

  if (!name || !email || !message) {
    return { ok: false, error: 'Please fill in all required fields.' }
  }
  if (!isValidEmail(email)) {
    return { ok: false, error: 'Please enter a valid email address.' }
  }

  return {
    ok: true,
    honeypot: false,
    input: {
      name,
      email,
      company: company || null,
      role: role || null,
      inquiryType,
      subject: subject || null,
      message,
    },
  }
}

export interface NewsletterStore {
  /** Insert the subscriber if absent. Must be safe under concurrency. */
  upsertSubscriber(email: string, source: string): Promise<void>
  /** Remove the subscriber if present. */
  deleteSubscriber(email: string): Promise<void>
}

export const prismaNewsletterStore: NewsletterStore = {
  async upsertSubscriber(email, source) {
    // INSERT ... ON CONFLICT DO NOTHING via createMany+skipDuplicates:
    // a single statement, race-safe, and a duplicate address is a
    // silent no-op instead of an error (the Neon HTTP adapter does
    // not surface P2002 reliably for plain create).
    await prisma.newsletterSubscriber.createMany({
      data: [{ email, source }],
      skipDuplicates: true,
    })
  },
  async deleteSubscriber(email) {
    await prisma.newsletterSubscriber.deleteMany({ where: { email } })
  },
}

/**
 * Subscribe an email. The result intentionally does not reveal whether
 * the address was already subscribed.
 */
export async function subscribeEmail(
  store: NewsletterStore,
  email: string,
  source: string
): Promise<{ ok: true }> {
  try {
    await store.upsertSubscriber(email, source)
  } catch (error) {
    // Unique-violation = already subscribed (or a concurrent signup
    // won the race). Same response either way. Detected by code or
    // message because driver adapters surface it inconsistently.
    const code = (error as { code?: string })?.code
    const message = error instanceof Error ? error.message : ''
    if (code !== 'P2002' && !/unique constraint/i.test(message)) throw error
  }
  return { ok: true }
}

/**
 * Unsubscribe an email. The result is identical whether or not the
 * address was subscribed.
 */
export async function unsubscribeEmail(
  store: NewsletterStore,
  email: string
): Promise<{ ok: true }> {
  await store.deleteSubscriber(email)
  return { ok: true }
}
