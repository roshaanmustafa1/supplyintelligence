import Link from 'next/link'
import { type ArticleAuthor } from '@/data/articles'

interface AuthorBioBoxProps {
  author: ArticleAuthor
}

export function AuthorBioBox({ author }: AuthorBioBoxProps) {
  const authorHref = author.slug ? `/authors/${author.slug}` : undefined

  return (
    <aside
      aria-label={`About ${author.name}`}
      className="my-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-2xs"
    >
      <div className="flex items-start gap-4">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-sky/10 text-brand-sky border border-brand-sky/20 text-base font-bold">
          {author.name?.[0] || 'S'}
        </div>
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-sky">
            About the Author
          </p>
          {authorHref ? (
            <Link
              href={authorHref}
              className="text-base sm:text-lg font-bold text-slate-900 hover:text-brand-sky transition-colors"
            >
              {author.name}
            </Link>
          ) : (
            <p className="text-base sm:text-lg font-bold text-slate-900">{author.name}</p>
          )}
          {author.role && <p className="text-xs sm:text-sm text-slate-500">{author.role}</p>}
          {author.bio && (
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{author.bio}</p>
          )}
          {authorHref && (
            <Link
              href={authorHref}
              className="mt-3 inline-flex text-xs sm:text-sm font-semibold text-brand-sky hover:underline"
            >
              More articles by {author.name}
            </Link>
          )}
        </div>
      </div>
    </aside>
  )
}
