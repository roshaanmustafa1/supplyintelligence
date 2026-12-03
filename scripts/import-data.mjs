// Import local content (exported from dev.db) into production Neon.
// Run on the GitHub Actions runner (TCP 5432 reachable there).
// - Inserts only rows that are missing (by natural unique key), never deletes.
// - Preserves original cuid IDs so foreign keys keep working.
// - Maps FKs through the natural-key lookup (slug/email/key/agentType).
// - Dates in the JSON are epoch-ms numbers; booleans are 0/1. Converted here.
import fs from 'node:fs';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const data = JSON.parse(fs.readFileSync(new URL('./import-data.json', import.meta.url), 'utf8'));

const toDate = (v) => (v === null || v === undefined ? null : new Date(typeof v === 'number' ? v : v));
const toBool = (v) => (v === null || v === undefined ? null : v === 1 || v === true);
const clean = (row, dates = [], bools = []) => {
  const out = { ...row };
  for (const d of dates) if (d in out) out[d] = toDate(out[d]);
  for (const b of bools) if (b in out) out[b] = toBool(out[b]);
  return out;
};

const report = {};
const bump = (table, kind) => {
  report[table] = report[table] || { inserted: 0, skipped: 0 };
  report[table][kind]++;
};

async function main() {
  // ---- 1. Users (by email) ----
  const prodUsers = await prisma.user.findMany({ select: { id: true, email: true } });
  const userByEmail = new Map(prodUsers.map((u) => [u.email, u.id]));
  const userMap = new Map(); // localId -> prodId
  for (const u of data.users) {
    if (userByEmail.has(u.email)) { userMap.set(u.id, userByEmail.get(u.email)); bump('users', 'skipped'); continue; }
    const row = clean(u, ['emailVerified', 'lastLoginAt', 'createdAt', 'updatedAt'], ['isActive']);
    row.passwordHash = null;
    await prisma.user.create({ data: row });
    userByEmail.set(u.email, u.id);
    userMap.set(u.id, u.id);
    bump('users', 'inserted');
  }

  // ---- 2. Categories (by slug) ----
  const prodCats = await prisma.category.findMany({ select: { id: true, slug: true } });
  const catBySlug = new Map(prodCats.map((c) => [c.slug, c.id]));
  const catMap = new Map();
  for (const c of data.categories) {
    if (catBySlug.has(c.slug)) { catMap.set(c.id, catBySlug.get(c.slug)); bump('categories', 'skipped'); continue; }
    const row = clean(c, ['createdAt', 'updatedAt'], ['isActive']);
    row.parentId = row.parentId ? (catMap.get(row.parentId) || null) : null;
    await prisma.category.create({ data: row });
    catBySlug.set(c.slug, c.id);
    catMap.set(c.id, c.id);
    bump('categories', 'inserted');
  }

  // ---- 3. Tags (by slug) ----
  const prodTags = await prisma.tag.findMany({ select: { id: true, slug: true } });
  const tagBySlug = new Map(prodTags.map((t) => [t.slug, t.id]));
  const tagMap = new Map();
  for (const t of data.tags) {
    if (tagBySlug.has(t.slug)) { tagMap.set(t.id, tagBySlug.get(t.slug)); bump('tags', 'skipped'); continue; }
    const row = clean(t, ['createdAt']);
    await prisma.tag.create({ data: row });
    tagBySlug.set(t.slug, t.id);
    tagMap.set(t.id, t.id);
    bump('tags', 'inserted');
  }

  // ---- 4. ResourceCategories (by slug) ----
  const prodRC = await prisma.resourceCategory.findMany({ select: { id: true, slug: true } });
  const rcBySlug = new Map(prodRC.map((r) => [r.slug, r.id]));
  const rcMap = new Map();
  for (const r of data.resourceCategories) {
    if (rcBySlug.has(r.slug)) { rcMap.set(r.id, rcBySlug.get(r.slug)); bump('resourceCategories', 'skipped'); continue; }
    const row = clean(r, ['createdAt', 'updatedAt']);
    await prisma.resourceCategory.create({ data: row });
    rcBySlug.set(r.slug, r.id);
    rcMap.set(r.id, r.id);
    bump('resourceCategories', 'inserted');
  }

  // ---- 5. WebsiteSettings (by key) ----
  const prodWS = await prisma.websiteSetting.findMany({ select: { id: true, key: true } });
  const wsByKey = new Map(prodWS.map((w) => [w.key, w.id]));
  for (const w of data.websiteSettings) {
    if (wsByKey.has(w.key)) { bump('websiteSettings', 'skipped'); continue; }
    const row = clean(w, ['updatedAt'], ['isSecret']);
    await prisma.websiteSetting.create({ data: row });
    wsByKey.set(w.key, w.id);
    bump('websiteSettings', 'inserted');
  }

  // ---- 6. AIAgents (by agentType) ----
  const prodAgents = await prisma.aIAgent.findMany({ select: { id: true, agentType: true } });
  const agentByType = new Map(prodAgents.map((a) => [a.agentType, a.id]));
  for (const a of data.aiAgents) {
    if (agentByType.has(a.agentType)) { bump('aiAgents', 'skipped'); continue; }
    const row = clean(a, ['createdAt', 'updatedAt'], ['isEnabled']);
    await prisma.aIAgent.create({ data: row });
    agentByType.set(a.agentType, a.id);
    bump('aiAgents', 'inserted');
  }

  // ---- 7. MediaAssets (by id) ----
  const prodMedia = new Set((await prisma.mediaAsset.findMany({ select: { id: true } })).map((m) => m.id));
  for (const m of data.mediaAssets) {
    if (prodMedia.has(m.id)) { bump('mediaAssets', 'skipped'); continue; }
    const row = clean(m, ['createdAt', 'updatedAt']);
    await prisma.mediaAsset.create({ data: row });
    prodMedia.add(m.id);
    bump('mediaAssets', 'inserted');
  }

  // ---- 8. Articles (by slug) ----
  const prodArts = await prisma.article.findMany({ select: { id: true, slug: true } });
  const artBySlug = new Map(prodArts.map((a) => [a.slug, a.id]));
  const artMap = new Map();
  for (const a of data.articles) {
    if (artBySlug.has(a.slug)) { artMap.set(a.id, artBySlug.get(a.slug)); bump('articles', 'skipped'); continue; }
    const row = clean(a, ['createdAt', 'updatedAt', 'publishedAt', 'scheduledAt', 'archivedAt'], ['isAiGenerated']);
    row.authorId = userMap.get(row.authorId) || row.authorId;
    row.categoryId = row.categoryId ? (catMap.get(row.categoryId) || null) : null;
    await prisma.article.create({ data: row });
    artBySlug.set(a.slug, a.id);
    artMap.set(a.id, a.id);
    bump('articles', 'inserted');
  }

  // ---- 9. Resources (by slug) ----
  const prodRes = await prisma.resource.findMany({ select: { id: true, slug: true } });
  const resBySlug = new Map(prodRes.map((r) => [r.slug, r.id]));
  const resMap = new Map();
  for (const r of data.resources) {
    if (resBySlug.has(r.slug)) { resMap.set(r.id, resBySlug.get(r.slug)); bump('resources', 'skipped'); continue; }
    const row = clean(r, ['createdAt', 'updatedAt', 'publishedAt'], ['isFeatured']);
    row.authorId = row.authorId ? (userMap.get(row.authorId) || null) : null;
    await prisma.resource.create({ data: row });
    resBySlug.set(r.slug, r.id);
    resMap.set(r.id, r.id);
    bump('resources', 'inserted');
  }

  // ---- 10. ResourceVersions (by resourceId+version) ----
  const prodRV = new Set((await prisma.resourceVersion.findMany({ select: { resourceId: true, version: true } })).map((v) => v.resourceId + '|' + v.version));
  const rvMap = new Map(); // local version id -> prod version id (same id when inserted)
  for (const v of data.resourceVersions) {
    if (!resMap.has(v.resourceId)) { bump('resourceVersions', 'skipped'); continue; }
    const rid = resMap.get(v.resourceId);
    const key = rid + '|' + v.version;
    if (prodRV.has(key)) { rvMap.set(v.id, v.id); bump('resourceVersions', 'skipped'); continue; }
    const row = clean(v, ['createdAt', 'publishedAt'], ['isCurrent']);
    row.resourceId = rid;
    await prisma.resourceVersion.create({ data: row });
    prodRV.add(key);
    rvMap.set(v.id, v.id);
    bump('resourceVersions', 'inserted');
  }

  // ---- 11. ResourceFiles (by storageKey) ----
  const prodRF = new Set((await prisma.resourceFile.findMany({ select: { storageKey: true } })).map((f) => f.storageKey));
  for (const f of data.resourceFiles) {
    if (!resMap.has(f.resourceId)) { bump('resourceFiles', 'skipped'); continue; }
    if (prodRF.has(f.storageKey)) { bump('resourceFiles', 'skipped'); continue; }
    const row = clean(f, ['createdAt'], ['isPrimary']);
    row.resourceId = resMap.get(row.resourceId);
    row.versionId = row.versionId ? (rvMap.get(row.versionId) || null) : null;
    await prisma.resourceFile.create({ data: row });
    prodRF.add(f.storageKey);
    bump('resourceFiles', 'inserted');
  }

  // ---- 12. ResourceCategoryAssignments (by resourceId+categoryId) ----
  const prodRCA = new Set((await prisma.resourceCategoryAssignment.findMany({ select: { resourceId: true, categoryId: true } })).map((x) => x.resourceId + '|' + x.categoryId));
  for (const x of data.resourceCategoryAssignments) {
    if (!resMap.has(x.resourceId)) { bump('resourceCategoryAssignments', 'skipped'); continue; }
    const rid = resMap.get(x.resourceId);
    const cid = rcMap.get(x.categoryId) || x.categoryId;
    const key = rid + '|' + cid;
    if (prodRCA.has(key)) { bump('resourceCategoryAssignments', 'skipped'); continue; }
    const row = clean(x, ['assignedAt']);
    row.resourceId = rid;
    row.categoryId = cid;
    await prisma.resourceCategoryAssignment.create({ data: row });
    prodRCA.add(key);
    bump('resourceCategoryAssignments', 'inserted');
  }

  // ---- 13. ArticleTags (by articleId+tagId) ----
  const prodAT = new Set((await prisma.articleTag.findMany({ select: { articleId: true, tagId: true } })).map((x) => x.articleId + '|' + x.tagId));
  for (const x of data.articleTags) {
    const aid = artMap.get(x.articleId) || x.articleId;
    const tid = tagMap.get(x.tagId) || x.tagId;
    const key = aid + '|' + tid;
    if (prodAT.has(key)) { bump('articleTags', 'skipped'); continue; }
    await prisma.articleTag.create({ data: { articleId: aid, tagId: tid } });
    prodAT.add(key);
    bump('articleTags', 'inserted');
  }

  // ---- 14. ArticleCategories (by articleId+categoryId) ----
  const prodAC = new Set((await prisma.articleCategory.findMany({ select: { articleId: true, categoryId: true } })).map((x) => x.articleId + '|' + x.categoryId));
  for (const x of data.articleCategories) {
    const aid = artMap.get(x.articleId) || x.articleId;
    const cid = catMap.get(x.categoryId) || x.categoryId;
    const key = aid + '|' + cid;
    if (prodAC.has(key)) { bump('articleCategories', 'skipped'); continue; }
    await prisma.articleCategory.create({ data: { articleId: aid, categoryId: cid } });
    prodAC.add(key);
    bump('articleCategories', 'inserted');
  }

  // ---- 15. ArticleVersions (by articleId+versionNum) ----
  const prodAV = new Set((await prisma.articleVersion.findMany({ select: { articleId: true, versionNum: true } })).map((v) => v.articleId + '|' + v.versionNum));
  for (const v of data.articleVersions) {
    const aid = artMap.get(v.articleId) || v.articleId;
    const key = aid + '|' + v.versionNum;
    if (prodAV.has(key)) { bump('articleVersions', 'skipped'); continue; }
    const row = clean(v, ['createdAt']);
    row.articleId = aid;
    row.createdBy = userMap.get(row.createdBy) || row.createdBy;
    await prisma.articleVersion.create({ data: row });
    prodAV.add(key);
    bump('articleVersions', 'inserted');
  }

  // ---- 16. ArticleSources (by id) ----
  const prodAS = new Set((await prisma.articleSource.findMany({ select: { id: true } })).map((s) => s.id));
  for (const s of data.articleSources) {
    if (prodAS.has(s.id)) { bump('articleSources', 'skipped'); continue; }
    const row = clean(s, ['accessedAt', 'createdAt']);
    row.articleId = artMap.get(row.articleId) || row.articleId;
    await prisma.articleSource.create({ data: row });
    prodAS.add(s.id);
    bump('articleSources', 'inserted');
  }

  // ---- 17. Comments (by id) ----
  const prodC = new Set((await prisma.comment.findMany({ select: { id: true } })).map((c) => c.id));
  for (const c of data.comments) {
    if (prodC.has(c.id)) { bump('comments', 'skipped'); continue; }
    const row = clean(c, ['createdAt', 'updatedAt'], ['isStaff']);
    row.articleId = artMap.get(row.articleId) || row.articleId;
    row.parentId = row.parentId ? row.parentId : null;
    await prisma.comment.create({ data: row });
    prodC.add(c.id);
    bump('comments', 'inserted');
  }

  // ---- Final counts ----
  const finalCounts = {
    users: await prisma.user.count(),
    articles: await prisma.article.count(),
    articlesPublished: await prisma.article.count({ where: { status: 'PUBLISHED' } }),
    articlesArchived: await prisma.article.count({ where: { status: 'ARCHIVED' } }),
    categories: await prisma.category.count(),
    tags: await prisma.tag.count(),
    resources: await prisma.resource.count(),
    mediaAssets: await prisma.mediaAsset.count(),
    comments: await prisma.comment.count(),
    websiteSettings: await prisma.websiteSetting.count(),
    aiAgents: await prisma.aIAgent.count(),
  };
  console.log('IMPORT_REPORT ' + JSON.stringify(report));
  console.log('FINAL_COUNTS ' + JSON.stringify(finalCounts));
  await prisma.$disconnect();
}

main().catch(async (e) => {
  console.error('IMPORT_FAIL ' + String(e.message || e).slice(0, 500));
  try { await prisma.$disconnect(); } catch {}
  process.exit(1);
});
