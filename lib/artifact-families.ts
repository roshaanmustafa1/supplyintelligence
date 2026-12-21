import { getArtifactFamilySlug } from '@/lib/artifact-content'
import {
  getFileFormatInfo,
  type FileFormatKey,
  type FileFormatMetadata,
} from '@/lib/resource-utils'
import type { PublicResourceDTO } from '@/lib/services/resource.service'

/**
 * Template-family consolidation helpers.
 *
 * Every published artifact resource is one format edition (PDF, Word or
 * Excel) of a template family. Public pages are organized by family: one
 * page per family with a download for each available format, while the old
 * per-format URLs redirect to the family page. These helpers group the
 * per-format resources into families and derive the family-level title,
 * description and totals from the existing per-format data — no new copy
 * is invented, format suffixes are only stripped.
 */

export interface ArtifactFamilyVariant {
  resource: PublicResourceDTO
  formatKey: FileFormatKey
  formatInfo: FileFormatMetadata
}

export interface ArtifactFamilyGroup {
  familySlug: string
  /** Family title with the per-format suffix (e.g. "(Excel)") removed. */
  title: string
  /** Family description with the per-format availability clause removed. */
  description: string | null
  /** Preferred variant (Excel, then Word, then PDF) for shared fields. */
  representative: PublicResourceDTO
  variants: ArtifactFamilyVariant[]
  formats: FileFormatKey[]
  categories: PublicResourceDTO['categories']
  resourceType: string
  isFeatured: boolean
  /** Sum of downloads across every format edition. */
  downloadCount: number
  /** Most recent update across every format edition. */
  updatedAt: Date
  thumbnail: string | null
  author: PublicResourceDTO['author']
}

const FORMAT_ORDER: FileFormatKey[] = ['xlsx', 'docx', 'pdf', 'other']

const TITLE_FORMAT_SUFFIX = /\s*\((?:Excel|Word|PDF|XLSX|DOCX)\)\s*$/i
const DESCRIPTION_FORMAT_CLAUSE =
  /,?\s*available as an? (?:Excel|Word|PDF) file\.?$/i

export function stripFormatTitleSuffix(title: string): string {
  return title.replace(TITLE_FORMAT_SUFFIX, '').trim()
}

export function stripFormatDescriptionClause(
  description: string | null,
): string | null {
  if (!description) return null
  const stripped = description.replace(DESCRIPTION_FORMAT_CLAUSE, '').trim()
  if (stripped === description.trim()) return description
  return /[.!?]$/.test(stripped) ? stripped : `${stripped}.`
}

/**
 * Returns the family-page path an old per-format slug must permanently
 * redirect to, or null when the slug already is a family slug.
 */
export function getArtifactRedirectTarget(slug: string): string | null {
  const familySlug = getArtifactFamilySlug(slug)
  return familySlug === slug ? null : `/artifacts/${familySlug}`
}

function variantOf(resource: PublicResourceDTO): ArtifactFamilyVariant {
  const formatInfo = getFileFormatInfo(
    resource.primaryFile?.mimeType,
    resource.primaryFile?.originalFilename,
  )
  return { resource, formatKey: formatInfo.key, formatInfo }
}

function buildGroup(
  familySlug: string,
  resources: PublicResourceDTO[],
): ArtifactFamilyGroup {
  const variants = resources
    .map(variantOf)
    .sort(
      (a, b) =>
        FORMAT_ORDER.indexOf(a.formatKey) - FORMAT_ORDER.indexOf(b.formatKey),
    )
  const representative = variants[0].resource

  const categories = [
    ...new Map(
      resources.flatMap((r) => r.categories).map((c) => [c.id, c]),
    ).values(),
  ]

  return {
    familySlug,
    title: stripFormatTitleSuffix(representative.title),
    description: stripFormatDescriptionClause(representative.description),
    representative,
    variants,
    formats: variants.map((v) => v.formatKey),
    categories,
    resourceType: representative.resourceType,
    isFeatured: resources.some((r) => r.isFeatured),
    downloadCount: resources.reduce((sum, r) => sum + r.downloadCount, 0),
    updatedAt: new Date(
      Math.max(...resources.map((r) => new Date(r.updatedAt).getTime())),
    ),
    thumbnail:
      representative.thumbnail ??
      resources.find((r) => r.thumbnail)?.thumbnail ??
      null,
    author: representative.author,
  }
}

/**
 * Groups published resources into template families, newest family first
 * (by the most recent update among its format editions).
 */
export function groupResourcesByFamily(
  resources: PublicResourceDTO[],
): ArtifactFamilyGroup[] {
  const byFamily = new Map<string, PublicResourceDTO[]>()
  for (const resource of resources) {
    const familySlug = getArtifactFamilySlug(resource.slug)
    const group = byFamily.get(familySlug)
    if (group) {
      group.push(resource)
    } else {
      byFamily.set(familySlug, [resource])
    }
  }

  return [...byFamily.entries()]
    .map(([familySlug, members]) => buildGroup(familySlug, members))
    .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
}

export function findFamilyGroup(
  groups: ArtifactFamilyGroup[],
  familySlug: string,
): ArtifactFamilyGroup | undefined {
  return groups.find((group) => group.familySlug === familySlug)
}

export interface ArtifactFamilyFilter {
  search?: string
  resourceType?: string
  fileFormat?: FileFormatKey
  categorySlug?: string
}

export function filterFamilyGroups(
  groups: ArtifactFamilyGroup[],
  filter: ArtifactFamilyFilter,
): ArtifactFamilyGroup[] {
  const query = filter.search?.trim().toLowerCase()
  return groups.filter((group) => {
    if (
      filter.resourceType &&
      !group.variants.some((v) => v.resource.resourceType === filter.resourceType)
    ) {
      return false
    }
    if (filter.fileFormat && !group.formats.includes(filter.fileFormat)) {
      return false
    }
    if (
      filter.categorySlug &&
      !group.categories.some((c) => c.slug === filter.categorySlug)
    ) {
      return false
    }
    if (query) {
      const haystack = [
        group.title,
        group.description ?? '',
        group.familySlug,
        ...group.variants.map((v) => v.resource.title),
        ...group.variants.map((v) => v.resource.description ?? ''),
      ]
        .join(' ')
        .toLowerCase()
      if (!haystack.includes(query)) return false
    }
    return true
  })
}

/**
 * Collapses per-format sitemap rows into one entry per family, keeping
 * the most recent update time across the family's editions.
 */
export function groupSitemapRowsByFamily(
  rows: { slug: string; updatedAt: Date }[],
): { familySlug: string; lastModified: Date }[] {
  const byFamily = new Map<string, Date>()
  for (const row of rows) {
    const familySlug = getArtifactFamilySlug(row.slug)
    const existing = byFamily.get(familySlug)
    if (!existing || row.updatedAt.getTime() > existing.getTime()) {
      byFamily.set(familySlug, row.updatedAt)
    }
  }
  return [...byFamily.entries()]
    .map(([familySlug, lastModified]) => ({ familySlug, lastModified }))
    .sort((a, b) => b.lastModified.getTime() - a.lastModified.getTime())
}
