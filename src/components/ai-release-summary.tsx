"use client";

import { useEffect, useState } from "react";

type SummaryState = {
  status: "loading" | "ok" | "hidden";
  summary?: string;
  provider?: string;
  model?: string;
};

// Resumo opcional, claramente identificado como texto de IA. Se o serviço
// falhar, o quadro simplesmente não aparece: os dados originais seguem visíveis.
export function AiReleaseSummary() {
  const [state, setState] = useState<SummaryState>({ status: "loading" });

  useEffect(() => {
    fetch("/api/novidades-resumo")
      .then(async (response) => {
        if (!response.ok) throw new Error("indisponível");
        const data = (await response.json()) as {
          summary?: string;
          provider?: string;
          model?: string;
        };
        if (!data.summary) throw new Error("vazio");
        setState({
          status: "ok",
          summary: data.summary,
          provider: data.provider,
          model: data.model,
        });
      })
      .catch(() => setState({ status: "hidden" }));
  }, []);

  if (state.status !== "ok") return null;

  return (
    <section className="border-b-2 border-ink bg-mist">
      <div className="mx-auto max-w-[1600px] px-4 py-7 sm:px-8 sm:py-9">
        <p className="u-label text-cobalt">Resumo gerado por IA · pode conter erros</p>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink">{state.summary}</p>
        <p className="u-label-sm mt-4 text-ink/50">
          Gerado por {state.provider?.toUpperCase()} ({state.model}) · resumiu apenas as releases
          exibidas abaixo
        </p>
      </div>
    </section>
  );
}
