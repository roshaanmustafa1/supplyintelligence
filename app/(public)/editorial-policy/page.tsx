import type { Metadata } from 'next'
import { LegalPage } from '@/components/common/LegalPage'

export const metadata: Metadata = {
  alternates: { canonical: '/editorial-policy' },
  title: 'Editorial Policy',
  description:
    'The editorial standards behind Supply Intelligence: originality, sourcing, review, corrections, advertising separation, and AI-use disclosure.',
  openGraph: {
    title: 'Editorial Policy | Supply Intelligence',
    description:
      'The editorial standards behind Supply Intelligence: originality, sourcing, review, corrections, advertising separation, and AI-use disclosure.',
    url: 'https://supplyintelligence.org/editorial-policy',
  },
}

export default function EditorialPolicyPage() {
  return (
    <LegalPage
      eyebrow="Editorial Standards"
      title="Editorial Policy"
      description="How we research, write, review, and correct the content published by Supply Intelligence."
      breadcrumbLabel="Editorial Policy"
      effectiveDate="December 20, 2026"
      intro={[
        'Supply Intelligence exists to give supply chain and procurement practitioners analysis they can trust and templates they can use with confidence. This policy describes the standards that govern everything we publish.',
      ]}
      sections={[
        {
          heading: 'Originality',
          paragraphs: [
            'We publish original analysis, practitioner research, and field-informed guidance. We do not republish other publications\' work as our own. Where we draw on external research, data, or reporting, we attribute it clearly and add our own analysis rather than reproducing the source.',
          ],
        },
        {
          heading: 'Sourcing and Accuracy',
          paragraphs: [
            'Claims, figures, and benchmarks in our articles should be traceable to identifiable sources — operational data, published research, industry reporting, or documented practitioner experience. We distinguish between established fact, reported figures, and our own estimates or opinions, and we state assumptions where a number depends on them.',
            'Contributors should anonymize commercial details that could identify a company or individual unless publication is expressly authorized, and should flag anything that must stay confidential when submitting.',
          ],
        },
        {
          heading: 'Review Before Publication',
          paragraphs: [
            'Articles and templates are reviewed before publication for factual accuracy, clarity, and practical usefulness. Review includes checking that figures are internally consistent, that template formulas and fields behave as described, and that guidance reflects how the underlying process (for example, a three-way match or a bid evaluation) actually works in practice.',
          ],
        },
        {
          heading: 'Corrections Policy',
          paragraphs: [
            'When we get something wrong, we correct it. Material corrections are made in the article or template concerned, and significant changes are noted so readers can see what changed. Minor typographical fixes may be made without a note.',
            'If you believe we have published an error, please report it to contact@supplyintelligence.org with the article title and the specific claim in question.',
          ],
        },
        {
          heading: 'Advertising Separation',
          paragraphs: [
            'Advertising is kept separate from editorial decision-making. Advertisers and advertising networks do not influence which topics we cover, which conclusions we reach, or how we evaluate products, suppliers, or practices. Sponsored or paid content, if ever published, will be clearly labeled as such.',
          ],
        },
        {
          heading: 'Use of AI Tools',
          paragraphs: [
            'We may use artificial intelligence tools to assist with research, outlining, drafting, and production tasks such as formatting and summarization. AI assistance does not replace editorial judgment: content is reviewed by a human editor for accuracy, sourcing, and clarity before publication, and the editorial responsibility for published content rests with Supply Intelligence, not with any tool.',
            'We do not publish AI-generated claims, figures, or citations without human verification against identifiable sources.',
          ],
        },
        {
          heading: 'Authorship and Accountability',
          paragraphs: [
            'Articles are published under named authors or the Supply Intelligence editorial board. Author pages identify our contributors and the articles they have written, so readers can see who stands behind each piece of analysis.',
          ],
        },
        {
          heading: 'Conflicts of Interest',
          paragraphs: [
            'Contributors are expected to disclose financial or professional interests that could reasonably be seen to influence their writing. Where a relevant interest exists, it is disclosed to readers or the contributor is reassigned.',
          ],
        },
        {
          heading: 'Report an Error or Concern',
          paragraphs: [
            'To report an error, raise an editorial concern, or propose a correction, contact the editorial desk at contact@supplyintelligence.org or through the contact form on this Site. Messages submitted through the form are stored for the editorial desk; please include the article title and the specific claim so the report can be checked.',
          ],
        },
      ]}
    />
  )
}
