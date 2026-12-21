import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getAuthorBySlug } from '@/lib/authors'
import { getAllArticles } from '@/lib/articles'
import { PageHeroBanner } from '@/components/common/PageHeroBanner'
import { Reveal } from '@/components/common/Reveal'
import { NewsletterSection } from '@/components/home/NewsletterSection'

export const dynamic = 'force-dynamic'

interface AuthorPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: AuthorPageProps): Promise<Metadata> {
  const { slug } = await params
  const author = await getAuthorBySlug(slug)

  if (!author) {
    return {
      title: 'Author Not Found',
      description: 'The requested author could not be found.',
    }
  }

  const description =
    author.bio ||
    `${author.name} contributes supply chain, procurement, and logistics analysis to Supply Intelligence.`

  return {
    title: author.name,
    description,
    alternates: { canonical: `/authors/${author.slug}` },
    openGraph: {
      type: 'profile',
      url: `https://supplyintelligence.org/authors/${author.slug}`,
      title: `${author.name} | Supply Intelligence`,
      description,
    },
  }
}

export default async function AuthorPage({ params }: AuthorPageProps) {
  const { slug } = await params
  const author = await getAuthorBySlug(slug)

  if (!author) {
    notFound()
  }

  const allArticles = await getAllArticles()
  const articles = allArticles.filter((article) => article.author.slug === author.slug)

  return (
    <main id="main-content" className="bg-editorial-canvas">
      <PageHeroBanner
        eyebrow="Author"
        title={author.name}
        description={author.jobTitle || 'Contributor to Supply Intelligence'}
        breadcrumbs={[{ label: 'Authors' }, { label: author.name }]}
      />

      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-24 py-10 sm:py-14 space-y-12">
        <Reveal>
          <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xs">
            <div className="flex flex-col sm:flex-row items-start gap-5">
              <div className="flex size-16 shrink-0 items-center justify-center rounded-full bg-brand-sky/10 text-brand-sky border border-brand-sky/20 text-2xl font-bold">
                {author.name[0]}
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-bold tracking-tight text-slate-950">{author.name}</h2>
                {author.jobTitle && (
                  <p className="text-sm font-medium text-slate-500">{author.jobTitle}</p>
                )}
                <p className="text-sm sm:text-base leading-relaxed text-slate-600 max-w-3xl">
                  {author.bio || 'Contributor to Supply Intelligence.'}
                </p>
                <p className="text-xs sm:text-sm text-slate-500">
                  {author.articleCount} published {author.articleCount === 1 ? 'article' : 'articles'}
                </p>
              </div>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xs">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 mb-6">
              Articles by {author.name}
            </h2>
            {articles.length === 0 ? (
              <p className="text-sm text-slate-600">No published articles yet.</p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {articles.map((article) => (
                  <li key={article.slug} className="py-4">
                    <Link
                      href={`/articles/${article.slug}`}
                      className="text-base sm:text-lg font-bold text-slate-900 hover:text-brand-sky transition-colors"
                    >
                      {article.title}
                    </Link>
                    <p className="mt-1 text-xs sm:text-sm text-slate-500">
                      {article.category} · {article.date} · {article.readingTime}
                    </p>
                    {article.excerpt && (
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 max-w-3xl">
                        {article.excerpt}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </Reveal>
      </div>

      <NewsletterSection />
    </main>
  )
}
