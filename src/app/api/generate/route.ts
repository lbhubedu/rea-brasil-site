import { db } from "@/db";
import { generatedPrompts } from "@/db/schema";
import { ensureRuntimeTables } from "@/db/seed";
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
import { rateLimit } from "@/lib/rate-limit";
import { describeDbError } from "@/lib/safe-error";
import { parseJsonBody, z } from "@/lib/validation";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 60;

const allowedProviders: RequestedProvider[] = [
  "auto",
  "kilogateway",
  "pollinations",
  "template",
];

function values(options: readonly { value: string }[]): string[] {
  return options.map((option) => option.value);
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

const generateSchema = z
  .unknown()
  .superRefine((value, ctx) => {
    if (!isPlainObject(value)) {
      ctx.addIssue({
        code: "custom",
        message: "Envie os campos do formulário em um objeto JSON.",
        fatal: true,
      });
      return z.NEVER;
    }
  })
  .transform((value) => {
    const payload = value as Record<string, unknown>;
    return {
      targetName: String(payload.targetName ?? "").trim(),
      targetType: String(payload.targetType ?? "site"),
      goal: String(payload.goal ?? "entender-funcionalidade"),
      level: String(payload.level ?? "leigo"),
      provider: String(payload.provider ?? "auto") as RequestedProvider,
      focus: String(payload.focus ?? "").trim(),
      stack: String(payload.stack ?? "").trim(),
      templateSlug: String(payload.templateSlug ?? "").trim(),
      authorization: payload.authorization === true,
    };
  })
  .superRefine((data, ctx) => {
    if (
      data.targetName.length > 160 ||
      data.focus.length > 1200 ||
      data.stack.length > 300 ||
      data.templateSlug.length > 200
    ) {
      ctx.addIssue({ code: "custom", message: "O texto é longo demais. Resuma os dados do projeto." });
      return;
    }
    if (data.targetName.length < 2) {
      ctx.addIssue({
        code: "custom",
        message: "Diga o nome do app, site ou programa que você quer investigar.",
      });
      return;
    }
    if (!values(targetTypes).includes(data.targetType)) {
      ctx.addIssue({ code: "custom", message: "Tipo de alvo inválido." });
      return;
    }
    if (!values(goalOptions).includes(data.goal)) {
      ctx.addIssue({ code: "custom", message: "Objetivo inválido." });
      return;
    }
    if (!values(levelOptions).includes(data.level)) {
      ctx.addIssue({ code: "custom", message: "Nível inválido." });
      return;
    }
    if (!allowedProviders.includes(data.provider)) {
      ctx.addIssue({ code: "custom", message: "Provedor inválido." });
      return;
    }
  });

export async function POST(request: Request) {
  const limit = rateLimit(request, "generate", 6, 60_000);
  if (!limit.ok) {
    return Response.json(
      {
        error:
          "Muitas gerações em pouco tempo. Espere um minuto e tente de novo — as APIs gratuitas também têm limite.",
      },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  const parsed = await parseJsonBody(request, generateSchema);
  if (!parsed.ok) return parsed.response;

  const { targetName, targetType, goal, level, provider, focus, stack, templateSlug, authorization } =
    parsed.data;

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
    } catch (error) {
      console.error("[api/generate] falha ao carregar modelo base", error);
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
  if (process.env.DATABASE_URL) {
    try {
      await ensureRuntimeTables();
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
    } catch (error) {
      console.error("[api/generate] falha ao salvar prompt gerado", describeDbError(error));
      id = null;
    }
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
