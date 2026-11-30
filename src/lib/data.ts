import { desc } from "drizzle-orm";
import { db } from "@/db";
import {
  generatedPrompts,
  submissions,
  type Build,
  type Category,
  type Prompt,
} from "@/db/schema";
import { ensureRuntimeTables } from "@/db/seed";
import { buildSeed, categorySeed } from "@/db/seed-data";
import { librarySeed } from "@/db/reap-collection";

export type CategoryWithCount = {
  slug: string;
  name: string;
  short: string;
  description: string;
  plain: string;
  total: number;
};

const catalogCategories: Category[] = [...categorySeed]
  .sort((a, b) => a.position - b.position)
  .map((category, index) => ({
    id: index + 1,
    slug: category.slug,
    name: category.name,
    short: category.short,
    description: category.description,
    plain: category.plain,
    position: category.position,
  }));

const catalogBuilds: Build[] = buildSeed.map((build, index) => ({
  id: index + 1,
  slug: build.slug,
  name: build.name,
  summary: build.summary,
  categorySlug: build.categorySlug,
  sourceType: build.sourceType,
  authorName: build.authorName,
  authorHandle: build.authorHandle ?? null,
  url: build.url,
  language: build.language ?? null,
  metrics: build.metrics ?? [],
  pick: build.pick ?? false,
  position: build.position,
}));

const catalogPrompts: Prompt[] = [...librarySeed]
  .sort((a, b) => a.position - b.position)
  .map((prompt, index) => ({
    id: index + 1,
    slug: prompt.slug,
    title: prompt.title,
    category: prompt.category,
    level: prompt.level,
    goal: prompt.goal,
    template: prompt.template,
    tip: prompt.tip,
    chapter: prompt.chapter ?? null,
    collection: prompt.collection,
    adapted: prompt.adapted,
    position: prompt.position,
  }));

const buildsBySlug = new Map(catalogBuilds.map((build) => [build.slug, build]));
const promptsBySlug = new Map(catalogPrompts.map((prompt) => [prompt.slug, prompt]));

const buildCountByCategory = new Map<string, number>();
for (const build of catalogBuilds) {
  buildCountByCategory.set(
    build.categorySlug,
    (buildCountByCategory.get(build.categorySlug) ?? 0) + 1,
  );
}

const distinctSources = Array.from(
  new Set(catalogBuilds.map((build) => build.sourceType).filter(Boolean)),
).sort((a, b) => a.localeCompare(b, "pt-BR"));

export async function getCategoriesWithCounts(): Promise<CategoryWithCount[]> {
  return catalogCategories.map(({ id: _id, position: _position, ...row }) => ({
    ...row,
    total: buildCountByCategory.get(row.slug) ?? 0,
  }));
}

export async function getStats() {
  return {
    builds: catalogBuilds.length,
    categories: catalogCategories.length,
    prompts: catalogPrompts.length,
    picks: catalogBuilds.filter((build) => build.pick).length,
  };
}

export type BuildFilters = {
  q?: string;
  category?: string;
  source?: string;
  order?: "destaques" | "nome" | "autor";
};

export async function getBuilds(filters: BuildFilters = {}): Promise<Build[]> {
  const query = filters.q?.trim().toLowerCase() ?? "";

  const filtered = catalogBuilds.filter((build) => {
    if (query) {
      const hay = `${build.name} ${build.summary} ${build.authorName} ${build.language ?? ""}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    if (filters.category && filters.category !== "todas" && build.categorySlug !== filters.category) {
      return false;
    }
    if (filters.source && filters.source !== "todas" && build.sourceType !== filters.source) {
      return false;
    }
    return true;
  });

  if (filters.order === "nome") {
    return filtered.sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  }
  if (filters.order === "autor") {
    return filtered.sort((a, b) => a.authorName.localeCompare(b.authorName, "pt-BR"));
  }
  return filtered.sort((a, b) => Number(b.pick) - Number(a.pick) || a.position - b.position);
}

export async function getBuildSources(): Promise<string[]> {
  return distinctSources;
}

export async function getBuildBySlug(slug: string): Promise<Build | null> {
  return buildsBySlug.get(slug) ?? null;
}

export async function getPicks(limit = 6): Promise<Build[]> {
  return catalogBuilds
    .filter((build) => build.pick)
    .sort((a, b) => a.position - b.position)
    .slice(0, limit);
}

export async function getRelatedBuilds(
  categorySlug: string,
  excludeSlug: string,
  limit = 3,
): Promise<Build[]> {
  return catalogBuilds
    .filter((build) => build.categorySlug === categorySlug && build.slug !== excludeSlug)
    .sort((a, b) => Number(b.pick) - Number(a.pick) || a.position - b.position)
    .slice(0, limit);
}

export async function getPrompts(): Promise<Prompt[]> {
  return catalogPrompts;
}

export async function getPromptsByCategory(category: string, limit = 3): Promise<Prompt[]> {
  return catalogPrompts.filter((prompt) => prompt.category === category).slice(0, limit);
}

export async function getPromptBySlug(slug: string): Promise<Prompt | null> {
  return promptsBySlug.get(slug) ?? null;
}

export async function getRecentGenerations(limit = 5) {
  if (!process.env.DATABASE_URL) return [];
  try {
    await ensureRuntimeTables();
    return await db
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
  } catch (error) {
    console.error("getRecentGenerations", error);
    return [];
  }
}

export async function getRecentSubmissions(limit = 8) {
  if (!process.env.DATABASE_URL) return [];
  try {
    await ensureRuntimeTables();
    return await db
      .select()
      .from(submissions)
      .orderBy(desc(submissions.createdAt))
      .limit(limit);
  } catch (error) {
    console.error("getRecentSubmissions", error);
    return [];
  }
}
