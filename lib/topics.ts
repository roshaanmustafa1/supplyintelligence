import { topics, type Topic } from '@/data/topics'
import { cache } from 'react'
import { prisma } from '@/lib/db'
import { countPublishedCategories } from '@/lib/blog-sidebar'

export type { Topic }

export const getAllTopics = cache(async (): Promise<Topic[]> => {
  const [categories, publishedArticles] = await Promise.all([
    prisma.category.findMany({
      where: { isActive: true },
      orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
    }),
    prisma.article.findMany({
      where: { status: 'PUBLISHED' },
      select: {
        categoryId: true,
        categoryLinks: { select: { categoryId: true } },
      },
    }),
  ])

  // Count every published article assigned to a category (primary or
  // linked), matching the sidebar counts and the articles-page filter.
  const publishedCounts = new Map(
    countPublishedCategories(categories, publishedArticles).map((category) => [
      category.slug,
      category.count,
    ])
  )

  return categories.map((category) => {
    const presentation = topics.find((topic) => topic.slug === category.slug)
    return {
      id: category.id,
      slug: category.slug,
      name: category.name,
      shortName: presentation?.shortName || category.name,
      description: category.description || '',
      iconName: presentation?.iconName || 'Network',
      articleCount: publishedCounts.get(category.slug) ?? 0,
    }
  })
})

export function getTopicBySlug(slug: string): Promise<Topic | undefined> {
  return getAllTopics().then((categories) => categories.find((topic) => topic.slug === slug))
}

export function getTopicById(id: string): Promise<Topic | undefined> {
  return getAllTopics().then((categories) => categories.find((topic) => topic.id === id))
}
