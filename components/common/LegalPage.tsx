import { Reveal } from '@/components/common/Reveal'
import { PageHeroBanner } from '@/components/common/PageHeroBanner'

export interface LegalSection {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
}

interface LegalPageProps {
  eyebrow: string
  title: string
  description: string
  breadcrumbLabel: string
  effectiveDate?: string
  intro?: string[]
  sections: LegalSection[]
}

export function LegalPage({
  eyebrow,
  title,
  description,
  breadcrumbLabel,
  effectiveDate,
  intro,
  sections,
}: LegalPageProps) {
  return (
    <main id="main-content" className="bg-editorial-canvas">
      <PageHeroBanner
        eyebrow={eyebrow}
        title={title}
        description={description}
        breadcrumbs={[{ label: breadcrumbLabel }]}
      />

      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-24 py-10 sm:py-14">
        <Reveal>
          <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 lg:p-12 shadow-xs">
            <div className="max-w-3xl">
              {effectiveDate && (
                <p className="text-xs sm:text-sm font-semibold text-slate-500 mb-6">
                  Effective date: {effectiveDate}
                </p>
              )}

              {intro?.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-sm sm:text-base leading-relaxed text-slate-600 mb-4"
                >
                  {paragraph}
                </p>
              ))}

              <div className="space-y-8 mt-4">
                {sections.map((section) => (
                  <section key={section.heading}>
                    <h2 className="text-lg sm:text-xl font-bold tracking-tight text-slate-950 mb-3">
                      {section.heading}
                    </h2>
                    {section.paragraphs?.map((paragraph, index) => (
                      <p
                        key={index}
                        className="text-sm sm:text-base leading-relaxed text-slate-600 mb-3"
                      >
                        {paragraph}
                      </p>
                    ))}
                    {section.bullets && (
                      <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base leading-relaxed text-slate-600">
                        {section.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </main>
  )
}
