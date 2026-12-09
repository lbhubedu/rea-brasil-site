import { db } from "@/db";
import { subscribers } from "@/db/schema";
import { ensureRuntimeTables } from "@/db/seed";
import { rateLimit } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const limit = rateLimit(request, "subscribe", 6, 300_000);
  if (!limit.ok) {
    return Response.json(
      { error: "Muitas tentativas seguidas. Aguarde alguns instantes." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  let payload: Record<string, unknown>;
  try {
    payload = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Envie um JSON válido." }, { status: 400 });
  }

  if (payload.website) {
    return Response.json({
      message:
        "Pronto! Você entrou na lista do Rea Brasil LB. Sem spam: só prompts e construções novas.",
    });
  }

  const email = String(payload.email ?? "").trim().toLowerCase().slice(0, 254);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return Response.json({ error: "Informe um e-mail válido." }, { status: 400 });
  }

  try {
    await ensureRuntimeTables();
    await db.insert(subscribers).values({ email }).onConflictDoNothing();
    return Response.json({
      message:
        "Pronto! Você entrou na lista do Rea Brasil LB. Sem spam: só prompts e construções novas.",
    });
  } catch (error) {
    console.error("[api/subscribe] falha ao salvar inscrição", error);
    return Response.json(
      { error: "Não conseguimos salvar seu e-mail agora. Tente novamente." },
      { status: 500 },
    );
  }
}
