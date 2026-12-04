import { type Article } from '@/data/articles'
import { ArticleCard } from '@/components/blog/ArticleCard'
import { Reveal } from '@/components/common/Reveal'
import { cn } from '@/lib/utils'

interface ArticleGridProps {
  articles: Article[]
  className?: string
  priorityFirst?: boolean
}

export function ArticleGrid({
  articles,
  className,
  priorityFirst = false,
}: ArticleGridProps) {
  if (articles.length === 0) {
    return (
      <div className="border border-slate-200 bg-editorial-card p-12 text-center">
        <p className="text-xl font-semibold text-slate-950">
          No articles found matching this selection.
        </p>
        <p className="mt-2 text-sm text-slate-600">
          Try selecting another topic or clearing search filters.
        </p>
      </div>
    )
  }

  // Each card reveals independently so cards added later (e.g. via "Load More")
  // animate in on their own instead of staying hidden under an already-played parent animation.
  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3',
        className
      )}
    >
      {articles.map((article, index) => (
        <Reveal
          key={article.slug}
          className="grid"
          delay={(index % 3) * 0.12}
          duration={0.9}
          distance={24}
          amount={0.05}
        >
          <ArticleCard
            article={article}
            priorityImage={priorityFirst && index === 0}
          />
        </Reveal>
      ))}
    </div>
  )
}
