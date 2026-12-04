import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, FileSpreadsheet, FileText, Newspaper } from 'lucide-react'
import { Container } from '@/components/common/Container'

const articleHighlights = [
  'Practitioner-written analysis on sourcing, risk, and logistics',
  'Clear explanations with real operational examples',
  'Organised by topic so you find the right read fast',
]

const templateHighlights = [
  'Excel scoring models and assessment matrices',
  'Word and PDF checklists, letters, and frameworks',
  'Preview any file before you download it',
]

export function ArticlesAndTemplates() {
  return (
    <section className="border-b border-slate-200 bg-editorial-surface py-12 sm:py-16">
      <Container size="full">
        <div className="grid grid-cols-1 overflow-hidden border border-slate-200 bg-white lg:grid-cols-12">
          {/* Visual panel */}
          <div className="relative min-h-72 lg:col-span-5 lg:min-h-full">
            <Image
              src="/images/report-tablet.webp"
              alt="Tablet displaying a supply chain report"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-editorial-navy/90 via-editorial-navy/40 to-transparent" aria-hidden="true" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-editorial-sky-border">
                Read. Download. Apply.
              </p>
              <p className="text-2xl font-semibold leading-snug tracking-tight text-white">
                Knowledge and the tools to act on it, in one place.
              </p>
            </div>
          </div>

          {/* Content panel */}
          <div className="flex flex-col p-6 sm:p-8 lg:col-span-7 lg:p-10">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-sky">
              Articles & Templates
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
              Insight You Can Read, Tools You Can Use
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
              Supply Intelligence pairs expert articles with a growing library of practical templates, so every idea has a ready-made way to put it to work.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="flex flex-col border border-slate-200 bg-editorial-card p-5">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center bg-editorial-sky-surface text-brand-sky">
                    <Newspaper className="size-5" strokeWidth={1.8} />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-950">Articles</h3>
                </div>
                <ul className="mb-6 space-y-2.5">
                  {articleHighlights.map((item) => (
                    <li key={item} className="flex gap-2 text-sm leading-snug text-slate-600">
                      <FileText className="mt-0.5 size-3.5 shrink-0 text-brand-sky" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/articles"
                  className="group mt-auto inline-flex items-center gap-1 border-t border-slate-200 pt-4 text-sm font-semibold text-brand-sky hover:text-slate-950"
                >
                  <span>Read Articles</span>
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>

              <div className="flex flex-col border border-slate-200 bg-editorial-card p-5">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center bg-brand-sky text-white">
                    <FileSpreadsheet className="size-5" strokeWidth={1.8} />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-950">Templates</h3>
                </div>
                <ul className="mb-6 space-y-2.5">
                  {templateHighlights.map((item) => (
                    <li key={item} className="flex gap-2 text-sm leading-snug text-slate-600">
                      <FileSpreadsheet className="mt-0.5 size-3.5 shrink-0 text-brand-sky" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/artifacts"
                  className="group mt-auto inline-flex items-center gap-1 border-t border-slate-200 pt-4 text-sm font-semibold text-brand-sky hover:text-slate-950"
                >
                  <span>Browse Templates</span>
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
