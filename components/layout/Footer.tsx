'use client'

import Link from 'next/link'
import { Container } from '@/components/common/Container'
import { Logo } from '@/components/layout/Logo'
import { CookieSettingsButton } from '@/components/consent/CookieSettingsButton'

export function Footer() {
  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Articles', href: '/articles' },
    { label: 'Artifacts & Templates', href: '/artifacts' },
    { label: 'Contact', href: '/contact' },
  ]

  const legalLinks = [
    { label: 'About', href: '/about' },
    { label: 'Editorial Policy', href: '/editorial-policy' },
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms', href: '/terms' },
    { label: 'Cookie Policy', href: '/cookie-policy' },
    { label: 'Disclaimer', href: '/disclaimer' },
    { label: 'Unsubscribe', href: '/unsubscribe' },
  ]

  return (
    <footer className="bg-editorial-navy text-slate-300 py-10 sm:py-12 border-t border-slate-800">
      <Container size="wide">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8">
          {/* Left: Brand Logo in dark mode */}
          <div className="flex items-center">
            <Logo variant="dark" imageClassName="h-12 sm:h-13" />
          </div>

          {/* Center: Navigation Links */}
          <nav aria-label="Footer Navigation">
            <ul className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-sm font-medium">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-blue rounded-xs"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right: Copyright */}
          <div className="flex flex-col items-center lg:items-end gap-2 text-xs text-slate-400">
            <p>
              &copy; {new Date().getFullYear()} Supply Intelligence. All rights reserved.
            </p>
          </div>
        </div>

        {/* Legal & About Links */}
        <nav aria-label="Legal and About" className="mt-8 border-t border-slate-800 pt-6">
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-400">
            {legalLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-blue rounded-xs"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <CookieSettingsButton />
            </li>
          </ul>
        </nav>
      </Container>
    </footer>
  )
}
