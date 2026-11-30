import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BuildCard } from "@/components/build-card";
import { PromptCard } from "@/components/prompt-card";
import { ArrowLink, PageHeader } from "@/components/ui";
import { getBuilds, getCategoriesWithCounts, getPromptsByCategory } from "@/lib/data";

export const dynamic = "force-dynamic";

const promptCategoryBySlug: Record<string, string> = {
  "native-binaries": "Binários nativos",
  android: "Android",
  "apple-apps": "Apple",
  electron: "Apps desktop",
  web: "Web",
  games: "Jogos",
  firmware: "Firmware",
  "formats-protocols": "Formatos e protocolos",
  wasm: "WebAssembly",
  "feature-rebuilds": "Qualquer programa",
  interop: "Formatos e protocolos",
  "security-research": "Revisão defensiva",
  "agent-workflows": "Primeiros passos",
  integrations: "Primeiros passos",
  learning: "Primeiros passos",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const categories = await getCategoriesWithCounts();
  const category = categories.find((item) => item.slug === slug);
  if (!category) return { title: "Categoria não encontrada" };
  return {
    title: `${category.name} — casos de uso`,
    description: category.description,
  };
}

export default async function CategoriaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const categories = await getCategoriesWithCounts();
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();

  const [builds, prompts] = await Promise.all([
    getBuilds({ category: slug }),
    getPromptsByCategory(promptCategoryBySlug[slug] ?? "Qualquer programa", 3),
  ]);

  const others = categories.filter((item) => item.slug !== slug).slice(0, 6);

  return (
    <>
      <PageHeader
        kicker={`Caso de uso · ${String(category.total).padStart(2, "0")} construções`}
        breadcrumb={[
          { href: "/categorias", label: "Categorias" },
          { href: `/categorias/${category.slug}`, label: category.name },
        ]}
        title={category.name}
        intro={
          <>
            <p>{category.plain}</p>
            <p className="mt-3 text-sm text-ink/60">{category.description}</p>
          </>
        }
        meta={[
          { label: "Construções", value: String(category.total) },
          { label: "Prompts sugeridos", value: String(prompts.length) },
          { label: "Nível", value: prompts[0]?.level ?? "Todos" },
          { label: "Idioma", value: "PT-BR" },
        ]}
      />

      <section aria-labelledby="construcoes-categoria" className="mx-auto max-w-[1600px] px-4 py-10 sm:px-8 sm:py-14">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-ink/20 pb-4">
          <h2 id="construcoes-categoria" className="u-label text-ink">
            Construções nesta categoria
          </h2>
          <ArrowLink href="/construcoes">Ver catálogo completo</ArrowLink>
        </div>

        {builds.length > 0 ? (
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {builds.map((build, index) => (
              <BuildCard key={build.id} build={build} index={index + 1} categoryName={category.short} />
            ))}
          </div>
        ) : (
          <div className="mt-6 border-2 border-dashed border-ink/40 p-10 text-center">
            <p className="u-label text-cobalt">Ainda não há construções publicadas aqui</p>
            <h3 className="u-display mt-3 text-2xl sm:text-3xl">Seja a primeira pessoa.</h3>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-ink/65">
              Use um dos prompts abaixo no seu agente, teste em um alvo seu e publique o resultado.
              A curadoria confere o link, as evidências e a licença antes de listar.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link
                href="/enviar"
                className="u-label inline-flex min-h-11 items-center bg-cobalt px-4 py-3 text-white u-ease hover:bg-ink"
              >
                Enviar construção →
              </Link>
              <Link
                href="/comecar"
                className="u-label inline-flex min-h-11 items-center border border-ink px-4 py-3 u-ease hover:bg-ink hover:text-paper"
              >
                Ver o guia
              </Link>
            </div>
          </div>
        )}

        <div className="mt-8 border-2 border-ink bg-ink p-5 text-paper">
          <p className="u-label text-cobalt-dim">Antes de mergulhar</p>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-paper/80">
            {category.slug === "security-research" || category.slug === "firmware"
              ? "Esta categoria tem riscos maiores: revise o escopo, prefira ambiente isolado e nunca teste em sistemas de terceiros sem autorização escrita. Firmware pode inutilizar um aparelho — só grave depois de saber como recuperar."
              : "Confirme que o alvo é seu ou autorizado, prefira uma cópia descartável e registre as evidências. Se o projeto original for de outra pessoa, cite, link e respeite a licença."}
          </p>
          <Link
            href="/sobre"
            className="u-label mt-4 inline-flex min-h-11 items-center border border-paper/40 px-4 py-3 u-ease hover:bg-paper hover:text-ink"
          >
            Ler o uso responsável →
          </Link>
        </div>
      </section>

      {prompts.length > 0 ? (
        <section aria-labelledby="prompts-categoria" className="border-t-2 border-ink bg-cloud">
          <div className="mx-auto max-w-[1600px] px-4 py-10 sm:px-8 sm:py-14">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-ink/20 pb-4">
              <div>
                <p className="u-label text-cobalt">Comece por aqui</p>
                <h2 id="prompts-categoria" className="u-display mt-2 text-3xl sm:text-4xl">
                  Prompts que combinam com {category.short}
                </h2>
              </div>
              <ArrowLink href="/prompts">Ver todos os prompts</ArrowLink>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {prompts.map((prompt) => (
                <PromptCard key={prompt.id} prompt={prompt} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section aria-labelledby="outras-categorias" className="border-t-2 border-ink">
        <div className="mx-auto max-w-[1600px] px-4 py-10 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-ink/20 pb-4">
            <h2 id="outras-categorias" className="u-display text-2xl sm:text-3xl">
              Explore outras famílias
            </h2>
            <ArrowLink href="/categorias">Todas as categorias</ArrowLink>
          </div>
          <ul className="mt-4 grid gap-px border border-ink/20 bg-ink/15 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/categorias/${item.slug}`}
                  className="flex h-full flex-col justify-between bg-paper p-4 u-ease hover:bg-cobalt-dim"
                >
                  <span className="font-display text-lg font-bold leading-tight">{item.name}</span>
                  <span className="u-label-sm mt-3 flex items-center justify-between text-ink/50">
                    {String(item.total).padStart(2, "0")} construções
                    <span aria-hidden="true" className="text-cobalt">→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
