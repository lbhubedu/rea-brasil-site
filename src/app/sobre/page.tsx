import Link from "next/link";
import { CopyButton } from "@/components/copy-button";
import { ArrowLink, PageHeader } from "@/components/ui";

export const metadata = {
  title: "Sobre o Rea Brasil LB, fontes e uso responsável",
  description:
    "O que é o Rea Brasil LB, de onde vêm os conteúdos, como o backend funciona, quais são os limites do uso responsável e como tratamos dados.",
};

const INSTALL = "npx rea-agents@latest setup";

export default function SobrePage() {
  return (
    <>
      <PageHeader
        kicker="Sobre · transparência e fontes"
        breadcrumb={[{ href: "/sobre", label: "Sobre" }]}
        title={
          <>
            Um espelho em português.
            <br />
            Com <span className="text-cobalt">contexto.</span>
          </>
        }
        intro={
          <p>
            O Rea Brasil LB é uma versão brasileira, explicada do zero, do diretório{" "}
            <a
              href="https://madewithrea.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cobalt underline decoration-cobalt/40 underline-offset-4"
            >
              Made with REA
            </a>
            . Reunimos o catálogo de construções, os casos de uso e os prompts em português do
            Brasil, com uma camada de explicação para quem nunca fez engenharia reversa — mais um
            gerador de prompts que usa IA gratuita.
          </p>
        }
        meta={[
          { label: "Edição", value: "Brasil LB" },
          { label: "Idioma", value: "PT-BR" },
          { label: "Licença do REA", value: "MIT" },
          { label: "Vínculo oficial", value: "Nenhum" },
        ]}
      />

      <div className="mx-auto max-w-[1600px] px-4 py-10 sm:px-8 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-8">
            <section aria-labelledby="o-que-e">
              <h2 id="o-que-e" className="u-display text-3xl sm:text-4xl">
                O que é o REA
              </h2>
              <div className="u-prose mt-4">
                <p>
                  REA é a sigla de <strong>Reverse Engineer Anything</strong>. É um conjunto de
                  ferramentas open source que conecta o seu agente de IA a alvos reais: binários,
                  aplicativos Android, apps de macOS, Electron, sites, firmwares, formatos e
                  protocolos. O agente pergunta, o REA inspeciona e devolve as evidências.
                </p>
                <p>
                  O projeto é mantido por morluto e distribuído sob licença MIT. A instalação é um
                  comando, executado no terminal, com um plano de mudanças para você aprovar:
                </p>
              </div>
              <div className="mt-4 flex flex-col gap-3 border border-ink/25 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
                <code className="u-mono text-sm">{INSTALL}</code>
                <CopyButton text={INSTALL} label="Copiar comando" variant="ink" />
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {[
                  {
                    href: "https://rea.tools/",
                    label: "rea.tools",
                    text: "Site oficial, guias e estudos de caso.",
                  },
                  {
                    href: "https://github.com/morluto/rea",
                    label: "morluto/rea",
                    text: "Código-fonte, documentação e releases (MIT).",
                  },
                  {
                    href: "https://github.com/lbhubedu/REA-Prompts",
                    label: "REA-Prompts",
                    text: "Base de prompts que orientou esta biblioteca.",
                  },
                ].map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-ink/25 bg-cloud p-4 u-ease hover:bg-cobalt-dim"
                  >
                    <span className="u-label-sm text-cobalt">{item.label} ↗</span>
                    <span className="mt-2 block text-sm leading-relaxed text-ink/70">
                      {item.text}
                    </span>
                  </a>
                ))}
              </div>
            </section>

            <section aria-labelledby="fontes" className="border-t-2 border-ink pt-8">
              <h2 id="fontes" className="u-display text-3xl sm:text-4xl">
                De onde vem cada conteúdo
              </h2>
              <div className="mt-4 overflow-hidden border-2 border-ink">
                {[
                  {
                    source: "Catálogo de construções",
                    detail:
                      "Nomes, autores, links, métricas e descrições espelhados do diretório Made with REA. A tradução e a explicação em PT-BR são nossas.",
                    license:
                      "Cada projeto mantém a sua licença. Marcas e nomes pertencem aos seus autores.",
                  },
                  {
                    source: "Casos de uso",
                    detail:
                      "As 15 famílias de alvo seguem a organização do diretório original. Somamos uma explicação sem jargão para cada uma.",
                    license: "Estrutura editorial reproduzida com crédito à fonte.",
                  },
                  {
                    source: "Prompts",
                    detail:
                      "A coleção REAP de Joas Antonio dos Santos foi traduzida e organizada nos capítulos 00–22, com um roteiro coringa. Modelos equivalentes do acervo anterior compartilham a mesma ficha. Os roteiros defensivos adaptados estão sinalizados.",
                    license: "Texto dos prompts: MIT. Adaptações: Rea Brasil LB.",
                  },
                  {
                    source: "Repositórios ativos",
                    detail:
                      "Curadoria de 100 projetos do Awesome Reverse-Engineered, equilibrada em 20 famílias. Entram somente projetos não arquivados e com push posterior a 10/10/2026.",
                    license: "Dados da lista: CC0. Cada repositório mantém sua própria licença.",
                  },
                  {
                    source: "Gerador de prompts",
                    detail:
                      "Criação própria. Usa Kilo Gateway e Pollinations (modelos gratuitos, sem chave) e um motor local como fallback garantido.",
                    license: "Código do site: livre para estudo, com crédito.",
                  },
                ].map((item, index) => (
                  <div
                    key={item.source}
                    className={`grid gap-2 p-4 sm:grid-cols-[0.9fr_1.4fr_1fr] sm:gap-5 ${
                      index > 0 ? "border-t border-ink/25" : ""
                    } ${index % 2 === 0 ? "bg-cloud" : "bg-paper"}`}
                  >
                    <p className="font-display text-base font-bold leading-snug">{item.source}</p>
                    <p className="text-sm leading-relaxed text-ink/70">{item.detail}</p>
                    <p className="u-label-sm text-ink/50">{item.license}</p>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-ink/50">
                Não somos afiliados ao autor do REA nem ao Made with REA. Se você é autor de um
                projeto listado e quer correção, crédito diferente ou remoção, use o formulário de
                envio marcando o assunto como “correção”.
              </p>
            </section>

            <section aria-labelledby="stack" className="border-t-2 border-ink pt-8">
              <h2 id="stack" className="u-display text-3xl sm:text-4xl">
                Como o site é feito
              </h2>
              <div className="mt-4 grid gap-px border-2 border-ink bg-ink/20 sm:grid-cols-2">
                {[
                  ["Frontend", "Next.js 16 (App Router), React 19 e Tailwind CSS 4, com tipografia Space Grotesk, Inter e JetBrains Mono."],
                  ["Backend", "Rotas de API no próprio Next.js, PostgreSQL e Drizzle ORM para catálogo, prompts e envios."],
                  ["IA gratuita", "Kilo Gateway (api.kilo.ai) e Pollinations (text.pollinations.ai), sem chave de API, em cascata."],
                  ["Resiliência", "Se os provedores falham, o motor local devolve um prompt completo. Nenhuma tela de erro."],
                  ["Acessibilidade", "Navegação por teclado, foco visível, textos alternativos, contraste e respeito a movimento reduzido."],
                  ["Transparência", "Catálogo, prompts e status de saúde expostos em /api/builds, /api/prompts e /api/health."],
                ].map(([title, text]) => (
                  <div key={title} className="bg-paper p-4">
                    <p className="u-label-sm text-cobalt">{title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-ink/70">{text}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  href="/api/builds"
                  className="u-label-sm border border-ink/30 px-3 py-2 u-ease hover:bg-ink hover:text-paper"
                >
                  GET /api/builds
                </Link>
                <Link
                  href="/api/prompts"
                  className="u-label-sm border border-ink/30 px-3 py-2 u-ease hover:bg-ink hover:text-paper"
                >
                  GET /api/prompts
                </Link>
                  <Link
                    href="/api/repositorios"
                    className="u-label-sm border border-ink/30 px-3 py-2 u-ease hover:bg-ink hover:text-paper"
                  >
                    GET /api/repositorios
                  </Link>
                  <Link
                    href="/api/health"
                  className="u-label-sm border border-ink/30 px-3 py-2 u-ease hover:bg-ink hover:text-paper"
                >
                  GET /api/health
                </Link>
              </div>
            </section>

            <section aria-labelledby="uso" className="border-t-2 border-ink pt-8">
              <h2 id="uso" className="u-display text-3xl sm:text-4xl">
                Uso responsável
              </h2>
              <div className="u-prose mt-4">
                <p>
                  Engenharia reversa é uma técnica legítima e amplamente usada para segurança,
                  interoperabilidade, pesquisa e preservação. Também pode ser mal usada. Nossa
                  posição é explícita:
                </p>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="border-2 border-ink bg-paper p-4">
                  <p className="u-label text-emerald-700">+ Faça</p>
                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink/75">
                    <li>Analise software seu, open source ou autorizado.</li>
                    <li>Use laboratório, cópia descartável e backup.</li>
                    <li>Documente evidências e limitações.</li>
                    <li>Reconstrua comportamento em sala limpa.</li>
                    <li>Respeite licenças, marcas e dados pessoais.</li>
                  </ul>
                </div>
                <div className="border-2 border-ink bg-paper p-4">
                  <p className="u-label text-red-600">− Não faça</p>
                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink/75">
                    <li>Burlar DRM, licenças ou sistemas de proteção.</li>
                    <li>Trapacear em jogos ou serviços online.</li>
                    <li>Acessar contas, servidores ou dados de terceiros.</li>
                    <li>Copiar código, ativos ou identidade visual alheia.</li>
                    <li>Publicar dados pessoais encontrados no caminho.</li>
                  </ul>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-ink/50">
                Este conteúdo é educacional e não constitui aconselhamento jurídico. As regras
                variam conforme o país, o contrato e o alvo. Em caso de dúvida, procure autorização
                por escrito antes de começar.
              </p>
            </section>

            <section aria-labelledby="privacidade" className="border-t-2 border-ink pt-8">
              <h2 id="privacidade" className="u-display text-3xl sm:text-4xl">
                Privacidade e seus dados
              </h2>
              <div className="u-prose mt-4">
                <p>
                  Não pedimos login e não usamos rastreadores de terceiros. O que fica no banco:
                  prompts gerados (sem nome, e-mail ou IP), construções enviadas (com o contato, se
                  você informar) e e-mails que você escolher cadastrar para receber novidades.
                </p>
                <p>
                  Você pode pedir correção ou remoção de qualquer registro a qualquer momento pelo
                  formulário de envio, indicando “privacidade” no texto. Atendemos no prazo que a
                  LGPD estabelece.
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                <ArrowLink href="/enviar">Falar com a curadoria</ArrowLink>
                <ArrowLink href="/comecar">Reler o guia para leigos</ArrowLink>
              </div>
            </section>
          </div>

          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <div className="border-2 border-ink bg-cobalt p-5 text-white">
                <p className="u-label text-cobalt-dim">Resumo honesto</p>
                <p className="mt-3 font-display text-2xl font-bold leading-tight">
                  Ferramenta poderosa, limite claro.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/85">
                  O REA não decide o que é certo por você. Ele mostra evidências. A autorização, o
                  escopo e a responsabilidade continuam sendo de quem pergunta.
                </p>
                <Link
                  href="/construcoes"
                  className="u-label mt-4 inline-flex min-h-11 items-center bg-paper px-4 py-3 text-ink u-ease hover:bg-ink hover:text-paper"
                >
                  Ver construções →
                </Link>
              </div>

              <div className="mt-4 border-2 border-ink bg-paper">
                <p className="u-label border-b border-ink/20 px-4 py-3 text-ink/60">Créditos</p>
                <ul className="divide-y divide-ink/15">
                  {[
                    ["REA (morluto)", "Código e documentação, licença MIT"],
                    ["Made with REA", "Diretório original que espelhamos"],
                    ["lbhubedu/REA-Prompts", "Base de prompts em português"],
                    ["Awesome Reverse-Engineered", "Metadados da curadoria de repositórios ativos"],
                    ["Comunidade", "Autores de cada construção listada"],
                    ["Kilo Gateway", "Modelos gratuitos sem chave"],
                    ["Pollinations", "Endpoint de texto gratuito"],
                  ].map(([name, role]) => (
                    <li key={name} className="px-4 py-3">
                      <p className="font-display text-sm font-bold">{name}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-ink/60">{role}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
