import {
  getRepositories,
  getRepositoryCategories,
  getRepositoryLanguages,
  getRepositoryStats,
} from "@/lib/repositories";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") ?? undefined;
  const category = searchParams.get("categoria") ?? undefined;
  const language = searchParams.get("linguagem") ?? undefined;
  const license = searchParams.get("licenca") ?? undefined;
  const orderParam = searchParams.get("ordem");
  const order =
    orderParam === "estrelas" || orderParam === "nome" ? orderParam : "recentes";
  const parsedPage = Number(searchParams.get("pagina") ?? "1");
  const page = Number.isFinite(parsedPage) && parsedPage > 0 ? Math.trunc(parsedPage) : 1;

  try {
    const [result, categories, languages, stats] = await Promise.all([
      getRepositories({ q, category, language, license, order, page }),
      getRepositoryCategories(),
      getRepositoryLanguages(),
      getRepositoryStats(),
    ]);

    return Response.json(
      {
        fonte: "Awesome Reverse-Engineered",
        criterio: {
          arquivado: false,
          pushPosteriorA: stats.cutoff,
          verificadoEm: stats.checkedAt,
          observacao:
            "A curadoria contém 100 dos 6.023 projetos elegíveis; não representa todo o índice original.",
        },
        estatisticas: stats,
        categorias: categories,
        linguagens: languages,
        ...result,
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("[api/repositorios] falha ao ler a curadoria de repositórios", error);
    return Response.json(
      { error: "Não foi possível ler a curadoria de repositórios." },
      { status: 500 },
    );
  }
}
