import type { Metadata } from 'next'
import { Inter, Geist_Mono, Poppins } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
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
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://supplyintelligence.com'),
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
    url: 'https://supplyintelligence.com',
    siteName: 'Supply Intelligence',
    title: 'Supply Intelligence | Supply Chain, Procurement & AI',
    description:
      'Practical insights and expert perspectives on procurement, global supply chain, logistics, AI operations, and strategic enterprise project delivery.',
    images: [
      {
        url: '/images/hero-container-ship.jpg',
        width: 1200,
        height: 630,
        alt: 'Supply Intelligence - Leading Editorial Platform for Procurement and Logistics',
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
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn('antialiased font-sans', inter.variable, poppins.variable, fontMono.variable)}
    >
      <body className="flex min-h-screen flex-col overflow-x-clip bg-background text-foreground antialiased selection:bg-brand-blue/20 selection:text-foreground">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
