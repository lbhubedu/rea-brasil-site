import Link from "next/link";
import { BuildCard } from "@/components/build-card";
import { ArrowLink, PageHeader, Pill } from "@/components/ui";
import {
  getBuildSources,
  getBuilds,
  getCategoriesWithCounts,
  getStats,
} from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Construções — catálogo completo",
  description:
    "Todas as construções feitas com REA, com explicação em português, link para a fonte e o que cada projeto entrega.",
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function pickString(value: string | string[] | undefined, fallback = ""): string {
  if (Array.isArray(value)) return value[0] ?? fallback;
  return value ?? fallback;
}

export default async function ConstrucoesPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const q = pickString(params.q);
  const category = pickString(params.categoria, "todas");
  const source = pickString(params.fonte, "todas");
  const orderParam = pickString(params.ordem, "destaques");
  const order = orderParam === "nome" || orderParam === "autor" ? orderParam : "destaques";

  const [categories, sources, stats] = await Promise.all([
    getCategoriesWithCounts(),
    getBuildSources(),
    getStats(),
  ]);
  const builds = await getBuilds({ q, category, source, order });

  const categoryName = (slug: string) =>
    categories.find((item) => item.slug === slug)?.name ?? slug;

  const hasFilters = q.length > 0 || category !== "todas" || source !== "todas" || order !== "destaques";

  return (
    <>
      <PageHeader
        kicker="Catálogo espelhado · edição Brasil LB"
        breadcrumb={[{ href: "/construcoes", label: "Construções" }]}
        title={
          <>
            {stats.builds} construções
            <br />
            <span className="text-cobalt">reais</span>, com fonte.
          </>
        }
        intro={
          <>
            Cada ficha foi traduzida e explicada para quem está começando: o que o projeto faz, qual
            alvo foi investigado, com que ferramenta e o que ficou de entrega. Todos os links levam
            ao repositório ou artigo original — verifique você mesmo.
          </>
        }
        meta={[
          { label: "Construções", value: String(stats.builds) },
          { label: "Casos de uso", value: String(stats.categories) },
          { label: "Escolhas do editor", value: String(stats.picks) },
          { label: "Fontes", value: String(sources.length) },
        ]}
      />

      <section aria-labelledby="filtros-titulo" className="border-b-2 border-ink">
        <div className="mx-auto max-w-[1600px] px-4 py-8 sm:px-8">
          <h2 id="filtros-titulo" className="sr-only">
            Filtros do catálogo
          </h2>
          <form method="get" action="/construcoes" className="border-2 border-ink bg-paper">
            <div className="grid gap-3 border-b border-ink/20 p-4 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-5">
                <label htmlFor="busca" className="u-label-sm text-ink/55">
                  Buscar por nome, autor, linguagem…
                </label>
                <input
                  id="busca"
                  name="q"
                  type="search"
                  defaultValue={q}
                  placeholder="Ex.: DX-Ball, APK, Rust, calculadora"
                  className="u-field mt-1.5"
                />
              </div>
              <div className="lg:col-span-3">
                <label htmlFor="categoria" className="u-label-sm text-ink/55">
                  Categoria
                </label>
                <select
                  id="categoria"
                  name="categoria"
                  defaultValue={category}
                  className="u-field mt-1.5"
                >
                  <option value="todas">Todas as categorias</option>
                  {categories.map((item) => (
                    <option key={item.slug} value={item.slug}>
                      {item.name} ({item.total})
                    </option>
                  ))}
                </select>
              </div>
              <div className="lg:col-span-2">
                <label htmlFor="fonte" className="u-label-sm text-ink/55">
                  Tipo de fonte
                </label>
                <select id="fonte" name="fonte" defaultValue={source} className="u-field mt-1.5">
                  <option value="todas">Todas</option>
                  {sources.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
              <div className="lg:col-span-2">
                <label htmlFor="ordem" className="u-label-sm text-ink/55">
                  Ordenar por
                </label>
                <select id="ordem" name="ordem" defaultValue={order} className="u-field mt-1.5">
                  <option value="destaques">Destaques</option>
                  <option value="nome">Nome (A–Z)</option>
                  <option value="autor">Autor (A–Z)</option>
                </select>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 p-4">
              <p className="u-label-sm text-ink/60">
                {builds.length} {builds.length === 1 ? "resultado" : "resultados"}
                {hasFilters ? " com os filtros atuais" : " no catálogo"}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {hasFilters ? (
                  <Link
                    href="/construcoes"
                    className="u-label-sm px-2 py-2 text-cobalt u-ease hover:underline"
                  >
                    Limpar filtros ✕
                  </Link>
                ) : null}
                <button
                  type="submit"
                  className="u-label inline-flex min-h-11 items-center bg-cobalt px-5 py-3 text-white u-ease hover:bg-ink"
                >
                  Aplicar filtros
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      <section aria-labelledby="resultados-titulo" className="mx-auto max-w-[1600px] px-4 py-10 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/20 pb-4">
          <h2 id="resultados-titulo" className="u-label text-ink">
            {category !== "todas" ? categoryName(category) : "Todas as construções"}
          </h2>
          <div className="flex items-center gap-2">
            <Pill tone="cobalt">Fonte verificável</Pill>
            <Pill>Português do Brasil</Pill>
          </div>
        </div>

        {builds.length > 0 ? (
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {builds.map((build, index) => (
              <BuildCard
                key={build.id}
                build={build}
                index={index + 1}
                categoryName={categoryName(build.categorySlug)}
              />
            ))}
          </div>
        ) : (
          <div className="mt-6 border-2 border-dashed border-ink/40 p-10 text-center">
            <p className="font-display text-2xl font-bold">Nada encontrado com esses filtros.</p>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink/65">
              Tente uma palavra mais simples, escolha “todas as categorias” ou limpe os filtros.
              Se você conhece um projeto que deveria estar aqui, envie para a curadoria.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link
                href="/construcoes"
                className="u-label inline-flex min-h-11 items-center border border-ink px-4 py-3 u-ease hover:bg-ink hover:text-paper"
              >
                Limpar filtros
              </Link>
              <Link
                href="/enviar"
                className="u-label inline-flex min-h-11 items-center bg-cobalt px-4 py-3 text-white u-ease hover:bg-ink"
              >
                Enviar construção
              </Link>
            </div>
          </div>
        )}

        <div className="mt-8 grid gap-4 border-2 border-ink bg-cloud p-5 sm:grid-cols-[1fr_auto] sm:items-center">
          <div>
            <p className="u-label-sm text-ink/55">Faltou alguma coisa?</p>
            <p className="mt-1 text-sm leading-relaxed text-ink/70">
              O catálogo é colaborativo. Se você construiu algo com REA, publique o link e as
              evidências. A curadoria confere antes de listar.
            </p>
          </div>
          <ArrowLink href="/enviar">Enviar construção</ArrowLink>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-ink/50">
          Transparência: este é um espelho em português do diretório Made with REA, mantido de forma
          independente. Nomes de projetos, autores e links pertencem aos seus criadores. Também
          expomos a API em{" "}
          <Link href="/api/builds" className="underline decoration-ink/30 underline-offset-4">
            /api/builds
          </Link>
          .
        </p>
      </section>
    </>
  );
}
