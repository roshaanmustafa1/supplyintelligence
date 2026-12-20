'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'

export function CopyEmailsButton({ emails }: { emails: string[] }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(emails.join(', '))
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-2 rounded-xl border border-dashboard-border bg-dashboard-card px-4 py-2 text-sm font-medium text-dashboard-foreground shadow-sm transition-colors hover:bg-dashboard-accent/40"
    >
      {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
      {copied ? 'Copied' : `Copy all ${emails.length} emails`}
    </button>
  )
}
