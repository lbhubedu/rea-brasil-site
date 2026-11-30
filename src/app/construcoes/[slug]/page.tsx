import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BuildCard } from "@/components/build-card";
import { PromptCard } from "@/components/prompt-card";
import { ArrowLink, PageHeader, Pill } from "@/components/ui";
import {
  getBuildBySlug,
  getCategoriesWithCounts,
  getPromptsByCategory,
  getRelatedBuilds,
} from "@/lib/data";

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
  const build = await getBuildBySlug(slug);
  if (!build) return { title: "Construção não encontrada" };
  return { title: build.name, description: build.summary };
}

export default async function BuildPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const build = await getBuildBySlug(slug);
  if (!build) notFound();

  const [categories, related, prompts] = await Promise.all([
    getCategoriesWithCounts(),
    getRelatedBuilds(build.categorySlug, build.slug, 3),
    getPromptsByCategory(promptCategoryBySlug[build.categorySlug] ?? "Qualquer programa", 2),
  ]);

  const category = categories.find((item) => item.slug === build.categorySlug);
  const metrics = build.metrics ?? [];

  return (
    <>
      <PageHeader
        kicker={`${category?.name ?? "Construção"} · ${build.sourceType}`}
        breadcrumb={[
          { href: "/construcoes", label: "Construções" },
          { href: `/construcoes/${build.slug}`, label: build.name },
        ]}
        title={
          <>
            {build.name}
            {build.pick ? <span className="ml-3 align-middle text-cobalt">★</span> : null}
          </>
        }
        intro={<p>{build.summary}</p>}
        meta={[
          { label: "Autor", value: build.authorName },
          { label: "Fonte", value: build.sourceType },
          { label: "Linguagem", value: build.language ?? "não informada" },
          { label: "Categoria", value: category?.short ?? build.categorySlug },
        ]}
      />

      <div className="mx-auto grid max-w-[1600px] gap-10 px-4 py-10 sm:px-8 sm:py-14 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <section aria-labelledby="resumo-titulo">
            <div className="flex flex-wrap items-center gap-2">
              <Pill tone="cobalt">Fonte verificável</Pill>
              <Pill>{build.categorySlug}</Pill>
              {build.language ? <Pill>{build.language}</Pill> : null}
            </div>
            <h2 id="resumo-titulo" className="u-display mt-4 text-3xl sm:text-4xl">
              O que foi feito
            </h2>
            <div className="u-prose mt-4">
              <p>{build.summary}</p>
              <p>
                O projeto acima foi construído por <strong>{build.authorName}</strong> e publicado
                como <strong>{build.sourceType}</strong>. Esta ficha é uma tradução e uma
                explicação em português do Brasil feita pelo Rea Brasil LB — o mérito, o código e a
                responsabilidade pelo conteúdo original são do autor. Abra a fonte antes de tirar
                conclusões e confira licença, escopo e limitações.
              </p>
            </div>
          </section>

          {metrics.length > 0 ? (
            <section aria-labelledby="metricas-titulo" className="mt-10">
              <h2 id="metricas-titulo" className="u-display text-2xl sm:text-3xl">
                Números informados pelo autor
              </h2>
              <dl className="mt-4 grid gap-px overflow-hidden border-2 border-ink bg-ink/20 sm:grid-cols-2">
                {metrics.map((metric) => (
                  <div key={metric.label} className="bg-paper p-4">
                    <dt className="u-label-sm text-ink/55">{metric.label}</dt>
                    <dd className="mt-1 font-display text-lg font-bold leading-snug">{metric.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-2 text-xs text-ink/50">
                Números reproduzidos da fonte original. Não foram verificados de forma independente
                pelo Rea Brasil LB.
              </p>
            </section>
          ) : null}

          <section aria-labelledby="metodo-titulo" className="mt-10">
            <h2 id="metodo-titulo" className="u-display text-2xl sm:text-3xl">
              Como esse tipo de trabalho é feito
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/65">
              Os detalhes variam, mas o caminho é sempre parecido. Use esta sequência como roteiro
              para estudar o repositório original.
            </p>
            <ol className="mt-4 divide-y divide-ink/20 border-2 border-ink">
              {[
                {
                  title: "Escolher um alvo e uma pergunta",
                  text: `No caso, entender como o projeto ${build.name} resolve o problema proposto — uma funcionalidade por vez.`,
                },
                {
                  title: "Coletar evidências com o REA",
                  text: "Ler o código, seguir chamadas, registrar requisições e anotar os endereços. Sem execução até saber o que executa e por quê.",
                },
                {
                  title: "Escrever a regra em palavras simples",
                  text: "Transformar o que era técnico em uma descrição que qualquer pessoa entenda — e que possa ser testada.",
                },
                {
                  title: "Reconstruir com escolhas próprias",
                  text: "Implementar do zero, com a sua stack e a sua identidade visual. Sem copiar código, marca ou recurso proprietário.",
                },
                {
                  title: "Provar a paridade",
                  text: "Rodar as mesmas entradas no original e na sua versão, comparar resultados e listar o que ainda diverge.",
                },
              ].map((step, index) => (
                <li key={step.title} className="flex gap-4 bg-paper p-4">
                  <span className="u-label shrink-0 text-cobalt">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold leading-snug">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink/70">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="aviso-titulo" className="mt-10 border-2 border-ink bg-ink p-5 text-paper">
            <h2 id="aviso-titulo" className="u-label text-cobalt-dim">
              Antes de reproduzir
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-paper/80">
              Alguns projetos analisam software comercial. Isso é aceitável quando você tem o
              produto, quando o objetivo é interoperabilidade ou quando existe autorização — mas
              não autoriza redistribuir código, ativos ou contornar proteções. Leia a licença do
              repositório e a lei do seu país. Na dúvida, escolha um alvo aberto.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href="/sobre"
                className="u-label inline-flex min-h-11 items-center border border-paper/40 px-4 py-3 u-ease hover:bg-paper hover:text-ink"
              >
                Uso responsável →
              </Link>
              <Link
                href="/comecar#etica"
                className="u-label inline-flex min-h-11 items-center border border-paper/40 px-4 py-3 u-ease hover:bg-paper hover:text-ink"
              >
                Guia de ética →
              </Link>
            </div>
          </section>
        </div>

        <aside aria-label="Ficha técnica" className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <div className="border-2 border-ink bg-paper">
              <p className="u-label border-b border-ink/20 px-4 py-3 text-cobalt">Ficha técnica</p>
              <dl className="divide-y divide-ink/15">
                {[
                  { label: "Autor", value: build.authorName },
                  { label: "Perfil", value: build.authorHandle ?? "não informado" },
                  { label: "Tipo de fonte", value: build.sourceType },
                  { label: "Categoria", value: category?.name ?? build.categorySlug },
                  { label: "Linguagem", value: build.language ?? "não informada" },
                  { label: "Destaque", value: build.pick ? "Escolha do editor" : "Catálogo" },
                ].map((item) => (
                  <div key={item.label} className="px-4 py-3">
                    <dt className="u-label-sm text-ink/50">{item.label}</dt>
                    <dd className="mt-0.5 text-sm leading-snug">{item.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="grid gap-2 p-4">
                <a
                  href={build.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="u-label inline-flex min-h-11 items-center justify-center gap-2 bg-cobalt px-4 py-3 text-white u-ease hover:bg-ink"
                >
                  Abrir a fonte original <span aria-hidden="true">↗</span>
                </a>
                <Link
                  href={`/gerador?alvo=${encodeURIComponent(build.name)}&modelo=${encodeURIComponent("recuperar-regra-e-reconstruir")}`}
                  className="u-label inline-flex min-h-11 items-center justify-center gap-2 border border-ink px-4 py-3 u-ease hover:bg-ink hover:text-paper"
                >
                  Gerar prompt parecido <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            <div className="mt-4 border border-ink/25 bg-cloud p-4">
              <p className="u-label-sm text-ink/55">Categoria</p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/70">{category?.plain}</p>
              <Link
                href={`/categorias/${build.categorySlug}`}
                className="u-label-sm mt-3 inline-block text-cobalt u-ease hover:underline"
              >
                Ver todas as construções de {category?.short ?? build.categorySlug} →
              </Link>
            </div>
          </div>
        </aside>
      </div>

      {related.length > 0 ? (
        <section aria-labelledby="relacionadas-titulo" className="border-t-2 border-ink">
          <div className="mx-auto max-w-[1600px] px-4 py-10 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 id="relacionadas-titulo" className="u-display text-2xl sm:text-3xl">
                Construções parecidas
              </h2>
              <ArrowLink href={`/categorias/${build.categorySlug}`}>Ver a categoria</ArrowLink>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {related.map((item, index) => (
                <BuildCard
                  key={item.id}
                  build={item}
                  index={index + 1}
                  categoryName={category?.name}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {prompts.length > 0 ? (
        <section aria-labelledby="prompts-relacionados" className="border-t-2 border-ink bg-cloud">
          <div className="mx-auto max-w-[1600px] px-4 py-10 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 id="prompts-relacionados" className="u-display text-2xl sm:text-3xl">
                Prompts para um projeto assim
              </h2>
              <ArrowLink href="/prompts">Biblioteca completa</ArrowLink>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {prompts.map((prompt) => (
                <PromptCard key={prompt.id} prompt={prompt} compact />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
