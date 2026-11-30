import Link from "next/link";
import { SubscribeForm } from "./subscribe-form";

const columns = [
  {
    title: "Explorar",
    links: [
      { href: "/construcoes", label: "Todas as construções" },
      { href: "/categorias", label: "15 casos de uso" },
      { href: "/repositorios", label: "100 repositórios ativos" },
      { href: "/ferramentas", label: "Comparar 11 ferramentas" },
      { href: "/novidades", label: "Novidades (releases)" },
      { href: "/enviar", label: "Enviar uma construção" },
    ],
  },
  {
    title: "Aprender",
    links: [
      { href: "/visao-geral", label: "Visão geral do REA" },
      { href: "/comecar", label: "Guia para leigos" },
      { href: "/prompts", label: "Biblioteca de prompts" },
      { href: "/prompts/guia", label: "Guia e pacotes REAP" },
      { href: "/gerador", label: "Gerador com IA" },
      { href: "/duvidas", label: "Tirar dúvidas (IA)" },
      { href: "/glossario", label: "Glossário sem jargão" },
    ],
  },
  {
    title: "Fontes e créditos",
    links: [
      { href: "https://madewithrea.com/", label: "Made with REA (original)" },
      { href: "https://rea.tools/", label: "REA — site oficial" },
      { href: "https://github.com/morluto/rea", label: "morluto/rea (MIT)" },
      { href: "https://github.com/lbhubedu/REA-Prompts", label: "REA-Prompts (base)" },
      { href: "https://github.com/alexgaoth/awesome-reverse-engineered", label: "Awesome Reverse-Engineered" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-ink bg-ink text-paper">
      <div className="mx-auto max-w-[1600px] px-4 pb-10 pt-14 sm:px-8">
        <div className="grid gap-10 border-b border-paper/20 pb-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-paper px-2 py-1 font-display text-sm font-bold text-ink">REA</span>
              <span className="font-display text-lg font-bold tracking-tight">
                BRASIL <span className="text-cobalt-dim">LB</span>
              </span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-paper/70">
              O diretório brasileiro de engenharia reversa com agentes de IA. Feito para
              curiosos, iniciantes e profissionais que querem entender como o software
              funciona — com evidências, não com achismo.
            </p>
            <Link
              href="/gerador"
              className="u-label mt-6 inline-flex min-h-11 items-center border-2 border-paper px-4 py-3 text-paper u-ease hover:bg-paper hover:text-ink"
            >
              Gerar meu prompt agora
            </Link>
            <div className="mt-8 max-w-md border-t border-paper/15 pt-6">
              <p className="u-label-sm text-paper/60">Receba novos prompts e construções</p>
              <SubscribeForm />
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="u-label-sm text-paper/50">{column.title}</h2>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      {link.href.startsWith("http") ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-paper/80 underline-offset-4 u-ease hover:text-paper hover:underline"
                        >
                          {link.label} ↗
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-sm text-paper/80 underline-offset-4 u-ease hover:text-paper hover:underline"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div aria-hidden="true" className="select-none overflow-hidden border-b border-paper/20 py-8">
          <p className="u-display text-[15vw] leading-none text-paper/10">REA BRASIL LB</p>
        </div>

        <div className="mt-8 flex flex-col gap-4 text-xs leading-relaxed text-paper/55 md:flex-row md:items-start md:justify-between">
          <p className="max-w-2xl">
            Versão independente em português do Brasil do diretório{" "}
            <a
              className="underline decoration-paper/30 underline-offset-4 hover:text-paper"
              href="https://madewithrea.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Made with REA
            </a>
            , com base no repositório{" "}
            <a
              className="underline decoration-paper/30 underline-offset-4 hover:text-paper"
              href="https://github.com/lbhubedu/REA-Prompts"
              target="_blank"
              rel="noopener noreferrer"
            >
              REA-Prompts
            </a>
            . REA é um projeto open source (MIT) de morluto; este site não é afiliado ao autor.
          </p>
          <p className="u-label-sm shrink-0 text-paper/45">
            Uso responsável · apenas alvos seus ou autorizados
          </p>
        </div>
      </div>
    </footer>
  );
}
