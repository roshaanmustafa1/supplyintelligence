import { prisma } from '@/lib/db'

export function slugifyAuthorName(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export interface PublicAuthor {
  id: string
  name: string
  slug: string
  bio: string | null
  jobTitle: string | null
  avatar: string | null
  articleCount: number
}

const authorSelect = {
  id: true,
  name: true,
  bio: true,
  jobTitle: true,
  slug: true,
  avatar: true,
  _count: { select: { articles: { where: { status: 'PUBLISHED' } } } },
} as const

type AuthorRow = {
  id: string
  name: string | null
  bio: string | null
  jobTitle: string | null
  slug: string | null
  avatar: string | null
  _count: { articles: number }
}

function toPublicAuthor(row: AuthorRow): PublicAuthor | null {
  if (!row.name) return null
  return {
    id: row.id,
    name: row.name,
    // Prefer the stable slug set in the dashboard; fall back to a
    // name-derived slug only until one is set.
    slug: row.slug || slugifyAuthorName(row.name),
    bio: row.bio,
    jobTitle: row.jobTitle,
    avatar: row.avatar,
    articleCount: row._count.articles,
  }
}

/** Authors who have at least one published article. */
export async function listAuthorsWithPublishedArticles(): Promise<PublicAuthor[]> {
  const rows = await prisma.user.findMany({
    where: { articles: { some: { status: 'PUBLISHED' } } },
    select: authorSelect,
  })

  return rows
    .map(toPublicAuthor)
    .filter((author): author is PublicAuthor => author !== null && author.articleCount > 0)
}

export async function getAuthorBySlug(slug: string): Promise<PublicAuthor | null> {
  const authors = await listAuthorsWithPublishedArticles()
  return authors.find((author) => author.slug === slug) ?? null
}
