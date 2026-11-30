import Link from "next/link";
import type { Build } from "@/db/schema";
import { Pill } from "@/components/ui";

export function BuildCard({
  build,
  categoryName,
  index,
}: {
  build: Build;
  categoryName?: string;
  index?: number;
}) {
  const metrics = build.metrics ?? [];

  return (
    <article className="group relative flex h-full flex-col border border-ink bg-paper u-ease hover:-translate-y-0.5 hover:bg-cobalt-dim">
      <div className="flex items-center justify-between gap-2 border-b border-ink/20 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="u-label-sm text-ink/55">
            {typeof index === "number" ? String(index).padStart(2, "0") : "●"}{" "}
            {categoryName ?? build.categorySlug}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          {build.pick ? <Pill tone="cobalt">Escolha do editor</Pill> : null}
          <Pill>{build.sourceType}</Pill>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="font-display text-lg font-bold leading-tight tracking-tight sm:text-xl">
          <Link href={`/construcoes/${build.slug}`} className="u-ease group-hover:text-cobalt">
            {build.name}
          </Link>
        </h3>
        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-ink/70">{build.summary}</p>

        {metrics.length > 0 ? (
          <dl className="mt-4 grid grid-cols-2 gap-px border border-ink/20 bg-ink/15">
            {metrics.slice(0, 2).map((metric) => (
              <div key={metric.label} className="bg-paper/70 px-2.5 py-2">
                <dt className="u-label-sm text-ink/50">{metric.label}</dt>
                <dd className="mt-0.5 text-xs font-medium leading-snug">{metric.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <p className="u-label-sm truncate text-ink/60">
            {build.authorName}
            {build.authorHandle ? ` · ${build.authorHandle}` : ""}
          </p>
          <div className="flex shrink-0 items-center gap-3">
            <a
              href={build.url}
              target="_blank"
              rel="noopener noreferrer"
              className="u-label-sm text-ink u-ease hover:text-cobalt hover:underline"
              aria-label={`Abrir a fonte externa de ${build.name}`}
            >
              Fonte ↗
            </a>
            <Link
              href={`/construcoes/${build.slug}`}
              className="u-label-sm text-cobalt u-ease hover:underline"
              aria-label={`Ver detalhes de ${build.name}`}
            >
              Detalhes →
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
