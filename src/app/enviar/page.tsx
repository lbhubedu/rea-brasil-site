import Link from "next/link";
import { SubmitForm } from "@/components/submit-form";
import { PageHeader } from "@/components/ui";
import { getCategoriesWithCounts, getRecentSubmissions } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Enviar uma construção",
  description:
    "Publicou algo feito com REA? Envie o link, conte o que foi feito em linguagem simples e entre para o diretório Rea Brasil LB.",
};

export default async function EnviarPage() {
  const [categories, recent] = await Promise.all([
    getCategoriesWithCounts(),
    getRecentSubmissions(6),
  ]);

  return (
    <>
      <PageHeader
        kicker="Colaboração · curadoria humana"
        breadcrumb={[{ href: "/enviar", label: "Enviar build" }]}
        title={
          <>
            O que você construiu
            <br />
            <span className="text-cobalt">merece ser visto.</span>
          </>
        }
        intro={
          <p>
            Se você usou o REA para entender, documentar, integrar ou reconstruir algo, envie o
            link. Não precisa ser um projeto gigante: uma automação de duas horas bem explicada já
            ajuda muita gente. A curadoria confere o link, as evidências e a licença antes de
            publicar.
          </p>
        }
        meta={[
          { label: "Custo", value: "grátis" },
          { label: "Revisão", value: "manual" },
          { label: "Categorias", value: String(categories.length) },
          { label: "Idioma", value: "PT-BR" },
        ]}
      />

      <div className="mx-auto grid max-w-[1600px] gap-8 px-4 py-10 sm:px-8 sm:py-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SubmitForm categories={categories.map((c) => ({ slug: c.slug, name: c.name }))} />
        </div>

        <aside className="lg:col-span-5">
          <div className="border-2 border-ink bg-cloud p-5">
            <p className="u-label text-cobalt">O que a curadoria verifica</p>
            <ol className="mt-4 space-y-4">
              {[
                {
                  title: "Link aberto e funcional",
                  text: "Repositório, artigo ou demonstração que qualquer pessoa possa abrir.",
                },
                {
                  title: "Escopo declarado",
                  text: "Qual era o alvo, o que foi investigado e com quais ferramentas.",
                },
                {
                  title: "Evidência mínima",
                  text: "Pelo menos uma prova do que foi descoberto: trecho, endereço, captura ou teste.",
                },
                {
                  title: "Licença e crédito",
                  text: "Conteúdo próprio ou aberto. Autores e projetos originais citados.",
                },
                {
                  title: "Uso responsável",
                  text: "Alvo do próprio autor, autorizado, offline ou open source. Sem burlar proteções.",
                },
              ].map((item, index) => (
                <li key={item.title} className="flex gap-3">
                  <span className="u-label-sm mt-0.5 shrink-0 text-cobalt">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-display text-base font-bold leading-snug">{item.title}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-ink/65">{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-4 border-2 border-ink bg-ink p-5 text-paper">
            <p className="u-label text-cobalt-dim">Antes de enviar</p>
            <p className="mt-3 text-sm leading-relaxed text-paper/80">
              Tem certeza de que o material pode ser publicado? Não envie dados pessoais, chaves,
              capturas com informações sensíveis ou código que você não tem direito de compartilhar.
            </p>
            <Link
              href="/sobre#uso"
              className="u-label mt-4 inline-flex min-h-11 items-center border border-paper/40 px-4 py-3 u-ease hover:bg-paper hover:text-ink"
            >
              Ler o uso responsável →
            </Link>
          </div>

          {recent.length > 0 ? (
            <div className="mt-4 border-2 border-ink bg-paper">
              <p className="u-label border-b border-ink/20 px-4 py-3 text-ink/60">
                Na fila de revisão
              </p>
              <ul className="divide-y divide-ink/15">
                {recent.map((item) => (
                  <li key={item.id} className="px-4 py-3">
                    <p className="font-display text-sm font-bold leading-snug">{item.name}</p>
                    <p className="u-label-sm mt-1 text-ink/50">
                      {item.categorySlug} · {item.status} ·{" "}
                      {new Intl.DateTimeFormat("pt-BR", { dateStyle: "short" }).format(
                        new Date(item.createdAt),
                      )}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="mt-4 border border-dashed border-ink/30 bg-paper p-4">
              <p className="u-label-sm text-ink/50">Nenhum envio ainda</p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/65">
                A fila de revisão está vazia. A primeira construção publicada por aqui pode ser a
                sua.
              </p>
            </div>
          )}
        </aside>
      </div>
    </>
  );
}
