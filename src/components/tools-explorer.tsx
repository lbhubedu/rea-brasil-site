"use client";

import { ArrowUpRight, Check, GitCompareArrows, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { tools } from "@/data/tools";
import { CopyButton } from "./copy-button";

export function ToolsExplorer() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string[]>(["rea", "leanrea"]);

  const filtered = useMemo(
    () =>
      tools.filter((tool) =>
        `${tool.name} ${tool.summary} ${tool.targets} ${tool.analysis}`
          .toLowerCase()
          .includes(query.toLowerCase()),
      ),
    [query],
  );

  const compared = tools.filter((tool) => selected.includes(tool.slug));

  function toggle(slug: string) {
    setSelected((current) =>
      current.includes(slug)
        ? current.filter((item) => item !== slug)
        : current.length < 3
          ? [...current, slug]
          : current,
    );
  }

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-10 sm:px-8 sm:py-14">
      <section className="border-2 border-ink bg-white">
        <div className="grid border-b-2 border-ink lg:grid-cols-12">
          <div className="p-6 sm:p-8 lg:col-span-8 lg:border-r-2 lg:border-ink">
            <label htmlFor="search-tools" className="u-label mb-2 block text-ink/70">
              Buscar por nome, alvo ou recurso
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-3.5 text-ink/45"
                size={18}
                aria-hidden="true"
              />
              <input
                id="search-tools"
                type="search"
                className="u-field pl-10"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Ex.: Android, Ghidra, headless ou gratuito"
              />
            </div>
          </div>
          <div className="flex flex-col justify-between bg-ink p-6 text-paper sm:p-8 lg:col-span-4">
            <div className="flex items-center gap-3">
              <GitCompareArrows size={24} className="text-cobalt-dim" aria-hidden="true" />
              <p className="u-label text-cobalt-dim">Comparação lado a lado</p>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-paper/75">
              Marque até três ferramentas nos cartões abaixo para atualizar a matriz comparativa.
            </p>
            <p className="u-label mt-4 text-cobalt-dim">{selected.length} de 3 selecionadas</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2">
          {filtered.map((tool, index) => {
            const checked = selected.includes(tool.slug);
            const disabled = selected.length >= 3 && !checked;
            return (
              <article
                key={tool.slug}
                className={`border-b border-ink/25 p-6 sm:p-8 ${
                  index % 2 === 0 ? "md:border-r" : ""
                } ${checked ? "bg-mist" : "bg-white"}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="u-label-sm text-cobalt">
                      Ferramenta {String(tools.indexOf(tool) + 1).padStart(2, "0")}
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                      {tool.name}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggle(tool.slug)}
                    disabled={disabled}
                    aria-pressed={checked}
                    title={disabled ? "Remova uma ferramenta para selecionar outra" : undefined}
                    className={`u-label-sm inline-flex shrink-0 items-center gap-2 border px-3 py-2 u-ease ${
                      checked
                        ? "border-cobalt bg-cobalt text-white"
                        : "border-ink bg-paper text-ink hover:bg-cobalt-dim"
                    } disabled:cursor-not-allowed disabled:opacity-35`}
                  >
                    {checked ? (
                      <Check size={14} aria-hidden="true" />
                    ) : (
                      <GitCompareArrows size={14} aria-hidden="true" />
                    )}
                    {checked ? "Selecionada" : "Comparar"}
                  </button>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-ink/70">{tool.summary}</p>

                <dl className="mt-6 grid gap-x-5 gap-y-4 sm:grid-cols-2">
                  <ToolFact label="Alvos" value={tool.targets} />
                  <ToolFact label="Análise" value={tool.analysis} />
                  <ToolFact label="Precisa de" value={tool.needs} />
                  <ToolFact label="Custo" value={tool.cost} />
                </dl>

                <div className="mt-6 grid gap-3 border-t border-ink/15 pt-5 sm:grid-cols-2">
                  <div>
                    <p className="u-label-sm text-green-800">+ Melhor para</p>
                    <p className="mt-2 text-xs leading-relaxed text-ink/80">{tool.best}</p>
                  </div>
                  <div>
                    <p className="u-label-sm text-red-800">− Atenção</p>
                    <p className="mt-2 text-xs leading-relaxed text-ink/80">{tool.caution}</p>
                  </div>
                </div>

                {tool.install && (
                  <div className="mt-5 flex flex-col gap-3 border border-ink/25 bg-paper p-3 sm:flex-row sm:items-center sm:justify-between">
                    <code className="u-mono overflow-x-auto text-xs">{tool.install}</code>
                    <CopyButton
                      text={tool.install}
                      label="Copiar"
                      variant="outline"
                      className="min-h-9 px-3 py-1.5"
                    />
                  </div>
                )}

                <a
                  href={tool.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="u-label-sm mt-5 inline-flex items-center gap-2 text-cobalt underline-offset-4 hover:underline"
                >
                  Documentação e código
                  <ArrowUpRight size={14} aria-hidden="true" />
                  <span className="sr-only"> (nova aba)</span>
                </a>
              </article>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="p-12 text-center">
            <p className="u-display text-2xl sm:text-3xl">Nenhuma ferramenta encontrada.</p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="u-label mt-5 inline-flex items-center gap-2 border-2 border-ink px-4 py-2.5 u-ease hover:bg-ink hover:text-paper"
            >
              <X size={15} aria-hidden="true" />
              Limpar busca
            </button>
          </div>
        )}
      </section>

      {compared.length > 0 && (
        <section
          aria-labelledby="comparison-title"
          className="mt-10 overflow-x-auto border-2 border-ink bg-white"
        >
          <div className="min-w-[720px]">
            <div className="border-b-2 border-ink p-6 sm:p-8">
              <p className="u-label text-cobalt">Sua seleção</p>
              <h2 id="comparison-title" className="u-display mt-3 text-3xl sm:text-4xl">
                Comparação lado a lado
              </h2>
            </div>
            <div
              className="grid"
              style={{
                gridTemplateColumns: `180px repeat(${compared.length}, minmax(0, 1fr))`,
              }}
            >
              <div className="u-label bg-ink p-4 text-paper">Critério</div>
              {compared.map((tool) => (
                <div
                  key={tool.slug}
                  className="border-l border-paper/25 bg-ink p-4 font-display font-semibold text-paper"
                >
                  {tool.name}
                </div>
              ))}
              {(
                [
                  ["Alvos", "targets"],
                  ["Análise", "analysis"],
                  ["Requisitos", "needs"],
                  ["Custo", "cost"],
                  ["Melhor para", "best"],
                  ["Atenção", "caution"],
                ] as const
              ).map(([label, key], row) => (
                <div key={key} className="col-span-full grid grid-cols-subgrid">
                  <div className={`u-label-sm p-5 ${row % 2 ? "bg-cloud" : "bg-white"}`}>
                    {label}
                  </div>
                  {compared.map((tool) => (
                    <p
                      key={tool.slug}
                      className={`border-l border-ink/15 p-5 text-xs leading-relaxed text-ink/80 ${
                        row % 2 ? "bg-cloud" : "bg-white"
                      }`}
                    >
                      {tool[key]}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="mt-10 border-2 border-ink bg-cobalt-dim p-6 sm:p-8">
        <p className="u-label text-cobalt">Independência editorial</p>
        <p className="mt-3 max-w-4xl text-sm leading-relaxed text-ink/80">
          O Rea Brasil LB é um portal educacional independente e não é afiliado a estes projetos.
          Consulte sempre a documentação oficial: versões, licenças, preços e requisitos podem
          mudar. Ferramentas comerciais precisam ser obtidas e usadas legalmente.
        </p>
      </section>
    </div>
  );
}

function ToolFact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="u-label-sm text-ink/45">{label}</dt>
      <dd className="mt-1 text-xs leading-relaxed text-ink/85">{value}</dd>
    </div>
  );
}
