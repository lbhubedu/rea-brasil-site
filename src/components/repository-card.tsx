import Link from "next/link";
import type { Repository } from "@/db/schema";
import { Pill } from "@/components/ui";

export function formatStars(value: number): string {
  return new Intl.NumberFormat("pt-BR").format(value);
}

export function formatPushDate(value: string): string {
  const [year, month, day] = value.split("-").map(Number);
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

export function RepositoryCard({
  repository,
  categoryName,
  index,
}: {
  repository: Repository;
  categoryName?: string;
  index?: number;
}) {
  return (
    <article className="group flex h-full flex-col border-2 border-ink bg-paper u-ease hover:-translate-y-0.5 hover:bg-cobalt-dim">
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/20 px-4 py-2.5">
        <span className="u-label-sm text-ink/50">
          {typeof index === "number" ? `${String(index).padStart(2, "0")} · ` : ""}
          {categoryName ?? repository.categorySlug}
        </span>
        <span className="u-label-sm flex items-center gap-1.5 text-cobalt">
          <span aria-hidden="true" className="inline-block h-2 w-2 bg-cobalt" />
          Ativo
        </span>
      </header>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="u-label-sm truncate text-ink/45">{repository.owner} /</p>
        <h3 className="mt-1 break-words font-display text-2xl font-bold leading-tight tracking-tight">
          <Link href={`/repositorios/${repository.slug}`} className="u-ease group-hover:text-cobalt">
            {repository.name}
          </Link>
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-ink/75">{repository.summary}</p>
        <p className="mt-3 border-l-4 border-cobalt pl-3 text-sm leading-relaxed text-ink/65">
          {repository.beginner}
        </p>

        <dl className="mt-5 grid grid-cols-2 gap-px border border-ink/20 bg-ink/15">
          <div className="bg-paper/75 px-3 py-2.5">
            <dt className="u-label-sm text-ink/45">Estrelas na fonte</dt>
            <dd className="mt-1 font-display text-lg font-bold">★ {formatStars(repository.stars)}</dd>
          </div>
          <div className="bg-paper/75 px-3 py-2.5">
            <dt className="u-label-sm text-ink/45">Último push</dt>
            <dd className="mt-1 font-display text-lg font-bold">
              <time dateTime={repository.pushedAt}>{formatPushDate(repository.pushedAt)}</time>
            </dd>
          </div>
        </dl>

        <div className="mt-3 flex flex-wrap gap-1.5">
          <Pill>{repository.language ?? "Linguagem não informada"}</Pill>
          <Pill tone={repository.license ? "paper" : "ink"}>
            {repository.license ? `Licença ${repository.license}` : "Licença: conferir no repositório"}
          </Pill>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-ink/15 pt-4">
          <a
            href={repository.url}
            target="_blank"
            rel="noopener noreferrer"
            className="u-label-sm text-ink u-ease hover:text-cobalt hover:underline"
            aria-label={`Abrir ${repository.fullName} no GitHub`}
          >
            GitHub ↗
          </a>
          <Link
            href={`/repositorios/${repository.slug}`}
            className="u-label-sm text-cobalt u-ease hover:underline"
            aria-label={`Ler explicação sobre ${repository.name}`}
          >
            Entender projeto →
          </Link>
        </div>
      </div>
    </article>
  );
}
