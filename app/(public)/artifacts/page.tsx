import type { Metadata } from 'next'
import { prisma } from '@/lib/db'
import { listPublicResources } from '@/lib/services/resource.service'
import {
  filterFamilyGroups,
  groupResourcesByFamily,
} from '@/lib/artifact-families'
import type { FileFormatKey } from '@/lib/resource-utils'
import { Reveal } from '@/components/common/Reveal'
import { Container } from '@/components/common/Container'
import { PageHeroBanner } from '@/components/common/PageHeroBanner'
import { ArtifactsFilter } from '@/components/artifacts/ArtifactsFilter'
import { NewsletterSection } from '@/components/home/NewsletterSection'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  alternates: { canonical: '/artifacts' },
  title: 'Artifacts & Templates',
  description:
    'Practical supply chain resources designed to simplify procurement, supplier evaluation, inventory management, and operational decision-making.',
  openGraph: {
    title: 'Artifacts & Templates | Supply Intelligence',
    description:
      'Practical supply chain resources designed to simplify procurement, supplier evaluation, inventory management, and operational decision-making.',
    url: 'https://supplyintelligence.org/artifacts',
  },
}

interface ArtifactsPageProps {
  searchParams: Promise<{
    q?: string
    type?: string
    format?: string
    category?: string
    page?: string
  }>
}

const FAMILIES_PER_PAGE = 12

export default async function ArtifactsPage({ searchParams }: ArtifactsPageProps) {
  const params = await searchParams
  const page = parseInt(params.page || '1', 10)
  const query = params.q || ''
  const typeParam = params.type && params.type !== 'ALL' ? params.type : undefined
  const formatParam =
    params.format && params.format !== 'ALL'
      ? (params.format as FileFormatKey)
      : undefined
  const categorySlug = params.category && params.category !== 'ALL' ? params.category : undefined

  // Fetch every published resource and active categories concurrently.
  // Resources are grouped into template families below, so filtering and
  // pagination operate on families (one card per template), not on the
  // individual PDF/Word/Excel editions.
  const [resourcesResult, categories] = await Promise.all([
    listPublicResources({
      limit: 200,
      sort: 'newest',
    }),
    prisma.resourceCategory.findMany({
      orderBy: [{ displayOrder: 'asc' }, { name: 'asc' }],
      select: { id: true, name: true, slug: true },
    }),
  ])

  const families = filterFamilyGroups(
    groupResourcesByFamily(resourcesResult.data),
    {
      search: query || undefined,
      resourceType: typeParam,
      fileFormat: formatParam,
      categorySlug,
    },
  )
  const total = families.length
  const totalPages = Math.max(1, Math.ceil(total / FAMILIES_PER_PAGE))
  const currentPage = Math.min(
    Math.max(1, isNaN(page) ? 1 : page),
    totalPages,
  )
  const pageFamilies = families.slice(
    (currentPage - 1) * FAMILIES_PER_PAGE,
    currentPage * FAMILIES_PER_PAGE,
  )

  return (
    <main id="main-content" className="bg-slate-50 min-h-screen">
      {/* Editorial Hero Banner */}
      <PageHeroBanner
        eyebrow="Practitioner Resource Library"
        title="Artifacts & Templates"
        description="Practical supply chain resources designed to simplify procurement, supplier evaluation, inventory management, and operational decision-making."
        breadcrumbs={[{ label: 'Artifacts & Templates' }]}
      />

      {/* Main Resource Filter & Grid Section */}
      <section className="py-10 sm:py-14 border-b border-slate-200">
        <Container size="full">
          <Reveal amount={0.05}>
          <ArtifactsFilter
            initialFamilies={pageFamilies}
            categories={categories}
            total={total}
            currentPage={currentPage}
            totalPages={totalPages}
            initialQuery={query}
            initialType={params.type || 'ALL'}
            initialFormat={params.format || 'ALL'}
            initialCategory={params.category || 'ALL'}
          />
          </Reveal>
        </Container>
      </section>

      {/* Executive Newsletter Section */}
      <NewsletterSection />
    </main>
  )
}

