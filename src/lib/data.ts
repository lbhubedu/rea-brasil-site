import { and, asc, count, desc, eq, ilike, or, sql } from "drizzle-orm";
import { db } from "@/db";
import { builds, categories, generatedPrompts, prompts, submissions } from "@/db/schema";
import { ensureSeeded } from "@/db/seed";

export type CategoryWithCount = {
  slug: string;
  name: string;
  short: string;
  description: string;
  plain: string;
  total: number;
};

export async function getCategoriesWithCounts(): Promise<CategoryWithCount[]> {
  await ensureSeeded();
  const rows = await db
    .select({
      slug: categories.slug,
      name: categories.name,
      short: categories.short,
      description: categories.description,
      plain: categories.plain,
      position: categories.position,
      total: count(builds.id),
    })
    .from(categories)
    .leftJoin(builds, eq(builds.categorySlug, categories.slug))
    .groupBy(
      categories.slug,
      categories.name,
      categories.short,
      categories.description,
      categories.plain,
      categories.position,
    )
    .orderBy(asc(categories.position));

  return rows.map(({ position: _position, ...row }) => ({
    ...row,
    total: Number(row.total),
  }));
}

export async function getStats() {
  await ensureSeeded();
  const [buildTotal] = await db.select({ value: count() }).from(builds);
  const [categoryTotal] = await db.select({ value: count() }).from(categories);
  const [promptTotal] = await db.select({ value: count() }).from(prompts);
  const [pickTotal] = await db
    .select({ value: count() })
    .from(builds)
    .where(eq(builds.pick, true));

  return {
    builds: Number(buildTotal?.value ?? 0),
    categories: Number(categoryTotal?.value ?? 0),
    prompts: Number(promptTotal?.value ?? 0),
    picks: Number(pickTotal?.value ?? 0),
  };
}

export type BuildFilters = {
  q?: string;
  category?: string;
  source?: string;
  order?: "destaques" | "nome" | "autor";
};

export async function getBuilds(filters: BuildFilters = {}) {
  await ensureSeeded();
  const conditions = [];

  if (filters.q && filters.q.trim().length > 0) {
    const term = `%${filters.q.trim()}%`;
    conditions.push(
      or(
        ilike(builds.name, term),
        ilike(builds.summary, term),
        ilike(builds.authorName, term),
        ilike(builds.language, term),
      ),
    );
  }
  if (filters.category && filters.category !== "todas") {
    conditions.push(eq(builds.categorySlug, filters.category));
  }
  if (filters.source && filters.source !== "todas") {
    conditions.push(eq(builds.sourceType, filters.source));
  }

  const orderBy =
    filters.order === "nome"
      ? [asc(builds.name)]
      : filters.order === "autor"
        ? [asc(builds.authorName)]
        : [desc(builds.pick), asc(builds.position)];

  return db
    .select()
    .from(builds)
    .where(conditions.length > 0 ? and(...conditions) : undefined)
    .orderBy(...orderBy);
}

export async function getBuildSources(): Promise<string[]> {
  await ensureSeeded();
  const rows = await db
    .selectDistinct({ source: builds.sourceType })
    .from(builds)
    .orderBy(asc(builds.sourceType));
  return rows.map((row) => row.source).filter(Boolean);
}

export async function getBuildBySlug(slug: string) {
  await ensureSeeded();
  const [row] = await db.select().from(builds).where(eq(builds.slug, slug)).limit(1);
  return row ?? null;
}

export async function getPicks(limit = 6) {
  await ensureSeeded();
  return db
    .select()
    .from(builds)
    .where(eq(builds.pick, true))
    .orderBy(asc(builds.position))
    .limit(limit);
}

export async function getRelatedBuilds(categorySlug: string, excludeSlug: string, limit = 3) {
  await ensureSeeded();
  return db
    .select()
    .from(builds)
    .where(and(eq(builds.categorySlug, categorySlug), sql`${builds.slug} <> ${excludeSlug}`))
    .orderBy(desc(builds.pick), asc(builds.position))
    .limit(limit);
}

export async function getPrompts() {
  await ensureSeeded();
  return db.select().from(prompts).orderBy(asc(prompts.position));
}

export async function getPromptsByCategory(category: string, limit = 3) {
  await ensureSeeded();
  return db
    .select()
    .from(prompts)
    .where(eq(prompts.category, category))
    .orderBy(asc(prompts.position))
    .limit(limit);
}

export async function getPromptBySlug(slug: string) {
  await ensureSeeded();
  const [row] = await db.select().from(prompts).where(eq(prompts.slug, slug)).limit(1);
  return row ?? null;
}

export async function getRecentGenerations(limit = 5) {
  await ensureSeeded();
  return db
    .select({
      id: generatedPrompts.id,
      targetName: generatedPrompts.targetName,
      targetType: generatedPrompts.targetType,
      provider: generatedPrompts.provider,
      model: generatedPrompts.model,
      createdAt: generatedPrompts.createdAt,
    })
    .from(generatedPrompts)
    .orderBy(desc(generatedPrompts.createdAt))
    .limit(limit);
}

export async function getRecentSubmissions(limit = 8) {
  await ensureSeeded();
  return db
    .select()
    .from(submissions)
    .orderBy(desc(submissions.createdAt))
    .limit(limit);
}
