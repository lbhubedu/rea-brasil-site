import Link from "next/link";
import type { ReactNode } from "react";

export function Kicker({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`u-label text-cobalt ${className}`}>{children}</p>;
}

export function Pill({
  children,
  tone = "paper",
}: {
  children: ReactNode;
  tone?: "paper" | "cobalt" | "ink";
}) {
  const tones = {
    paper: "border border-ink/25 bg-paper text-ink",
    cobalt: "bg-cobalt text-white",
    ink: "bg-ink text-paper",
  } as const;
  return <span className={`u-label-sm inline-flex items-center px-2 py-1 ${tones[tone]}`}>{children}</span>;
}

export function PageHeader({
  kicker,
  title,
  intro,
  meta,
  breadcrumb,
}: {
  kicker: string;
  title: ReactNode;
  intro: ReactNode;
  meta?: { label: string; value: string }[];
  breadcrumb?: { href: string; label: string }[];
}) {
  return (
    <header className="border-b-2 border-ink">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-8">
        {breadcrumb && breadcrumb.length > 0 ? (
          <nav aria-label="Trilha de navegação" className="border-b border-ink/15 py-3">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <li>
                <Link href="/" className="u-label-sm text-ink/60 u-ease hover:text-cobalt">
                  Início
                </Link>
              </li>
              {breadcrumb.map((item, index) => (
                <li key={item.href} className="flex items-center gap-2">
                  <span aria-hidden="true" className="u-label-sm text-ink/35">
                    /
                  </span>
                  {index === breadcrumb.length - 1 ? (
                    <span aria-current="page" className="u-label-sm text-ink">
                      {item.label}
                    </span>
                  ) : (
                    <Link href={item.href} className="u-label-sm text-ink/60 u-ease hover:text-cobalt">
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <div className="grid gap-8 py-10 lg:grid-cols-12 lg:gap-0 lg:py-14">
          <div className="lg:col-span-8 lg:border-r-2 lg:border-ink lg:pr-10">
            <Kicker>{kicker}</Kicker>
            <h1 className="u-display mt-4 text-4xl sm:text-6xl lg:text-7xl">{title}</h1>
            <div className="mt-6 max-w-2xl text-base leading-relaxed text-ink/75">{intro}</div>
          </div>
          {meta && meta.length > 0 ? (
            <dl className="grid grid-cols-2 gap-px overflow-hidden border border-ink bg-ink/20 lg:col-span-4 lg:grid-cols-1 lg:border-0 lg:pl-8">
              {meta.map((item) => (
                <div key={item.label} className="bg-paper px-4 py-5 lg:py-4">
                  <dt className="u-label-sm text-ink/55">{item.label}</dt>
                  <dd className="mt-1 font-display text-2xl font-bold tracking-tight">{item.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </div>
    </header>
  );
}

export function SectionHeading({
  index,
  title,
  intro,
  action,
  inverse = false,
}: {
  index: string;
  title: ReactNode;
  intro?: ReactNode;
  action?: ReactNode;
  inverse?: boolean;
}) {
  return (
    <div
      className={`flex flex-col gap-5 border-b pb-6 md:flex-row md:items-end md:justify-between ${
        inverse ? "border-paper/25" : "border-ink/20"
      }`}
    >
      <div>
        <p className={`u-label ${inverse ? "text-cobalt-dim" : "text-cobalt"}`}>{index}</p>
        <h2 className="u-display mt-3 text-3xl sm:text-5xl">{title}</h2>
        {intro ? (
          <p
            className={`mt-4 max-w-2xl text-sm leading-relaxed sm:text-base ${
              inverse ? "text-paper/70" : "text-ink/70"
            }`}
          >
            {intro}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function ArrowLink({
  href,
  children,
  external = false,
  inverse = false,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
  inverse?: boolean;
}) {
  const classes = `u-label inline-flex min-h-11 items-center gap-2 border px-4 py-3 u-ease ${
    inverse
      ? "border-paper/40 text-paper hover:bg-paper hover:text-ink"
      : "border-ink text-ink hover:bg-ink hover:text-paper"
  }`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children} <span aria-hidden="true">↗</span>
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children} <span aria-hidden="true">→</span>
    </Link>
  );
}
