import Link from "next/link";
import { BuildCard } from "@/components/build-card";
import { RepositoryCard } from "@/components/repository-card";
import { CopyButton } from "@/components/copy-button";
import { PromptCard } from "@/components/prompt-card";
import { ArrowLink, Kicker, SectionHeading } from "@/components/ui";
import {
  getCategoriesWithCounts,
  getPicks,
  getPromptBySlug,
  getStats,
  type CategoryWithCount,
} from "@/lib/data";
import type { Build, Prompt, Repository } from "@/db/schema";
import { getFeaturedRepositories, getRepositoryStats } from "@/lib/repositories";
import { awesomeCategorySeed } from "@/db/awesome-categories";

export const dynamic = "force-dynamic";

const INSTALL = "npx rea-agents@latest setup";
const AGENT_PROMPT =
  "Instale o REA e conecte ao meu agente usando: npx rea-agents@latest setup. Mostre o plano de instalação antes de aplicar, depois verifique se tudo funciona.";

const scenarios = [
  {
    label: "01 · Curiosidade",
    title: "Entender como um app realmente funciona",
    text: "Aquela tela que faz algo esperto, a planilha que exporta do jeito certo, o jogo que acelera. Você aponta e pergunta: como isso funciona?",
    recommend: "Comece pelo prompt “Primeiro olhar sobre um app desconhecido”.",
    href: "/prompts?nivel=Iniciante",
  },
  {
    label: "02 · Reconstrução",
    title: "Recriar uma função no seu próprio projeto",
    text: "Sem copiar código: você recupera o comportamento, escreve uma especificação e constrói a sua versão, testada contra o original.",
    recommend: "Use a receita de reconstrução em sala limpa.",
    href: "/categorias/feature-rebuilds",
  },
  {
    label: "03 · Integração",
    title: "Fazer seu sistema conversar com outro",
    text: "Um programa sem API pública, um aparelho que só tem app no Windows, um formato sem documentação. Dá para entender e integrar.",
    recommend: "Veja os casos de interoperabilidade e automação.",
    href: "/categorias/interop",
  },
  {
    label: "04 · Aprendizado",
    title: "Aprender engenharia reversa do zero",
    text: "Sem jargão, sem curso caro. Um alvo pequeno, um agente de IA e o hábito de pedir evidências. O resto é prática guiada.",
    recommend: "Siga o guia para leigos, em 6 passos.",
    href: "/comecar",
  },
];

const comparisonRows = [
  {
    dimension: "De onde vem a resposta",
    old: "Vídeos, fóruns, achismo e um “acho que é assim” no final.",
    rea: "Do próprio programa: código, referências, requests e comportamento observado.",
  },
  {
    dimension: "Como você sabe que está certo",
    old: "Testa na sorte até parecer que funcionou.",
    rea: "Cada afirmação vem com evidência e um teste que compara com o original.",
  },
  {
    dimension: "Quem consegue fazer",
    old: "Só quem já sabe usar desmontador e ler assembly.",
    rea: "Você pergunta em português e pede a explicação no seu nível.",
  },
  {
    dimension: "O que fica no final",
    old: "Um print, um link e nenhuma documentação.",
    rea: "Especificação, código, testes e uma lista honesta de dúvidas restantes.",
  },
  {
    dimension: "Risco de exagerar",
    old: "Confiar em uma resposta de IA que inventou endereços e funções.",
    rea: "O método exige separar confirmado, inferido e desconhecido.",
  },
  {
    dimension: "Custo",
    old: "Horas procurando a função certa em um binário enorme.",
    rea: "Perguntas focadas, uma função por vez, com o agente fazendo o trabalho pesado.",
  },
];

const truthPlus = [
  "Explicar como uma funcionalidade de um app que você usa funciona.",
  "Reconstruir o comportamento com código e identidade visual seus.",
  "Integrar seu produto a um programa que não oferece API.",
  "Documentar formatos de arquivo, protocolos e capturas de rede.",
  "Revisar a segurança do seu próprio software com evidências.",
  "Criar um ambiente de prática para treinar e testar agentes.",
  "Aprender com um alvo pequeno, medindo cada conclusão.",
];

const truthMinus = [
  "Não é atalho para pirataria, licenças quebradas ou DRM contornado.",
  "Não é ferramenta para trapacear em jogos online.",
  "Não acessa contas, servidores ou dados de terceiros sem autorização.",
  "Não elimina a necessidade de autorização — ela vem antes da ferramenta.",
  "Não substitui revisão jurídica em produtos comerciais.",
  "Não garante 100% de acerto: o agente precisa ser checado.",
  "Não copia ativos, marcas ou código proprietário.",
];

