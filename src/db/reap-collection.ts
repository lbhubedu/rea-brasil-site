import { chapters } from "@/lib/reap-index";
import { core } from "./reap-core";
import { advanced } from "./reap-advanced";
import { promptSeed } from "./seed-data";

const content = { ...core, ...advanced };
const previous = new Map(promptSeed.map((p) => [p.slug, p]));
const shared =
  "\n\nResponda em português do Brasil. Trabalhe apenas com material próprio ou autorizado, cite as evidências e diferencie fatos, hipóteses e pontos desconhecidos. Não execute ações no ambiente sem aprovação.";
const existingCategories: Record<number, string> = {
  0: "Primeiros passos",
  1: "Primeiros passos",
  2: "Qualquer programa",
  3: "Binários nativos",
  4: "Qualquer programa",
  5: "Jogos",
  6: "WebAssembly",
  7: "Firmware",
  8: "Android",
  9: "Núcleo e drivers",
  10: "Revisão defensiva",
  11: "Web",
  12: "Revisão defensiva",
  13: "Revisão defensiva",
  14: "Revisão defensiva",
  15: "Qualquer programa",
  16: "Primeiros passos",
  17: "Resposta a incidentes",
  18: "Binários nativos",
  19: "Revisão defensiva",
  20: "Qualquer programa",
  21: "Revisão defensiva",
  22: "Go e Rust",
};
export const reapSeed = [...chapters.map((c) => c.number), -1].flatMap((n) => {
  const chapter = chapters.find((c) => c.number === n);
  return (content[n] || []).map(
    ([slug, title, goal, body, level, adapted], i) => ({
      slug,
      title,
      goal,
      template: body + shared,
      tip:
        chapter?.tip ??
        "Escolha uma única função para investigar. Um escopo pequeno facilita a verificação do resultado.",
      category:
        previous.get(slug)?.category ??
        existingCategories[n] ??
        "Primeiros passos",
      level: level ?? chapter?.level ?? "Iniciante",
      chapter: n,
      collection: "REAP",
      adapted: adapted ?? false,
      position: (n < 0 ? 23 : n) * 100 + i + 1,
    }),
  );
});
const slugs = new Set(reapSeed.map((p) => p.slug));
if (slugs.size !== 104 || reapSeed.length !== 104)
  throw new Error("A coleção REAP precisa conter 104 roteiros únicos.");
export const librarySeed = [
  ...reapSeed,
  ...promptSeed
    .filter((p) => !slugs.has(p.slug))
    .map((p) => ({
      ...p,
      collection: "Complementares",
      chapter: null,
      adapted: false,
      position: 3000 + p.position,
    })),
];
