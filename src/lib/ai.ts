export type RequestedProvider = "auto" | "kilogateway" | "pollinations" | "template";

export type AiResult = {
  prompt: string;
  provider: "kilogateway" | "pollinations" | "template";
  model: string | null;
  note: string;
};

const KILO_URL =
  process.env.KILO_GATEWAY_URL?.replace(/\/$/, "") ?? "https://api.kilo.ai/api/gateway";
const KILO_MODEL = process.env.KILO_GATEWAY_MODEL ?? "kilo-auto/free";
const KILO_FALLBACK_MODEL = "nvidia/nemotron-3-super-120b-a12b:free";

const POLLINATIONS_URL =
  process.env.POLLINATIONS_URL?.replace(/\/$/, "") ?? "https://text.pollinations.ai/openai";
const POLLINATIONS_MODEL = process.env.POLLINATIONS_MODEL ?? "openai-fast";
const POLLINATIONS_FALLBACK_MODEL = "openai";

const TIMEOUT_MS = Number(process.env.AI_TIMEOUT_MS ?? 12000);

async function postJson(url: string, body: unknown): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    return await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
      cache: "no-store",
    });
  } finally {
    clearTimeout(timer);
  }
}

function extractText(payload: unknown): string {
  if (!payload || typeof payload !== "object") return "";
  const choices = (payload as { choices?: unknown }).choices;
  if (!Array.isArray(choices) || choices.length === 0) return "";
  const message = (choices[0] as { message?: { content?: unknown } }).message;
  const content = message?.content;
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    return content
      .map((part) =>
        part && typeof part === "object" && "text" in part
          ? String((part as { text?: unknown }).text ?? "")
          : "",
      )
      .join("\n");
  }
  return "";
}

function cleanPrompt(raw: string): string {
  let text = raw.trim();
  text = text.replace(/^```(?:markdown|md)?\s*/i, "").replace(/```$/i, "").trim();
  const firstHeading = text.indexOf("# ");
  if (firstHeading > 0 && firstHeading < 400) {
    text = text.slice(firstHeading);
  }
  const cut = text.search(/\n(?:Espero que|Se precisar|Qualquer dúvida|Se quiser, posso)/i);
  if (cut > 200) text = text.slice(0, cut).trim();
  return text.trim();
}

function isUsable(text: string): boolean {
  if (text.length < 320) return false;
  const lower = text.toLowerCase();
  if (lower.includes("não posso ajudar") || lower.includes("i can't help")) return false;
  return (text.match(/^#{1,3} /gm) ?? []).length >= 2;
}

function recoverableModelError(status: number): boolean {
  return status === 400 || status === 403 || status === 404 || status === 422;
}

async function callKilo(
  system: string,
  user: string,
): Promise<{ text: string; model: string }> {
  const models = [KILO_MODEL, KILO_FALLBACK_MODEL];
  let lastError = "sem resposta";

  for (const model of models) {
    try {
      const response = await postJson(`${KILO_URL}/chat/completions`, {
        model,
        messages: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
        max_tokens: 2200,
        temperature: 0.6,
        stream: false,
      });
      if (!response.ok) {
        lastError = `HTTP ${response.status}`;
        if (recoverableModelError(response.status)) continue;
        break;
      }
      const payload = await response.json();
      const text = cleanPrompt(extractText(payload));
      if (isUsable(text)) return { text, model };
      lastError = "resposta curta";
    } catch (error) {
      lastError = error instanceof Error ? error.name : "erro de rede";
      break;
    }
  }

  throw new Error(`Kilo Gateway: ${lastError}`);
}

async function callPollinations(
  system: string,
  user: string,
): Promise<{ text: string; model: string }> {
  const models = [POLLINATIONS_MODEL, POLLINATIONS_FALLBACK_MODEL];
  let lastError = "sem resposta";

  for (const model of models) {
    try {
      const response = await postJson(POLLINATIONS_URL, {
        model,
        messages: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
        max_tokens: 2200,
        temperature: 0.6,
        referrer: "rea-brasil-lb",
        stream: false,
      });
      if (!response.ok) {
        lastError = `HTTP ${response.status}`;
        if (recoverableModelError(response.status)) continue;
        break;
      }
      const raw = await response.text();
      let text = "";
      try {
        text = cleanPrompt(extractText(JSON.parse(raw)));
      } catch {
        text = cleanPrompt(raw);
      }
      if (isUsable(text)) return { text, model };
      lastError = "resposta curta";
    } catch (error) {
      lastError = error instanceof Error ? error.name : "erro de rede";
      break;
    }
  }

  throw new Error(`Pollinations: ${lastError}`);
}

export async function generatePromptWithAi(options: {
  base: string;
  system: string;
  user: string;
  preferred: RequestedProvider;
}): Promise<AiResult> {
  const { base, system, user, preferred } = options;

  if (preferred === "template") {
    return {
      prompt: base,
      provider: "template",
      model: null,
      note: "Modelo local: prompt montado pelo motor do Rea Brasil LB, sem chamar nenhuma IA externa.",
    };
  }

  const labels = {
    kilogateway: "Kilo Gateway",
    pollinations: "Pollinations",
  } as const;

  const run = async (provider: "kilogateway" | "pollinations"): Promise<AiResult> => {
    const result =
      provider === "kilogateway"
        ? await callKilo(system, user)
        : await callPollinations(system, user);
    return {
      prompt: result.text,
      provider,
      model: result.model,
      note:
        provider === "kilogateway"
          ? "Gerado pelo Kilo Gateway (modelos gratuitos, sem chave de API)."
          : "Gerado pelo Pollinations (gratuito, sem chave de API).",
    };
  };

  const problems: string[] = [];

  if (preferred === "auto") {
    // Corrida: o primeiro provedor que devolver um prompt utilizável vence.
    try {
      return await Promise.any([run("kilogateway"), run("pollinations")]);
    } catch (error) {
      if (error instanceof AggregateError) {
        for (const reason of error.errors) {
          problems.push(reason instanceof Error ? reason.message : "erro");
        }
      } else {
        problems.push(error instanceof Error ? error.message : "erro");
      }
    }
  } else {
    try {
      return await run(preferred);
    } catch (error) {
      problems.push(error instanceof Error ? error.message : `${labels[preferred]}: erro`);
    }
  }

  console.warn(
    "[lib/ai] provedores de IA indisponíveis, usando o motor local",
    problems.join(" · "),
  );

  return {
    prompt: base,
    provider: "template",
    model: null,
    note: `Os provedores gratuitos não responderam agora (${problems.join(" · ")}). Entregamos o prompt do motor local, que é completo e já personalizado.`,
  };
}
