import { and, asc, count, desc, eq, ilike, or, sql } from "drizzle-orm";
import { db } from "@/db";
import { repositories, repositoryCategories } from "@/db/schema";
import { ensureSeeded } from "@/db/seed";
import {
  AWESOME_CHECKED_AT,
  AWESOME_CUTOFF,
  AWESOME_ELIGIBLE_TOTAL,
  AWESOME_SOURCE_TOTAL,
} from "@/db/awesome-categories";

export type RepositoryFilters = {
  q?: string;
  category?: string;
  language?: string;
  license?: string;
  order?: "recentes" | "estrelas" | "nome";
  page?: number;
};

export const REPOSITORY_PAGE_SIZE = 24;

export async function getRepositoryCategories() {
  await ensureSeeded();
  const rows = await db
    .select({
      slug: repositoryCategories.slug,
      name: repositoryCategories.name,
      originalName: repositoryCategories.originalName,
      plain: repositoryCategories.plain,
      position: repositoryCategories.position,
      total: count(repositories.id),
    })
    .from(repositoryCategories)
    .leftJoin(repositories, eq(repositories.categorySlug, repositoryCategories.slug))
    .groupBy(
      repositoryCategories.slug,
      repositoryCategories.name,
      repositoryCategories.originalName,
      repositoryCategories.plain,
      repositoryCategories.position,
    )
    .orderBy(asc(repositoryCategories.position));

  return rows.map(({ position: _position, ...row }) => ({
    ...row,
    total: Number(row.total),
  }));
}

export async function getRepositoryLanguages() {
  await ensureSeeded();
  const rows = await db
    .select({ language: repositories.language, total: count() })
    .from(repositories)
    .groupBy(repositories.language)
    .orderBy(desc(count()), asc(repositories.language));
  return rows.map((row) => ({
    language: row.language ?? "Não informada",
    total: Number(row.total),
  }));
}

export async function getRepositoryStats() {
  await ensureSeeded();
  const [row] = await db
    .select({
      total: count(),
      stars: sql<number>`coalesce(sum(${repositories.stars}), 0)::int`,
      licensed: sql<number>`count(${repositories.license})::int`,
      latest: sql<string>`max(${repositories.pushedAt})`,
    })
    .from(repositories);
  const [languageRow] = await db
    .select({ total: sql<number>`count(distinct ${repositories.language})::int` })
    .from(repositories);

  return {
    total: Number(row?.total ?? 0),
    stars: Number(row?.stars ?? 0),
    licensed: Number(row?.licensed ?? 0),
    latest: row?.latest ?? AWESOME_CHECKED_AT,
    languages: Number(languageRow?.total ?? 0),
    categories: 20,
    cutoff: AWESOME_CUTOFF,
    checkedAt: AWESOME_CHECKED_AT,
    sourceTotal: AWESOME_SOURCE_TOTAL,
    eligibleTotal: AWESOME_ELIGIBLE_TOTAL,
  };
}

export async function getRepositories(filters: RepositoryFilters = {}) {
  await ensureSeeded();
  const conditions = [];

  if (filters.q?.trim()) {
    const term = `%${filters.q.trim()}%`;
    conditions.push(
      or(
        ilike(repositories.fullName, term),
        ilike(repositories.summary, term),
        ilike(repositories.beginner, term),
        ilike(repositories.owner, term),
        ilike(repositories.language, term),
      ),
    );
  }
  if (filters.category && filters.category !== "todas") {
    conditions.push(eq(repositories.categorySlug, filters.category));
  }
  if (filters.language && filters.language !== "todas") {
    if (filters.language === "Não informada") {
      conditions.push(sql`${repositories.language} is null`);
    } else {
      conditions.push(eq(repositories.language, filters.language));
    }
  }
  if (filters.license === "declarada") {
    conditions.push(sql`${repositories.license} is not null`);
  } else if (filters.license === "nao-informada") {
    conditions.push(sql`${repositories.license} is null`);
  }

  const where = conditions.length > 0 ? and(...conditions) : undefined;
  const orderBy =
    filters.order === "estrelas"
      ? [desc(repositories.stars), asc(repositories.fullName)]
      : filters.order === "nome"
        ? [asc(repositories.name), asc(repositories.owner)]
        : [desc(repositories.pushedAt), desc(repositories.stars)];

  const [totalRow] = await db.select({ value: count() }).from(repositories).where(where);
  const total = Number(totalRow?.value ?? 0);
  const pages = Math.max(1, Math.ceil(total / REPOSITORY_PAGE_SIZE));
  const requestedPage = Number.isFinite(filters.page) ? Number(filters.page) : 1;
  const page = Math.min(pages, Math.max(1, Math.trunc(requestedPage || 1)));

  const items = await db
    .select()
    .from(repositories)
    .where(where)
    .orderBy(...orderBy)
    .limit(REPOSITORY_PAGE_SIZE)
    .offset((page - 1) * REPOSITORY_PAGE_SIZE);

  return { items, total, page, pages, pageSize: REPOSITORY_PAGE_SIZE };
}

export async function getRepositoryBySlug(slug: string) {
  await ensureSeeded();
  const [row] = await db
    .select()
    .from(repositories)
    .where(eq(repositories.slug, slug))
    .limit(1);
  return row ?? null;
}

export async function getRelatedRepositories(
  categorySlug: string,
  excludeSlug: string,
  limit = 3,
) {
  await ensureSeeded();
  return db
    .select()
    .from(repositories)
    .where(
      and(
        eq(repositories.categorySlug, categorySlug),
        sql`${repositories.slug} <> ${excludeSlug}`,
      ),
    )
    .orderBy(desc(repositories.stars))
    .limit(limit);
}

export async function getFeaturedRepositories(limit = 6) {
  await ensureSeeded();
  return db
    .select()
    .from(repositories)
    .where(eq(repositories.featured, true))
    .orderBy(desc(repositories.stars))
    .limit(limit);
}
