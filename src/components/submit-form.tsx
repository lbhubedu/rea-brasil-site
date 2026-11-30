"use client";

import Link from "next/link";
import { useState } from "react";

type CategoryOption = { slug: string; name: string };

export function SubmitForm({ categories }: { categories: CategoryOption[] }) {
  const [form, setForm] = useState({
    name: "",
    url: "",
    categorySlug: categories[0]?.slug ?? "",
    summary: "",
    authorName: "",
    contact: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function update(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setError(null);
    setMessage(null);

    try {
      const response = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await response.json()) as { message?: string; error?: string };
      if (!response.ok) {
        setError(data.error ?? "Não conseguimos enviar. Revise os campos.");
        setStatus("idle");
        return;
      }
      setMessage(data.message ?? "Recebido!");
      setStatus("done");
    } catch {
      setError("Falha de conexão. Tente novamente.");
      setStatus("idle");
    }
  }

  if (status === "done") {
    return (
      <div className="border-2 border-ink bg-paper p-6 sm:p-8" aria-live="polite">
        <p className="u-label text-cobalt">Inscrição recebida</p>
        <h2 className="u-display mt-3 text-3xl sm:text-4xl">Obrigado por compartilhar.</h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink/70">{message}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/construcoes"
            className="u-label inline-flex min-h-11 items-center border-2 border-ink px-4 py-3 u-ease hover:bg-ink hover:text-paper"
          >
            Ver construções →
          </Link>
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setForm({
                name: "",
                url: "",
                categorySlug: categories[0]?.slug ?? "",
                summary: "",
                authorName: "",
                contact: "",
              });
            }}
            className="u-label inline-flex min-h-11 items-center px-3 py-3 text-cobalt u-ease hover:underline"
          >
            Enviar outra
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="border-2 border-ink bg-paper p-5 sm:p-8" noValidate={false}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="build-nome" className="u-label-sm text-ink/60">
            Nome da construção <span className="text-cobalt">*</span>
          </label>
          <input
            id="build-nome"
            required
            minLength={3}
            maxLength={120}
            value={form.name}
            onChange={(event) => update("name", event.target.value)}
            placeholder="Ex.: Rebuild do meu app de notas em Rust"
            className="u-field mt-1.5"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="build-url" className="u-label-sm text-ink/60">
            Link público <span className="text-cobalt">*</span>
          </label>
          <input
            id="build-url"
            type="url"
            required
            value={form.url}
            onChange={(event) => update("url", event.target.value)}
            placeholder="https://github.com/… ou um artigo"
            className="u-field mt-1.5"
          />
          <p className="mt-1.5 text-xs text-ink/55">
            Precisa ser um endereço que qualquer pessoa possa abrir e verificar.
          </p>
        </div>

        <div>
          <label htmlFor="build-categoria" className="u-label-sm text-ink/60">
            Categoria <span className="text-cobalt">*</span>
          </label>
          <select
            id="build-categoria"
            value={form.categorySlug}
            onChange={(event) => update("categorySlug", event.target.value)}
            className="u-field mt-1.5"
            required
          >
            {categories.map((category) => (
              <option key={category.slug} value={category.slug}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="build-autor" className="u-label-sm text-ink/60">
            Quem construiu <span className="text-cobalt">*</span>
          </label>
          <input
            id="build-autor"
            required
            minLength={2}
            value={form.authorName}
            onChange={(event) => update("authorName", event.target.value)}
            placeholder="Seu nome ou @"
            className="u-field mt-1.5"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="build-resumo" className="u-label-sm text-ink/60">
            O que foi feito, em linguagem simples <span className="text-cobalt">*</span>
          </label>
          <textarea
            id="build-resumo"
            required
            minLength={20}
            maxLength={900}
            value={form.summary}
            onChange={(event) => update("summary", event.target.value)}
            placeholder="Conte o alvo, a ferramenta usada, o que você descobriu e o que foi construído. Explique como se fosse para um amigo que nunca ouviu falar de engenharia reversa."
            className="u-field mt-1.5"
          />
          <p className="mt-1.5 text-xs text-ink/55">
            {form.summary.length}/900 caracteres · mínimo 20
          </p>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="build-contato" className="u-label-sm text-ink/60">
            Contato (opcional)
          </label>
          <input
            id="build-contato"
            value={form.contact}
            onChange={(event) => update("contact", event.target.value)}
            placeholder="E-mail ou @ — só para a curadoria falar com você"
            className="u-field mt-1.5"
          />
        </div>
      </div>

      <label className="mt-5 flex cursor-pointer items-start gap-3 border border-ink/25 bg-white p-4">
        <input type="checkbox" required className="mt-1 h-4 w-4 accent-[#0047FF]" />
        <span className="text-sm leading-relaxed text-ink/75">
          Confirmo que o material é meu ou está publicado com licença aberta, e que a
          análise respeita os termos de uso e a legislação aplicável.
        </span>
      </label>

      {error ? (
        <p role="alert" className="mt-4 border-l-4 border-cobalt bg-cobalt-dim px-4 py-3 text-sm">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "sending"}
        className="u-label mt-5 inline-flex min-h-12 items-center gap-2 bg-cobalt px-6 py-4 text-white u-ease hover:bg-ink disabled:bg-ink/30"
      >
        {status === "sending" ? "Enviando..." : "Enviar para curadoria"} <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}
