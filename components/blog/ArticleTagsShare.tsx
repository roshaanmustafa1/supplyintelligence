'use client'

import Link from 'next/link'

interface ArticleTagsShareProps {
  tags: string[]
  categorySlug: string
}

export function ArticleTagsShare({ tags, categorySlug }: ArticleTagsShareProps) {
  // Ensure we have tags matching the layout
  const displayTags = tags.length > 0 ? tags : ['Legal Warriors', 'Legal Defense Expert', 'Procurement', 'Risk Governance']

  return (
    <div className="mt-8 pt-6 border-t border-slate-200/90 flex items-center">
      {/* Left: Our Tags */}
      <div className="flex items-center gap-2.5 flex-wrap">
        <span className="text-xs sm:text-sm font-bold text-slate-900 tracking-tight">
          Our Tags:
        </span>
        <div className="flex items-center gap-2 flex-wrap">
          {displayTags.map((tag, idx) => {
            const isFeatured = idx === 1 || tag.toLowerCase().includes('defense') || tag.toLowerCase().includes('chain')

            return (
              <Link
                key={tag}
                href={`/articles?topic=${categorySlug}`}
                className={`text-xs px-3 py-1.5 rounded-lg transition-all font-medium ${
                  isFeatured
                    ? 'bg-brand-sky text-white hover:bg-brand-sky-hover shadow-2xs font-semibold'
                    : 'bg-slate-100/90 text-slate-700 hover:bg-slate-200 hover:text-slate-900 border border-slate-200/60'
                }`}
              >
                #{tag}
              </Link>
            )
          })}
        </div>
      </div>

    </div>
  )
}
