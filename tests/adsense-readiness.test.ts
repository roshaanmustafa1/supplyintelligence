import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { hasRole } from '../lib/roles'
import { getVisibleNavigation } from '../components/dashboard/dashboard-navigation'
import {
  subscribeEmail,
  unsubscribeEmail,
  validateContactBody,
  type NewsletterStore,
} from '../lib/forms'
import {
  createMemoryStore,
  createRateLimiter,
  getClientIp,
} from '../lib/rate-limit'

// --- A. Role access -------------------------------------------------------

test('roles: VIEWER, AUTHOR and EDITOR are below ADMIN; ADMIN and SUPER_ADMIN pass', () => {
  assert.equal(hasRole('VIEWER', 'ADMIN'), false)
  assert.equal(hasRole('AUTHOR', 'ADMIN'), false)
  assert.equal(hasRole('EDITOR', 'ADMIN'), false)
  assert.equal(hasRole('ADMIN', 'ADMIN'), true)
  assert.equal(hasRole('SUPER_ADMIN', 'ADMIN'), true)
  assert.equal(hasRole(null, 'ADMIN'), false)
  assert.equal(hasRole('NOT_A_ROLE', 'ADMIN'), false)
})

test('roles: inquiries and subscribers nav items are hidden below ADMIN', () => {
  const hrefsFor = (role: string | null) =>
    getVisibleNavigation(role).flatMap((section) => section.items.map((item) => item.href))

  for (const role of ['VIEWER', 'AUTHOR', 'EDITOR', null]) {
    const hrefs = hrefsFor(role)
    assert.equal(hrefs.includes('/dashboard/inquiries'), false, `${role} must not see inquiries`)
    assert.equal(hrefs.includes('/dashboard/subscribers'), false, `${role} must not see subscribers`)
  }

  const adminHrefs = hrefsFor('ADMIN')
  assert.equal(adminHrefs.includes('/dashboard/inquiries'), true)
  assert.equal(adminHrefs.includes('/dashboard/subscribers'), true)
})

test('roles: inquiries and subscribers pages call requireRole(ADMIN) before querying', () => {
  const cases: Array<[string, string]> = [
    ['app/(dashboard)/dashboard/(admin)/inquiries/page.tsx', 'prisma.contactInquiry'],
    ['app/(dashboard)/dashboard/(admin)/subscribers/page.tsx', 'prisma.newsletterSubscriber'],
  ]
  for (const [path, queryMarker] of cases) {
    const source = readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
    const guardIndex = source.indexOf("requireRole('ADMIN')")
    const queryIndex = source.indexOf(queryMarker)
    assert.notEqual(guardIndex, -1, `${path} must call requireRole('ADMIN')`)
    assert.notEqual(queryIndex, -1, `${path} must query ${queryMarker}`)
    assert.ok(guardIndex < queryIndex, `${path} must check the role before querying`)
  }
})

// --- Contact validation ----------------------------------------------------

test('contact: valid submission passes with cleaned input', () => {
  const result = validateContactBody({
    name: '  Test Person ',
    email: 'Person@Example.COM',
    inquiryType: 'editorial',
    subject: 'Hello',
    message: 'A real message',
  })
  assert.equal(result.ok, true)
  if (result.ok && !result.honeypot) {
    assert.equal(result.input.name, 'Test Person')
    assert.equal(result.input.email, 'person@example.com')
    assert.equal(result.input.inquiryType, 'editorial')
    assert.equal(result.input.company, null)
  }
})

test('contact: missing required fields are rejected', () => {
  for (const body of [
    { email: 'a@b.co', message: 'hi' },
    { name: 'A', message: 'hi' },
    { name: 'A', email: 'a@b.co' },
    { name: ' ', email: 'a@b.co', message: 'hi' },
  ]) {
    const result = validateContactBody(body)
    assert.equal(result.ok, false)
  }
})

test('contact: invalid email is rejected', () => {
  const result = validateContactBody({ name: 'A', email: 'not-an-email', message: 'hi' })
  assert.equal(result.ok, false)
})

test('contact: honeypot submission is flagged without validation errors', () => {
  const result = validateContactBody({ website: 'http://spam.example' })
  assert.deepEqual(result, { ok: true, honeypot: true })
})

test('contact: unknown inquiry type falls back to general', () => {
  const result = validateContactBody({
    name: 'A',
    email: 'a@b.co',
    inquiryType: 'sales-spam',
    message: 'hi',
  })
  assert.equal(result.ok, true)
  if (result.ok && !result.honeypot) {
    assert.equal(result.input.inquiryType, 'general')
  }
})

// --- Newsletter subscribe / unsubscribe ------------------------------------

function createFakeNewsletterStore(): NewsletterStore & { emails: Set<string> } {
  const emails = new Set<string>()
  return {
    emails,
    async upsertSubscriber(email) {
      emails.add(email)
    },
    async deleteSubscriber(email) {
      emails.delete(email)
    },
  }
}

