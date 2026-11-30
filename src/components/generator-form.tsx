"use client";

import { useState } from "react";
import { CopyButton } from "@/components/copy-button";
import { goalOptions, levelOptions, targetTypes } from "@/lib/prompt-builder";

type TemplateOption = {
  slug: string;
  title: string;
  category: string;
  adapted?: boolean;
};

type GenerateResponse = {
  id: number | null;
  prompt: string;
  provider: string;
  model: string | null;
  note: string;
  targetName: string;
  createdAt: string;
  error?: string;
};

const providers = [
  {
    value: "auto",
    label: "Automático",
    help: "Consulta os dois provedores em paralelo e usa a primeira resposta adequada.",
  },
  {
    value: "kilogateway",
    label: "Kilo Gateway",
    help: "Modelos gratuitos compatíveis com OpenAI, sem autenticação.",
  },
  {
    value: "pollinations",
    label: "Pollinations",
    help: "Endpoint de texto gratuito e sem chave, bom como segunda opção.",
  },
  {
    value: "template",
    label: "Motor local",
    help: "Monta o prompt sem chamar IA externa. Funciona sempre.",
  },
] as const;

const providerNames: Record<string, string> = {
  auto: "Automático",
  kilogateway: "Kilo Gateway",
  pollinations: "Pollinations",
  template: "Motor local",
};

