import { getPrompts } from "@/lib/data";
import { makeReapExport } from "@/lib/reap-export";
export const dynamic = "force-dynamic";
export async function GET(request: Request) {
  const format = new URL(request.url).searchParams.get("formato") ?? "markdown";
  if (format !== "markdown" && format !== "skills")
    return Response.json(
      { erro: "Escolha o formato markdown ou skills." },
      { status: 400 },
    );
  try {
    const data = await makeReapExport(await getPrompts(), format);
    return new Response(data, {
      headers: {
        "Content-Type":
          format === "skills"
            ? "application/zip"
            : "text/markdown; charset=utf-8",
        "Content-Disposition": `attachment; filename="${format === "skills" ? "REAP-Brasil-26-skills.zip" : "system_prompt.md"}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("[api/prompts/exportar] falha ao montar o arquivo de exportação", error);
    return Response.json(
      { erro: "Não foi possível montar o arquivo. Tente novamente." },
      { status: 503 },
    );
  }
}
