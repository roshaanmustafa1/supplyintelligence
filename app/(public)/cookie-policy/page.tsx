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
        'Current status: analytics and advertising cookies are not active today. The Site currently uses only essential cookies (such as dashboard sign-in sessions) and, when a consent banner is shown, a local-storage entry recording your choice. The analytics and advertising categories below describe what will apply if those services are enabled.',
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
            'Essential cookies: required for the Site to function, including security and dashboard sign-in sessions. Your cookie consent choice itself is stored in your browser\'s local storage, not in a cookie. Essential cookies cannot be switched off through our consent banner because the Site would not work properly without them.',
            'Analytics cookies (not yet active): if Google Analytics is enabled, these cookies will help us understand how visitors use the Site — which articles are read, how readers arrive, and which templates are downloaded. They are set by Google and collect aggregated usage data.',
            'Advertising cookies (not yet active): if Google AdSense is enabled, these cookies will be used by Google and advertising partners to serve ads, limit how often you see the same ad, measure ad performance, and — where you consent — personalize ads based on your browsing activity. This includes cookies associated with Google and DoubleClick (such as the DART cookie).',
          ],
        },
        {
          heading: 'Your Consent Choices',
          paragraphs: [
            'When analytics or advertising services are enabled, a cookie consent banner lets you accept or decline non-essential cookies. If you decline, analytics and advertising cookies that require consent will not be set, and consent signals are passed to Google services so that ad and analytics storage remain denied. Your choice is stored on your device so we do not ask on every visit.',
            'You can change your mind at any time using the "Cookie settings" link in the Site footer, which reopens the banner, or by adjusting your browser cookie settings.',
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
