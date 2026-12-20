import type { Metadata } from 'next'
import { LegalPage } from '@/components/common/LegalPage'

export const metadata: Metadata = {
  alternates: { canonical: '/privacy-policy' },
  title: 'Privacy Policy',
  description:
    'How Supply Intelligence collects, uses, and protects personal data, including contact form submissions, newsletter subscriptions, cookies, and third-party advertising.',
  openGraph: {
    title: 'Privacy Policy | Supply Intelligence',
    description:
      'How Supply Intelligence collects, uses, and protects personal data, including contact form submissions, newsletter subscriptions, cookies, and third-party advertising.',
    url: 'https://supplyintelligence.org/privacy-policy',
  },
}

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      description="How we collect, use, and protect your personal data when you read Supply Intelligence, contact us, or subscribe to our newsletter."
      breadcrumbLabel="Privacy Policy"
      effectiveDate="December 20, 2026"
      intro={[
        'This Privacy Policy explains what personal data Supply Intelligence ("we", "us") collects through supplyintelligence.org (the "Site"), why we collect it, and the choices you have. By using the Site, you agree to the practices described here.',
        'Current status, stated plainly: the Site does not yet run Google Analytics or Google AdSense, and our newsletter has not launched. Sections 4 and 5 describe how those services will be handled if and when they are enabled; until then, no analytics or advertising cookies are set. Subscribing to the newsletter today only stores your email address for a future launch.',
      ]}
      sections={[
        {
          heading: '1. Information We Collect',
          paragraphs: ['We collect the following categories of information:'],
          bullets: [
            'Contact form submissions: your name, email address, company or organization, job role, inquiry type, subject, and the message you send us.',
            'Newsletter subscriptions: the email address you provide when subscribing to our newsletter.',
            'Template downloads and Site usage: pages viewed and files downloaded, as recorded in standard server logs.',
            'Technical data: IP address, browser type, device information, referring pages, and timestamps, recorded automatically in server logs when your browser requests a page.',
            'Abuse prevention: when you submit a form, we store a one-way hashed form of your IP address and email address with a timestamp window to rate-limit repeated submissions. The raw values are not stored for this purpose, and these counters are deleted after the window passes.',
          ],
        },
        {
          heading: '2. How We Use Your Information',
          bullets: [
            'To respond to your inquiries and route them to the appropriate editorial or advisory desk.',
            'To send the newsletter you subscribed to, once it launches. Until launch, subscriber addresses are stored only and no mail is sent.',
            'To operate, secure, and improve the Site, including understanding which articles and templates readers find useful.',
            'To detect and prevent abuse, spam, and unauthorized access.',
            'To comply with legal obligations.',
          ],
          paragraphs: [
            'We do not sell your personal data. We do not use contact form submissions for marketing beyond responding to your inquiry, unless you separately subscribe to our newsletter.',
          ],
        },
        {
          heading: '3. Cookies and Similar Technologies',
          paragraphs: [
            'Today the Site sets only the cookies needed to operate it (for example, sign-in session cookies for dashboard users) and stores your cookie consent choice in your browser\'s local storage when a consent banner is shown. No analytics or advertising cookies are set until those services are enabled and, where consent is required, accepted by you. For a full breakdown, see our Cookie Policy.',
          ],
        },
        {
          heading: '4. Third-Party Advertising (Google AdSense)',
          paragraphs: [
            'Advertising is not currently active on the Site. This section describes what will apply if and when we enable Google AdSense or another advertising partner, and it will take effect only from that point.',
            'When enabled, advertising partners may use cookies and similar technologies to serve ads based on your visits to this and other websites.',
            'Google, as a third-party vendor, uses cookies to serve ads on this Site. Google\'s use of advertising cookies enables it and its partners to serve ads to you based on your visit to this Site and/or other sites on the Internet. This includes the DART cookie used by Google and DoubleClick to serve ads based on your browsing activity.',
            'You can opt out of personalized advertising by visiting Google Ads Settings (adssettings.google.com) and aboutads.info. You can also control cookies through your browser settings and through the consent choices offered on this Site. Opting out of personalized ads does not mean you will see no ads; it means the ads you see will not be personalized using cookie data.',
            'Third-party advertisers and ad networks may collect information about your visits to this Site and other sites to measure ad effectiveness and to serve relevant advertising. Their use of your data is governed by their own privacy policies. You can review how Google uses data from sites that use its services at policies.google.com/technologies/partner-sites.',
          ],
        },
        {
          heading: '5. Analytics',
          paragraphs: [
            'Analytics is not currently active on the Site. If we enable Google Analytics, it will be used to understand how visitors use the Site — for example, which articles are read, how readers arrive, and which templates are downloaded — using cookies that collect aggregated usage data such as pages visited, time on site, and approximate geographic location. Where consent is required, analytics cookies will only be set after you accept them through our cookie consent banner, and this policy will be updated when the service is switched on.',
          ],
        },
        {
          heading: '6. Data Retention',
          bullets: [
            'Contact form inquiries are retained for as long as needed to handle your inquiry and maintain a record of correspondence, after which they are deleted or archived.',
            'Newsletter email addresses are retained until you unsubscribe (at supplyintelligence.org/unsubscribe) or ask us to delete them.',
            'Server logs are retained for a limited period for security purposes. Rate-limit counters (hashed identifiers) are deleted once their time window has passed.',
          ],
        },
        {
          heading: '7. Your Rights',
          paragraphs: [
            'Depending on your location, you may have rights to access, correct, export, or delete your personal data, to object to or restrict its processing, and to withdraw consent at any time (for example, by unsubscribing from the newsletter at supplyintelligence.org/unsubscribe or changing your cookie choices). To exercise any of these rights, contact us at contact@supplyintelligence.org and we will respond within a reasonable timeframe.',
          ],
        },
        {
          heading: '8. Children\'s Privacy',
          paragraphs: [
            'The Site is intended for business and professional audiences and is not directed at children under 16. We do not knowingly collect personal data from children. If you believe a child has provided us with personal data, contact us and we will delete it.',
          ],
        },
        {
          heading: '9. Changes to This Policy',
          paragraphs: [
            'We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. The effective date at the top of this page shows when it was last revised. Continued use of the Site after changes are posted constitutes acceptance of the updated policy.',
          ],
        },
        {
          heading: '10. Contact Us',
          paragraphs: [
            'If you have questions about this Privacy Policy or how your data is handled, contact us at contact@supplyintelligence.org or through the contact form on this Site.',
          ],
        },
      ]}
    />
  )
}
