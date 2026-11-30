"use client";

import { useState } from "react";

export function SubscribeForm() {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setMessage(null);
    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website }),
      });
      const data = (await response.json()) as { message?: string; error?: string };
      if (!response.ok) {
        setMessage(data.error ?? "Não foi possível salvar seu e-mail.");
        setStatus("idle");
        return;
      }
      setMessage(data.message ?? "Pronto!");
      setStatus("done");
      setEmail("");
    } catch {
      setMessage("Falha de conexão. Tente novamente.");
      setStatus("idle");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4">
      <input
        type="text"
        name="website"
        value={website}
        onChange={(event) => setWebsite(event.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="sr-only"
      />
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor="email-alertas" className="sr-only">
          Seu e-mail
        </label>
        <input
          id="email-alertas"
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="voce@email.com"
          className="u-field flex-1"
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className="u-label inline-flex min-h-11 items-center justify-center bg-paper px-5 py-3 text-ink u-ease hover:bg-cobalt-dim disabled:opacity-60"
        >
          {status === "sending" ? "Enviando..." : "Quero receber"}
        </button>
      </div>
      {message ? (
        <p aria-live="polite" className="mt-2 text-xs leading-relaxed text-paper/80">
          {message}
        </p>
      ) : (
        <p className="mt-2 text-xs text-paper/55">
          Sem spam. Seus dados ficam no nosso banco e você pode pedir a remoção quando quiser.
        </p>
      )}
    </form>
  );
}
