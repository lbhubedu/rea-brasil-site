import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPrompts } from "@/lib/data";
import { chapters, chapterNumber } from "@/lib/reap-index";
import { Icon } from "@/components/icons";
import { PromptTile } from "@/components/library-shared";
export const dynamic = "force-dynamic";
type Props = {
  params: Promise<{ numero: string }>;
  searchParams: Promise<{ nivel?: string }>;
};
const findChapter = (s: string) =>
  /^\d{1,2}$/.test(s)
    ? chapters.find((c) => c.number === Number(s))
    : undefined;
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = findChapter((await params).numero);
  return {
    title: c
      ? `${chapterNumber(c.number)} · ${c.title}`
      : "Capítulo não encontrado",
    description: c?.description,
  };
}
export default async function ChapterPage({ params, searchParams }: Props) {
  const c = findChapter((await params).numero);
  if (!c) notFound();
  const { nivel } = await searchParams;
  const level = ["Iniciante", "Intermediário", "Avançado"].includes(nivel ?? "")
    ? nivel
    : null;
  const all = (await getPrompts()).filter(
    (p) => p.collection === "REAP" && p.chapter === c.number,
  );
  const items = all.filter((p) => !level || p.level === level);
  const next = chapters[c.number + 1],
    prev = chapters[c.number - 1];
  return (
    <div className="reading-room">
      <div className="reap-container">
        <nav className="reading-crumb" aria-label="Trilha de navegação">
          <Link href="/prompts#acervo">Biblioteca</Link>
          <span>/</span>
          <span>Capítulo {chapterNumber(c.number)}</span>
        </nav>
        <header className="chapter-intro">
          <div>
            <div className="section-index technical">
              <span className="short-rule" />
              Coleção REAP / {c.theme}
            </div>
            <h1>{c.title}</h1>
            <p>{c.description}</p>
            <div className="reading-tags">
              <span className="tiny-chip">
                Capítulo {chapterNumber(c.number)}
              </span>
              <span className="tiny-chip">
                {all.length} {all.length === 1 ? "prompt" : "prompts"}
              </span>
              <span className="tiny-chip">PT-BR</span>
            </div>
          </div>
          <div className="chapter-plate" aria-hidden="true">
            <Icon name={c.icon} size={58} />
            <strong>{chapterNumber(c.number)}</strong>
            <span className="technical">REAP / CAPÍTULO</span>
          </div>
        </header>
        <aside className="reading-tip">
          <Icon name="info" size={19} />
          <div>
            <strong>Antes de começar</strong>
            <p>{c.tip}</p>
          </div>
        </aside>
        <section className="chapter-list">
          <div className="section-index technical">
            <span className="short-rule" />
            Selecione um roteiro
          </div>
          <div className="section-line">
            <h2>Prompts deste capítulo</h2>
            {level && (
              <Link
                className="active-filter"
                href={`/prompts/capitulo/${chapterNumber(c.number)}`}
              >
                {level}
                <Icon name="close" size={13} />
              </Link>
            )}
          </div>
          <div className="archive-grid">
            {items.map((p) => (
              <PromptTile key={p.slug} prompt={p} />
            ))}
          </div>
          {!items.length && (
            <p className="empty-library">
              Não há roteiros deste nível no capítulo.{" "}
              <Link
                className="text-cobalt"
                href={`/prompts/capitulo/${chapterNumber(c.number)}`}
              >
                Remover filtro
              </Link>
            </p>
          )}
        </section>
        <div className="chapter-navigation">
          {prev ? (
            <Link href={`/prompts/capitulo/${chapterNumber(prev.number)}`}>
              <Icon name="left" size={15} />
              <span>
                <small>CAPÍTULO ANTERIOR</small>
                {prev.title}
              </span>
            </Link>
          ) : (
            <Link href="/prompts#acervo">
              <Icon name="left" size={15} /> Índice da coleção
            </Link>
          )}
          {next ? (
            <Link href={`/prompts/capitulo/${chapterNumber(next.number)}`}>
              <span>
                <small>PRÓXIMO CAPÍTULO</small>
                {next.title}
              </span>
              <Icon name="arrow" size={15} />
            </Link>
          ) : (
            <Link href="/prompts/reap-coringa">
              Prompt coringa <Icon name="arrow" size={15} />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
