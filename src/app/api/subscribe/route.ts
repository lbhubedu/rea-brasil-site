import { db } from "@/db";
import { subscribers } from "@/db/schema";
import { ensureRuntimeTables } from "@/db/seed";
import { rateLimit } from "@/lib/rate-limit";
import { describeDbError } from "@/lib/safe-error";
import { parseJsonBody, z } from "@/lib/validation";

export const dynamic = "force-dynamic";

const SUCCESS_MESSAGE =
  "Pronto! Você entrou na lista do Rea Brasil LB. Sem spam: só prompts e construções novas.";

const subscribeSchema = z
  .unknown()
  .transform((value) => {
    const payload = (value && typeof value === "object" ? value : {}) as Record<string, unknown>;
    return {
      honeypot: Boolean(payload.website),
      email: String(payload.email ?? "").trim().toLowerCase().slice(0, 254),
    };
  })
  .superRefine((data, ctx) => {
    // O honeypot (campo "website" preenchido) ignora a validação de e-mail:
    // a rota responde sucesso sem gravar nada no banco.
    if (data.honeypot) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) {
      ctx.addIssue({ code: "custom", message: "Informe um e-mail válido." });
    }
  });

export async function POST(request: Request) {
  const limit = rateLimit(request, "subscribe", 6, 300_000);
  if (!limit.ok) {
    return Response.json(
      { error: "Muitas tentativas seguidas. Aguarde alguns instantes." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  const parsed = await parseJsonBody(request, subscribeSchema);
  if (!parsed.ok) return parsed.response;

  if (parsed.data.honeypot) {
    return Response.json({ message: SUCCESS_MESSAGE });
  }

  const { email } = parsed.data;

  try {
    await ensureRuntimeTables();
    await db.insert(subscribers).values({ email }).onConflictDoNothing();
    return Response.json({ message: SUCCESS_MESSAGE });
  } catch (error) {
    console.error("[api/subscribe] falha ao salvar inscrição", describeDbError(error));
    return Response.json(
      { error: "Não conseguimos salvar seu e-mail agora. Tente novamente." },
      { status: 500 },
    );
  }
}
