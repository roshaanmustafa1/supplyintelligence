import { Users } from 'lucide-react'
import { prisma } from '@/lib/db'
import { requireRole } from '@/lib/authorization'
import { CopyEmailsButton } from './CopyEmailsButton'

export const dynamic = 'force-dynamic'

function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export default async function SubscribersPage() {
  // Subscriber emails are personal data; restrict to administrators.
  await requireRole('ADMIN')

  const subscribers = await prisma.newsletterSubscriber.findMany({
    orderBy: { createdAt: 'desc' },
    take: 500,
  })

  return (
    <div className="space-y-6 pb-16">
      <div>
        <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-sky-500">
          <Users className="size-4" />
          <span>Newsletter</span>
        </div>
        <h1 className="font-heading text-2xl font-bold tracking-tight text-dashboard-foreground">
          Newsletter Subscribers
        </h1>
        <p className="text-sm text-dashboard-muted-foreground">
          {subscribers.length} subscriber{subscribers.length === 1 ? '' : 's'} from the public
          newsletter form, newest first.
        </p>
      </div>

      {subscribers.length === 0 ? (
        <div className="rounded-2xl border border-dashboard-border bg-dashboard-card p-8 text-center text-sm text-dashboard-muted-foreground shadow-sm">
          No subscribers yet. New newsletter signups will appear here.
        </div>
      ) : (
        <>
          <CopyEmailsButton emails={subscribers.map((s) => s.email)} />
          <div className="rounded-2xl border border-dashboard-border bg-dashboard-card divide-y divide-dashboard-border/60 shadow-sm overflow-hidden">
            {subscribers.map((subscriber) => (
              <div
                key={subscriber.id}
                className="flex flex-wrap items-center gap-x-4 gap-y-1 p-5"
              >
                <span className="font-heading text-sm font-semibold text-dashboard-foreground">
                  {subscriber.email}
                </span>
                {subscriber.source && (
                  <span className="rounded-md bg-dashboard-accent px-2 py-0.5 text-xs font-medium text-dashboard-foreground">
                    {subscriber.source}
                  </span>
                )}
                <span className="ml-auto text-xs text-dashboard-muted-foreground">
                  {formatDate(subscriber.createdAt)}
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
