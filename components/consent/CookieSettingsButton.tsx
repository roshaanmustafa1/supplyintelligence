'use client'

import { OPEN_COOKIE_SETTINGS_EVENT } from './CookieConsent'

/**
 * Footer control that reopens the cookie consent banner so visitors
 * can change their choice. Rendered only when a Google tag is
 * configured and Google's certified CMP is not handling consent.
 */
export function CookieSettingsButton() {
  const hasGoogleTags = Boolean(
    process.env.NEXT_PUBLIC_ADSENSE_CLIENT || process.env.NEXT_PUBLIC_GA_ID
  )
  const googleCmpEnabled = process.env.NEXT_PUBLIC_GOOGLE_CMP === '1'

  if (!hasGoogleTags || googleCmpEnabled) return null

  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT))}
      className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-blue rounded-xs"
    >
      Cookie settings
    </button>
  )
}
