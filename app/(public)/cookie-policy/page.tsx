import type { Metadata } from 'next'
import { LegalPage } from '@/components/common/LegalPage'

export const metadata: Metadata = {
  alternates: { canonical: '/cookie-policy' },
  title: 'Cookie Policy',
  description:
    'How Supply Intelligence uses cookies — essential, analytics, and advertising cookies — and how you can control them.',
  openGraph: {
    title: 'Cookie Policy | Supply Intelligence',
    description:
      'How Supply Intelligence uses cookies — essential, analytics, and advertising cookies — and how you can control them.',
    url: 'https://supplyintelligence.org/cookie-policy',
  },
}

export default function CookiePolicyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Cookie Policy"
      description="What cookies we use, why we use them, and how you can control them."
      breadcrumbLabel="Cookie Policy"
      effectiveDate="December 20, 2026"
      intro={[
        'This Cookie Policy explains how Supply Intelligence uses cookies and similar technologies on supplyintelligence.org, and the choices available to you. It should be read together with our Privacy Policy.',
      ]}
      sections={[
        {
          heading: 'What Are Cookies?',
          paragraphs: [
            'Cookies are small text files placed on your device when you visit a website. They help websites function, remember preferences, understand how visitors use the site, and support advertising. Some cookies are set by us (first-party cookies); others are set by services we use (third-party cookies).',
          ],
        },
        {
          heading: 'Types of Cookies We Use',
          bullets: [
            'Essential cookies: required for the Site to function, including security, load balancing, and remembering your cookie consent choice. These cannot be switched off through our consent banner because the Site would not work properly without them.',
            'Analytics cookies: help us understand how visitors use the Site — which articles are read, how readers arrive, and which templates are downloaded — so we can improve our coverage. Where Google Analytics is enabled, these cookies are set by Google and collect aggregated usage data.',
            'Advertising cookies: used by Google AdSense and advertising partners to serve ads, limit how often you see the same ad, measure ad performance, and — where you consent — personalize ads based on your browsing activity. This includes cookies associated with Google and DoubleClick (such as the DART cookie).',
          ],
        },
        {
          heading: 'Your Consent Choices',
          paragraphs: [
            'When you first visit the Site, a cookie consent banner lets you accept or decline non-essential cookies. If you decline, analytics and advertising cookies that require consent will not be set, and consent signals are passed to Google services so that ad and analytics storage remain denied. Your choice is stored on your device so we do not ask on every visit.',
            'You can change your mind at any time by clearing the stored consent choice in your browser (which will cause the banner to appear again) or by adjusting your browser cookie settings.',
          ],
        },
        {
          heading: 'How to Control Cookies',
          bullets: [
            'Browser settings: most browsers let you block or delete cookies, and to be notified when a cookie is set. Blocking essential cookies may affect Site functionality.',
            'Google Ads Settings: opt out of personalized advertising at adssettings.google.com.',
            'Industry opt-out tools: manage interest-based advertising choices at aboutads.info.',
            'Analytics opt-out: Google provides a browser add-on to opt out of Google Analytics measurement.',
          ],
        },
        {
          heading: 'Third-Party Cookies',
          paragraphs: [
            'Third-party services such as Google AdSense and Google Analytics may set their own cookies when their content or scripts load on the Site. Their use of data collected through those cookies is governed by their own privacy policies, which we encourage you to review.',
          ],
        },
        {
          heading: 'Changes to This Policy',
          paragraphs: [
            'We may update this Cookie Policy as our use of cookies changes. The effective date at the top of this page shows the latest revision.',
          ],
        },
        {
          heading: 'Contact',
          paragraphs: [
            'Questions about cookies on this Site can be sent to contact@supplyintelligence.org.',
          ],
        },
      ]}
    />
  )
}