test('newsletter: duplicate signup succeeds with the identical response', async () => {
  const store = createFakeNewsletterStore()
  const first = await subscribeEmail(store, 'reader@example.com', 'website')
  const second = await subscribeEmail(store, 'reader@example.com', 'website')
  assert.deepEqual(first, { ok: true })
  assert.deepEqual(second, first)
  assert.equal(store.emails.size, 1)
})

test('newsletter: simultaneous signups with the same email do not throw', async () => {
  const store = createFakeNewsletterStore()
  const results = await Promise.all(
    Array.from({ length: 10 }, () => subscribeEmail(store, 'race@example.com', 'website'))
  )
  for (const result of results) assert.deepEqual(result, { ok: true })
  assert.equal(store.emails.size, 1)
})

test('newsletter: unsubscribe response is identical for known and unknown emails', async () => {
  const store = createFakeNewsletterStore()
  await subscribeEmail(store, 'known@example.com', 'website')

  const knownResult = await unsubscribeEmail(store, 'known@example.com')
  const unknownResult = await unsubscribeEmail(store, 'unknown@example.com')

  assert.deepEqual(knownResult, { ok: true })
  assert.deepEqual(unknownResult, knownResult)
  assert.equal(store.emails.has('known@example.com'), false)
})

// --- Rate limiting -----------------------------------------------------------

test('rate limit: allows up to the limit, then returns 429-style denial with Retry-After', async () => {
  const limiter = createRateLimiter(createMemoryStore())
  const windowMs = 60_000
  const now = 1_700_000_000_000

  for (let i = 0; i < 3; i++) {
    const result = await limiter('test-bucket', '203.0.113.7', 3, windowMs, now)
    assert.equal(result.allowed, true)
  }

  const denied = await limiter('test-bucket', '203.0.113.7', 3, windowMs, now)
  assert.equal(denied.allowed, false)
  assert.ok(denied.retryAfterSeconds >= 1 && denied.retryAfterSeconds <= 60)

  // A different identifier has its own budget.
  const other = await limiter('test-bucket', '203.0.113.8', 3, windowMs, now)
  assert.equal(other.allowed, true)

  // The next window resets the budget.
  const nextWindow = await limiter('test-bucket', '203.0.113.7', 3, windowMs, now + windowMs)
  assert.equal(nextWindow.allowed, true)
})

test('rate limit: client IP trust differs between Vercel and Passenger', () => {
  const request = new Request('https://example.com/api/contact', {
    headers: { 'x-forwarded-for': '198.51.100.9, 203.0.113.1' },
  })

  // Vercel edge sets x-forwarded-for: first hop is the client.
  assert.equal(getClientIp(request, { VERCEL: '1' }), '198.51.100.9')
  // Passenger/Apache appends the real peer: last hop is what our server saw.
  assert.equal(getClientIp(request, {}), '203.0.113.1')

  const realIpRequest = new Request('https://example.com/api/contact', {
    headers: { 'x-forwarded-for': '198.51.100.9', 'x-real-ip': '203.0.113.2' },
  })
  assert.equal(getClientIp(realIpRequest, {}), '203.0.113.2')

  const bareRequest = new Request('https://example.com/api/contact')
  assert.equal(getClientIp(bareRequest, {}), 'unknown')
})

test('newsletter: unique-violation (P2002) is treated as already subscribed', async () => {
  const store = {
    async upsertSubscriber() {
      const err = new Error('Unique constraint failed') as Error & { code?: string }
      err.code = 'P2002'
      throw err
    },
    async deleteSubscriber() {},
  }
  assert.deepEqual(await subscribeEmail(store, 'dup@example.com', 'test'), { ok: true })
})

test('newsletter: non-P2002 store errors still propagate', async () => {
  const store = {
    async upsertSubscriber() {
      throw new Error('database unavailable')
    },
    async deleteSubscriber() {},
  }
  await assert.rejects(() => subscribeEmail(store, 'x@example.com', 'test'), /database unavailable/)
})

test('newsletter: unique-violation detected by message when code is absent', async () => {
  const store = {
    async upsertSubscriber() {
      throw new Error('Unique constraint failed on the fields: (`email`)')
    },
    async deleteSubscriber() {},
  }
  assert.deepEqual(await subscribeEmail(store, 'dup2@example.com', 'test'), { ok: true })
})

test('newsletter: Neon HTTP SQLSTATE 23505 duplicate is treated as subscribed', async () => {
  const store = {
    async upsertSubscriber() {
      const err = new Error(
        'duplicate key value violates unique constraint "newsletter_subscribers_email_key"'
      ) as Error & { code?: string }
      err.code = '23505'
      throw err
    },
    async deleteSubscriber() {},
  }
  assert.deepEqual(await subscribeEmail(store, 'dup3@example.com', 'test'), { ok: true })
})
