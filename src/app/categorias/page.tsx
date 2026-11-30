import Link from "next/link";
import { ArrowLink, PageHeader } from "@/components/ui";
import { getCategoriesWithCounts, getStats } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Casos de uso — 15 tipos de alvo",
  description:
    "Binários nativos, Android, iOS, Electron, web, jogos, firmware, protocolos, Wasm, integrações e mais: escolha o tipo de software que você quer investigar.",
};

export default async function CategoriasPage() {
  const [categories, stats] = await Promise.all([getCategoriesWithCounts(), getStats()]);
  const totalBuilds = categories.reduce((sum, category) => sum + category.total, 0);

  return (
    <>
      <PageHeader
        kicker="Casos de uso · guia por tipo de alvo"
        breadcrumb={[{ href: "/categorias", label: "Categorias" }]}
        title={
          <>
            15 famílias de software.
            <br />
            Uma pergunta para <span className="text-cobalt">cada.</span>
          </>
        }
        intro={
          <>
            Cada tipo de alvo tem ferramentas, cuidados e perguntas diferentes. Aqui você encontra a
            explicação sem jargão, quantas construções existem naquela família e os prompts que
            funcionam melhor. Comece pelo tipo de coisa que dá vontade de abrir.
          </>
        }
        meta={[
          { label: "Casos de uso", value: String(stats.categories) },
          { label: "Construções", value: String(totalBuilds) },
          { label: "Prompts", value: String(stats.prompts) },
          { label: "Idioma", value: "PT-BR" },
        ]}
      />

      <section aria-labelledby="lista-categorias" className="mx-auto max-w-[1600px] px-4 py-10 sm:px-8 sm:py-14">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-ink/20 pb-4">
          <h2 id="lista-categorias" className="u-label text-ink">
            Escolha o seu ponto de partida
          </h2>
          <p className="u-label-sm text-ink/50">
            {totalBuilds} construções distribuídas · atualizadas a partir da fonte
          </p>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category, index) => (
            <Link
              key={category.slug}
              href={`/categorias/${category.slug}`}
              className="group flex flex-col border-2 border-ink bg-paper p-5 u-ease hover:bg-cobalt-dim"
            >
              <div className="flex items-start justify-between gap-3 border-b border-ink/20 pb-3">
                <div>
                  <p className="u-label-sm text-ink/45">
                    {String(index + 1).padStart(2, "0")} · {category.short}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold leading-tight tracking-tight u-ease group-hover:translate-x-1">
                    {category.name}
                  </h3>
                </div>
                <span className="u-label shrink-0 bg-ink px-2 py-1 text-paper">
                  {String(category.total).padStart(2, "0")}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">{category.plain}</p>
              <p className="mt-3 text-xs leading-relaxed text-ink/50">{category.description}</p>
              <span className="u-label-sm mt-4 flex items-center justify-between text-cobalt">
                Abrir categoria <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="como-usar" className="border-t-2 border-ink bg-cloud">
        <div className="mx-auto grid max-w-[1600px] gap-8 px-4 py-12 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="u-label text-cobalt">Como escolher</p>
            <h2 id="como-usar" className="u-display mt-3 text-3xl sm:text-4xl">
              A categoria é só o começo
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink/70">
              Não existe ordem obrigatória. O melhor alvo é aquele que você tem acesso e curiosidade.
              Mas algumas escolhas são mais fáceis na primeira vez.
            </p>
            <ArrowLink href="/comecar" inverse={false}>
              Ver o guia para leigos
            </ArrowLink>
          </div>
          <div className="grid gap-px border-2 border-ink bg-ink/20 lg:col-span-7 sm:grid-cols-3">
            {[
              {
                label: "Mais fácil",
                title: "Web, JavaScript e Electron",
                text: "Análise estática não exige motor nativo. Você vê o código e as requisições rapidamente.",
              },
              {
                label: "Mais divertido",
                title: "Jogos e formatos",
                text: "A recompensa é visível: uma física, um save, uma fórmula que você consegue testar hoje.",
              },
              {
                label: "Mais avançado",
                title: "Firmware e binários",
                text: "Exige motor de desmontagem, cuidado com o hardware e muita atenção ao escopo.",
              },
            ].map((item) => (
              <div key={item.label} className="bg-cloud p-5">
                <p className="u-label-sm text-cobalt">{item.label}</p>
                <h3 className="mt-2 font-display text-lg font-bold leading-tight">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
