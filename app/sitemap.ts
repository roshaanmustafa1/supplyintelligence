import { MetadataRoute } from 'next'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

type SitemapRow = { slug: string; updatedAt: Date }

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://supplyintelligence.org'

  const [articles, resources] = await Promise.all([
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
  ])

  const articleEntries: MetadataRoute.Sitemap = articles.map((article: SitemapRow) => ({
    url: `${baseUrl}/articles/${article.slug}`,
    lastModified: article.updatedAt,
    changeFrequency: 'weekly',
    priority: 0.8,
  }))

  const resourceEntries: MetadataRoute.Sitemap = resources.map((resource: SitemapRow) => ({
    url: `${baseUrl}/artifacts/${resource.slug}`,
    lastModified: resource.updatedAt,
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
    ...articleEntries,
    ...resourceEntries,
  ]
}
