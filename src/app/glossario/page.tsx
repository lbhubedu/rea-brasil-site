import Link from "next/link";
import { PageHeader } from "@/components/ui";
import { glossary } from "@/db/seed-data";

export const metadata = {
  title: "Glossário de engenharia reversa sem jargão",
  description:
    "De binário a WebAssembly: os termos da engenharia reversa explicados em português simples, com analogias e exemplos.",
};

export default function GlossarioPage() {
  const sorted = [...glossary].sort((a, b) =>
    a.term.localeCompare(b.term, "pt-BR", { sensitivity: "base" }),
  );
  const letters = Array.from(
    new Set(sorted.map((item) => item.term.charAt(0).toUpperCase())),
  ).sort((a, b) => a.localeCompare(b, "pt-BR"));

  return (
    <>
      <PageHeader
        kicker="Glossário · português simples"
        breadcrumb={[{ href: "/glossario", label: "Glossário" }]}
        title={
          <>
            Nenhum termo
            <br />
            <span className="text-cobalt">sem tradução.</span>
          </>
        }
        intro={
          <>
            <p>
              A engenharia reversa tem um vocabulário próprio — e boa parte dele vem do inglês. Aqui
              estão {sorted.length} termos explicados como você explicaria para alguém que nunca
              abriu um terminal.
            </p>
            <p className="mt-3 text-sm text-ink/60">
              Não é um dicionário formal: é um guia de bolso. Se um termo aparecer em um prompt e
              você não souber o que é, volte aqui.
            </p>
          </>
        }
        meta={[
          { label: "Termos", value: String(sorted.length) },
          { label: "Seções", value: `${letters.length} letras` },
          { label: "Jargão", value: "Zero" },
          { label: "Idioma", value: "PT-BR" },
        ]}
      />

      <nav aria-label="Índice alfabético" className="border-b-2 border-ink bg-cloud">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center gap-1.5 px-4 py-3 sm:px-8">
          <span className="u-label-sm mr-2 text-ink/50">Ir para:</span>
          {letters.map((letter) => (
            <a
              key={letter}
              href={`#letra-${letter}`}
              className="u-label-sm flex h-8 w-8 items-center justify-center border border-ink/25 bg-paper u-ease hover:border-cobalt hover:bg-cobalt hover:text-white"
            >
              {letter}
            </a>
          ))}
          <Link href="/comecar" className="u-label-sm ml-auto text-cobalt u-ease hover:underline">
            Voltar ao guia →
          </Link>
        </div>
      </nav>

      <div className="mx-auto max-w-[1600px] px-4 py-10 sm:px-8 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {letters.map((letter) => {
              const items = sorted.filter(
                (item) => item.term.charAt(0).toUpperCase() === letter,
              );
              return (
                <section key={letter} id={`letra-${letter}`} className="scroll-mt-24">
                  <div className="flex items-center gap-3 border-b-2 border-ink pb-2">
                    <span className="font-display text-3xl font-bold text-cobalt">{letter}</span>
                    <span className="u-label-sm text-ink/40">
                      {items.length} {items.length === 1 ? "termo" : "termos"}
                    </span>
                  </div>
                  <dl className="divide-y divide-ink/15">
                    {items.map((item) => (
                      <div key={item.term} className="py-4">
                        <dt className="font-display text-lg font-bold leading-snug tracking-tight">
                          {item.term}
                        </dt>
                        <dd className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink/70">
                          {item.plain}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </section>
              );
            })}
          </div>

          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <div className="border-2 border-ink bg-ink p-5 text-paper">
                <p className="u-label text-cobalt-dim">Regra de bolso</p>
                <p className="mt-3 font-display text-2xl font-bold leading-tight">
                  Se a resposta não cita a prova, ainda não é uma descoberta.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-paper/75">
                  Evidência é um arquivo, uma função, um endereço ou um comportamento observado.
                  Sem isso, trate como hipótese — e teste.
                </p>
              </div>

              <div className="mt-4 border-2 border-ink bg-paper p-5">
                <p className="u-label-sm text-ink/55">Continue aprendendo</p>
                <ul className="mt-3 space-y-2">
                  {[
                    { href: "/comecar", label: "Guia para leigos em 6 passos" },
                    { href: "/prompts", label: "Biblioteca REAP com campos interativos" },
                    { href: "/construcoes", label: "Construções reais comentadas" },
                    { href: "/gerador", label: "Gerar prompt personalizado" },
                  ].map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="flex items-center justify-between gap-2 border-b border-ink/15 py-2 text-sm u-ease hover:text-cobalt"
                      >
                        {item.label} <span aria-hidden="true">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
