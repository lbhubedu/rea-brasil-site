"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Prompt } from "@/db/schema";
import { Icon } from "./icons";
import { chapters, chapterNumber } from "@/lib/reap-index";
const KEY = "reap-brasil-salvos-v1";
function readSaved(): string[] {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(v)
      ? v.filter((x): x is string => typeof x === "string")
      : [];
  } catch {
    return [];
  }
}
export function useSaved() {
  const [saved, setSaved] = useState<string[]>([]);
  useEffect(() => {
    const update = () => setSaved(readSaved());
    update();
    window.addEventListener("storage", update);
    window.addEventListener("reap-saved", update);
    return () => {
      window.removeEventListener("storage", update);
      window.removeEventListener("reap-saved", update);
    };
  }, []);
  const toggle = (slug: string) => {
    const current = readSaved();
    const next = current.includes(slug)
      ? current.filter((x) => x !== slug)
      : [...current, slug];
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
      window.dispatchEvent(new Event("reap-saved"));
    } catch {
      setSaved(next);
    }
  };
  return { saved, toggle };
}
export function LevelTag({ level }: { level: string }) {
  return (
    <span
      className={`level-tag level-${level === "Iniciante" ? "one" : level === "Intermediário" ? "two" : "three"}`}
    >
      <i aria-hidden="true" />
      {level}
    </span>
  );
}
export function PromptTile({ prompt: p }: { prompt: Prompt }) {
  const { saved, toggle } = useSaved();
  const marked = saved.includes(p.slug);
  const chapter = chapters.find((c) => c.number === p.chapter);
  return (
    <article className="prompt-tile">
      <div className="tile-meta">
        <span className="technical">
          {chapter
            ? `CAP. ${chapterNumber(chapter.number)} / ${chapter.theme}`
            : p.chapter === -1
              ? "ROTEIRO CORINGA"
              : "ACERVO COMPLEMENTAR"}
        </span>
        <button
          type="button"
          className={`icon-button bookmark-button ${marked ? "is-marked" : ""}`}
          onClick={() => toggle(p.slug)}
          aria-pressed={marked}
          title={marked ? "Remover dos salvos" : "Salvar prompt"}
          aria-label={`${marked ? "Remover dos salvos" : "Salvar"}: ${p.title}`}
        >
          <Icon name="bookmark" size={17} filled={marked} />
        </button>
      </div>
      <h3>
        <Link href={`/prompts/${p.slug}`}>{p.title}</Link>
      </h3>
      <p>{p.goal}</p>
      <div className="tile-bottom">
        <LevelTag level={p.level} />
        <Link className="tile-action" href={`/prompts/${p.slug}`}>
          Abrir roteiro <Icon name="arrow" size={15} />
        </Link>
      </div>
    </article>
  );
}