const faqs = [
  {
    q: "Preciso saber programar para começar?",
    a: "Não. Você precisa saber escrever uma pergunta clara e ler a resposta. O agente de IA faz a leitura do código e explica em português. Programar ajuda na etapa de reconstrução, mas não é pré-requisito para entender e documentar.",
  },
  {
    q: "O que é REA, afinal?",
    a: "REA significa Reverse Engineer Anything. É um kit open source que dá ao seu agente de IA ferramentas para inspecionar binários, aplicativos, sites, APKs, firmwares e jogos — devolvendo as evidências de cada descoberta.",
  },
  {
    q: "É legal fazer engenharia reversa?",
    a: "Depende do alvo, do objetivo e da jurisdição. Analisar software seu, autorizado, para interoperabilidade, segurança, pesquisa ou aprendizado costuma ser permitido. Burlar proteções, copiar código proprietário ou acessar dados de terceiros não é. Leia as regras do seu país e os termos de uso.",
  },
  {
    q: "Preciso pagar algo?",
    a: "O REA é gratuito e open source. Os modelos gratuitos do Kilo Gateway e do Pollinations não pedem chave. Você paga apenas o agente de IA que escolher usar, se ele for pago.",
  },
  {
    q: "O gerador de prompts aqui do site é obrigatório?",
    a: "Não. Ele é uma conveniência: monta um prompt completo, com escopo, evidências e limites, e personaliza pelo tipo de alvo e seu nível. Se as APIs gratuitas falharem, o motor local entrega o prompt completo do mesmo jeito.",
  },
  {
    q: "Por que os textos estão em português se as ferramentas são em inglês?",
    a: "As ferramentas mantêm os nomes originais, mas tudo o que dá para traduzir foi traduzido e explicado. O Rea Brasil LB é um espelho em português do diretório Made with REA, com uma camada de explicação para quem está começando.",
  },
];

