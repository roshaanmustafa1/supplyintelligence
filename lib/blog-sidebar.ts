import { cache } from 'react'
import { prisma } from '@/lib/db'

export interface BlogSidebarCategory {
  name: string
  slug: string
  count: number
}

export interface BlogSidebarTag {
  name: string
  slug: string
  count: number
}

export interface BlogSidebarData {
  categories: BlogSidebarCategory[]
  tags: BlogSidebarTag[]
}

interface CategoryRecord {
  id: string
  name: string
  slug: string
  sortOrder?: number
}

interface PublishedArticleCategories {
  categoryId: string | null
  categoryLinks: Array<{ categoryId: string }>
}

/**
 * Count distinct published articles per category. An article counts once per
 * category even when it is assigned both as the primary category and through
 * the article_categories link table. Categories with no published articles
 * are dropped so the sidebar never shows empty placeholders.
 */
export function countPublishedCategories(
  categories: CategoryRecord[],
  publishedArticles: PublishedArticleCategories[]
): BlogSidebarCategory[] {
  const counts = new Map<string, number>()

  for (const article of publishedArticles) {
    const categoryIds = new Set<string>()
    if (article.categoryId) categoryIds.add(article.categoryId)
    for (const link of article.categoryLinks) categoryIds.add(link.categoryId)

    for (const categoryId of categoryIds) {
      counts.set(categoryId, (counts.get(categoryId) ?? 0) + 1)
    }
  }

  return categories
    .map((category) => ({
      name: category.name,
      slug: category.slug,
      count: counts.get(category.id) ?? 0,
      sortOrder: category.sortOrder ?? 0,
    }))
    .filter((category) => category.count > 0)
    .sort(
      (a, b) =>
        b.count - a.count ||
        a.sortOrder - b.sortOrder ||
        a.name.localeCompare(b.name)
    )
    .map(({ name, slug, count }) => ({ name, slug, count }))
}

/**
 * Rank tags by how many published articles use them. Tags with no published
 * articles are dropped; ties break alphabetically for a stable order.
 */
export function rankPopularTags(
  tags: BlogSidebarTag[],
  limit: number = 12
): BlogSidebarTag[] {
  return tags
    .filter((tag) => tag.count > 0)
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
    .slice(0, limit)
}

/**
 * Sidebar data for public article pages: real dashboard categories and tags,
 * counted from published articles only. Nothing here is hardcoded, so a
 * category or tag appears in the sidebar as soon as a published article
 * uses it, and disappears when none does.
 */
export const getBlogSidebarData = cache(
  async (tagLimit: number = 12): Promise<BlogSidebarData> => {
    const [categories, publishedArticles, tags] = await Promise.all([
      prisma.category.findMany({
        where: { isActive: true },
        select: { id: true, name: true, slug: true, sortOrder: true },
      }),
      prisma.article.findMany({
        where: { status: 'PUBLISHED' },
        select: {
          categoryId: true,
          categoryLinks: { select: { categoryId: true } },
        },
      }),
      prisma.tag.findMany({
        select: {
          name: true,
          slug: true,
          _count: {
            select: {
              articleTags: { where: { article: { status: 'PUBLISHED' } } },
            },
          },
        },
      }),
    ])

    return {
      categories: countPublishedCategories(categories, publishedArticles),
      tags: rankPopularTags(
        tags.map((tag) => ({
          name: tag.name,
          slug: tag.slug,
          count: tag._count.articleTags,
        })),
        tagLimit
      ),
    }
  }
)
