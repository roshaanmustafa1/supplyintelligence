import type { Metadata } from 'next'
import { LegalPage } from '@/components/common/LegalPage'

export const metadata: Metadata = {
  alternates: { canonical: '/terms' },
  title: 'Terms of Use',
  description:
    'The terms governing your use of Supply Intelligence, including our articles, downloadable templates, intellectual property, and liability limitations.',
  openGraph: {
    title: 'Terms of Use | Supply Intelligence',
    description:
      'The terms governing your use of Supply Intelligence, including our articles, downloadable templates, intellectual property, and liability limitations.',
    url: 'https://supplyintelligence.org/terms',
  },
}

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of Use"
      description="The terms that govern your access to Supply Intelligence articles, templates, and services."
      breadcrumbLabel="Terms of Use"
      effectiveDate="December 20, 2026"
      intro={[
        'These Terms of Use ("Terms") govern your access to and use of supplyintelligence.org (the "Site"), operated by Supply Intelligence. By using the Site, you agree to these Terms. If you do not agree, please do not use the Site.',
      ]}
      sections={[
        {
          heading: '1. Use of the Site',
          paragraphs: [
            'The Site provides editorial articles, analysis, and downloadable templates for supply chain, procurement, and logistics professionals. You may use the Site for lawful purposes only. You agree not to misuse the Site, attempt to gain unauthorized access to its systems or data, interfere with its operation, or use automated tools to scrape content in a way that burdens our infrastructure or circumvents access controls.',
          ],
        },
        {
          heading: '2. Intellectual Property',
          paragraphs: [
            'All content on the Site — including articles, analysis, templates, graphics, and branding — is owned by Supply Intelligence or its licensors and is protected by copyright and other intellectual property laws, unless otherwise stated.',
            'You may read, download, and print articles for your own personal or internal business use, and cite brief excerpts with attribution to Supply Intelligence and a link to the original article. You may not republish full articles, sell access to our content, or present our work as your own.',
          ],
        },
        {
          heading: '3. Template License',
          paragraphs: [
            'Downloadable templates and artifacts are licensed to you for personal use and internal business use within your own organization. You may adapt templates to your organization\'s processes and share completed documents internally and with your direct business counterparts as part of normal operations (for example, issuing a purchase order or request for quotation prepared from our template).',
            'You may not resell, redistribute, sublicense, or republish our templates as-is — whether for free or for payment — or offer them as part of a competing template library or product. If you would like to use our templates beyond this license, contact us at contact@supplyintelligence.org.',
          ],
        },
        {
          heading: '4. User Submissions',
          paragraphs: [
            'If you submit content to us — for example, a manuscript pitch, a field study, a correction, or a comment through our contact form — you confirm that you have the right to share it and that it does not infringe the rights of others or disclose confidential information you are not authorized to share. You grant us a non-exclusive right to review, edit, and, where agreed with you, publish submitted material. We may anonymize commercial details in case studies where appropriate.',
          ],
        },
        {
          heading: '5. Disclaimer of Warranties',
          paragraphs: [
            'The Site and its content are provided "as is" and "as available", without warranties of any kind, express or implied, including warranties of accuracy, completeness, fitness for a particular purpose, or non-infringement. Editorial content and templates are provided for general educational and operational guidance; they are not professional, legal, financial, or engineering advice for your specific situation. See our Disclaimer for more detail.',
          ],
        },
        {
          heading: '6. Limitation of Liability',
          paragraphs: [
            'To the fullest extent permitted by law, Supply Intelligence will not be liable for any indirect, incidental, consequential, or punitive damages, or for any loss of profits, revenue, data, or business opportunities, arising from your use of the Site or reliance on its content or templates. You are responsible for verifying figures, clauses, and calculations before using them in operational or contractual decisions.',
          ],
        },
        {
          heading: '7. External Links',
          paragraphs: [
            'The Site may link to third-party websites and resources. We do not control and are not responsible for the content, policies, or practices of external sites. Following an external link is at your own discretion and subject to that site\'s terms.',
          ],
        },
        {
          heading: '8. Advertising',
          paragraphs: [
            'The Site may display advertising from third-party networks such as Google AdSense. Advertisements are identified as advertising content and do not constitute editorial endorsement by Supply Intelligence. Our Editorial Policy explains how advertising is kept separate from editorial decisions.',
          ],
        },
        {
          heading: '9. Changes to These Terms',
          paragraphs: [
            'We may update these Terms from time to time. The effective date at the top of this page indicates the latest revision. Your continued use of the Site after changes are posted means you accept the updated Terms.',
          ],
        },
        {
          heading: '10. Contact',
          paragraphs: [
            'Questions about these Terms can be sent to contact@supplyintelligence.org or submitted through the contact form on this Site.',
          ],
        },
      ]}
    />
  )
}
