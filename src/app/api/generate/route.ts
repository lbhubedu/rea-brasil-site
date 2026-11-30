import { db } from "@/db";
import { generatedPrompts } from "@/db/schema";
import {
  buildPersonalizedPrompt,
  buildSystemInstruction,
  buildUserInstruction,
  goalOptions,
  levelOptions,
  type GeneratorInput,
  targetTypes,
} from "@/lib/prompt-builder";
import { generatePromptWithAi, type RequestedProvider } from "@/lib/ai";
import { getPromptBySlug } from "@/lib/data";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 60;

const allowedProviders: RequestedProvider[] = [
  "auto",
  "kilogateway",
  "pollinations",
  "template",
];

const hits = new Map<string, number[]>();

function rateLimited(key: string): boolean {
  const now = Date.now();
  const windowMs = 60_000;
  const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
  if (recent.length >= 6) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
}

function values(options: readonly { value: string }[]): string[] {
  return options.map((option) => option.value);
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "local";

  if (rateLimited(ip)) {
    return Response.json(
      {
        error:
          "Muitas gerações em pouco tempo. Espere um minuto e tente de novo — as APIs gratuitas também têm limite.",
      },
      { status: 429 },
    );
  }

  let payload: Record<string, unknown>;
  try {
    payload = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Envie um JSON válido." }, { status: 400 });
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload))
    return Response.json(
      { error: "Envie os campos do formulário em um objeto JSON." },
      { status: 400 },
    );

  const targetName = String(payload.targetName ?? "").trim();
  const targetType = String(payload.targetType ?? "site");
  const goal = String(payload.goal ?? "entender-funcionalidade");
  const level = String(payload.level ?? "leigo");
  const provider = String(payload.provider ?? "auto") as RequestedProvider;
  const focus = String(payload.focus ?? "").trim();
  const stack = String(payload.stack ?? "").trim();
  const templateSlug = String(payload.templateSlug ?? "").trim();
  const authorization = payload.authorization === true;

  if (
    targetName.length > 160 ||
    focus.length > 1200 ||
    stack.length > 300 ||
    templateSlug.length > 200
  )
    return Response.json(
      { error: "O texto é longo demais. Resuma os dados do projeto." },
      { status: 400 },
    );
  if (targetName.length < 2) {
    return Response.json(
      {
        error: "Diga o nome do app, site ou programa que você quer investigar.",
      },
      { status: 400 },
    );
  }
  if (!values(targetTypes).includes(targetType)) {
    return Response.json({ error: "Tipo de alvo inválido." }, { status: 400 });
  }
  if (!values(goalOptions).includes(goal)) {
    return Response.json({ error: "Objetivo inválido." }, { status: 400 });
  }
  if (!values(levelOptions).includes(level)) {
    return Response.json({ error: "Nível inválido." }, { status: 400 });
  }
  if (!allowedProviders.includes(provider)) {
    return Response.json({ error: "Provedor inválido." }, { status: 400 });
  }

  const input: GeneratorInput = {
    targetName,
    targetType,
    goal,
    focus,
    stack,
    level,
    authorization,
    templateSlug: templateSlug || undefined,
  };

  let template = null;
  if (templateSlug) {
    try {
      template = await getPromptBySlug(templateSlug);
    } catch {
      template = null;
    }
  }

  const reference = template
    ? [
        "",
        "",
        `## 9. Modelo base escolhido: ${template.title}`,
        `Categoria: ${template.category} · Nível sugerido: ${template.level}`,
        `Objetivo deste modelo: ${template.goal}`,
        "Use o modelo abaixo como referência de estrutura e substitua os campos pelos dados do meu alvo. Preserve a exigência de evidências e a separação entre confirmado, inferido e desconhecido.",
        "",
        '"""',
        template.template,
        '"""',
        "",
        `Dica do modelo: ${template.tip}`,
      ].join("\n")
    : "";

  const base = `${buildPersonalizedPrompt(input)}${reference}`;
  const userInstruction = `${buildUserInstruction(input, base)}${
    template
      ? `\n\nO usuário escolheu o modelo base “${template.title}”. Mantenha o foco e o formato desse modelo.`
      : ""
  }`;

  // Uma adaptação defensiva nunca é enviada a um modelo para reverter o seu escopo.
  const result = template?.adapted
    ? {
        prompt: `# ${template.title}\n\nMaterial indicado: ${targetName.slice(0, 160)}\n${authorization ? "Escopo autorizado declarado pelo usuário." : "Sem autorização confirmada: limite-se à documentação pública e solicite permissão antes de analisar outros materiais."}\n\n${template.template.replace(/\{\{(\w+)\}\}/g, (_match, key: string) => `<${key.replaceAll("_", " ")}>`)}\n\n${level === "leigo" ? "Explique os termos técnicos antes de usá-los e termine com uma lista curta de ações defensivas." : "Inclua a fonte de cada recomendação e o nível de confiança."}`,
        provider: "template",
        model: null,
        note: "Edição defensiva personalizada no motor local. O texto revisado foi preservado, sem envio a serviços de IA.",
      }
    : await generatePromptWithAi({
        base,
        system: buildSystemInstruction(),
        user: userInstruction,
        preferred: provider,
      });

  let id: number | null = null;
  try {
    const [saved] = await db
      .insert(generatedPrompts)
      .values({
        targetName,
        targetType,
        goal,
        stack: stack || null,
        level,
        templateSlug: templateSlug || null,
        promptText: result.prompt,
        provider: result.provider,
        model: result.model,
        note: result.note,
      })
      .returning({ id: generatedPrompts.id });
    id = saved?.id ?? null;
  } catch {
    id = null;
  }

  return Response.json(
    {
      id,
      prompt: result.prompt,
      provider: result.provider,
      model: result.model,
      note: result.note,
      targetName,
      createdAt: new Date().toISOString(),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
