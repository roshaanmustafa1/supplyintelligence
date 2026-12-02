import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

const DB_TIMEOUT_MS = 5000

export async function GET() {
  try {
    const timeout = new Promise<never>((_, reject) => {
      setTimeout(() => reject(new Error('DB ping timed out')), DB_TIMEOUT_MS)
    })
    await Promise.race([prisma.$queryRaw`SELECT 1`, timeout])
    return NextResponse.json({ ok: true, db: 'ok' }, { status: 200 })
  } catch {
    return NextResponse.json({ ok: false, db: 'error' }, { status: 503 })
  }
}
