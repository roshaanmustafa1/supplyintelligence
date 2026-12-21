import test from 'node:test'
import assert from 'node:assert/strict'
import { getArtifactFamilySlug } from '../lib/artifact-content'
import {
  filterFamilyGroups,
  getArtifactRedirectTarget,
  groupResourcesByFamily,
  groupSitemapRowsByFamily,
  stripFormatDescriptionClause,
  stripFormatTitleSuffix,
} from '../lib/artifact-families'
import type { PublicResourceDTO } from '../lib/services/resource.service'
import nextConfig from '../next.config'

// Every per-format artifact slug published before consolidation
// (staging sitemap, Dec 21, 2026): 44 URLs across 16 families.
const LEGACY_FORMAT_SLUGS = [
  'procurement-spend-savings-report-blank-docx',
  'procurement-spend-savings-report-blank-pdf',
  'procurement-spend-savings-report-blank-xlsx',
  'logistics-trip-delivery-tracker-blank-pdf',
  'logistics-trip-delivery-tracker-blank-docx',
  'logistics-trip-delivery-tracker-blank-xlsx',
  'material-expediting-customs-report-blank-xlsx',
  'material-expediting-customs-report-blank-docx',
  'material-expediting-customs-report-blank-pdf',
  'supplier-performance-kpi-scorecard-blank-pdf',
  'supplier-performance-kpi-scorecard-blank-docx',
  'supplier-performance-kpi-scorecard-blank-xlsx',
  'supply-chain-master-kpi-scorecard-xlsx',
  'supply-chain-risk-control-suite-xlsx',
  'non-conformance-report-ncr-scar-blank-pdf',
  'non-conformance-report-ncr-scar-blank-docx',
  'non-conformance-report-ncr-scar-blank-xlsx',
  'vendor-onboarding-pqq-blank-pdf',
  'vendor-onboarding-pqq-blank-docx',
  'vendor-onboarding-pqq-blank-xlsx',
  'service-entry-sheet-ses-blank-pdf',
  'service-entry-sheet-ses-blank-docx',
  'service-entry-sheet-ses-blank-xlsx',
  'warehouse-picking-list-blank-pdf',
  'warehouse-picking-list-blank-docx',
  'warehouse-picking-list-blank-xlsx',
  'goods-receipt-note-grn-blank-pdf',
  'goods-receipt-note-grn-blank-docx',
  'goods-receipt-note-grn-blank-xlsx',
  'delivery-note-packing-list-blank-pdf',
  'delivery-note-packing-list-blank-docx',
  'delivery-note-packing-list-blank-xlsx',
  'purchase-order-po-blank-pdf',
  'purchase-order-po-blank-docx',
  'purchase-order-po-blank-xlsx',
  'bid-comparison-statement-cs-blank-pdf',
  'bid-comparison-statement-cs-blank-docx',
  'bid-comparison-statement-cs-blank-xlsx',
  'request-for-quotation-rfq-blank-pdf',
  'request-for-quotation-rfq-blank-docx',
  'request-for-quotation-rfq-blank-xlsx',
  'purchase-requisition-pr-blank-pdf',
  'purchase-requisition-pr-blank-docx',
  'purchase-requisition-pr-blank-xlsx',
]

const FORMAT_FILES: Record<string, { mimeType: string; filename: string }> = {
  xlsx: {
    mimeType:
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    filename: 'template.xlsx',
  },
  docx: {
    mimeType:
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    filename: 'template.docx',
  },
  pdf: { mimeType: 'application/pdf', filename: 'template.pdf' },
}

function makeResource(
  overrides: Partial<PublicResourceDTO> & { slug: string },
): PublicResourceDTO {
  const format = overrides.slug.endsWith('-xlsx')
    ? 'xlsx'
    : overrides.slug.endsWith('-docx')
      ? 'docx'
      : 'pdf'
  const file = FORMAT_FILES[format]
  return {
    id: `id-${overrides.slug}`,
    title: `Template (${format === 'xlsx' ? 'Excel' : format === 'docx' ? 'Word' : 'PDF'})`,
    description: `Template: a practitioner template, available as a ${format === 'xlsx' ? 'Excel' : format === 'docx' ? 'Word' : 'PDF'} file.`,
    resourceType: 'TEMPLATE',
    status: 'PUBLISHED',
    thumbnail: null,
    seoTitle: null,
    seoDescription: null,
    isFeatured: false,
    downloadCount: 0,
    viewCount: 0,
    publishedAt: new Date('2026-11-16T18:32:27Z'),
    createdAt: new Date('2026-11-16T18:32:27Z'),
    updatedAt: new Date('2026-11-16T18:32:27Z'),
    categories: [{ id: 'cat-1', name: 'Procurement', slug: 'procurement' }],
    currentVersion: { version: '1.0.0', changelog: null, publishedAt: null },
    primaryFile: {
      id: `file-${overrides.slug}`,
      originalFilename: file.filename,
      mimeType: file.mimeType,
      fileSize: 1024,
      checksum: 'abc',
    },
    files: [],
    author: null,
    ...overrides,
  }
}

// --- Redirect mapping ------------------------------------------------------

test('consolidation: every legacy format slug maps to one of 16 families', () => {
  assert.equal(LEGACY_FORMAT_SLUGS.length, 44)
  const families = new Set(LEGACY_FORMAT_SLUGS.map(getArtifactFamilySlug))
  assert.equal(families.size, 16)
  for (const slug of LEGACY_FORMAT_SLUGS) {
    assert.equal(
      getArtifactRedirectTarget(slug),
      `/artifacts/${getArtifactFamilySlug(slug)}`,
      `${slug} must redirect to its family page`,
    )
  }
})

