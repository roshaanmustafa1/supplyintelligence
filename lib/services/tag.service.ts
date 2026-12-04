import { prisma } from '@/lib/db'

export async function getTags(options?: { includeCounts?: boolean }) {
  return prisma.tag.findMany({
    orderBy: { name: 'asc' },
    include: options?.includeCounts
      ? {
          _count: {
            select: { articleTags: true },
          },
        }
      : undefined,
  })
}

export async function getTagBySlug(slug: string) {
  return prisma.tag.findUnique({
    where: { slug },
    include: {
      _count: {
        select: { articleTags: true },
      },
    },
  })
}

export async function createTag(name: string, customSlug?: string) {
  const trimmed = name.trim()
  const slug = (customSlug || trimmed).toLowerCase().replace(/[^a-z0-9]+/g, '-')
  // Neon HTTP driver cannot run upsert (implicit transaction): find, then update or create.
  const existing = await prisma.tag.findUnique({ where: { slug } })
  if (existing) return prisma.tag.update({ where: { slug }, data: { name: trimmed } })
  return findOrCreateTag(trimmed, slug)
}

/**
 * Returns the tag with this slug, creating it if missing. Replaces `tag.upsert`,
 * which the Neon HTTP driver cannot run. If a concurrent request creates the same
 * slug first, the unique violation is caught and the existing row is returned.
 */
export async function findOrCreateTag(name: string, slug: string) {
  const existing = await prisma.tag.findUnique({ where: { slug } })
  if (existing) return existing
  try {
    return await prisma.tag.create({ data: { name, slug } })
  } catch (error) {
    const raced = await prisma.tag.findUnique({ where: { slug } })
    if (raced) return raced
    throw error
  }
}

export async function deleteTag(id: string) {
  return prisma.tag.delete({
    where: { id },
  })
}

export async function updateTag(id: string, name: string, customSlug?: string) {
  const trimmed = name.trim()
  const slug = (customSlug || trimmed).toLowerCase().replace(/[^a-z0-9]+/g, '-')
  return prisma.tag.update({
    where: { id },
    data: { name: trimmed, slug },
  })
}
