"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Erro no Rea Brasil LB:", error);
  }, [error]);

  return (
    <section className="mx-auto max-w-[1600px] px-4 py-16 sm:px-8 sm:py-24">
      <p className="u-label text-cobalt">Erro inesperado</p>
      <h1 className="u-display mt-5 text-5xl sm:text-7xl">
        ALGO SAIU
        <br />
        <span className="text-cobalt">DO SCRIPT.</span>
      </h1>
      <p className="mt-6 max-w-xl text-sm leading-relaxed text-ink/70">
        O catálogo ou o gerador não conseguiram carregar agora. Isso costuma ser temporário — pode
        ser o banco iniciando ou uma API gratuita fora do ar. Tente novamente; se persistir, os
        prompts continuam disponíveis na página de prompts.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={reset}
          className="u-label inline-flex min-h-11 items-center bg-cobalt px-5 py-3 text-white u-ease hover:bg-ink"
        >
          Tentar novamente
        </button>
        <Link
          href="/prompts"
          className="u-label inline-flex min-h-11 items-center border border-ink px-4 py-3 u-ease hover:bg-ink hover:text-paper"
        >
          Usar um prompt
        </Link>
        <Link
          href="/"
          className="u-label inline-flex min-h-11 items-center px-3 py-3 text-cobalt u-ease hover:underline"
        >
          Voltar ao início →
        </Link>
      </div>
    </section>
  );
}
