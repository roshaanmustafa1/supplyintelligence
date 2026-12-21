import { Mail } from 'lucide-react'
import { prisma } from '@/lib/db'
import { requireRole } from '@/lib/authorization'

export const dynamic = 'force-dynamic'

const INQUIRY_LABELS: Record<string, string> = {
  editorial: 'Editorial Pitch or Article Manuscript',
  advisory: 'Strategic Sourcing / Advisory',
  research: 'Research Question & Data Methodology',
  press: 'Media, Press & Keynote',
  general: 'General / Platform',
}

function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export default async function InquiriesPage() {
  // Contact inquiries contain personal data; restrict to administrators.
  await requireRole('ADMIN')

  const inquiries = await prisma.contactInquiry.findMany({
    orderBy: { createdAt: 'desc' },
    take: 100,
  })

  return (
    <div className="space-y-6 pb-16">
      <div>
        <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-sky-500">
          <Mail className="size-4" />
          <span>Contact Form</span>
        </div>
        <h1 className="font-heading text-2xl font-bold tracking-tight text-dashboard-foreground">
          Contact Inquiries
        </h1>
        <p className="text-sm text-dashboard-muted-foreground">
          Messages submitted through the public contact form, newest first.
        </p>
      </div>

      {inquiries.length === 0 ? (
        <div className="rounded-2xl border border-dashboard-border bg-dashboard-card p-8 text-center text-sm text-dashboard-muted-foreground shadow-sm">
          No inquiries yet. New contact form submissions will appear here.
        </div>
      ) : (
        <div className="rounded-2xl border border-dashboard-border bg-dashboard-card divide-y divide-dashboard-border/60 shadow-sm overflow-hidden">
          {inquiries.map((inquiry) => (
            <details key={inquiry.id} className="group">
              <summary className="flex cursor-pointer flex-wrap items-center gap-x-4 gap-y-1 p-5 transition-colors hover:bg-dashboard-accent/40 list-none [&::-webkit-details-marker]:hidden">
                <span className="font-heading text-sm font-semibold text-dashboard-foreground">
                  {inquiry.name}
                </span>
                <span className="text-sm text-dashboard-muted-foreground">{inquiry.email}</span>
                <span className="rounded-md bg-dashboard-accent px-2 py-0.5 text-xs font-medium text-dashboard-foreground">
                  {INQUIRY_LABELS[inquiry.inquiryType] || inquiry.inquiryType}
                </span>
                {inquiry.subject && (
                  <span className="text-sm text-dashboard-muted-foreground truncate max-w-xs">
                    {inquiry.subject}
                  </span>
                )}
                <span className="ml-auto flex items-center gap-3 text-xs text-dashboard-muted-foreground whitespace-nowrap">
                  <span className="rounded-md border border-dashboard-border px-2 py-0.5 font-semibold">
                    #{inquiry.id.slice(-6).toUpperCase()}
                  </span>
                  {formatDate(inquiry.createdAt)}
                </span>
              </summary>
              <div className="border-t border-dashboard-border/60 bg-dashboard-accent/20 px-5 py-4 space-y-3">
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-dashboard-muted-foreground">Company</dt>
                    <dd className="text-dashboard-foreground">{inquiry.company || '—'}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-dashboard-muted-foreground">Role</dt>
                    <dd className="text-dashboard-foreground">{inquiry.role || '—'}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-dashboard-muted-foreground">Subject</dt>
                    <dd className="text-dashboard-foreground">{inquiry.subject || '—'}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-dashboard-muted-foreground">Status</dt>
                    <dd className="text-dashboard-foreground">{inquiry.status}</dd>
                  </div>
                </dl>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-dashboard-muted-foreground mb-1">Message</p>
                  <p className="whitespace-pre-wrap text-sm leading-relaxed text-dashboard-foreground">
                    {inquiry.message}
                  </p>
                </div>
                <a
                  href={`mailto:${inquiry.email}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:underline"
                >
                  <Mail className="size-3.5" />
                  Reply to {inquiry.email}
                </a>
              </div>
            </details>
          ))}
        </div>
      )}
    </div>
  )
}
