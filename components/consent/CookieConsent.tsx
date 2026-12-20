'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import Link from 'next/link'

const CONSENT_STORAGE_KEY = 'si-cookie-consent'

type ConsentChoice = 'accepted' | 'declined'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

function updateGoogleConsent(choice: ConsentChoice) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return
  const granted = choice === 'accepted'
  window.gtag('consent', 'update', {
    ad_storage: granted ? 'granted' : 'denied',
    ad_user_data: granted ? 'granted' : 'denied',
    ad_personalization: granted ? 'granted' : 'denied',
    analytics_storage: granted ? 'granted' : 'denied',
  })
}

const subscribeNoop = () => () => {}

function readStoredChoice(): ConsentChoice | null {
  try {
    const stored = window.localStorage.getItem(CONSENT_STORAGE_KEY)
    return stored === 'accepted' || stored === 'declined' ? stored : null
  } catch {
    return null
  }
}

export function CookieConsent() {
  const [dismissed, setDismissed] = useState(false)
  // localStorage only exists on the client; render nothing until mounted.
  const storedChoice = useSyncExternalStore(
    subscribeNoop,
    readStoredChoice,
    () => null
  )
  const isMounted = useSyncExternalStore(subscribeNoop, () => true, () => false)

  useEffect(() => {
    if (storedChoice) updateGoogleConsent(storedChoice)
  }, [storedChoice])

  const choose = (choice: ConsentChoice) => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, choice)
    } catch {
      // Ignore storage failures; the choice still applies to this session.
    }
    updateGoogleConsent(choice)
    setDismissed(true)
  }

  if (!isMounted || dismissed || storedChoice) return null

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 backdrop-blur-sm shadow-lg"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-16">
        <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
          We use cookies to operate this site, measure readership, and support advertising
          (including Google AdSense). You can accept or decline non-essential cookies. See our{' '}
          <Link href="/cookie-policy" className="font-medium text-brand-sky hover:underline">
            Cookie Policy
          </Link>{' '}
          and{' '}
          <Link href="/privacy-policy" className="font-medium text-brand-sky hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => choose('declined')}
            className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-sky"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => choose('accepted')}
            className="rounded-xl bg-brand-sky px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-brand-sky-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-sky"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  )
}
