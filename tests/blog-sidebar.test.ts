import test from 'node:test'
import assert from 'node:assert/strict'
import { countPublishedCategories, rankPopularTags } from '../lib/blog-sidebar'

test('sidebar categories count distinct published articles and hide empty categories', () => {
  const categories = [
    { id: 'cat-ai', name: 'Artificial Intelligence', slug: 'ai', sortOrder: 2 },
    { id: 'cat-proc', name: 'Procurement', slug: 'procurement', sortOrder: 1 },
    { id: 'cat-empty', name: 'Global Trade', slug: 'global-trade', sortOrder: 3 },
  ]

  const publishedArticles = [
    // Primary + link for the same category must count once, not twice.
    { categoryId: 'cat-ai', categoryLinks: [{ categoryId: 'cat-ai' }, { categoryId: 'cat-proc' }] },
    { categoryId: 'cat-ai', categoryLinks: [] },
    { categoryId: null, categoryLinks: [{ categoryId: 'cat-proc' }] },
  ]

  const result = countPublishedCategories(categories, publishedArticles)

  assert.deepEqual(result, [
    { name: 'Procurement', slug: 'procurement', count: 2 },
    { name: 'Artificial Intelligence', slug: 'ai', count: 2 },
  ])
})

test('popular tags rank by published count, hide unused tags and respect the limit', () => {
  const result = rankPopularTags(
    [
      { name: 'Logistics', slug: 'logistics', count: 1 },
      { name: 'Supply Chain', slug: 'supply-chain', count: 3 },
      { name: 'Unused Tag', slug: 'unused-tag', count: 0 },
      { name: 'Procurement', slug: 'procurement', count: 3 },
    ],
    2
  )

  assert.deepEqual(result, [
    { name: 'Procurement', slug: 'procurement', count: 3 },
    { name: 'Supply Chain', slug: 'supply-chain', count: 3 },
  ])
})
