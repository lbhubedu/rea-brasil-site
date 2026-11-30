import { sql } from "drizzle-orm";
import { db } from "@/db";
import {
  builds,
  categories,
  prompts,
  repositories,
  repositoryCategories,
} from "@/db/schema";
import { buildSeed, categorySeed } from "@/db/seed-data";
import { librarySeed } from "@/db/reap-collection";
import { awesomeCategorySeed } from "@/db/awesome-categories";
import { repositorySeed } from "@/db/awesome-seed";

let seedPromise: Promise<void> | null = null;

async function seed() {
  const [categoryRow] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(categories);

  if ((categoryRow?.count ?? 0) === 0) {
    await db.insert(categories).values(categorySeed).onConflictDoNothing();
  }

  const [buildRow] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(builds);

  if ((buildRow?.count ?? 0) === 0) {
    const existing = await db.select({ slug: builds.slug }).from(builds);
    const known = new Set(existing.map((row) => row.slug));
    const missing = buildSeed.filter((build) => !known.has(build.slug));
    if (missing.length > 0) {
      await db.insert(builds).values(missing).onConflictDoNothing();
    }
  }

  // As mesmas chaves mantêm os links e os modelos do gerador já existentes.
  await db
    .insert(prompts)
    .values(librarySeed)
    .onConflictDoUpdate({
      target: prompts.slug,
      set: {
        title: sql`excluded.title`,
        category: sql`excluded.category`,
        level: sql`excluded.level`,
        goal: sql`excluded.goal`,
        template: sql`excluded.template`,
        tip: sql`excluded.tip`,
        position: sql`excluded.position`,
        chapter: sql`excluded.chapter`,
        collection: sql`excluded.collection`,
        adapted: sql`excluded.adapted`,
      },
      setWhere: sql`(${prompts.title}, ${prompts.category}, ${prompts.level}, ${prompts.goal}, ${prompts.template}, ${prompts.tip}, ${prompts.position}, ${prompts.chapter}, ${prompts.collection}, ${prompts.adapted}) IS DISTINCT FROM (excluded.title, excluded.category, excluded.level, excluded.goal, excluded.template, excluded.tip, excluded.position, excluded.chapter, excluded.collection, excluded.adapted)`,
    });

  const existingRepositoryCategories = await db
    .select({ slug: repositoryCategories.slug })
    .from(repositoryCategories);
  const knownRepositoryCategories = new Set(
    existingRepositoryCategories.map((row) => row.slug),
  );
  const missingRepositoryCategories = awesomeCategorySeed.filter(
    (category) => !knownRepositoryCategories.has(category.slug),
  );
  if (missingRepositoryCategories.length > 0) {
    await db
      .insert(repositoryCategories)
      .values(missingRepositoryCategories)
      .onConflictDoNothing();
  }

  const existingRepositories = await db
    .select({ fullName: repositories.fullName })
    .from(repositories);
  const knownRepositories = new Set(
    existingRepositories.map((row) => row.fullName),
  );
  const missingRepositories = repositorySeed.filter(
    (repository) => !knownRepositories.has(repository.fullName),
  );
  if (missingRepositories.length > 0) {
    await db
      .insert(repositories)
      .values(missingRepositories)
      .onConflictDoNothing();
  }
}

/**
 * Garante que o catálogo espelhado exista no banco.
 * Seguro para chamar em qualquer renderização de servidor.
 */
export function ensureSeeded(): Promise<void> {
  if (!seedPromise) {
    seedPromise = seed().catch((error) => {
      seedPromise = null;
      throw error;
    });
  }
  return seedPromise;
}
