import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { AiReleaseSummary } from "@/components/ai-release-summary";
import { PageHeader } from "@/components/ui";
import { fetchOfficialReleases } from "@/lib/releases";

export const metadata: Metadata = {
  title: "Novidades",
  description:
    "Lançamentos oficiais recentes do REA, Ghidra e Frida lidos diretamente do GitHub, com atualização diária e resumo opcional por IA.",
};

// Revalidação diária: mantém o conteúdo atualizado sem sobrecarregar a API do GitHub.
export const revalidate = 86400;

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

export default async function NovidadesPage() {
  const { releases, fetchedAt, failed } = await fetchOfficialReleases();

  return (
    <>
      <PageHeader
        kicker="Lançamentos oficiais · atualização diária"
        breadcrumb={[{ href: "/novidades", label: "Novidades" }]}
        title={
          <>
            Novidades <span className="text-cobalt">direto da fonte.</span>
          </>
        }
        intro={
          <p>
            Lançamentos recentes do REA, Ghidra e Frida lidos automaticamente das APIs públicas do
            GitHub. Nenhuma versão ou nota é inventada — cada item leva à página oficial da release.
          </p>
        }
        meta={[
          { label: "Fontes oficiais", value: "3 projetos" },
          { label: "Releases exibidas", value: String(releases.length) },
          { label: "Última consulta", value: formatDate(fetchedAt) },
          { label: "Cache", value: "24 horas" },
        ]}
      />

      <AiReleaseSummary />

      <div className="mx-auto max-w-[1600px] px-4 py-10 sm:px-8 sm:py-14">
        {failed.length > 0 && (
          <div className="mb-8 border-l-4 border-amber-600 bg-amber-50 p-4 text-sm text-amber-900">
            Não foi possível consultar agora: {failed.join(", ")}. Os demais projetos continuam
            exibidos abaixo.
          </div>
        )}

        {releases.length === 0 ? (
          <div className="border-2 border-ink bg-white p-10 text-center">
            <p className="u-display text-2xl sm:text-3xl">
              Nenhuma release carregada neste momento.
            </p>
            <p className="mt-3 text-sm text-ink/65">
              A API pública do GitHub pode estar temporariamente indisponível. Tente novamente mais
              tarde.
            </p>
          </div>
        ) : (
          <div className="grid gap-px overflow-hidden border-2 border-ink bg-ink/20 md:grid-cols-2 lg:grid-cols-3">
            {releases.map((release) => (
              <article
                key={`${release.repo}-${release.tagName}`}
                className="flex flex-col justify-between bg-white p-6 u-ease hover:bg-cobalt-dim/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="u-label-sm bg-ink px-2 py-1 text-paper">{release.label}</span>
                    <span className="u-label-sm text-ink/55">{formatDate(release.publishedAt)}</span>
                  </div>
                  <p className="u-mono mt-4 text-xs text-cobalt">{release.tagName}</p>
                  <h2 className="mt-2 font-display text-xl font-bold tracking-tight text-ink">
                    {release.title}
                  </h2>
                  {release.summary ? (
                    <p className="mt-3 text-sm leading-relaxed text-ink/70">{release.summary}</p>
                  ) : null}
                </div>
                <a
                  href={release.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="u-label-sm mt-6 inline-flex items-center gap-1.5 text-cobalt underline-offset-4 hover:underline"
                >
                  Ver notas oficiais no GitHub
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        )}

        <section className="mt-12 grid gap-px overflow-hidden border-2 border-ink bg-ink/20 md:grid-cols-3">
          <div className="bg-paper p-6">
            <p className="font-display font-semibold">Transparência</p>
            <p className="mt-2 text-sm leading-relaxed text-ink/65">
              Os dados vêm diretamente de{" "}
              <code className="u-mono text-xs">api.github.com</code> para REA, Ghidra e Frida.
            </p>
          </div>
          <div className="bg-paper p-6">
            <p className="font-display font-semibold">Atualização</p>
            <p className="mt-2 text-sm leading-relaxed text-ink/65">
              A leitura é refeita uma vez por dia em cache. A data da última consulta bem-sucedida
              aparece no cabeçalho.
            </p>
          </div>
          <div className="bg-paper p-6">
            <p className="font-display font-semibold">Resumo com IA</p>
            <p className="mt-2 text-sm leading-relaxed text-ink/65">
              O quadro de resumo, quando aparece, é o único trecho escrito por IA — e só resume as
              releases recebidas. Pode conter erros.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
