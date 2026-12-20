import type { Metadata } from 'next'
import Link from 'next/link'
import { Reveal } from '@/components/common/Reveal'
import { PageHeroBanner } from '@/components/common/PageHeroBanner'
import { NewsletterSection } from '@/components/home/NewsletterSection'

export const metadata: Metadata = {
  alternates: { canonical: '/about' },
  title: 'About Supply Intelligence',
  description:
    'Supply Intelligence is a practitioner journal and template library covering supply chain management, procurement, logistics, and AI-driven digital operations.',
  openGraph: {
    title: 'About Supply Intelligence',
    description:
      'Supply Intelligence is a practitioner journal and template library covering supply chain management, procurement, logistics, and AI-driven digital operations.',
    url: 'https://supplyintelligence.org/about',
  },
}

const coverageAreas = [
  {
    title: 'Procurement Strategy',
    text: 'Category strategy, strategic sourcing, contract governance, supplier negotiation, and working-capital decisions, explained in terms practitioners can apply to live categories and contracts.',
  },
  {
    title: 'Supply Chain Resilience',
    text: 'Multi-tier supplier visibility, disruption scenarios, chokepoint mapping, and contingency planning — practical ways to find hidden risk before it interrupts supply.',
  },
  {
    title: 'Logistics & Infrastructure',
    text: 'Freight corridors, multimodal networks, port and rail nodes, and capital project delivery, viewed through an operational lens rather than a purely commercial one.',
  },
  {
    title: 'AI & Digital Supply Chains',
    text: 'Where automation and artificial intelligence genuinely help procurement and planning teams, the data hygiene those tools depend on, and how to govern them responsibly.',
  },
]

export default function AboutPage() {
  return (
    <main id="main-content" className="bg-editorial-canvas">
      <PageHeroBanner
        eyebrow="About Us"
        title="About Supply Intelligence"
        description="A practitioner journal and template library for the people who source, move, and protect the world's supply chains."
        breadcrumbs={[{ label: 'About' }]}
      />

      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-24 py-10 sm:py-14 space-y-12">
        <Reveal>
          <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 lg:p-12 shadow-xs">
            <div className="max-w-3xl space-y-5 text-sm sm:text-base leading-relaxed text-slate-600">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                What Supply Intelligence Is
              </h2>
              <p>
                Supply Intelligence is an editorial publication for supply chain, procurement, and
                logistics professionals. We publish practitioner research, field studies, and
                operational analysis on how modern supply chains are sourced, protected, moved,
                and automated — alongside a library of downloadable templates and artifacts that
                teams can put to work immediately.
              </p>
              <p>
                Our articles focus on decisions practitioners actually face: how to evaluate a
                supplier, structure a sourcing event, measure delivery performance, plan around
                disruption, or introduce AI tooling without losing control of the data underneath
                it. Our template library covers the working documents behind those decisions —
                purchase requisitions, requests for quotation, bid comparisons, goods receipt
                notes, supplier scorecards, and more.
              </p>
              <p>
                The publication is written for procurement managers, supply chain directors,
                logistics planners, category leads, and the analysts who support them. Whether
                you manage a single category or an end-to-end network, our aim is the same: clear,
                evidence-based guidance you can defend in a review meeting.
              </p>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 lg:p-12 shadow-xs">
            <div className="max-w-3xl mb-8">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-sky block mb-1">
                Coverage
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                Four Areas We Cover
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {coverageAreas.map((area) => (
                <div key={area.title} className="p-6 rounded-xl border border-slate-200 bg-slate-50/60">
                  <h3 className="text-base font-bold text-slate-950 mb-2">{area.title}</h3>
                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">{area.text}</p>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 lg:p-12 shadow-xs">
            <div className="max-w-3xl space-y-5 text-sm sm:text-base leading-relaxed text-slate-600">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                Our Editorial Approach
              </h2>
              <p>
                We publish original analysis grounded in operational practice. Articles are
                reviewed for accuracy, clarity, and usefulness before publication, and we correct
                errors openly when they are brought to our attention. Advertising, where it
                appears, is kept separate from editorial decisions: no advertiser influences what
                we cover or what we conclude.
              </p>
              <p>
                You can read the standards behind every article in our{' '}
                <Link href="/editorial-policy" className="text-brand-sky font-medium hover:underline">
                  Editorial Policy
                </Link>
                , including how we source material, handle corrections, and disclose the role of
                AI tools in our research and drafting process.
              </p>
              <h3 className="text-lg sm:text-xl font-bold text-slate-950 pt-2">
                Templates &amp; Artifacts
              </h3>
              <p>
                Alongside the journal, our{' '}
                <Link href="/artifacts" className="text-brand-sky font-medium hover:underline">
                  Artifacts &amp; Templates library
                </Link>{' '}
                provides standardized working documents in PDF, Word, and Excel formats. Each
                template page explains what the document is for, when to use it, how to complete
                its key fields, and the mistakes to avoid — so the file you download comes with
                the guidance to use it well.
              </p>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 lg:p-12 shadow-xs">
            <div className="max-w-3xl space-y-5 text-sm sm:text-base leading-relaxed text-slate-600">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                Contribute or Get in Touch
              </h2>
              <p>
                We welcome practitioner contributions: field studies, quantitative sourcing
                rubrics, and post-mortems from real operations. If you have a manuscript idea, a
                correction to report, a question about a template, or a partnership proposal, our
                editorial desk reads every message.
              </p>
              <p>
                Use the{' '}
                <Link href="/contact" className="text-brand-sky font-medium hover:underline">
                  contact form
                </Link>{' '}
                or write to{' '}
                <a
                  href="mailto:contact@supplyintelligence.org"
                  className="text-brand-sky font-medium hover:underline"
                >
                  contact@supplyintelligence.org
                </a>
                . We aim to reply within one business day.
              </p>
            </div>
          </section>
        </Reveal>
      </div>

      <NewsletterSection />
    </main>
  )
}