test('consolidation: family slugs themselves do not redirect', () => {
  for (const slug of LEGACY_FORMAT_SLUGS) {
    const familySlug = getArtifactFamilySlug(slug)
    assert.equal(getArtifactRedirectTarget(familySlug), null)
  }
})

test('consolidation: next.config answers every legacy slug with a 301 to its family', async () => {
  assert.ok(nextConfig.redirects, 'next.config must define redirects')
  const redirects = await nextConfig.redirects()
  const bySource = new Map(redirects.map((r) => [r.source, r]))
  for (const slug of LEGACY_FORMAT_SLUGS) {
    const entry = bySource.get(`/artifacts/${slug}`)
    assert.ok(entry, `missing redirect for /artifacts/${slug}`)
    assert.equal(entry.destination, `/artifacts/${getArtifactFamilySlug(slug)}`)
    assert.equal(
      'statusCode' in entry ? entry.statusCode : undefined,
      301,
      `/artifacts/${slug} must be a 301`,
    )
  }
})

// --- Family grouping -------------------------------------------------------

test('consolidation: grouping lists every format of a family on one group', () => {
  const resources = [
    makeResource({ slug: 'purchase-order-po-blank-pdf', downloadCount: 2 }),
    makeResource({
      slug: 'purchase-order-po-blank-xlsx',
      downloadCount: 5,
      updatedAt: new Date('2026-12-13T12:00:00Z'),
    }),
    makeResource({ slug: 'purchase-order-po-blank-docx', downloadCount: 3 }),
    makeResource({ slug: 'supply-chain-risk-control-suite-xlsx' }),
  ]
  const groups = groupResourcesByFamily(resources)
  assert.equal(groups.length, 2)

  const po = groups.find((g) => g.familySlug === 'purchase-order-po')
  assert.ok(po)
  assert.deepEqual(po.formats, ['xlsx', 'docx', 'pdf'])
  assert.equal(po.variants.length, 3)
  assert.equal(po.downloadCount, 10)
  assert.equal(po.updatedAt.toISOString(), '2026-12-13T12:00:00.000Z')
  assert.equal(po.title, 'Template')
  assert.equal(po.description, 'Template: a practitioner template.')

  const single = groups.find(
    (g) => g.familySlug === 'supply-chain-risk-control-suite',
  )
  assert.ok(single)
  assert.deepEqual(single.formats, ['xlsx'])
})

test('consolidation: title and description format suffixes are stripped', () => {
  assert.equal(
    stripFormatTitleSuffix('Non-Conformance Report (NCR / SCAR) (PDF)'),
    'Non-Conformance Report (NCR / SCAR)',
  )
  assert.equal(
    stripFormatTitleSuffix('Supply Chain Risk Control Suite (Excel)'),
    'Supply Chain Risk Control Suite',
  )
  assert.equal(stripFormatTitleSuffix('Plain Title'), 'Plain Title')
  assert.equal(
    stripFormatDescriptionClause(
      'Goods Receipt Note (GRN): blank goods receipt note, available as a Word file.',
    ),
    'Goods Receipt Note (GRN): blank goods receipt note.',
  )
  assert.equal(
    stripFormatDescriptionClause('A description without a format clause.'),
    'A description without a format clause.',
  )
  assert.equal(stripFormatDescriptionClause(null), null)
})

test('consolidation: family filters match on any edition of the family', () => {
  const groups = groupResourcesByFamily([
    makeResource({
      slug: 'purchase-order-po-blank-pdf',
      title: 'Purchase Order (PO) (PDF)',
    }),
    makeResource({
      slug: 'supply-chain-risk-control-suite-xlsx',
      title: 'Supply Chain Risk Control Suite (Excel)',
    }),
  ])
  assert.equal(
    filterFamilyGroups(groups, { fileFormat: 'xlsx' }).length,
    1,
    'only the family with an Excel edition matches the Excel filter',
  )
  assert.equal(
    filterFamilyGroups(groups, { fileFormat: 'pdf' }).length,
    1,
  )
  assert.equal(
    filterFamilyGroups(groups, { search: 'risk control' }).length,
    1,
  )
  assert.equal(filterFamilyGroups(groups, { resourceType: 'ARTIFACT' }).length, 0)
  assert.equal(
    filterFamilyGroups(groups, { categorySlug: 'procurement' }).length,
    2,
  )
})

// --- Sitemap ---------------------------------------------------------------

test('consolidation: sitemap rows collapse to 16 family entries with no format URLs', () => {
  const rows = LEGACY_FORMAT_SLUGS.map((slug, index) => ({
    slug,
    updatedAt: new Date(Date.UTC(2026, 11, 13, 12, 0, index)),
  }))
  const entries = groupSitemapRowsByFamily(rows)
  assert.equal(entries.length, 16)
  for (const entry of entries) {
    assert.equal(
      getArtifactRedirectTarget(entry.familySlug),
      null,
      `sitemap entry ${entry.familySlug} must be a family slug, not a format slug`,
    )
  }
  // lastModified is the newest edition update within the family
  const po = entries.find((e) => e.familySlug === 'purchase-order-po')
  assert.ok(po)
  const poRows = rows.filter((r) => r.slug.startsWith('purchase-order-po'))
  assert.equal(
    po.lastModified.getTime(),
    Math.max(...poRows.map((r) => r.updatedAt.getTime())),
  )
})
