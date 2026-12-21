import type { Metadata } from 'next'
import { LegalPage } from '@/components/common/LegalPage'

export const metadata: Metadata = {
  alternates: { canonical: '/disclaimer' },
  title: 'Disclaimer',
  description:
    'Supply Intelligence content is educational and informational. Verify figures and clauses before making operational, contractual, or financial decisions.',
  openGraph: {
    title: 'Disclaimer | Supply Intelligence',
    description:
      'Supply Intelligence content is educational and informational. Verify figures and clauses before making operational, contractual, or financial decisions.',
    url: 'https://supplyintelligence.org/disclaimer',
  },
}

export default function DisclaimerPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Disclaimer"
      description="Please read this before relying on our articles, analysis, or templates for operational decisions."
      breadcrumbLabel="Disclaimer"
      effectiveDate="December 20, 2026"
      sections={[
        {
          heading: 'Educational Content, Not Professional Advice',
          paragraphs: [
            'The articles, analysis, templates, and other materials published by Supply Intelligence are provided for general educational and informational purposes. They are not professional advice tailored to your organization, and they do not create a consultant–client, legal, financial, or advisory relationship between you and Supply Intelligence.',
            'Supply chain, procurement, tax, customs, and contract rules vary by country, industry, and company policy, and they change over time. Before acting on anything you read here, consider obtaining advice from qualified professionals who know your specific circumstances.',
          ],
        },
        {
          heading: 'Verify Figures Before Operational Decisions',
          paragraphs: [
            'Market figures, benchmarks, savings estimates, and example calculations in our content are illustrative and based on the sources and assumptions stated at the time of publication. They may not reflect current prices, rates, or conditions in your market.',
            'Before using any figure, formula, clause, or template output in a sourcing decision, contract, budget, or operational plan, verify it against your own data, current market conditions, and your organization\'s policies and approval requirements. Templates should be reviewed and adapted by your own team before use in live transactions.',
          ],
        },
        {
          heading: 'Accuracy and Updates',
          paragraphs: [
            'We work to keep our content accurate and current, and we correct errors when they are identified (see our Editorial Policy). However, we cannot guarantee that every article or template is complete, error-free, or up to date at the moment you read it. Content may be revised, updated, or removed without notice.',
          ],
        },
        {
          heading: 'External Links and Third-Party Content',
          paragraphs: [
            'Our articles may reference or link to external websites, studies, tools, and services. We do not control those resources and are not responsible for their content, accuracy, or availability. A link or reference is not an endorsement of the linked organization, product, or service unless we state otherwise.',
          ],
        },
        {
          heading: 'Advertising',
          paragraphs: [
            'Advertisements displayed on this Site are provided by third-party advertising networks. The appearance of an advertisement does not mean Supply Intelligence endorses the advertised product or service, and we are not responsible for claims made in advertising content.',
          ],
        },
        {
          heading: 'Limitation of Liability',
          paragraphs: [
            'To the fullest extent permitted by law, Supply Intelligence is not liable for losses or damages arising from reliance on content published on this Site. Your use of the Site is also governed by our Terms of Use.',
          ],
        },
        {
          heading: 'Questions and Corrections',
          paragraphs: [
            'If you spot an error or believe any content requires correction, please contact us at contact@supplyintelligence.org. We review correction requests promptly.',
          ],
        },
      ]}
    />
  )
}
