import { sql } from "drizzle-orm";
import { db } from "@/db";

let runtimeTablesPromise: Promise<void> | null = null;

async function bootstrapRuntimeTables() {
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS reap_generated_prompts (
      id serial PRIMARY KEY,
      target_name text NOT NULL,
      target_type text NOT NULL,
      goal text NOT NULL,
      stack text,
      level text NOT NULL,
      template_slug text,
      prompt_text text NOT NULL,
      provider text NOT NULL,
      model text,
      note text,
      created_at timestamptz NOT NULL DEFAULT now()
    )
  `);

  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS reap_submissions (
      id serial PRIMARY KEY,
      name text NOT NULL,
      url text NOT NULL,
      category_slug text NOT NULL,
      summary text NOT NULL,
      author_name text NOT NULL,
      contact text,
      status text NOT NULL DEFAULT 'em análise',
      created_at timestamptz NOT NULL DEFAULT now()
    )
  `);

  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS subscribers (
      id serial PRIMARY KEY,
      email text NOT NULL UNIQUE,
      created_at timestamptz NOT NULL DEFAULT now()
    )
  `);
}

/**
 * Garante de forma idempotente que as tabelas mutáveis existam no PostgreSQL
 * sem colidir com tabelas legadas e sem exigir migração manual antes do deploy.
 */
export function ensureRuntimeTables(): Promise<void> {
  if (!runtimeTablesPromise) {
    runtimeTablesPromise = bootstrapRuntimeTables().catch((error) => {
      runtimeTablesPromise = null;
      throw error;
    });
  }
  return runtimeTablesPromise;
}
