import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPromptBySlug } from "@/lib/data";
import { chapters, chapterNumber } from "@/lib/reap-index";
import { LevelTag } from "@/components/library-shared";
import { PromptWorkbench } from "@/components/prompt-workbench";
import { Icon } from "@/components/icons";
export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getPromptBySlug((await params).slug);
  return p
    ? { title: p.title, description: p.goal }
    : { title: "Roteiro não encontrado" };
}
export default async function PromptPage({ params }: Props) {
  const p = await getPromptBySlug((await params).slug);
  if (!p) notFound();
  const c = chapters.find((c) => c.number === p.chapter);
  const chapterHref = c
    ? `/prompts/capitulo/${chapterNumber(c.number)}`
    : "/prompts?visao=prompts#acervo";
  return (
    <div className="reading-room">
      <div className="reap-container">
        <nav className="reading-crumb" aria-label="Trilha de navegação">
          <Link href="/prompts#acervo">Biblioteca</Link>
          <span>/</span>
          <Link href={chapterHref}>
            {c ? `Capítulo ${chapterNumber(c.number)}` : p.collection}
          </Link>
          <span>/</span>
          <span>Roteiro</span>
        </nav>
        <header className="prompt-intro">
          <div className="section-index technical">
            <span className="short-rule" />
            {p.collection} /{" "}
            {c?.title ??
              (p.chapter === -1 ? "Roteiro coringa" : "Acervo complementar")}
          </div>
          <h1>{p.title}</h1>
          <p>{p.goal}</p>
          <div className="reading-tags">
            <LevelTag level={p.level} />
            <span className="tiny-chip">{p.category}</span>
            {p.adapted && (
              <span className="tiny-chip defensive">
                <Icon name="shield" size={13} />
                Adaptação defensiva
              </span>
            )}
          </div>
        </header>
        {p.adapted && (
          <div className="adaptation-note">
            <Icon name="shield" size={16} />
            <p>
              <strong>Sobre esta adaptação.</strong> Este roteiro privilegia
              documentação, prevenção e correção. Instruções de exploração,
              evasão e acesso a segredos não fazem parte desta edição.
            </p>
          </div>
        )}
        <PromptWorkbench key={p.slug} prompt={p} />
        <footer className="reader-footer">
          <Link href={chapterHref}>
            <Icon name="left" size={15} />
            {c ? "Voltar ao capítulo" : "Voltar ao acervo"}
          </Link>
          <Link href="/prompts/guia">
            Como usar este roteiro <Icon name="upRight" size={14} />
          </Link>
        </footer>
      </div>
    </div>
  );
}
