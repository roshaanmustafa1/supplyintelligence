'use client'

import Link from 'next/link'
import { type ArticleTagLink } from '@/data/articles'

interface ArticleTagsShareProps {
  tags: string[]
  tagLinks?: ArticleTagLink[]
}

function slugifyTagName(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function ArticleTagsShare({ tags, tagLinks }: ArticleTagsShareProps) {
  // Only real tags assigned to this article. Articles without tags show no
  // tag row at all instead of placeholder labels.
  const displayTags: ArticleTagLink[] =
    tagLinks && tagLinks.length > 0
      ? tagLinks
      : tags.map((name) => ({ name, slug: slugifyTagName(name) }))

  if (displayTags.length === 0) return null

  return (
    <div className="mt-8 pt-6 border-t border-slate-200/90 flex items-center">
      {/* Left: Our Tags */}
      <div className="flex items-center gap-2.5 flex-wrap">
        <span className="text-xs sm:text-sm font-bold text-slate-900 tracking-tight">
          Our Tags:
        </span>
        <div className="flex items-center gap-2 flex-wrap">
          {displayTags.map((tag) => (
            <Link
              key={tag.slug}
              href={`/articles?tag=${tag.slug}`}
              className="text-xs px-3 py-1.5 rounded-lg transition-all font-medium bg-slate-100/90 text-slate-700 hover:bg-brand-sky hover:text-white border border-slate-200/60"
            >
              #{tag.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
