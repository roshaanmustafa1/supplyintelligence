import { MetadataRoute } from 'next'
import { prisma } from '@/lib/db'
import { listAuthorsWithPublishedArticles } from '@/lib/authors'
import { groupSitemapRowsByFamily } from '@/lib/artifact-families'

export const dynamic = 'force-dynamic'

type SitemapRow = { slug: string; updatedAt: Date }

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://supplyintelligence.org'

  const [articles, resources, authors] = await Promise.all([
    prisma.article.findMany({
      where: { status: 'PUBLISHED' },
      select: { slug: true, updatedAt: true },
      orderBy: { updatedAt: 'desc' },
    }),
    prisma.resource.findMany({
      where: { status: 'PUBLISHED' },
      select: { slug: true, updatedAt: true },
      orderBy: { updatedAt: 'desc' },
    }),
    listAuthorsWithPublishedArticles(),
  ])

  const articleEntries: MetadataRoute.Sitemap = articles.map((article: SitemapRow) => ({
    url: `${baseUrl}/articles/${article.slug}`,
    lastModified: article.updatedAt,
    changeFrequency: 'weekly',
    priority: 0.8,
  }))

  // One sitemap entry per template family; the old per-format URLs
  // permanently redirect to the family page and stay out of the sitemap.
  const resourceEntries: MetadataRoute.Sitemap = groupSitemapRowsByFamily(
    resources,
  ).map((family) => ({
    url: `${baseUrl}/artifacts/${family.familySlug}`,
    lastModified: family.lastModified,
    changeFrequency: 'weekly',
    priority: 0.7,
  }))

  const latestArticle = articles[0]?.updatedAt
  const latestResource = resources[0]?.updatedAt
  const latestContent =
    latestArticle && latestResource
      ? new Date(Math.max(latestArticle.getTime(), latestResource.getTime()))
      : latestArticle || latestResource

  return [
    {
      url: baseUrl,
      lastModified: latestContent,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/articles`,
      lastModified: latestArticle,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/artifacts`,
      lastModified: latestResource,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/editorial-policy`,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: `${baseUrl}/terms`,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: `${baseUrl}/cookie-policy`,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: `${baseUrl}/disclaimer`,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    ...authors.map((author) => ({
      url: `${baseUrl}/authors/${author.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    ...articleEntries,
    ...resourceEntries,
  ]
}
