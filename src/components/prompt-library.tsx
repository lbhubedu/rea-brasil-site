"use client";
import Link from "next/link";
import { useMemo, useRef, useState, useEffect } from "react";
import type { Prompt } from "@/db/schema";
import { chapters, chapterNumber, themes } from "@/lib/reap-index";
import { Icon } from "./icons";
import { PromptTile, useSaved } from "./library-shared";
export type LibraryMode = "capitulos" | "prompts" | "salvos" | "complementares";
export type LibraryFilters = {
  q?: string;
  tema?: string;
  nivel?: string;
  visao?: string;
};
const normalize = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
export function PromptLibrary({
  prompts,
  initial = {},
}: {
  prompts: Prompt[];
  initial?: LibraryFilters;
}) {
  const [q, setQ] = useState(initial.q ?? "");
  const [theme, setTheme] = useState<string>(
    themes.some((t) => t === initial.tema) ? initial.tema! : "Todos",
  );
  const [level, setLevel] = useState(
    ["Iniciante", "Intermediário", "Avançado"].includes(initial.nivel ?? "")
      ? initial.nivel!
      : "Todos",
  );
  const [mode, setMode] = useState<LibraryMode>(
    ["prompts", "salvos", "complementares"].includes(initial.visao ?? "")
      ? (initial.visao as LibraryMode)
      : "capitulos",
  );
  const [limit, setLimit] = useState(6);
  const [filterOpen, setFilterOpen] = useState(false);
  const search = useRef<HTMLInputElement>(null);
  const filterBox = useRef<HTMLDivElement>(null);
  const { saved } = useSaved();
  const hasQuery = q.trim().length > 0;
  const asChapters = mode === "capitulos" && !hasQuery;
  const filtered = useMemo(
    () =>
      prompts.filter((p) => {
        const chapter = chapters.find((c) => c.number === p.chapter);
        return (
          (mode !== "salvos" || saved.includes(p.slug)) &&
          (mode !== "complementares" || p.collection === "Complementares") &&
          (theme === "Todos" || chapter?.theme === theme) &&
          (level === "Todos" || level === p.level) &&
          normalize(
            `${p.title} ${p.goal} ${p.template} ${p.category} ${chapter?.title ?? ""} ${chapter ? chapterNumber(chapter.number) : ""}`,
          ).includes(normalize(q.trim()))
        );
      }),
    [prompts, mode, saved, theme, level, q],
  );
  const visibleChapters = chapters.filter((c) =>
    filtered.some((p) => p.chapter === c.number),
  );
  const total = asChapters ? visibleChapters.length : filtered.length;
  const reset = () => {
    setQ("");
    setTheme("Todos");
    setLevel("Todos");
    setMode("capitulos");
    setLimit(6);
    setFilterOpen(false);
  };
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (
        e.key === "/" &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        !target.closest("input,textarea,select,[contenteditable=true]")
      ) {
        e.preventDefault();
        search.current?.focus();
      }
      if (e.key === "Escape") setFilterOpen(false);
    };
    const click = (e: PointerEvent) => {
      if (!filterBox.current?.contains(e.target as Node)) setFilterOpen(false);
    };
    window.addEventListener("keydown", key);
    window.addEventListener("pointerdown", click);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("pointerdown", click);
    };
  }, []);
  useEffect(() => {
    const url = new URL(window.location.href);
    for (const [k, v] of [
      ["q", q.trim()],
      ["tema", theme === "Todos" ? "" : theme],
      ["nivel", level === "Todos" ? "" : level],
      ["visao", mode === "capitulos" ? "" : mode],
    ]) {
      if (v) url.searchParams.set(k, v);
      else url.searchParams.delete(k);
    }
    window.history.replaceState(window.history.state, "", url);
  }, [q, theme, level, mode]);
  return (
    <section
      id="acervo"
      className="reap-container collection-section"
      aria-labelledby="acervo-title"
    >
      <div className="collection-heading">
        <div>
          <div className="section-index technical">
            <span className="short-rule" />
            01 / Índice da coleção
          </div>
          <h2 id="acervo-title">
            {mode === "salvos"
              ? "Prompts salvos"
              : mode === "complementares"
                ? "Acervo complementar"
                : hasQuery
                  ? "Resultados da busca"
                  : asChapters
                    ? "Explore os capítulos"
                    : "Todos os prompts"}
            <span className="count-badge">{total}</span>
          </h2>
        </div>
        <label className="archive-search">
          <Icon name="search" size={18} />
          <input
            ref={search}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setLimit(6);
            }}
            aria-label="Buscar capítulos ou prompts"
            placeholder="Buscar capítulos ou prompts…"
            type="search"
          />
          {q ? (
            <button
              type="button"
              aria-label="Limpar busca"
              onClick={() => {
                setQ("");
                search.current?.focus();
              }}
            >
              <Icon name="close" size={14} />
            </button>
          ) : (
            <kbd>/</kbd>
          )}
        </label>
      </div>
      <div className="library-controls">
        <div className="theme-tabs" aria-label="Filtrar por tema">
          {["Todos", ...themes].map((t) => (
            <button
              type="button"
              aria-pressed={t === theme}
              className={t === theme ? "selected" : ""}
              key={t}
              onClick={() => {
                setTheme(t);
                setLimit(6);
              }}
            >
              {t === "Todos" && <Icon name="grid" size={13} />} {t}
            </button>
          ))}
        </div>
        <div className="view-controls">
          <button
            className={`save-tab ${mode === "salvos" ? "on" : ""}`}
            aria-pressed={mode === "salvos"}
            onClick={() => {
              setMode(mode === "salvos" ? "capitulos" : "salvos");
              setTheme("Todos");
              setQ("");
              setLevel("Todos");
              setLimit(6);
            }}
          >
            <Icon name="bookmark" size={16} />
            Salvos{" "}
            <span>
              {saved.filter((s) => prompts.some((p) => p.slug === s)).length}
            </span>
          </button>
          <div className="filter-holder" ref={filterBox}>
            <button
              className={`filter-trigger ${filterOpen || level !== "Todos" ? "on" : ""}`}
              aria-expanded={filterOpen}
              aria-controls="archive-filters"
              aria-label="Opções de filtro e visualização"
              onClick={() => setFilterOpen(!filterOpen)}
            >
              <Icon name="tune" size={17} />
            </button>
            {filterOpen && (
              <div id="archive-filters" className="filter-panel">
                <strong>Refinar o acervo</strong>
                <label>
                  Visualização
                  <select
                    aria-label="Visualização do acervo"
                    value={mode}
                    onChange={(e) => {
                      setMode(e.target.value as LibraryMode);
                      setLimit(6);
                    }}
                  >
                    <option value="capitulos">Por capítulo</option>
                    <option value="prompts">Todos os prompts</option>
                    <option value="complementares">Acervo complementar</option>
                    <option value="salvos">Meus salvos</option>
                  </select>
                </label>
                <label>
                  Nível de experiência
                  <select
                    aria-label="Nível de experiência"
                    value={level}
                    onChange={(e) => {
                      setLevel(e.target.value);
                      setLimit(6);
                    }}
                  >
                    {["Todos", "Iniciante", "Intermediário", "Avançado"].map(
                      (x) => (
                        <option key={x}>{x}</option>
                      ),
                    )}
                  </select>
                </label>
                <button
                  className="action-primary"
                  onClick={() => setFilterOpen(false)}
                >
                  Ver resultados <Icon name="check" size={15} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      {level !== "Todos" && (
        <button className="active-filter" onClick={() => setLevel("Todos")}>
          Nível: {level}
          <Icon name="close" size={13} />
        </button>
      )}
      <p className="sr-only" role="status">
        {total} {asChapters ? "capítulos" : "prompts"} encontrados.
      </p>
      {total === 0 ? (
        <div className="empty-library">
          <Icon name={mode === "salvos" ? "bookmark" : "search"} size={30} />
          <h3>
            {mode === "salvos" && !saved.length
              ? "Sua estante começa aqui."
              : "Nenhum resultado por aqui."}
          </h3>
          <p>
            {mode === "salvos" && !saved.length
              ? "Abra um roteiro e use “Salvar” para encontrá-lo novamente neste navegador."
              : "Experimente uma palavra mais curta ou remova os filtros."}
          </p>
          <button onClick={reset} className="action-secondary">
            Voltar aos capítulos <Icon name="arrow" size={15} />
          </button>
        </div>
      ) : (
        <div className="archive-grid">
          {asChapters
            ? visibleChapters.slice(0, limit).map((c) => {
                const n = filtered.filter((p) => p.chapter === c.number).length;
                return (
                  <Link
                    key={c.number}
                    href={`/prompts/capitulo/${chapterNumber(c.number)}${level !== "Todos" ? `?nivel=${encodeURIComponent(level)}` : ""}`}
                    className={`chapter-tile chapter-${c.number}`}
                  >
                    <div className="chapter-top">
                      <span className="chapter-icon">
                        <Icon name={c.icon} size={23} />
                      </span>
                      <span className="chapter-label technical">
                        CAPÍTULO {chapterNumber(c.number)}
                      </span>
                      {c.number === 0 && (
                        <span className="start-label">COMECE AQUI</span>
                      )}
                    </div>
                    <h3>{c.title}</h3>
                    <p>{c.description}</p>
                    <div className="tile-bottom">
                      <span className="tile-quantity">
                        <Icon name="stack" size={14} />
                        {n} {n === 1 ? "prompt" : "prompts"}
                      </span>
                      <span className="tile-chevron">
                        <Icon name="arrow" size={17} />
                      </span>
                    </div>
                  </Link>
                );
              })
            : filtered
                .slice(0, limit)
                .map((p) => <PromptTile key={p.slug} prompt={p} />)}
        </div>
      )}
      {total > 0 && (
        <div className="archive-pagination">
          <span className="technical">
            Exibindo {Math.min(limit, total)} de {total}{" "}
            {asChapters ? "capítulos" : "prompts"}
          </span>
          {limit < total && (
            <button
              className="action-secondary small"
              onClick={() => setLimit((n) => n + 6)}
            >
              Mostrar mais <Icon name="down" size={14} />
            </button>
          )}
          <button
            className="text-button"
            onClick={() => {
              setQ("");
              setTheme("Todos");
              setLevel("Todos");
              setMode(asChapters ? "prompts" : "capitulos");
              setLimit(6);
              document.getElementById("acervo")?.scrollIntoView();
            }}
          >
            {asChapters ? "Ver todos os prompts" : "Ver por capítulo"}
            <Icon name="arrow" size={14} />
          </button>
        </div>
      )}
    </section>
  );
}
