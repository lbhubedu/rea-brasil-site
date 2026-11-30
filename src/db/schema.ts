import {
  boolean,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";

export type BuildMetric = { label: string; value: string };

export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  short: text("short").notNull(),
  description: text("description").notNull(),
  plain: text("plain").notNull(),
  position: integer("position").notNull().default(0),
});

export const builds = pgTable("builds", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  summary: text("summary").notNull(),
  categorySlug: text("category_slug").notNull(),
  sourceType: text("source_type").notNull(),
  authorName: text("author_name").notNull(),
  authorHandle: text("author_handle"),
  url: text("url").notNull(),
  language: text("language"),
  metrics: jsonb("metrics").$type<BuildMetric[]>().notNull().default([]),
  pick: boolean("pick").notNull().default(false),
  position: integer("position").notNull().default(0),
});

export const prompts = pgTable("prompts", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  level: text("level").notNull(),
  goal: text("goal").notNull(),
  template: text("template").notNull(),
  tip: text("tip").notNull(),
  chapter: integer("chapter"),
  collection: text("collection").notNull().default("Complementares"),
  adapted: boolean("adapted").notNull().default(false),
  position: integer("position").notNull().default(0),
});

export const generatedPrompts = pgTable("reap_generated_prompts", {
  id: serial("id").primaryKey(),
  targetName: text("target_name").notNull(),
  targetType: text("target_type").notNull(),
  goal: text("goal").notNull(),
  stack: text("stack"),
  level: text("level").notNull(),
  templateSlug: text("template_slug"),
  promptText: text("prompt_text").notNull(),
  provider: text("provider").notNull(),
  model: text("model"),
  note: text("note"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const submissions = pgTable("reap_submissions", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  url: text("url").notNull(),
  categorySlug: text("category_slug").notNull(),
  summary: text("summary").notNull(),
  authorName: text("author_name").notNull(),
  contact: text("contact"),
  status: text("status").notNull().default("em análise"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const repositoryCategories = pgTable("repository_categories", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  originalName: text("original_name").notNull(),
  plain: text("plain").notNull(),
  position: integer("position").notNull().default(0),
});

export const repositories = pgTable("repositories", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  fullName: text("full_name").notNull().unique(),
  name: text("name").notNull(),
  owner: text("owner").notNull(),
  summary: text("summary").notNull(),
  beginner: text("beginner").notNull(),
  categorySlug: text("category_slug").notNull(),
  language: text("language"),
  stars: integer("stars").notNull().default(0),
  license: text("license"),
  pushedAt: text("pushed_at").notNull(),
  checkedAt: text("checked_at").notNull(),
  url: text("url").notNull(),
  featured: boolean("featured").notNull().default(false),
  position: integer("position").notNull().default(0),
});

export const subscribers = pgTable(
  "subscribers",
  {
    id: serial("id").primaryKey(),
    email: text("email").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [uniqueIndex("subscribers_email_unique").on(table.email)],
);

export type Build = typeof builds.$inferSelect;
export type Category = typeof categories.$inferSelect;
export type Prompt = typeof prompts.$inferSelect;
export type GeneratedPrompt = typeof generatedPrompts.$inferSelect;
export type Submission = typeof submissions.$inferSelect;
export type Repository = typeof repositories.$inferSelect;
export type RepositoryCategory = typeof repositoryCategories.$inferSelect;
