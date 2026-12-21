/**
 * Rate limiting for public form endpoints (contact, newsletter, unsubscribe).
 *
 * Design: fixed-window counters stored in PostgreSQL (Neon) via Prisma.
 * Each hit atomically increments a counter row keyed by
 * SHA-256("<bucket>:<identifier>") + window start, so raw IP addresses
 * and email addresses are never stored for rate limiting.
 *
 * Why DB-backed: production runs on cPanel/Passenger (possibly several
 * worker processes) and staging/preview runs on Vercel serverless
 * (many short-lived instances). An in-memory limiter would reset on
 * every restart and would not be shared across instances. The database
 * is the only store both environments already share, so limits survive
 * restarts and apply across instances. If the database is unreachable
 * the limiter falls back to a per-process in-memory window so the
 * endpoints keep some protection instead of failing open completely;
 * the forms themselves also write to the database, so a database
 * outage already fails submissions.
 *
 * Client IP trust:
 * - On Vercel (process.env.VERCEL set), the platform edge sets
 *   x-forwarded-for and the first entry is the client IP as seen by
 *   Vercel; client-supplied values are not trusted there.
 * - On cPanel/Passenger behind Apache, x-real-ip is preferred when
 *   present (set by the web server, not the client). Otherwise the
 *   LAST x-forwarded-for entry is used: a correctly configured proxy
 *   appends the real peer address, so the last hop is the one our own
 *   server observed. Weakness: if Apache neither sets x-real-ip nor
 *   appends to x-forwarded-for, the header is client-controlled and
 *   the IP bucket can be spoofed. The per-email buckets on the form
 *   endpoints limit the damage from IP spoofing.
 *
 * Fixed windows allow a burst of up to 2x the limit across a window
 * boundary. That is acceptable for form-abuse protection.
 */
import { createHash } from 'node:crypto'
import { prisma } from '@/lib/db'

export interface RateLimitStore {
  /** Atomically increment the counter for (key, windowStart); return the new count. */
  increment(key: string, windowStart: number): Promise<number>
  /** Best-effort cleanup of counters older than the given window start. */
  prune?(beforeWindowStart: number): Promise<void>
}

export interface RateLimitResult {
  allowed: boolean
  retryAfterSeconds: number
}

export function hashRateLimitKey(bucket: string, identifier: string): string {
  return createHash('sha256').update(`${bucket}:${identifier}`).digest('hex')
}

export function getClientIp(
  request: Request,
  env: Record<string, string | undefined> = process.env
): string {
  const forwarded = request.headers.get('x-forwarded-for')
  const hops = forwarded
    ? forwarded
        .split(',')
        .map((hop) => hop.trim())
        .filter(Boolean)
    : []

  if (env.VERCEL) {
    // Vercel's edge populates x-forwarded-for; first hop is the client.
    if (hops.length > 0) return hops[0]
    return request.headers.get('x-real-ip')?.trim() || 'unknown'
  }

  // cPanel/Passenger behind Apache.
  const realIp = request.headers.get('x-real-ip')?.trim()
  if (realIp) return realIp
  if (hops.length > 0) return hops[hops.length - 1]
  return 'unknown'
}

export function createRateLimiter(store: RateLimitStore) {
  return async function check(
    bucket: string,
    identifier: string,
    limit: number,
    windowMs: number,
    now: number = Date.now()
  ): Promise<RateLimitResult> {
    const windowStart = Math.floor(now / windowMs) * windowMs
    const key = hashRateLimitKey(bucket, identifier)
    const count = await store.increment(key, windowStart)

    if (count === 1 && store.prune) {
      // First hit in a fresh window: opportunistically drop old rows.
      void store.prune(windowStart - windowMs).catch(() => {})
    }

    if (count > limit) {
      const retryAfterSeconds = Math.max(
        1,
        Math.ceil((windowStart + windowMs - now) / 1000)
      )
      return { allowed: false, retryAfterSeconds }
    }
    return { allowed: true, retryAfterSeconds: 0 }
  }
}

const dbStore: RateLimitStore = {
  async increment(key, windowStart) {
    const row = await prisma.rateLimitCounter.upsert({
      where: { key_windowStart: { key, windowStart: BigInt(windowStart) } },
      create: { key, windowStart: BigInt(windowStart), count: 1 },
      update: { count: { increment: 1 } },
      select: { count: true },
    })
    return row.count
  },
  async prune(beforeWindowStart) {
    await prisma.rateLimitCounter.deleteMany({
      where: { windowStart: { lt: BigInt(beforeWindowStart) } },
    })
  },
}

export function createMemoryStore(): RateLimitStore {
  const counters = new Map<string, number>()
  return {
    async increment(key, windowStart) {
      const mapKey = `${key}:${windowStart}`
      const next = (counters.get(mapKey) ?? 0) + 1
      counters.set(mapKey, next)
      if (counters.size > 10000) {
        for (const existing of counters.keys()) {
          const existingWindow = Number(existing.split(':').pop())
          if (existingWindow < windowStart) counters.delete(existing)
        }
      }
      return next
    },
  }
}

const dbLimiter = createRateLimiter(dbStore)
const memoryLimiter = createRateLimiter(createMemoryStore())

/**
 * Check (and record) a hit against a rate-limit bucket.
 * Uses the shared database store; falls back to a per-process memory
 * store if the database check fails.
 */
export async function checkRateLimit(
  bucket: string,
  identifier: string,
  limit: number,
  windowMs: number
): Promise<RateLimitResult> {
  try {
    return await dbLimiter(bucket, identifier, limit, windowMs)
  } catch (error) {
    console.error('Rate limit DB check failed, using memory fallback:', error)
    return memoryLimiter(bucket, identifier, limit, windowMs)
  }
}

export function rateLimitResponse(retryAfterSeconds: number) {
  return Response.json(
    { error: 'Too many submissions. Please wait a little and try again.' },
    { status: 429, headers: { 'Retry-After': String(retryAfterSeconds) } }
  )
}
