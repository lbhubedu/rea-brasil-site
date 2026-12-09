import { db } from "@/db";
import { submissions } from "@/db/schema";
import { ensureRuntimeTables } from "@/db/seed";
import { getCategoriesWithCounts } from "@/lib/data";
import { rateLimit } from "@/lib/rate-limit";
import { describeDbError } from "@/lib/safe-error";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const [categories] = await Promise.all([getCategoriesWithCounts()]);
    return Response.json(
      {
        categories: categories.map((category) => ({
          slug: category.slug,
          name: category.name,
          total: category.total,
        })),
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("[api/submissions] falha ao ler o catálogo de categorias", error);
    return Response.json({ error: "Catálogo indisponível." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const limit = rateLimit(request, "submissions", 5, 300_000);
  if (!limit.ok) {
    return Response.json(
      { error: "Muitos envios seguidos. Aguarde alguns minutos antes de enviar outro." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  let payload: Record<string, unknown>;
  try {
    payload = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Envie um JSON válido." }, { status: 400 });
  }

  const name = String(payload.name ?? "").trim();
  const url = String(payload.url ?? "").trim();
  const categorySlug = String(payload.categorySlug ?? "").trim();
  const summary = String(payload.summary ?? "").trim();
  const authorName = String(payload.authorName ?? "").trim();
  const contact = String(payload.contact ?? "").trim();

  if (name.length < 3) {
    return Response.json({ error: "Informe o nome da construção." }, { status: 400 });
  }
  if (!/^https?:\/\/.+\..+/.test(url)) {
    return Response.json(
      { error: "Informe um link válido, começando com http:// ou https://." },
      { status: 400 },
    );
  }
  if (summary.length < 20) {
    return Response.json(
      { error: "Conte em pelo menos 20 caracteres o que a construção faz." },
      { status: 400 },
    );
  }
  if (authorName.length < 2) {
    return Response.json({ error: "Informe quem construiu." }, { status: 400 });
  }

  try {
    const catalog = await getCategoriesWithCounts();
    if (!catalog.some((category) => category.slug === categorySlug)) {
      return Response.json({ error: "Escolha uma categoria válida." }, { status: 400 });
    }

    await ensureRuntimeTables();
    const [created] = await db
      .insert(submissions)
      .values({
        name,
        url,
        categorySlug,
        summary,
        authorName,
        contact: contact || null,
      })
      .returning();

    return Response.json(
      {
        submission: created,
        message:
          "Recebido! Sua construção entrou na fila de revisão. Ela aparece aqui depois que a curadoria confere o link e as evidências.",
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("[api/submissions] falha ao salvar construção enviada", describeDbError(error));
    return Response.json(
      { error: "Não conseguimos salvar agora. Tente novamente em instantes." },
      { status: 500 },
    );
  }
}
