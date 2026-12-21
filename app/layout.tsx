import type { Metadata } from 'next'
import Script from 'next/script'
import { Inter, Geist_Mono, Poppins } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { CookieConsent } from '@/components/consent/CookieConsent'
import { cn } from '@/lib/utils'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
  display: 'swap',
})

const fontMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://supplyintelligence.org'),
  title: {
    default: 'Supply Intelligence | Supply Chain, Procurement & AI',
    template: '%s | Supply Intelligence',
  },
  description:
    'Practical insights and expert perspectives on procurement, global supply chain, logistics, AI operations, and strategic enterprise project delivery.',
  keywords: [
    'Procurement',
    'Supply Chain',
    'AI in Procurement',
    'Logistics Management',
    'Project Delivery',
    'Strategic Sourcing',
    'Supply Chain Optimization',
  ],
  authors: [{ name: 'Supply Intelligence Editorial Board' }],
  creator: 'Supply Intelligence',
  publisher: 'Supply Intelligence',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://supplyintelligence.org',
    siteName: 'Supply Intelligence',
    title: 'Supply Intelligence | Supply Chain, Procurement & AI',
    description:
      'Practical insights and expert perspectives on procurement, global supply chain, logistics, AI operations, and strategic enterprise project delivery.',
    images: [
      {
        url: '/images/hero-container-ship.jpg',
        width: 1200,
        height: 630,
        alt: 'Supply Intelligence — procurement and logistics analysis',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Supply Intelligence | Supply Chain, Procurement & AI',
    description:
      'Practical insights and expert perspectives on procurement, global supply chain, logistics, AI operations, and strategic enterprise project delivery.',
    images: ['/images/hero-container-ship.jpg'],
    creator: '@SupplyIntel',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT
  const gaId = process.env.NEXT_PUBLIC_GA_ID
  const hasGoogleTags = Boolean(adsenseClient || gaId)
  // Set NEXT_PUBLIC_GOOGLE_CMP=1 once Google's certified CMP (Funding
  // Choices) is enabled in AdSense. The custom banner is not a
  // certified CMP, and hiding it then prevents two banners at once.
  const googleCmpEnabled = process.env.NEXT_PUBLIC_GOOGLE_CMP === '1'

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn('antialiased font-sans', inter.variable, poppins.variable, fontMono.variable)}
    >
      <body className="flex min-h-screen flex-col overflow-x-clip bg-background text-foreground antialiased selection:bg-brand-blue/20 selection:text-foreground">
        {hasGoogleTags && (
          <Script id="google-consent-default" strategy="beforeInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  functionality_storage: 'granted',
  security_storage: 'granted'
});`}
          </Script>
        )}
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`gtag('js', new Date());
gtag('config', '${gaId}');`}
            </Script>
          </>
        )}
        {adsenseClient && (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}
        <ThemeProvider>
          {children}
        </ThemeProvider>
        {!googleCmpEnabled && <CookieConsent autoShow={hasGoogleTags} />}
      </body>
    </html>
  )
}
