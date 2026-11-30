import Link from "next/link";
import { getPrompts } from "@/lib/data";
import { LibraryCover } from "@/components/library-cover";
import {
  PromptLibrary,
  type LibraryFilters,
} from "@/components/prompt-library";
import { Icon } from "@/components/icons";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Biblioteca de prompts REAP",
  description:
    "A coleção REAP em português do Brasil: capítulos temáticos, campos para personalizar, pacotes para agentes e explicações para iniciantes.",
};
export default async function PromptsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [prompts, params] = await Promise.all([getPrompts(), searchParams]);
  const initial: LibraryFilters = {};
  for (const k of ["q", "tema", "nivel", "visao"] as const)
    if (typeof params[k] === "string") initial[k] = params[k];
  return (
    <div className="reap-library">
      <LibraryCover
        count={prompts.filter((p) => p.collection === "REAP").length}
      />
      <PromptLibrary prompts={prompts} initial={initial} />
      <section
        className="reap-container library-resources"
        aria-label="Outros caminhos para a investigação"
      >
        <div className="wildcard-block">
          <span className="technical">
            <Icon name="spark" size={15} /> Roteiro coringa
          </span>
          <h2>Comece pela sua pergunta.</h2>
          <p>
            Ainda não sabe qual capítulo escolher? Use um roteiro aberto para
            entender uma função de cada vez.
          </p>
          <Link href="/prompts/reap-coringa">
            Abrir prompt coringa <Icon name="arrow" size={15} />
          </Link>
        </div>
        <div className="download-block">
          <span className="technical">
            <Icon name="package" size={15} /> Kit da coleção
          </span>
          <h2>Leve o REAP para seu agente.</h2>
          <p>
            Os mesmos roteiros em português, como um único documento ou em 26
            pacotes de habilidades.
          </p>
          <div>
            <a href="/api/prompts/exportar?formato=markdown" download>
              <Icon name="download" size={15} /> Documento .md
            </a>
            <Link href="/prompts/guia#pacotes">
              Ver pacotes <Icon name="upRight" size={14} />
            </Link>
          </div>
        </div>
      </section>
      <div className="reap-container library-colophon">
        <span className="technical">REA Brasil LB / Coleção REAP</span>
        <Link href="/prompts/guia#creditos">
          Fontes, créditos e licença <Icon name="upRight" size={13} />
        </Link>
      </div>
    </div>
  );
}
