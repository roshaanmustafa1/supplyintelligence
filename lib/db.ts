/**
 * Prisma client singleton.
 * Next.js hot-reload creates multiple instances in development;
 * this pattern uses a global to reuse the same instance across reloads.
 *
 * Uses the Neon HTTP serverless driver (port 443) instead of the
 * default TCP Postgres driver (port 5432): the WHM server blocks
 * outbound port 5432, so the TCP driver cannot reach Neon from there.
 * The HTTP driver works on WHM, on Vercel, and locally.
 */
import { PrismaNeonHTTP } from '@prisma/adapter-neon'
import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient }

const adapter = new PrismaNeonHTTP(process.env.DATABASE_URL!, {})

export const prisma: PrismaClient =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
  })

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma
}
