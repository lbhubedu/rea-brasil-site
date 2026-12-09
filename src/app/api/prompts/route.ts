import { getPrompts } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const items = await getPrompts();
    return Response.json(
      { total: items.length, items },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("[api/prompts] falha ao ler a biblioteca de prompts", error);
    return Response.json(
      { error: "Não foi possível ler a biblioteca de prompts." },
      { status: 500 },
    );
  }
}
