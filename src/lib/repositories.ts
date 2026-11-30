import type { Repository } from "@/db/schema";
import {
  AWESOME_CHECKED_AT,
  AWESOME_CUTOFF,
  AWESOME_ELIGIBLE_TOTAL,
  AWESOME_SOURCE_TOTAL,
  awesomeCategorySeed,
} from "@/db/awesome-categories";
import { repositorySeed } from "@/db/awesome-seed";

export type RepositoryFilters = {
  q?: string;
  category?: string;
  language?: string;
  license?: string;
  order?: "recentes" | "estrelas" | "nome";
  page?: number;
};

export const REPOSITORY_PAGE_SIZE = 24;

const catalogRepositories: Repository[] = repositorySeed.map((repository, index) => ({
  id: index + 1,
  slug: repository.slug,
  fullName: repository.fullName,
  name: repository.name,
  owner: repository.owner,
  summary: repository.summary,
  beginner: repository.beginner,
  categorySlug: repository.categorySlug,
  language: repository.language,
  stars: repository.stars,
  license: repository.license,
  pushedAt: repository.pushedAt,
  checkedAt: repository.checkedAt,
  url: repository.url,
  featured: repository.featured,
  position: repository.position,
}));

const repositoriesBySlug = new Map(catalogRepositories.map((repo) => [repo.slug, repo]));

const countByCategory = new Map<string, number>();
const countByLanguage = new Map<string, number>();
for (const repo of catalogRepositories) {
  countByCategory.set(repo.categorySlug, (countByCategory.get(repo.categorySlug) ?? 0) + 1);
  const lang = repo.language ?? "Não informada";
  countByLanguage.set(lang, (countByLanguage.get(lang) ?? 0) + 1);
}

const sortedCategories = [...awesomeCategorySeed]
  .sort((a, b) => a.position - b.position)
  .map(({ position: _position, ...row }) => ({
    ...row,
    total: countByCategory.get(row.slug) ?? 0,
  }));

const sortedLanguages = Array.from(countByLanguage.entries())
  .map(([language, total]) => ({ language, total }))
  .sort((a, b) => b.total - a.total || a.language.localeCompare(b.language, "pt-BR"));

const totalStars = catalogRepositories.reduce((sum, repo) => sum + repo.stars, 0);
const licensedCount = catalogRepositories.filter((repo) => repo.license !== null).length;
const latestPush =
  catalogRepositories.reduce(
    (latest, repo) => (repo.pushedAt > latest ? repo.pushedAt : latest),
    "",
  ) || AWESOME_CHECKED_AT;
const distinctLanguageCount = new Set(
  catalogRepositories.map((repo) => repo.language).filter((lang): lang is string => Boolean(lang)),
).size;

export async function getRepositoryCategories() {
  return sortedCategories;
}

export async function getRepositoryLanguages() {
  return sortedLanguages;
}

export async function getRepositoryStats() {
  return {
    total: catalogRepositories.length,
    stars: totalStars,
    licensed: licensedCount,
    latest: latestPush,
    languages: distinctLanguageCount,
    categories: sortedCategories.length,
    cutoff: AWESOME_CUTOFF,
    checkedAt: AWESOME_CHECKED_AT,
    sourceTotal: AWESOME_SOURCE_TOTAL,
    eligibleTotal: AWESOME_ELIGIBLE_TOTAL,
  };
}

export async function getRepositories(filters: RepositoryFilters = {}) {
  const query = filters.q?.trim().toLowerCase() ?? "";

  const filtered = catalogRepositories.filter((repo) => {
    if (query) {
      const hay = `${repo.fullName} ${repo.summary} ${repo.beginner} ${repo.owner} ${repo.language ?? ""}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    if (filters.category && filters.category !== "todas" && repo.categorySlug !== filters.category) {
      return false;
    }
    if (filters.language && filters.language !== "todas") {
      if (filters.language === "Não informada") {
        if (repo.language !== null) return false;
      } else if (repo.language !== filters.language) {
        return false;
      }
    }
    if (filters.license === "declarada" && repo.license === null) return false;
    if (filters.license === "nao-informada" && repo.license !== null) return false;
    return true;
  });

  if (filters.order === "estrelas") {
    filtered.sort(
      (a, b) => b.stars - a.stars || a.fullName.localeCompare(b.fullName, "pt-BR"),
    );
  } else if (filters.order === "nome") {
    filtered.sort(
      (a, b) =>
        a.name.localeCompare(b.name, "pt-BR") || a.owner.localeCompare(b.owner, "pt-BR"),
    );
  } else {
    filtered.sort((a, b) => b.pushedAt.localeCompare(a.pushedAt) || b.stars - a.stars);
  }

  const total = filtered.length;
  const pages = Math.max(1, Math.ceil(total / REPOSITORY_PAGE_SIZE));
  const requestedPage = Number.isFinite(filters.page) ? Number(filters.page) : 1;
  const page = Math.min(pages, Math.max(1, Math.trunc(requestedPage || 1)));
  const start = (page - 1) * REPOSITORY_PAGE_SIZE;
  const items = filtered.slice(start, start + REPOSITORY_PAGE_SIZE);

  return { items, total, page, pages, pageSize: REPOSITORY_PAGE_SIZE };
}

export async function getRepositoryBySlug(slug: string): Promise<Repository | null> {
  return repositoriesBySlug.get(slug) ?? null;
}

export async function getRelatedRepositories(
  categorySlug: string,
  excludeSlug: string,
  limit = 3,
): Promise<Repository[]> {
  return catalogRepositories
    .filter((repo) => repo.categorySlug === categorySlug && repo.slug !== excludeSlug)
    .sort((a, b) => b.stars - a.stars)
    .slice(0, limit);
}

export async function getFeaturedRepositories(limit = 6): Promise<Repository[]> {
  return catalogRepositories
    .filter((repo) => repo.featured)
    .sort((a, b) => b.stars - a.stars)
    .slice(0, limit);
}
