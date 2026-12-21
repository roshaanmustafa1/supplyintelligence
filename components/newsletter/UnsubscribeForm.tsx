"use client"

import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'

export function UnsubscribeForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    const trimmed = email.trim()
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!trimmed || !emailRegex.test(trimmed)) {
      setStatus('error')
      setErrorMessage('Please enter a valid email address.')
      return
    }

    setStatus('loading')
    setErrorMessage('')
    try {
      const response = await fetch('/api/newsletter/unsubscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed }),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) {
        setStatus('error')
        setErrorMessage(data.error || 'Something went wrong. Please try again.')
        return
      }
      setStatus('done')
    } catch {
      setStatus('error')
      setErrorMessage('Something went wrong. Please try again.')
    }
  }

  if (status === 'done') {
    return (
      <div
        role="status"
        className="flex items-start gap-3 rounded-2xl border border-sky-200 bg-sky-50/70 p-6"
      >
        <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand-sky" aria-hidden="true" />
        <div>
          <h2 className="font-semibold text-slate-900">You have been unsubscribed</h2>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">
            The email address you entered has been removed from our subscriber list. You will not
            receive further editorial dispatches from Supply Intelligence.
          </p>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3">
      <div>
        <label htmlFor="unsubscribe-email" className="sr-only">
          Email Address
        </label>
        <input
          id="unsubscribe-email"
          name="email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (status === 'error') setStatus('idle')
          }}
          placeholder="Enter the email address you subscribed with"
          required
          aria-required="true"
          aria-describedby={status === 'error' ? 'unsubscribe-error' : undefined}
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-brand-sky focus:outline-none focus:ring-1 focus:ring-brand-sky"
        />
      </div>
      {status === 'error' && (
        <p id="unsubscribe-error" className="text-xs font-medium text-rose-600">
          {errorMessage}
        </p>
      )}
      <button
        type="submit"
        disabled={status === 'loading'}
        className="rounded-xl bg-brand-sky px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-sky-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-sky disabled:opacity-70"
      >
        {status === 'loading' ? 'Unsubscribing...' : 'Unsubscribe'}
      </button>
    </form>
  )
}
