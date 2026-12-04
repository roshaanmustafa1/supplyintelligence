import Link from 'next/link'
import { ArrowRight, Cpu, Network, Package, ShieldCheck } from 'lucide-react'
import { Container } from '@/components/common/Container'

interface FocusArea {
  id: string
  title: string
  description: string
  points: string[]
  icon: typeof Network
}

const focusAreas: FocusArea[] = [
  {
    id: 'procurement',
    title: 'Procurement Strategy',
    description:
      'Category strategy, sourcing maturity, contract governance, and working capital decisions explained for practitioners.',
    points: ['Strategic sourcing', 'Contract lifecycle', 'Supplier negotiation'],
    icon: Package,
  },
  {
    id: 'resilience',
    title: 'Supply Chain Resilience',
    description:
      'Practical ways to find hidden supplier risk, map chokepoints, and build buffers before a disruption hits.',
    points: ['Multi-tier visibility', 'Disruption scenarios', 'Contingency planning'],
    icon: ShieldCheck,
  },
  {
    id: 'logistics',
    title: 'Logistics & Infrastructure',
    description:
      'Freight corridors, multimodal networks, and capital project delivery viewed through an operational lens.',
    points: ['Freight corridors', 'Port and rail nodes', 'Project delivery'],
    icon: Network,
  },
  {
    id: 'ai',
    title: 'AI & Digital Supply Chains',
    description:
      'Where automation and AI actually help procurement and planning teams, and the data hygiene they depend on.',
    points: ['Procurement analytics', 'Process automation', 'Data governance'],
    icon: Cpu,
  },
]

export function FocusAreas() {
  return (
    <section className="border-b border-slate-200 bg-white py-12 sm:py-16">
      <Container size="full">
        <div className="mb-8 flex flex-col gap-4 border-b border-slate-200 pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-sky">
              Explore by Focus Area
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
              Where Supply Intelligence Goes Deep
            </h2>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-600">
              Four coverage areas that shape how modern supply chains are sourced, protected, moved, and automated.
            </p>
          </div>

          <Link
            href="/articles"
            className="group inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-sky hover:text-slate-950"
          >
            <span>Browse All Articles</span>
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {focusAreas.map((area) => {
            const Icon = area.icon

            return (
              <div
                key={area.id}
                className="flex flex-col border border-slate-200 border-t-2 border-t-brand-sky bg-editorial-card p-6"
              >
                <div className="mb-5 flex size-11 items-center justify-center bg-editorial-sky-surface text-brand-sky">
                  <Icon className="size-5" strokeWidth={1.8} />
                </div>
                <h3 className="mb-2 text-lg font-semibold leading-snug text-slate-950">
                  {area.title}
                </h3>
                <p className="mb-5 text-sm leading-relaxed text-slate-600">{area.description}</p>
                <ul className="mt-auto space-y-1.5 border-t border-slate-200 pt-4">
                  {area.points.map((point) => (
                    <li key={point} className="flex items-center gap-2 text-xs text-slate-600">
                      <span className="size-1.5 shrink-0 bg-brand-sky" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
