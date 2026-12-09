import { getBuilds, getBuildSources } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") ?? undefined;
  const category = searchParams.get("categoria") ?? undefined;
  const source = searchParams.get("fonte") ?? undefined;
  const orderParam = searchParams.get("ordem");
  const order =
    orderParam === "nome" || orderParam === "autor" ? orderParam : "destaques";

  try {
    const [items, sources] = await Promise.all([
      getBuilds({ q, category, source, order }),
      getBuildSources(),
    ]);
    return Response.json(
      { total: items.length, sources, items },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("[api/builds] falha ao ler o catálogo de construções", error);
    return Response.json({ error: "Não foi possível ler o catálogo." }, { status: 500 });
  }
}
