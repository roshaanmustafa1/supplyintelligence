import importedArticles from './linkedin-articles.json'

export interface ArticleAuthor {
  name: string
  role: string
  bio: string
  avatar?: string
  /** URL slug for the public author page (/authors/[slug]), when known. */
  slug?: string
}

export interface ArticleSection {
  heading?: string
  content: string[]
  list?: string[]
  quote?: {
    text: string
    attribution: string
  }
  callout?: {
    title: string
    body: string
  }
}

export interface ArticleTagLink {
  name: string
  slug: string
}

export interface Article {
  bodyHtml?: string
  slug: string
  title: string
  excerpt: string
  category: string
  categorySlug: string
  /** Every category slug assigned to the article (primary + linked). */
  categorySlugs?: string[]
  date: string
  isoDate: string
  readingTime: string
  image: string
  imageAlt: string
  featured: boolean
  seoTitle: string
  seoDescription: string
  author: ArticleAuthor
  keyTakeaways: string[]
  sections: ArticleSection[]
  tags: string[]
  /** Tags with their dashboard slugs, for linking to filtered article lists. */
  tagLinks?: ArticleTagLink[]
}

export type SearchArticle = Pick<Article, 'slug' | 'title' | 'excerpt' | 'category' | 'readingTime' | 'tags'>

const categoryNames: Record<string, string> = {
  'risk-management': 'Risk Management',
  'supply-chain-analytics': 'Supply Chain Analytics',
  'supply-chain-management': 'Supply Chain Management',
  procurement: 'Procurement',
  'ai-digital-transformation': 'Artificial Intelligence',
}

export const articles: Article[] = importedArticles.map((article, index) => ({
  slug: article.slug,
  title: article.title,
  excerpt: article.excerpt,
  category: categoryNames[article.categorySlug].toUpperCase(),
  categorySlug: article.categorySlug,
  date: new Date(article.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }),
  isoDate: article.publishedAt.split('T')[0],
  readingTime: `${article.readingTimeMinutes} min read`,
  image: article.image,
  imageAlt: article.imageAlt,
  featured: index === 0,
  seoTitle: `${article.title} | Supply Intelligence`,
  seoDescription: article.excerpt,
  author: {
    name: article.authorName,
    // No invented role, bio, or borrowed avatar: real author profiles
    // come from the database (see lib/services/article.service.ts).
    role: '',
    bio: 'Contributor to Supply Intelligence.',
    avatar: undefined,
  },
  bodyHtml: article.bodyHtml,
  keyTakeaways: [],
  sections: [],
  tags: article.tags,
}))
