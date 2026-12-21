import Image from 'next/image'
import Link from 'next/link'
import { Calendar, Tag } from 'lucide-react'
import { type ArticleAuthor } from '@/data/articles'

interface ArticleMetaBarProps {
  author: ArticleAuthor
  date: string
  category: string
  categorySlug: string
}

export function ArticleMetaBar({
  author,
  date,
  category,
  categorySlug,
}: ArticleMetaBarProps) {
  const initials = author.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')

  return (
    <div className="flex flex-wrap items-center gap-y-2.5 gap-x-4 sm:gap-x-6 text-xs sm:text-[13px] text-slate-500 font-medium py-3 border-b border-slate-200/80">
      {/* Author Avatar & Name */}
      <div className="flex items-center gap-2 text-slate-900 font-semibold">
        {author.avatar ? (
          <div className="relative size-7 rounded-full overflow-hidden bg-slate-100 ring-1 ring-slate-200 shrink-0">
            <Image
              src={author.avatar}
              alt={author.name}
              fill
              sizes="28px"
              className="object-cover"
            />
          </div>
        ) : (
          <div
            aria-hidden="true"
            className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-sky/10 ring-1 ring-slate-200 text-[10px] font-bold text-brand-sky"
          >
            {initials}
          </div>
        )}
        {author.slug ? (
          <Link href={`/authors/${author.slug}`} className="hover:text-brand-sky transition-colors">
            {author.name}
          </Link>
        ) : (
          <span className="hover:text-brand-sky transition-colors">{author.name}</span>
        )}
      </div>

      <span className="text-slate-300 hidden sm:inline" aria-hidden="true">
        |
      </span>

      {/* Date */}
      <div className="flex items-center gap-1.5 text-slate-600">
        <Calendar className="size-3.5 text-slate-400" />
        <time dateTime={date}>{date}</time>
      </div>

      <span className="text-slate-300 hidden sm:inline" aria-hidden="true">
        |
      </span>

      {/* Category / Topic */}
      <Link
        href={`/articles?topic=${categorySlug}`}
        className="flex items-center gap-1.5 text-slate-600 hover:text-brand-sky transition-colors"
      >
        <Tag className="size-3.5 text-brand-sky" />
        <span>{category}</span>
      </Link>

    </div>
  )
}