export function GeneratorForm({
  templates,
  initialTemplate = "",
  initialTarget = "",
  initialGoal = "",
}: {
  templates: TemplateOption[];
  initialTemplate?: string;
  initialTarget?: string;
  initialGoal?: string;
}) {
  const [targetName, setTargetName] = useState(initialTarget);
  const [targetType, setTargetType] = useState<string>(targetTypes[0].value);
  const [goal, setGoal] = useState<string>(
    goalOptions.some((option) => option.value === initialGoal)
      ? initialGoal
      : "entender-funcionalidade",
  );
  const [level, setLevel] = useState("leigo");
  const [provider, setProvider] =
    useState<(typeof providers)[number]["value"]>("auto");
  const [templateSlug, setTemplateSlug] = useState(
    templates.some((template) => template.slug === initialTemplate)
      ? initialTemplate
      : "",
  );
  const defensiveTemplate = templates.some(
    (t) => t.slug === templateSlug && t.adapted,
  );
  const effectiveProvider = defensiveTemplate ? "template" : provider;
  const [focus, setFocus] = useState("");
  const [stack, setStack] = useState("");
  const [authorization, setAuthorization] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<GenerateResponse | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          targetName,
          targetType,
          goal,
          level,
          provider: effectiveProvider,
          focus,
          stack,
          templateSlug: templateSlug || undefined,
          authorization,
        }),
      });
      const data = (await response.json()) as GenerateResponse;
      if (!response.ok) {
        setError(data.error ?? "Não foi possível gerar o prompt agora.");
        setResult(null);
      } else {
        setResult(data);
      }
    } catch {
      setError("Falha de conexão. Verifique sua internet e tente de novo.");
    } finally {
      setLoading(false);
    }
  }

  function download() {
    if (!result) return;
    const blob = new Blob([result.prompt], {
      type: "text/markdown;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    const safeName = result.targetName
      .normalize("NFD")
      .replace(/[^\w\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-")
      .toLowerCase();
    anchor.href = url;
    anchor.download = `prompt-rea-${safeName || "personalizado"}.md`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="grid gap-0 border-t-2 border-ink lg:grid-cols-12">
      <form
        onSubmit={handleSubmit}
        className="border-ink px-4 py-8 sm:px-8 lg:col-span-7 lg:border-r-2 lg:py-10"
        aria-labelledby="form-gerador-titulo"
      >
        <h2 id="form-gerador-titulo" className="u-display text-2xl sm:text-3xl">
          Conte o que você quer investigar
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink/65">
          Quanto mais específico, melhor o prompt. Tudo fica salvo apenas como
          histórico anônimo de gerações — não pedimos login.
        </p>

        <div className="mt-7 grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="alvo" className="u-label-sm text-ink/60">
              App, site ou programa <span className="text-cobalt">*</span>
            </label>
            <input
              id="alvo"
              name="alvo"
              required
              minLength={2}
              maxLength={120}
              value={targetName}
              onChange={(event) => setTargetName(event.target.value)}
              placeholder="Ex.: Spotify Desktop, meu sistema de estoque, jogo DX-Ball..."
              className="u-field mt-1.5"
              aria-describedby="alvo-ajuda"
            />
            <p id="alvo-ajuda" className="mt-1.5 text-xs text-ink/55">
              Use o nome que você conhece. Se for um site, informe o endereço.
            </p>
          </div>

          <div>
            <label htmlFor="tipo" className="u-label-sm text-ink/60">
              Tipo de alvo
            </label>
            <select
              id="tipo"
              value={targetType}
              onChange={(event) => setTargetType(event.target.value)}
              className="u-field mt-1.5"
            >
              {targetTypes.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="objetivo" className="u-label-sm text-ink/60">
              O que você quer no final
            </label>
            <select
              id="objetivo"
              value={goal}
              onChange={(event) => setGoal(event.target.value)}
              className="u-field mt-1.5"
            >
              {goalOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="nivel" className="u-label-sm text-ink/60">
              Seu nível de experiência
            </label>
            <select
              id="nivel"
              value={level}
              onChange={(event) => setLevel(event.target.value)}
              className="u-field mt-1.5"
            >
              {levelOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="modelo-base" className="u-label-sm text-ink/60">
              Modelo base (opcional)
            </label>
            <select
              id="modelo-base"
              value={templateSlug}
              onChange={(event) => setTemplateSlug(event.target.value)}
              className="u-field mt-1.5"
            >
              <option value="">Começar do zero (recomendado)</option>
              {templates.map((template) => (
                <option key={template.slug} value={template.slug}>
                  {template.title} — {template.category}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="foco" className="u-label-sm text-ink/60">
              O que exatamente investigar (opcional)
            </label>
            <textarea
              id="foco"
              value={focus}
              onChange={(event) => setFocus(event.target.value)}
              placeholder="Ex.: como o botão de exportação gera o CSV; como o app descobre que a assinatura venceu; como a velocidade do jogo aumenta."
              className="u-field mt-1.5"
              maxLength={600}
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="stack" className="u-label-sm text-ink/60">
              Sua linguagem, framework ou entrega (opcional)
            </label>
            <input
              id="stack"
              value={stack}
              onChange={(event) => setStack(event.target.value)}
              placeholder="Ex.: Next.js + TypeScript; Python; Rust; só uma especificação em texto"
              className="u-field mt-1.5"
              maxLength={160}
            />
          </div>
        </div>

        <div className="mt-5 border border-ink/25 bg-white p-4">
          <label
            htmlFor="autorizacao"
            className="flex cursor-pointer items-start gap-3"
          >
            <input
              id="autorizacao"
              type="checkbox"
              checked={authorization}
              onChange={(event) => setAuthorization(event.target.checked)}
              className="mt-1 h-4 w-4 shrink-0 accent-[#0047FF]"
            />
            <span className="text-sm leading-relaxed text-ink/75">
              <strong className="font-semibold text-ink">
                Sou dono do alvo ou tenho autorização para analisá-lo.
              </strong>{" "}
              Entendo que o prompt será usado em estudo local,
              interoperabilidade ou no meu próprio produto.
            </span>
          </label>
        </div>

        <fieldset className="mt-6">
          <legend className="u-label-sm text-ink/60">Onde gerar o texto</legend>
          {defensiveTemplate && (
            <p className="mt-2 text-sm text-ink/70">
              Este roteiro usa o motor local para preservar a adaptação
              defensiva, sem enviar os dados a serviços externos.
            </p>
          )}
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {providers
              .filter(
                (option) => !defensiveTemplate || option.value === "template",
              )
              .map((option) => {
                const active = effectiveProvider === option.value;
                return (
                  <label
                    key={option.value}
                    className={`cursor-pointer border-2 p-3 u-ease ${
                      active
                        ? "border-cobalt bg-cobalt-dim"
                        : "border-ink/20 bg-paper hover:border-ink"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="provider"
                        value={option.value}
                        checked={active}
                        onChange={() => setProvider(option.value)}
                        className="h-3.5 w-3.5 accent-[#0047FF]"
                      />
                      <span className="font-display text-sm font-semibold">
                        {option.label}
                      </span>
                      {option.value === "auto" ? (
                        <span className="u-label-sm bg-cobalt px-1.5 py-0.5 text-white">
                          grátis
                        </span>
                      ) : null}
                    </span>
                    <span className="mt-1 block pl-[22px] text-xs leading-relaxed text-ink/60">
                      {option.help}
                    </span>
                  </label>
                );
              })}
          </div>
        </fieldset>

        {error ? (
          <p
            role="alert"
            className="mt-5 border-l-4 border-cobalt bg-cobalt-dim px-4 py-3 text-sm"
          >
            {error}
          </p>
        ) : null}

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={loading || targetName.trim().length < 2}
            className="u-label inline-flex min-h-12 items-center gap-2 bg-cobalt px-6 py-4 text-white u-ease hover:bg-ink disabled:cursor-not-allowed disabled:bg-ink/30"
          >
            {loading ? "Gerando prompt..." : "Gerar meu prompt"}
            <span aria-hidden="true">{loading ? "◌" : "→"}</span>
          </button>
          <p className="u-label-sm text-ink/50">
            Sem chave de API · os provedores correm em paralelo · sempre devolve
            um prompt
          </p>
        </div>
      </form>

      <div className="bg-cloud px-4 py-8 sm:px-8 lg:col-span-5 lg:py-10">
        <div className="lg:sticky lg:top-24">
          <div className="flex items-center justify-between gap-2 border-b border-ink/20 pb-3">
            <h2 className="u-label text-ink">Seu prompt personalizado</h2>
            {result ? (
              <span className="u-label-sm border border-ink/25 bg-white px-2 py-1">
                {providerNames[result.provider] ?? result.provider}
                {result.model ? ` · ${result.model}` : ""}
              </span>
            ) : null}
          </div>

          {loading ? (
            <div
              aria-live="polite"
              className="mt-4 border border-ink/20 bg-white p-5"
            >
              <p className="u-label-sm text-cobalt">Montando seu prompt</p>
              <div className="mt-4 space-y-2" aria-hidden="true">
                {[100, 88, 94, 70, 96, 60, 90, 76].map((width, index) => (
                  <div
                    key={index}
                    className="h-2.5 animate-pulse bg-ink/10"
                    style={{ width: `${width}%` }}
                  />
                ))}
              </div>
              <p className="mt-4 text-xs leading-relaxed text-ink/55">
                {effectiveProvider === "template"
                  ? "Montando o texto em português com o modelo escolhido, sem chamar uma IA externa."
                  : "Aguardando o provedor de IA. Se ele não responder, o motor local monta o texto personalizado."}
              </p>
            </div>
          ) : result ? (
            <div aria-live="polite" className="mt-4">
              <p className="u-mono border-l-4 border-cobalt bg-cobalt-dim px-3 py-2 text-xs leading-relaxed">
                {result.note}
              </p>
              <div className="mt-3 border-2 border-ink bg-white">
                <div className="flex items-center justify-between gap-2 border-b border-ink/20 px-3 py-2">
                  <span className="u-label-sm text-ink/55">
                    PROMPT · {result.targetName}
                  </span>
                  <span className="u-label-sm text-ink/40">
                    #{result.id ?? "local"}
                  </span>
                </div>
                <pre className="u-mono max-h-[26rem] overflow-auto whitespace-pre-wrap p-3.5 text-[12px] leading-6 text-ink/85">
                  {result.prompt}
                </pre>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <CopyButton
                  text={result.prompt}
                  label="Copiar prompt"
                  copiedLabel="Copiado"
                  variant="cobalt"
                />
                <button
                  type="button"
                  onClick={download}
                  className="u-label inline-flex min-h-11 items-center border-2 border-ink px-4 py-3 text-ink u-ease hover:bg-ink hover:text-paper"
                >
                  Baixar .md
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-4">
              <div className="border border-ink/20 bg-white p-4">
                <p className="font-display text-lg font-bold">
                  O que você vai receber
                </p>
                <ol className="mt-3 space-y-3">
                  {[
                    "Um plano de investigação com ferramentas e limites.",
                    "A exigência de citar evidência em cada conclusão.",
                    "Entregáveis concretos, testes e próximos passos.",
                    "Linguagem adaptada ao seu nível — inclusive para leigos.",
                  ].map((item, index) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm leading-relaxed text-ink/75"
                    >
                      <span className="u-label-sm mt-0.5 shrink-0 text-cobalt">
                        0{index + 1}
                      </span>
                      {item}
                    </li>
                  ))}
                </ol>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-ink/55">
                Dica: depois de copiar, cole no seu agente (Claude Code, Codex,
                Cursor…) e responda às perguntas que ele fizer. O prompt já pede
                autorização e evidências.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
