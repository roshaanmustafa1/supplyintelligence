import Link from 'next/link'
import { ArrowRight, BookOpenText, Download, Rocket } from 'lucide-react'
import { Container } from '@/components/common/Container'

const steps = [
  {
    number: '01',
    title: 'Read the Analysis',
    description:
      'Start with in-depth articles that explain the problem, the trade-offs, and what experienced teams do differently.',
    icon: BookOpenText,
  },
  {
    number: '02',
    title: 'Download the Template',
    description:
      'Pick up ready-to-use spreadsheets, documents, and checklists that turn the idea into a working draft in minutes.',
    icon: Download,
  },
  {
    number: '03',
    title: 'Apply It to Your Operation',
    description:
      'Adapt the framework to your categories, suppliers, and lanes, then review it with your team and stakeholders.',
    icon: Rocket,
  },
]

export function InsightToAction() {
  return (
    <section className="relative overflow-hidden border-b border-slate-800 bg-editorial-navy py-12 sm:py-16">
      <div className="pointer-events-none absolute inset-0 bg-hero-glow opacity-30" aria-hidden="true" />
      <Container size="full" className="relative">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-editorial-sky-border">
              From Insight to Action
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-white">
              Turn Research into Working Tools
            </h2>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-300">
              Every topic on Supply Intelligence pairs analysis with something you can use on Monday morning.
            </p>
          </div>

          <Link
            href="/artifacts"
            className="group inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-editorial-sky-border hover:text-white"
          >
            <span>Browse Templates</span>
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <ol className="grid grid-cols-1 gap-px border border-slate-700 bg-slate-700 md:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon

            return (
              <li key={step.number} className="flex flex-col bg-footer-navy p-6 sm:p-8">
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex size-11 items-center justify-center bg-brand-sky text-white">
                    <Icon className="size-5" strokeWidth={1.8} />
                  </div>
                  <span className="text-4xl font-semibold tracking-tight text-slate-700">{step.number}</span>
                </div>
                <h3 className="mb-2 text-xl font-semibold text-white">{step.title}</h3>
                <p className="text-sm leading-relaxed text-slate-300">{step.description}</p>
              </li>
            )
          })}
        </ol>
      </Container>
    </section>
  )
}
