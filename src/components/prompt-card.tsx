"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Prompt } from "@/db/schema";
import { CopyButton } from "@/components/copy-button";
import { Pill } from "@/components/ui";

function labelFor(token: string): string {
  return token.replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());
}

export function PromptCard({ prompt, compact = false }: { prompt: Prompt; compact?: boolean }) {
  const [values, setValues] = useState<Record<string, string>>({});

  const tokens = useMemo(() => {
    const found = prompt.template.match(/\{\{([a-z0-9_]+)\}\}/g) ?? [];
    return Array.from(new Set(found.map((token) => token.slice(2, -2))));
  }, [prompt.template]);

  const filled = tokens.filter((token) => (values[token] ?? "").trim().length > 0).length;

  const assembled = useMemo(
    () =>
      prompt.template.replace(/\{\{([a-z0-9_]+)\}\}/g, (_match, token: string) => {
        const value = values[token]?.trim();
        return value ? value : `<${token.replace(/_/g, " ")}>`;
      }),
    [prompt.template, values],
  );

  const parts = prompt.template.split(/(\{\{[a-z0-9_]+\}\})/g);

  return (
    <article className="flex h-full flex-col border-2 border-ink bg-paper">
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/20 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <Pill tone="ink">{prompt.category}</Pill>
          <span className="u-label-sm text-ink/50">{prompt.level}</span>
        </div>
        <span className="u-label-sm text-ink/50">
          {filled} de {tokens.length} preenchidos
        </span>
      </header>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="font-display text-xl font-bold leading-tight tracking-tight sm:text-2xl">
          {prompt.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink/65">
          <span className="u-label-sm mr-1.5 text-cobalt">Entrega</span>
          {prompt.goal}
        </p>

        <div className="mt-4 border border-ink/25 bg-white p-3.5 sm:p-4">
          <p className="u-label-sm mb-2 text-ink/45">Prompt — preencha os campos em azul</p>
          <p className="u-mono text-[13px] leading-7 text-ink/85">
            {parts.map((part, index) => {
              const match = part.match(/^\{\{([a-z0-9_]+)\}\}$/);
              if (!match) return <span key={`${index}-text`}>{part}</span>;
              const token = match[1];
              return (
                <input
                  key={`${index}-${token}`}
                  value={values[token] ?? ""}
                  onChange={(event) =>
                    setValues((current) => ({ ...current, [token]: event.target.value }))
                  }
                  placeholder={`<${token.replace(/_/g, " ")}>`}
                  aria-label={`Preencha: ${labelFor(token)}`}
                  className="mx-1 inline-block w-full max-w-[15rem] border-b-2 border-cobalt bg-cobalt-dim/60 px-1.5 py-0.5 font-mono text-[13px] text-ink placeholder:text-cobalt/60 focus:bg-white"
                />
              );
            })}
          </p>
        </div>

        <details className="mt-3 group">
          <summary className="u-label cursor-pointer text-ink/60 u-ease hover:text-cobalt">
            Ver prompt montado
          </summary>
          <pre className="u-mono mt-2 max-h-56 overflow-auto whitespace-pre-wrap border border-ink/20 bg-cloud p-3 text-[12px] leading-5">
            {assembled}
          </pre>
        </details>

        {!compact ? (
          <p className="u-mono mt-3 border-l-4 border-cobalt pl-3 text-xs leading-relaxed text-ink/65">
            <span className="u-label-sm mr-1 text-ink">Dica</span>
            {prompt.tip}
          </p>
        ) : null}

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
          <CopyButton text={assembled} label="Copiar prompt" copiedLabel="Prompt copiado" variant="ink" />
          <button
            type="button"
            onClick={() => setValues({})}
            className="u-label inline-flex min-h-11 items-center border border-ink/40 px-4 py-3 text-ink/70 u-ease hover:border-ink hover:bg-cloud hover:text-ink"
          >
            Limpar
          </button>
          <Link
            href={`/gerador?modelo=${prompt.slug}`}
            className="u-label inline-flex min-h-11 items-center px-2 py-3 text-cobalt u-ease hover:underline"
          >
            Personalizar com IA →
          </Link>
        </div>
      </div>
    </article>
  );
}
