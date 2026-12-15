'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArticleImage } from '@/components/blog/ArticleImage'
import Link from 'next/link'
import {
  Search,
  ChevronRight,
  Calendar,
} from 'lucide-react'
import { type Article } from '@/data/articles'

export interface BlogSidebarCategoryItem {
  name: string
  slug: string
  count: number
}

export interface BlogSidebarTagItem {
  name: string
  slug: string
  count: number
}

interface BlogSidebarProps {
  currentCategorySlug?: string
  recentArticles: Article[]
  /** Real categories with published articles, counted on the server. */
  categories: BlogSidebarCategoryItem[]
  /** Real tags used on published articles, ranked by article count. */
  tags: BlogSidebarTagItem[]
}

export function BlogSidebar({
  currentCategorySlug,
  recentArticles,
  categories,
  tags,
}: BlogSidebarProps) {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const query = searchQuery.trim()
    router.push(query ? `/articles?q=${encodeURIComponent(query)}` : '/articles')
  }

  return (
    <aside className="space-y-6 sm:space-y-7" aria-label="Blog Sidebar">
      {/* 1. Search Widget */}
      <div className="rounded-2xl bg-slate-50/80 border border-slate-200/80 p-5 sm:p-6 shadow-2xs">
        <h3 className="font-bold text-base sm:text-lg text-slate-900 tracking-tight pb-3 mb-4 border-b border-slate-200/70">
          Search
        </h3>

        <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search..."
            className="flex-1 px-4 py-2.5 text-xs sm:text-sm bg-white border border-slate-200/90 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-sky focus:border-transparent transition-all shadow-2xs"
          />
          <button
            type="submit"
            aria-label="Search"
            className="size-10 sm:size-10.5 rounded-xl bg-brand-sky hover:bg-brand-sky-hover text-white flex items-center justify-center transition-colors shadow-2xs shrink-0 cursor-pointer"
          >
            <Search className="size-4" />
          </button>
        </form>
      </div>

      {/* 2. Blog Category Widget — real categories with published articles */}
      {categories.length > 0 && (
        <div className="rounded-2xl bg-slate-50/80 border border-slate-200/80 p-5 sm:p-6 shadow-2xs">
          <h3 className="font-bold text-base sm:text-lg text-slate-900 tracking-tight pb-3 mb-4 border-b border-slate-200/70">
            Blog Category
          </h3>

          <div className="space-y-2.5">
            {categories.map((cat) => {
              const isActive = cat.slug === currentCategorySlug

              return (
                <Link
                  key={cat.slug}
                  href={`/articles?topic=${cat.slug}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full text-xs sm:text-sm px-4 py-3 rounded-xl flex items-center justify-between transition-all shadow-2xs group ${
                    isActive
                      ? 'bg-brand-sky text-white font-semibold hover:bg-brand-sky-hover'
                      : 'bg-white hover:bg-slate-50 text-slate-700 hover:text-brand-sky border border-slate-200/90 hover:border-brand-sky'
                  }`}
                >
                  <span
                    className={
                      isActive
                        ? ''
                        : 'font-medium group-hover:text-brand-sky transition-colors'
                    }
                  >
                    {cat.name}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-slate-100 text-slate-500 group-hover:bg-brand-sky/10 group-hover:text-brand-sky'
                      }`}
                      aria-label={`${cat.count} article${cat.count === 1 ? '' : 's'}`}
                    >
                      {cat.count}
                    </span>
                    <ChevronRight
                      className={`size-4 transition-all ${
                        isActive
                          ? 'text-white/90'
                          : 'text-slate-400 group-hover:text-brand-sky group-hover:translate-x-0.5'
                      }`}
                    />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      )}

      {/* 3. Our Recent Blog Widget */}
      <div className="rounded-2xl bg-slate-50/80 border border-slate-200/80 p-5 sm:p-6 shadow-2xs">
        <h3 className="font-bold text-base sm:text-lg text-slate-900 tracking-tight pb-3 mb-4 border-b border-slate-200/70">
          Our Recent Blog
        </h3>

        <div className="space-y-3.5">
          {recentArticles.slice(0, 4).map((post) => (
            <article key={post.slug} className="flex items-center gap-3.5 group">
              {/* Thumbnail */}
              <div className="relative size-14 sm:size-15 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200/70">
                <ArticleImage
                  src={post.image}
                  alt={post.imageAlt || post.title}
                  fill
                  sizes="60px"
                />
              </div>

              {/* Title & Date */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mb-1">
                  <Calendar className="size-3 text-slate-400 shrink-0" />
                  <span>{post.date}</span>
                </div>
                <h4 className="font-semibold text-xs sm:text-[13px] text-slate-800 group-hover:text-brand-sky transition-colors line-clamp-2 leading-snug">
                  <Link
                    href={`/articles/${post.slug}`}
                    className="focus-visible:outline-none focus-visible:underline"
                  >
                    {post.title}
                  </Link>
                </h4>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* 4. Our Popular Tags Widget — real tags from published articles */}
      {tags.length > 0 && (
        <div className="rounded-2xl bg-slate-50/80 border border-slate-200/80 p-5 sm:p-6 shadow-2xs">
          <h3 className="font-bold text-base sm:text-lg text-slate-900 tracking-tight pb-3 mb-4 border-b border-slate-200/70">
            Our Popular Tags
          </h3>

          <div className="flex flex-wrap gap-2">
            {tags.map((tag, idx) => (
              <Link
                key={tag.slug}
                href={`/articles?tag=${tag.slug}`}
                className={`text-xs px-3 py-1.5 rounded-lg transition-all inline-flex items-center gap-1.5 ${
                  idx === 0
                    ? 'bg-brand-sky text-white hover:bg-brand-sky-hover shadow-2xs font-semibold'
                    : 'bg-white text-slate-700 hover:text-brand-sky hover:border-brand-sky border border-slate-200/90 shadow-2xs font-medium'
                }`}
              >
                #{tag.name}
                <span
                  className={`text-[10px] font-semibold ${
                    idx === 0 ? 'text-white/80' : 'text-slate-400'
                  }`}
                  aria-label={`${tag.count} article${tag.count === 1 ? '' : 's'}`}
                >
                  {tag.count}
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </aside>
  )
}