export default async function HomePage() {
  let categories: CategoryWithCount[] = [];
  let picks: Build[] = [];
  let stats = { builds: 73, categories: 15, prompts: 33, picks: 14 };
  let featuredPrompt: Prompt | null = null;
  let featuredRepositories: Repository[] = [];
  let repositoryStats = { total: 100, eligibleTotal: 6023, sourceTotal: 17677 };

  try {
    const [categoryRows, pickRows, statsRow, prompt, repositoryRows, repositoryStatsRow] =
      await Promise.all([
        getCategoriesWithCounts(),
        getPicks(6),
        getStats(),
        getPromptBySlug("explicar-uma-funcao"),
        getFeaturedRepositories(6),
        getRepositoryStats(),
      ]);
    categories = categoryRows;
    picks = pickRows;
    stats = statsRow;
    featuredPrompt = prompt;
    featuredRepositories = repositoryRows;
    repositoryStats = repositoryStatsRow;
  } catch {
    categories = [];
  }

  const categoryName = (slug: string) =>
    categories.find((category) => category.slug === slug)?.name ?? slug;
  const repositoryCategoryName = (slug: string) =>
    awesomeCategorySeed.find((category) => category.slug === slug)?.name ?? slug;

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section aria-labelledby="hero-titulo" className="border-b-2 border-ink">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid lg:grid-cols-12">
            <div className="border-ink px-4 pb-10 pt-10 sm:px-8 sm:pt-14 lg:col-span-8 lg:border-r-2 lg:pb-14 lg:pr-10">
              <Kicker>Diretório da comunidade · edição Brasil LB</Kicker>
              <h1 id="hero-titulo" className="u-display mt-5 text-[13vw] leading-[0.82] sm:text-[9vw] lg:text-[7.4vw]">
                DESMONTE.
                <br />
                ENTENDA.
                <br />
                <span className="text-cobalt">RECONSTRUA.</span>
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-relaxed text-ink/75 sm:text-lg">
                Engenharia reversa com agentes de IA, explicada em português do Brasil. Descubra
                como qualquer software funciona, veja {stats.builds} construções reais feitas por
                pessoas como você, explore {repositoryStats.total} repositórios ativos explicados
                para leigos — e gere um prompt sob medida para investigar o seu alvo.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/comecar"
                  className="u-label inline-flex min-h-12 items-center gap-2 bg-cobalt px-6 py-4 text-white u-ease hover:bg-ink"
                >
                  Começar agora <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href="/construcoes"
                  className="u-label inline-flex min-h-12 items-center gap-2 border-2 border-ink px-6 py-4 text-ink u-ease hover:bg-ink hover:text-paper"
                >
                  Ver as {stats.builds} construções
                </Link>
                <Link
                  href="/gerador"
                  className="u-label inline-flex min-h-12 items-center gap-2 px-2 py-4 text-cobalt underline decoration-cobalt/40 underline-offset-4 u-ease hover:decoration-cobalt"
                >
                  Gerar prompt com IA
                </Link>
              </div>

              <div className="mt-9 border border-ink/25 bg-white">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/15 px-3 py-2">
                  <span className="u-label-sm text-ink/55">01 · Instale no seu agente</span>
                  <span className="u-label-sm text-ink/40">grátis · open source</span>
                </div>
                <div className="flex flex-col gap-3 p-3 sm:flex-row sm:items-center sm:justify-between">
                  <code className="u-mono overflow-x-auto text-sm text-ink">{INSTALL}</code>
                  <CopyButton text={INSTALL} label="Copiar comando" variant="ink" />
                </div>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-ink/50">
                Sem cadastro. Sem cartão. Funciona com Claude Code, Codex, Cursor, Gemini CLI e
                outros agentes que aceitam MCP.
              </p>
            </div>

            <aside
              aria-label="Números e atalhos da edição"
              className="relative overflow-hidden bg-ink px-4 py-10 text-paper sm:px-8 lg:col-span-4 lg:py-14"
            >
              <div aria-hidden="true" className="absolute inset-0 u-hatch opacity-40" />
              <div className="relative">
                <p className="u-label text-cobalt-dim">A edição em números</p>

                <dl className="mt-6 divide-y divide-paper/20">
                  {[
                    { label: "Construções catalogadas", value: String(stats.builds).padStart(2, "0") },
                    { label: "Casos de uso", value: String(stats.categories).padStart(2, "0") },
                    { label: "Prompts prontos", value: String(stats.prompts).padStart(2, "0") },
                    { label: "Escolhas do editor", value: String(stats.picks).padStart(2, "0") },
                    { label: "Repositórios ativos", value: String(repositoryStats.total) },
                  ].map((item) => (
                    <div key={item.label} className="flex items-baseline justify-between gap-4 py-4">
                      <dt className="u-label-sm text-paper/60">{item.label}</dt>
                      <dd className="font-display text-4xl font-bold tracking-tighter text-paper">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 border border-paper/30 p-4">
                  <p className="u-label-sm text-cobalt-dim">Cole no seu agente</p>
                  <p className="mt-2 text-sm leading-relaxed text-paper/80">
                    “{AGENT_PROMPT}”
                  </p>
                  <CopyButton
                    text={AGENT_PROMPT}
                    label="Copiar instrução"
                    variant="light"
                    className="mt-4 w-full"
                  />
                </div>

                <p className="u-label-sm mt-6 text-paper/45">
                  Fonte: Made with REA · traduzido e explicado
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ── FAIXA ROLANTE ────────────────────────────────────────── */}
      <div aria-hidden="true" className="overflow-hidden border-b-2 border-ink bg-cobalt py-2.5 text-white">
        <div className="u-marquee">
          {[0, 1].map((copy) => (
            <span key={copy} className="u-label flex shrink-0 items-center gap-6 pr-6">
              {[
                "Engenharia reversa",
                "Evidência antes de opinião",
                "Português do Brasil",
                "Agentes de IA",
                "Sala limpa",
                "Zero achismo",
                "Interoperabilidade",
                "Aprender fazendo",
              ].map((word) => (
                <span key={`${copy}-${word}`} className="flex items-center gap-6">
                  {word} <span className="text-cobalt-dim">◆</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ── BARRA DE CONTEXTO ────────────────────────────────────── */}
      <section aria-label="Contexto" className="border-b-2 border-ink">
        <div className="mx-auto grid max-w-[1600px] md:grid-cols-2 xl:grid-cols-4">
          {[
            {
              label: "01 · Contexto",
              title: "O que é engenharia reversa",
              text: "É descobrir como um software funciona olhando para o próprio software, e não para o código original. Como abrir o brinquedo para ver a engrenagem.",
            },
            {
              label: "02 · Método",
              title: "O agente investiga, você decide",
              text: "Você dá o alvo e a pergunta. O agente usa o REA para ler código, seguir chamadas e observar o comportamento. Você confere as evidências e aprova o próximo passo.",
            },
            {
              label: "03 · Público",
              title: "Feito para quem não é especialista",
              text: "Cada caso de uso tem uma explicação sem jargão, o caminho das pedras e o que esperar. Termo técnico aparece? Tem tradução no glossário.",
            },
          ].map((item) => (
            <div key={item.label} className="border-b border-ink/20 px-4 py-7 sm:px-6 md:border-r xl:border-b-0">
              <p className="u-label text-cobalt">{item.label}</p>
              <h2 className="mt-3 font-display text-xl font-bold leading-tight tracking-tight">
                {item.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-ink/70">{item.text}</p>
            </div>
          ))}
          <div className="flex items-center bg-cobalt px-5 py-8 text-center">
            <p className="font-display text-xl font-bold leading-tight tracking-tight text-white sm:text-2xl">
              “Você não precisa ser programador para começar. Precisa de uma boa pergunta e
              vontade de conferir.”
            </p>
          </div>
        </div>
      </section>

      {/* ── CENÁRIOS ─────────────────────────────────────────────── */}
      <section aria-labelledby="cenarios-titulo" className="border-b-2 border-ink">
        <div className="mx-auto max-w-[1600px] px-4 py-12 sm:px-8 sm:py-16">
          <SectionHeading
            index="04 · Por onde começar"
            title={
              <span id="cenarios-titulo">
                Quatro motivos.
                <br />
                Um caminho para cada um.
              </span>
            }
            intro="Escolha o cenário mais próximo do seu. Cada um leva a uma trilha curta: primeiro o contexto, depois o prompt, depois a verificação."
            action={<ArrowLink href="/categorias">Ver os 15 casos de uso</ArrowLink>}
          />

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {scenarios.map((scenario) => (
              <Link
                key={scenario.label}
                href={scenario.href}
                className="group flex flex-col border border-ink bg-paper p-5 u-ease hover:bg-cobalt-dim sm:p-7"
              >
                <span className="u-label-sm text-ink/50">{scenario.label}</span>
                <h3 className="mt-3 font-display text-2xl font-bold leading-tight tracking-tight u-ease group-hover:translate-x-2 sm:text-3xl">
                  {scenario.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/70 sm:text-base">
                  {scenario.text}
                </p>
                <p className="u-label-sm mt-5 flex items-center justify-between gap-3 border-t border-ink/15 pt-4 text-cobalt">
                  {scenario.recommend} <span aria-hidden="true">→</span>
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── DESTAQUES ────────────────────────────────────────────── */}
      <section aria-labelledby="destaques-titulo" className="border-b-2 border-ink">
        <div className="mx-auto max-w-[1600px] px-4 py-12 sm:px-8 sm:py-16">
          <SectionHeading
            index="05 · Escolhas do editor"
            title={<span id="destaques-titulo">O que as pessoas construíram</span>}
            intro="Projetos reais, com link para a fonte e o que foi usado. Não são tutoriais teóricos: são builds publicados, alguns com teste contra o original."
            action={<ArrowLink href="/construcoes">Catálogo completo</ArrowLink>}
          />

          {picks.length > 0 ? (
            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {picks.map((build, index) => (
                <BuildCard
                  key={build.id}
                  build={build}
                  index={index + 1}
                  categoryName={categoryName(build.categorySlug)}
                />
              ))}
            </div>
          ) : (
            <p className="mt-8 border border-dashed border-ink/40 p-8 text-sm text-ink/60">
              O catálogo está sendo sincronizado com o banco. Recarregue em instantes.
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border border-ink bg-cloud px-4 py-4">
            <p className="u-label-sm text-ink/60">
              {stats.builds} construções · {stats.categories} casos de uso · atualizado a partir
              do diretório original
            </p>
            <ArrowLink href="/construcoes?ordem=destaques">Explorar com filtros</ArrowLink>
          </div>
        </div>
      </section>

      {/* ── REPOSITÓRIOS ATIVOS ──────────────────────────────────── */}
      <section aria-labelledby="repositorios-titulo" className="border-b-2 border-ink bg-cloud">
        <div className="mx-auto max-w-[1600px] px-4 py-12 sm:px-8 sm:py-16">
          <SectionHeading
            index="06 · Antes de fazer de novo"
            title={
              <span id="repositorios-titulo">
                Alguém pode já ter
                <br />
                resolvido isso.
              </span>
            }
            intro={`Uma curadoria brasileira do Awesome Reverse-Engineered: ${repositoryStats.total} projetos não arquivados, todos com push depois de 10/10/2026 e explicados em português simples. A fonte tinha ${repositoryStats.eligibleTotal.toLocaleString("pt-BR")} projetos elegíveis; estes são os escolhidos para começar.`}
            action={<ArrowLink href="/repositorios">Explorar os 100 repositórios</ArrowLink>}
          />

          {featuredRepositories.length > 0 ? (
            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {featuredRepositories.map((repository, index) => (
                <RepositoryCard
                  key={repository.id}
                  repository={repository}
                  index={index + 1}
                  categoryName={repositoryCategoryName(repository.categorySlug)}
                />
              ))}
            </div>
          ) : (
            <div className="mt-8 border-2 border-dashed border-ink/35 p-8">
              <p className="font-display text-xl font-bold">A curadoria está sendo carregada.</p>
              <p className="mt-2 text-sm text-ink/65">
                Abra a página de repositórios para consultar os critérios e a fonte original.
              </p>
            </div>
          )}

          <div className="mt-6 grid gap-px border-2 border-ink bg-ink/20 sm:grid-cols-3">
            {[
              ["Filtro real", "Último push posterior a 10/10/2026, não apenas uma estrela ou issue nova."],
              ["Sem arquivados", "Projetos marcados como arquivados pelo dono ficaram de fora da seleção."],
              ["Explicação própria", "Cada projeto tem resumo e uso prático escritos em PT-BR, sem descrição em inglês."],
            ].map(([title, text]) => (
              <div key={title} className="bg-cloud p-4">
                <p className="u-label-sm text-cobalt">{title}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DNA CENTRAL / COMPARATIVO FIXO ───────────────────────── */}
      <section aria-labelledby="dna-titulo" className="border-b-2 border-ink">
        <div className="mx-auto grid max-w-[1600px] lg:grid-cols-2">
          <div className="relative bg-ink px-4 py-10 text-paper sm:px-8 lg:sticky lg:top-16 lg:h-[calc(100dvh-4rem)] lg:py-14">
            <div aria-hidden="true" className="absolute inset-0 u-hatch opacity-30" />
            <div className="relative flex h-full flex-col justify-between">
              <div>
                <p className="u-label text-cobalt-dim">07 · O método</p>
                <h2 id="dna-titulo" className="u-display mt-5 text-5xl sm:text-7xl xl:text-8xl">
                  COMO
                  <br />
                  FUNCIONA
                  <br />
                  <span className="text-cobalt-dim">DE VERDADE</span>
                </h2>
                <p className="mt-6 max-w-md text-sm leading-relaxed text-paper/70 sm:text-base">
                  Engenharia reversa não é mágica nem chute. É um ciclo curto: perguntar, olhar,
                  confirmar e só então reconstruir. Quatro etapas que você repete até a resposta
                  ficar de pé.
                </p>
              </div>
              <div className="mt-10 hidden border-t border-paper/20 pt-5 lg:block">
                <p className="u-label-sm text-paper/45">O que o REA devolve</p>
                <p className="mt-2 font-display text-xl font-bold">
                  Código, chamadas, strings e limites — com o endereço de cada afirmação.
                </p>
              </div>
            </div>
          </div>

          <div className="divide-y divide-ink/20">
            {[
              {
                step: "01",
                title: "Pergunte sobre uma coisa só",
                text: "Escolha uma funcionalidade e escreva a pergunta em português, como faria para um colega. “Como o botão exportar gera o CSV?” funciona melhor que “explique o app inteiro”.",
                agent: "Monta o plano, diz quais ferramentas vai usar e pede os arquivos ou acessos que faltam.",
                you: "Confere se o alvo é seu ou autorizado. Aprova o plano com um “pode ir”.",
              },
              {
                step: "02",
                title: "O agente inspeciona o programa",
                text: "O REA lê o executável, o APK, o JavaScript empacotado ou o site em execução. Ele encontra funções, referências cruzadas, chamadas de rede e dados em memória.",
                agent: "Navega pelo código, segue o caminho da funcionalidade e coleta as evidências.",
                you: "Acompanha o resumo de cada etapa. Pede para pular o que não interessa.",
              },
              {
                step: "03",
                title: "A resposta é explicada em português",
                text: "O que era assembly vira uma regra de negócio: “a velocidade começa em 6 e sobe 0,001 por quadro até 13”. Você entende antes de tentar reproduzir.",
                agent: "Separa o que está confirmado, o que é inferência e o que continua desconhecido.",
                you: "Pergunta “como você sabe disso?” — e recebe o arquivo, a função e o endereço.",
              },
              {
                step: "04",
                title: "Reconstrua e compare",
                text: "Só agora você escreve a sua versão, com as suas escolhas de design. Em seguida, testa as duas com as mesmas entradas e mede a diferença.",
                agent: "Gera a especificação, o código e os testes de paridade, e lista o que ainda diverge.",
                you: "Roda os testes, ajusta e documenta. Sem cópia de código proprietário.",
              },
            ].map((block) => (
              <article key={block.step} className="px-4 py-8 sm:px-8 sm:py-10">
                <div className="flex items-baseline gap-3">
                  <span className="u-label text-cobalt">{block.step}</span>
                  <h3 className="font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                    {block.title}
                  </h3>
                </div>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/70 sm:text-base">
                  {block.text}
                </p>
                <div className="mt-5 grid gap-px border border-ink/20 bg-ink/15 sm:grid-cols-2">
                  <div className="bg-paper p-4">
                    <p className="u-label-sm text-cobalt">Seu agente faz</p>
                    <p className="mt-2 text-sm leading-relaxed text-ink/75">{block.agent}</p>
                  </div>
                  <div className="bg-cloud p-4">
                    <p className="u-label-sm text-ink/60">Você faz</p>
                    <p className="mt-2 text-sm leading-relaxed text-ink/75">{block.you}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── MATRIZ COMPARATIVA ───────────────────────────────────── */}
      <section aria-labelledby="matriz-titulo" className="border-b-2 border-ink">
        <div className="mx-auto max-w-[1600px] px-4 py-12 sm:px-8 sm:py-16">
          <SectionHeading
            index="08 · Comparativo"
            title={<span id="matriz-titulo">Sem método vs. com REA</span>}
            intro="A diferença não está na ferramenta em si, mas no contrato: evidência, escopo e verificação. A tabela abaixo é o resumo honesto do que muda."
            action={<ArrowLink href="/comecar">Aprender o método</ArrowLink>}
          />

          <div className="mt-8 overflow-x-auto u-scroll">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <caption className="sr-only">
                Comparação entre investigação sem método e investigação com REA
              </caption>
              <thead>
                <tr className="border-y-2 border-ink bg-paper">
                  <th scope="col" className="u-label w-1/4 px-4 py-4 text-ink/60">
                    Dimensão
                  </th>
                  <th scope="col" className="u-label w-[37%] border-l border-ink/20 px-4 py-4 text-ink/60">
                    Investigação sem método
                  </th>
                  <th scope="col" className="u-label w-[37%] border-l-2 border-ink bg-cobalt px-4 py-4 text-white">
                    Com REA + agente
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, index) => (
                  <tr key={row.dimension} className="border-b border-ink/20">
                    <th
                      scope="row"
                      className={`px-4 py-5 align-top text-sm font-semibold leading-snug ${
                        index % 2 === 0 ? "bg-cloud" : "bg-paper"
                      }`}
                    >
                      {row.dimension}
                    </th>
                    <td className="border-l border-ink/20 px-4 py-5 align-top text-sm leading-relaxed text-ink/65">
                      {row.old}
                    </td>
                    <td className="border-l-2 border-ink bg-cobalt-dim px-4 py-5 align-top text-sm leading-relaxed text-ink/85">
                      {row.rea}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-ink/50">
            Fonte: princípios do REA e relatos de builds publicados no diretório original. Sem
            promessa de resultado: o acerto depende do alvo, do agente e da verificação.
          </p>
        </div>
      </section>

      {/* ── NARRATIVAS LADO A LADO ───────────────────────────────── */}
      <section aria-labelledby="narrativas-titulo" className="border-b-2 border-ink">
        <div className="mx-auto max-w-[1600px] px-4 py-12 sm:px-8 sm:py-16">
          <SectionHeading
            index="09 · Dois jeitos de usar"
            title={<span id="narrativas-titulo">O mesmo kit, duas jornadas</span>}
            intro="Você não precisa escolher um perfil para sempre. A maioria começa como curioso e termina programando. Veja o que esperar em cada ponto de partida."
          />

          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            <article className="relative border-2 border-ink bg-white p-5 pt-14 sm:p-7 sm:pt-16">
              <span className="u-label absolute left-0 top-0 bg-ink px-4 py-2 text-paper">
                Trilha A · Curioso
              </span>
              <h3 className="font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                “Eu uso o app, quero entender o que ele faz.”
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">
                Comece pelo mapa e pela explicação. Você aprende o vocabulário no caminho e só
                depois decide se quer escrever código.
              </p>
              <blockquote className="mt-5 border-l-4 border-ink pl-4 text-base italic leading-relaxed text-ink/85">
                “Peça uma coisa por vez. Uma função bem explicada ensina mais do que dez telas
                mapeadas.”
              </blockquote>
              <ul className="mt-5 space-y-2.5">
                {[
                  "Instale o REA no seu agente com um comando.",
                  "Rode o prompt de primeiro olhar em um app pequeno seu.",
                  "Leia o relatório e pergunte o que não ficou claro.",
                  "Use o glossário para cada termo novo.",
                ].map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-ink/75">
                    <span aria-hidden="true" className="u-label-sm mt-0.5 text-cobalt">→</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/comecar"
                className="u-label mt-6 inline-flex min-h-11 items-center border border-ink px-4 py-3 u-ease hover:bg-ink hover:text-paper"
              >
                Guia para leigos →
              </Link>
            </article>

            <article className="relative border-2 border-ink bg-mist p-5 pt-14 sm:p-7 sm:pt-16">
              <span className="u-label absolute left-0 top-0 bg-cobalt px-4 py-2 text-white">
                Trilha B · Profissional
              </span>
              <h3 className="font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                “Eu tenho um produto e preciso integrar ou reconstruir.”
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">
                Use o mesmo método, mas com entregáveis de engenharia: especificação, testes de
                paridade, documentação e registro de evidências.
              </p>
              <blockquote className="mt-5 border-l-4 border-cobalt pl-4 text-base italic leading-relaxed text-ink/85">
                “A pergunta executiva não é ‘funciona?’, é ‘onde está a evidência e qual é o
                limite?’.”
              </blockquote>
              <ul className="mt-5 space-y-2.5">
                {[
                  "Delimite o escopo: uma função, uma versão, um formato.",
                  "Exija endereço, função e trecho para cada conclusão.",
                  "Construa em sala limpa e prove a paridade com testes.",
                  "Registre riscos jurídicos e técnicos antes de publicar.",
                ].map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-ink/75">
                    <span aria-hidden="true" className="u-label-sm mt-0.5 text-cobalt">→</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/gerador"
                className="u-label mt-6 inline-flex min-h-11 items-center bg-cobalt px-4 py-3 text-white u-ease hover:bg-ink"
              >
                Gerar prompt profissional →
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* ── CATEGORIAS ───────────────────────────────────────────── */}
      <section aria-labelledby="categorias-titulo" className="border-b-2 border-ink">
        <div className="mx-auto max-w-[1600px] px-4 py-12 sm:px-8 sm:py-16">
          <SectionHeading
            index="10 · Casos de uso"
            title={<span id="categorias-titulo">Escolha o tipo de alvo</span>}
            intro="São 15 famílias de software. Cada uma tem uma explicação sem jargão, as construções publicadas e os prompts que funcionam melhor."
            action={<ArrowLink href="/categorias">Página de categorias</ArrowLink>}
          />

          <ul className="mt-8 border-t border-ink/20">
            {categories.map((category) => (
              <li key={category.slug} className="border-b border-ink/20">
                <Link
                  href={`/categorias/${category.slug}`}
                  className="group grid gap-2 px-1 py-4 u-ease hover:bg-cobalt-dim sm:grid-cols-12 sm:items-center sm:gap-4 sm:px-3"
                >
                  <span className="u-label-sm text-ink/45 sm:col-span-2">{category.short}</span>
                  <span className="font-display text-lg font-bold leading-tight tracking-tight u-ease group-hover:translate-x-1 sm:col-span-3">
                    {category.name}
                  </span>
                  <span className="hidden text-sm leading-relaxed text-ink/60 sm:col-span-6 sm:block">
                    {category.plain}
                  </span>
                  <span className="u-label-sm flex items-center justify-between text-cobalt sm:col-span-1 sm:justify-end">
                    {String(category.total).padStart(2, "0")} <span aria-hidden="true" className="ml-2">→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── MATRIZ DA VERDADE ────────────────────────────────────── */}
      <section aria-labelledby="verdade-titulo" className="border-b-2 border-ink bg-ink text-paper">
        <div className="mx-auto max-w-[1600px] px-4 py-12 sm:px-8 sm:py-16">
          <div className="flex flex-col gap-4 border-b border-paper/25 pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="u-label text-cobalt-dim">11 · A matriz da verdade</p>
              <h2 id="verdade-titulo" className="u-display mt-3 text-3xl sm:text-5xl">
                O que isto faz — e o que não faz
              </h2>
            </div>
            <Link
              href="/sobre"
              className="u-label inline-flex min-h-11 shrink-0 items-center border border-paper/40 px-4 py-3 u-ease hover:bg-paper hover:text-ink"
            >
              Leia o uso responsável →
            </Link>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:gap-10">
            <div>
              <h3 className="u-label text-emerald-400">+ Serve para isso</h3>
              <ul className="mt-4 space-y-3.5">
                {truthPlus.map((item) => (
                  <li key={item} className="flex gap-3 text-base leading-relaxed text-gray-300">
                    <span aria-hidden="true" className="u-mono mt-0.5 shrink-0 text-emerald-400">
                      +
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="u-label text-red-500">− Não serve para isso</h3>
              <ul className="mt-4 space-y-3.5">
                {truthMinus.map((item) => (
                  <li key={item} className="flex gap-3 text-base leading-relaxed text-gray-300">
                    <span aria-hidden="true" className="u-mono mt-0.5 shrink-0 text-red-500">
                      −
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 grid gap-px overflow-hidden border border-paper/25 bg-paper/25 sm:grid-cols-3">
            {[
              { label: "Alvo", value: "Seu ou autorizado" },
              { label: "Execução", value: "Local, na sua máquina" },
              { label: "Evidência", value: "Obrigatória em cada afirmação" },
            ].map((item) => (
              <div key={item.label} className="bg-ink p-4">
                <p className="u-label-sm text-paper/45">{item.label}</p>
                <p className="mt-1 font-display text-lg font-bold">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROMPT EM DESTAQUE ───────────────────────────────────── */}
      {featuredPrompt ? (
        <section aria-labelledby="prompt-destaque" className="border-b-2 border-ink">
          <div className="mx-auto max-w-[1600px] px-4 py-12 sm:px-8 sm:py-16">
            <SectionHeading
              index="12 · Experimente agora"
              title={<span id="prompt-destaque">Experimente um prompt da biblioteca</span>}
              intro="Este é um dos prompts da biblioteca, com campos interativos. Preencha o alvo e a funcionalidade, copie e cole no seu agente. O texto já pede evidências e avisa o que não foi confirmado."
              action={<ArrowLink href="/prompts">Ver a biblioteca de prompts</ArrowLink>}
            />
            <div className="mt-8 grid gap-5 lg:grid-cols-[1.3fr_1fr]">
              <PromptCard prompt={featuredPrompt} />
              <div className="border-2 border-ink bg-cloud p-5 sm:p-7">
                <h3 className="font-display text-2xl font-bold leading-tight tracking-tight">
                  Por que este prompt funciona
                </h3>
                <ol className="mt-4 space-y-4">
                  {[
                    {
                      title: "Escopo pequeno",
                      text: "Uma funcionalidade por pedido evita respostas vagas.",
                    },
                    {
                      title: "Evidência explícita",
                      text: "O agente precisa citar código, função ou comportamento observado.",
                    },
                    {
                      title: "Limites declarados",
                      text: "O que não foi confirmado aparece como desconhecido, não como fato.",
                    },
                    {
                      title: "Entrega concreta",
                      text: "Você termina com uma explicação útil, não com um monte de texto.",
                    },
                  ].map((item, index) => (
                    <li key={item.title} className="flex gap-3">
                      <span className="u-label-sm mt-0.5 shrink-0 text-cobalt">
                        0{index + 1}
                      </span>
                      <div>
                        <p className="font-display text-base font-semibold">{item.title}</p>
                        <p className="text-sm leading-relaxed text-ink/65">{item.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <Link
                  href="/prompts"
                  className="u-label mt-6 inline-flex min-h-11 items-center bg-cobalt px-4 py-3 text-white u-ease hover:bg-ink"
                >
                  Abrir biblioteca →
                </Link>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* ── FAQ ──────────────────────────────────────────────────── */}
      <section aria-labelledby="faq-titulo" className="border-b-2 border-ink">
        <div className="mx-auto grid max-w-[1600px] gap-8 px-4 py-12 sm:px-8 sm:py-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="u-label text-cobalt">13 · Perguntas frequentes</p>
            <h2 id="faq-titulo" className="u-display mt-3 text-3xl sm:text-5xl">
              Dúvidas de quem está começando
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink/70">
              Respostas curtas e honestas. Se a sua pergunta não estiver aqui, o guia para leigos
              cobre o assunto com mais calma.
            </p>
            <ArrowLink href="/comecar">Abrir o guia completo</ArrowLink>
          </div>
          <div className="lg:col-span-8">
            <div className="border-t-2 border-ink">
              {faqs.map((faq, index) => (
                <details key={faq.q} className="group border-b border-ink/25" open={index === 0}>
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4 u-ease hover:text-cobalt">
                    <span className="font-display text-lg font-semibold leading-snug tracking-tight sm:text-xl">
                      {faq.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className="u-mono mt-0.5 shrink-0 text-xl leading-none text-cobalt transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="pb-5 pr-8 text-sm leading-relaxed text-ink/70">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ────────────────────────────────────────────── */}
      <section aria-labelledby="cta-final" className="bg-cobalt px-4 py-20 text-white sm:px-8 sm:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="u-label text-cobalt-dim">14 · Decisão</p>
          <h2 id="cta-final" className="u-display mt-5 text-5xl sm:text-7xl lg:text-8xl">
            Comece pela sua curiosidade.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/85">
            Um comando, um prompt e um app pequeno que você já usa. Em 20 minutos você entende
            mais de software do que em muitas horas de vídeo.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/comecar"
              className="u-label inline-flex min-h-14 w-full items-center justify-center gap-2 bg-paper px-8 py-5 text-ink u-ease hover:bg-ink hover:text-paper sm:w-auto"
            >
              Começar agora <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/gerador"
              className="u-label inline-flex min-h-14 w-full items-center justify-center gap-2 border-2 border-white px-8 py-5 text-white u-ease hover:bg-white hover:text-cobalt sm:w-auto"
            >
              Gerar meu prompt
            </Link>
          </div>
          <p className="u-label-sm mt-7 text-white/60">
            Gratuito · sem cadastro · em português do Brasil
          </p>
        </div>
      </section>
    </>
  );
}
