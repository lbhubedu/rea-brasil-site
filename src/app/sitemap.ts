import type { MetadataRoute } from "next";
import { chapters, chapterNumber } from "@/lib/reap-index";
import { librarySeed } from "@/db/reap-collection";
import { buildSeed, categorySeed } from "@/db/seed-data";
import { repositorySeed } from "@/db/awesome-seed";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || "https://rea-brasil-site.vercel.app").replace(/\/$/, "");

  const staticRoutes = [
    "",
    "/prompts",
    "/prompts/guia",
    "/repositorios",
    "/construcoes",
    "/categorias",
    "/gerador",
    "/novidades",
    "/duvidas",
    "/ferramentas",
    "/comecar",
    "/visao-geral",
    "/glossario",
    "/enviar",
    "/sobre",
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route}`,
      changeFrequency: (route === "" || route === "/novidades" ? "daily" : "weekly") as "daily" | "weekly",
      priority: route === "" ? 1 : 0.7,
    })),
    ...chapters.map((chapter) => ({
      url: `${base}/prompts/capitulo/${chapterNumber(chapter.number)}`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...librarySeed.map((prompt) => ({
      url: `${base}/prompts/${prompt.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...categorySeed.map((category) => ({
      url: `${base}/categorias/${category.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    ...buildSeed.map((build) => ({
      url: `${base}/construcoes/${build.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...repositorySeed.map((repo) => ({
      url: `${base}/repositorios/${repo.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
