import Link from "next/link";
import { CopyButton } from "@/components/copy-button";
import { ArrowLink, PageHeader } from "@/components/ui";

export const metadata = {
  title: "Começar do zero — guia para leigos",
  description:
    "Aprenda engenharia reversa com agentes de IA do zero: o que é, o que instalar, como pedir, limites éticos e a primeira investigação em 20 minutos.",
};

const INSTALL = "npx rea-agents@latest setup";
const AGENT_PROMPT =
  "Instale o REA e conecte ao meu agente usando: npx rea-agents@latest setup. Mostre o plano de instalação e as mudanças de configuração para eu aprovar. Depois de instalar, verifique a conexão e liste as ferramentas disponíveis, explicando em linguagem simples o que cada uma faz.";
const FIRST_PROMPT =
  "Use o REA para me dar um mapa de <meu app>. Explique como se eu nunca tivesse visto código: quais são as partes principais, o que cada uma faz e quais três coisas valem investigar primeiro. Aponte a evidência de cada afirmação e me diga o que você não conseguiu confirmar.";
const TIPS = [
  {
    title: "Uma coisa por pedido",
    text: "“Explique o app inteiro” devolve um mapa raso. “Como o botão exportar monta o CSV?” devolve nomes de funções, caminho e evidência.",
  },
  {
    title: "Peça a prova",
    text: "Sempre inclua “mostre a evidência de cada afirmação”. Isso impede que o agente invente uma explicação plausível.",
  },
  {
    title: "Separe fato, dedução e dúvida",
    text: "Peça três listas: confirmado, inferido e desconhecido. Você passa a saber exatamente o que ainda precisa testar.",
  },
  {
    title: "Comece sem executar",
    text: "Diga “análise estática primeiro” até entender o terreno. Executar um programa desconhecido sem preparo pode mudar arquivos e configurações.",
  },
  {
    title: "Termine com uma entrega",
    text: "Peça um artefato concreto: uma especificação, um teste, um plano ou um código pequeno. Isso força o agente a verificar o que afirmou.",
  },
  {
    title: "Declare o escopo em voz alta",
    text: "“É um aparelho meu”, “é meu próprio produto”, “é um jogo offline”. O contexto certo evita respostas fora do que é permitido.",
  },
];

const steps = [
  {
    n: "01",
    title: "Entenda a ideia",
    text: "Engenharia reversa é descobrir como algo funciona olhando para o próprio objeto. Com software, significa ler o programa em execução e o arquivo que o computador roda — não o código original do desenvolvedor.",
    detail:
      "Analogia: você tem um bolo e quer reproduzi-lo. Não tem a receita. Você pode observar a cor, separar as camadas, testar ingredientes e confirmar cada hipótese. É isso, com ferramentas.",
  },
  {
    n: "02",
    title: "Reúna o kit",
    text: "Você precisa de um computador, Node.js 22+ e um agente de IA que aceite MCP: Claude Code, Codex, Cursor, Gemini CLI ou similar.",
    detail:
      "Não precisa de IDE especial, licença de desmontador caro nem conta paga. Para navegador e JavaScript, o REA funciona sem motor nativo. Para binários profundos, ele conversa com Ghidra, IDA ou Hopper se você já tiver.",
  },
  {
    n: "03",
    title: "Instale com um comando",
    text: "Abra o terminal na pasta do seu agente e cole o comando. O instalador mostra o plano, pede aprovação e registra o servidor MCP.",
    detail:
      "Ele altera configurações do seu agente, por isso mostra o plano antes. Faça backup do que já existe e reinicie o agente no final. Se preferir, cole a instrução no próprio agente e peça que ele execute.",
  },
  {
    n: "04",
    title: "Faça a primeira pergunta",
    text: "Escolha um alvo pequeno, seu, e uma funcionalidade. Um app de notas, uma planilha, um jogo simples. Pergunte como aquilo funciona.",
    detail:
      "Comece pelo prompt de mapa. Leia a resposta e peça “explique melhor este trecho” ou “como você sabe disso?”. O ciclo é conversa, não comando único.",
  },
  {
    n: "05",
    title: "Confira e entregue",
    text: "Peça uma prova: uma entrada que produza o mesmo resultado no original e na sua versão. Documente o que ficou desconhecido.",
    detail:
      "Se a resposta não tiver evidência, não é um resultado: é uma hipótese. Anote-a como hipótese e teste. É assim que se constrói confiança no que aprendeu.",
  },
  {
    n: "06",
    title: "Compartilhe",
    text: "Publique o que você construiu e envie para o diretório. Ver outras pessoas usando prompts parecidos é a forma mais rápida de evoluir.",
    detail:
      "Não precisa ser um projeto enorme. Uma automação de duas horas ou uma explicação bem-evidenciada já ajuda muita gente.",
  },
];

const troubleshooting = [
  {
    q: "O comando npx não funciona",
    a: "Provavelmente o Node.js não está instalado ou está em versão antiga. Instale a versão LTS mais recente no site oficial do Node, feche e abra o terminal de novo e confirme com `node --version`. O REA exige Node 22.23.4+, 24.22.1+ ou 26.12.1+.",
  },
  {
    q: "O agente não encontra as ferramentas do REA",
    a: "Reinicie o agente depois da instalação. Se continuar, rode o setup novamente e leia o plano. Em agentes que só aceitam registro manual, adicione o servidor MCP à configuração e confirme o caminho do executável.",
  },
  {
    q: "A análise nativa pede um motor que eu não tenho",
    a: "Análise profunda de binários usa Ghidra, IDA, Hopper ou Kuna. O REA pode instalar o Hopper com sua aprovação; Ghidra, IDA e Kuna você instala separadamente. Para sites, JavaScript, .NET, ELF/PE e muitos formatos, não precisa de motor nativo.",
  },
  {
    q: "A resposta do agente parece inventada",
    a: "Exija evidência. Repita: “cite o arquivo, a função e o endereço de cada conclusão; marque o que é inferência”. Se ele não conseguir provar, trate como hipótese. Essa é a regra de ouro do método.",
  },
  {
    q: "Não sei se posso analisar esse programa",
    a: "Se não for seu, procure autorização escrita, regras de bug bounty ou uma licença de análise. Se não houver, não analise. Existem milhares de alvos livres: seu próprio código, projetos open source, CTFs e jogos offline que você comprou.",
  },
  {
    q: "Quero ver exemplos antes de instalar",
    a: "Abra as construções do diretório e leia os repositórios. Cada um mostra o alvo, a ferramenta e o que foi entregue. Muitos são pequenos e fáceis de acompanhar mesmo sem experiência.",
  },
];

export default function ComecarPage() {
  return (
    <>
      <PageHeader
        kicker="Guia para leigos · sem jargão"
        breadcrumb={[{ href: "/comecar", label: "Começar" }]}
        title={
          <>
            Entenda primeiro.
            <br />
            Só depois <span className="text-cobalt">construa.</span>
          </>
        }
        intro={
          <>
            <p>
              Este guia leva você do zero até a primeira investigação real. Sem pré-requisito de
              programação, sem instalar cinco ferramentas e sem enrolação. Se um termo aparecer
              e você não souber o que é, ele estará explicado no{" "}
              <Link href="/glossario" className="text-cobalt underline decoration-cobalt/40 underline-offset-4">
                glossário
              </Link>
              .
            </p>
            <p className="mt-3">
              Tempo estimado: <strong>20 a 40 minutos</strong> até o primeiro resultado. Custo:{" "}
              <strong>zero</strong>.
            </p>
          </>
        }
        meta={[
          { label: "Nível", value: "Zero" },
          { label: "Tempo", value: "20–40 min" },
          { label: "Custo", value: "R$ 0" },
          { label: "Requisito", value: "Node 22+" },
        ]}
      />

      <div className="mx-auto max-w-[1600px] px-4 py-10 sm:px-8 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <aside className="lg:col-span-4 xl:col-span-3">
            <div className="lg:sticky lg:top-24">
              <nav aria-label="Nesta página" className="border-2 border-ink bg-paper">
                <p className="u-label border-b border-ink/20 px-4 py-3 text-cobalt">Nesta página</p>
                <ol className="divide-y divide-ink/15">
                  {[
                    ["#verdade", "Três verdades antes de começar"],
                    ["#o-que-e", "O que é engenharia reversa"],
                    ["#instalar", "Instalação em 3 passos"],
                    ["#primeira", "Sua primeira investigação"],
                    ["#prompts", "Como pedir do jeito certo"],
                    ["#etica", "Ética, lei e bom senso"],
                    ["#problemas", "Problemas comuns"],
                    ["#proximos", "Para onde ir depois"],
                  ].map(([href, label]) => (
                    <li key={href}>
                      <a
                        href={href}
                        className="flex items-center justify-between gap-2 px-4 py-3 text-sm leading-snug text-ink/75 u-ease hover:bg-cobalt-dim hover:text-ink"
                      >
                        {label} <span aria-hidden="true" className="text-cobalt">→</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              <div className="mt-4 border border-ink/25 bg-white p-4">
                <p className="u-label-sm text-ink/55">Comando de instalação</p>
                <code className="u-mono mt-2 block overflow-x-auto text-xs">{INSTALL}</code>
                <CopyButton text={INSTALL} label="Copiar" variant="ink" className="mt-3 w-full" />
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8 xl:col-span-9">
            <section id="verdade" className="scroll-mt-24">
              <h2 className="u-display text-3xl sm:text-4xl">Três verdades antes de começar</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {[
                  {
                    title: "Não é mágica",
                    text: "O agente não “sente” o código. Ele lê arquivos, executa ferramentas e cita o que encontrou. Se não citar, você cobra.",
                  },
                  {
                    title: "Não é pirataria",
                    text: "Analisar não é copiar. A prática responsável é extrair comportamento, não código, marca ou mecanismo de licença.",
                  },
                  {
                    title: "Não é passe de mágica",
                    text: "Alguns alvos são difíceis. O relato honesto inclui limitações. O que não foi confirmado continua sendo pergunta.",
                  },
                ].map((item) => (
                  <div key={item.title} className="border-2 border-ink bg-paper p-4">
                    <p className="u-label text-cobalt">{item.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-ink/70">{item.text}</p>
                  </div>
                ))}
              </div>
            </section>

            <section id="o-que-e" className="mt-12 scroll-mt-24 border-t-2 border-ink pt-8">
              <h2 className="u-display text-3xl sm:text-4xl">O que é engenharia reversa, em português</h2>
              <div className="u-prose mt-4">
                <p>
                  Engenharia reversa é o processo de entender um objeto pronto descobrindo como ele
                  foi feito e como funciona. No software, isso significa analisar o programa que
                  roda no seu computador, celular ou navegador — mesmo sem ter o código-fonte.
                </p>
                <p>
                  Você já fez isso sem saber: quando testou um aplicativo até descobrir o atalho
                  escondido, quando comparou duas versões para achar o que mudou ou quando leu o
                  código de um site pelo inspetor do navegador. A diferença é o rigor: aqui cada
                  descoberta precisa de <strong>evidência</strong>.
                </p>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="border-2 border-ink bg-white p-5">
                  <p className="u-label-sm text-ink/50">O que o REA faz</p>
                  <ul className="mt-3 space-y-2.5">
                    {[
                      "Abre o programa e mostra funções, strings e chamadas.",
                      "Lê o site ao vivo e registra as requisições que ele faz.",
                      "Descompila APKs, assemblies .NET, módulos Wasm e firmwares.",
                      "Devolve a evidência de cada conclusão ao seu agente.",
                      "Roda localmente, na sua máquina.",
                    ].map((item) => (
                      <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-ink/75">
                        <span aria-hidden="true" className="text-cobalt">+</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="border-2 border-ink bg-mist p-5">
                  <p className="u-label-sm text-cobalt">O que o seu agente faz</p>
                  <ul className="mt-3 space-y-2.5">
                    {[
                      "Escolhe as ferramentas e monta o plano de investigação.",
                      "Interpreta o que o REA devolveu em linguagem clara.",
                      "Escreve a especificação, o código e os testes.",
                      "Aponta o que ainda é hipótese e o que falta testar.",
                      "Responde às suas perguntas no nível que você escolher.",
                    ].map((item) => (
                      <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-ink/75">
                        <span aria-hidden="true" className="text-cobalt">→</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            <section id="instalar" className="mt-12 scroll-mt-24 border-t-2 border-ink pt-8">
              <h2 className="u-display text-3xl sm:text-4xl">Instalação em 3 passos</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/70">
                Você precisa de Node.js e de um agente. Se já usa Claude Code, Codex ou Cursor no
                terminal, está a um comando de distância.
              </p>

              <ol className="mt-6 space-y-4">
                <li className="border-2 border-ink bg-paper p-5">
                  <p className="u-label text-cobalt">Passo 1 · Verifique o Node.js</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">
                    Abra o terminal (Windows: PowerShell; macOS: Terminal) e rode:
                  </p>
                  <div className="mt-3 flex flex-col gap-2 border border-ink/25 bg-white p-3 sm:flex-row sm:items-center sm:justify-between">
                    <code className="u-mono text-sm">node --version</code>
                    <CopyButton text="node --version" label="Copiar" />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-ink/55">
                    Se a versão for menor que 22.23.4, instale a LTS atual em nodejs.org e abra o
                    terminal novamente.
                  </p>
                </li>

                <li className="border-2 border-ink bg-paper p-5">
                  <p className="u-label text-cobalt">Passo 2 · Rode o setup</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">
                    Escolha o agente, leia o plano de alterações e aprove. O instalador registra o
                    servidor MCP e as instruções de trabalho.
                  </p>
                  <div className="mt-3 flex flex-col gap-2 border border-ink/25 bg-white p-3 sm:flex-row sm:items-center sm:justify-between">
                    <code className="u-mono overflow-x-auto text-sm">{INSTALL}</code>
                    <CopyButton text={INSTALL} label="Copiar" variant="ink" />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-ink/55">
                    Alternativa: cole a instrução abaixo no seu agente e peça que ele mesmo instale.
                  </p>
                  <details className="mt-2 border border-ink/20 bg-cloud">
                    <summary className="u-label-sm cursor-pointer px-3 py-2 text-ink/70">
                      Ver instrução para colar no agente
                    </summary>
                    <div className="border-t border-ink/15 p-3">
                      <pre className="u-mono whitespace-pre-wrap text-xs leading-5">{AGENT_PROMPT}</pre>
                      <CopyButton text={AGENT_PROMPT} label="Copiar instrução" className="mt-3" />
                    </div>
                  </details>
                </li>

                <li className="border-2 border-ink bg-paper p-5">
                  <p className="u-label text-cobalt">Passo 3 · Reinicie e verifique</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">
                    Feche e abra o agente. Pergunte: “quais ferramentas do REA você tem
                    disponíveis?”. Se ele listar ferramentas, está pronto. Se não, rode o setup de
                    novo e confira o caminho do executável.
                  </p>
                  <div className="mt-3 border-l-4 border-cobalt bg-cobalt-dim p-3">
                    <p className="text-xs leading-relaxed text-ink/75">
                      <strong>Dica:</strong> peça a lista antes de qualquer análise. Assim você
                      descobre o que existe de verdade, em vez de supor.
                    </p>
                  </div>
                </li>
              </ol>
            </section>

            <section id="primeira" className="mt-12 scroll-mt-24 border-t-2 border-ink pt-8">
              <h2 className="u-display text-3xl sm:text-4xl">Sua primeira investigação</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/70">
                Regra número um: escolha um alvo pequeno, que seja seu, e uma pergunta bem
                específica. Um app de notas com exportação é um excelente começo.
              </p>

              <div className="mt-6 border-2 border-ink">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/20 px-4 py-3">
                  <span className="u-label text-ink">Prompt da primeira investigação</span>
                  <CopyButton text={FIRST_PROMPT} label="Copiar prompt" variant="cobalt" />
                </div>
                <pre className="u-mono whitespace-pre-wrap bg-white p-4 text-sm leading-7">
                  {FIRST_PROMPT}
                </pre>
              </div>

              <ol className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  "Troque <meu app> pelo nome e pelo caminho ou endereço do seu alvo.",
                  "Cole no agente e aguarde o plano. Aprove somente o que faz sentido.",
                  "Leia o mapa. Anote as três funcionalidades sugeridas.",
                  "Escolha uma e peça: “explique o caminho completo desta função”.",
                  "Pergunte “como você sabe disso?” para cada ponto que parecer vago.",
                  "Peça uma prova: “mostre uma entrada que confirme essa regra”.",
                ].map((item, index) => (
                  <li key={item} className="flex gap-3 border border-ink/20 bg-paper p-3.5">
                    <span className="u-label-sm mt-0.5 shrink-0 text-cobalt">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm leading-relaxed text-ink/75">{item}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-6 border-2 border-ink bg-ink p-5 text-paper">
                <p className="u-label text-cobalt-dim">Exemplo de regra recuperada</p>
                <p className="mt-3 font-display text-xl font-bold leading-snug sm:text-2xl">
                  “A velocidade do jogo começa em 6, aumenta 0,001 a cada quadro sem colisão e para
                  de subir em 13.”
                </p>
                <p className="mt-3 text-sm leading-relaxed text-paper/70">
                  Isso é uma regra que você consegue testar e reimplementar. O mesmo raciocínio
                  vale para um desconto, uma taxa, um filtro de imagem ou uma regra de frete.
                </p>
              </div>
            </section>

            <section id="prompts" className="mt-12 scroll-mt-24 border-t-2 border-ink pt-8">
              <h2 className="u-display text-3xl sm:text-4xl">Como pedir do jeito certo</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/70">
                A qualidade da resposta acompanha a qualidade do pedido. Estes seis hábitos vêm dos
                prompts que a comunidade mais usa — e funcionam em qualquer agente.
              </p>
              <div className="mt-6 grid gap-px border-2 border-ink bg-ink/20 sm:grid-cols-2">
                {TIPS.map((tip, index) => (
                  <div key={tip.title} className="bg-paper p-5">
                    <p className="u-label-sm text-cobalt">{String(index + 1).padStart(2, "0")}</p>
                    <h3 className="mt-2 font-display text-lg font-bold leading-tight">{tip.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/70">{tip.text}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <ArrowLink href="/prompts">Usar a biblioteca de prompts</ArrowLink>
                <ArrowLink href="/gerador">Gerar um prompt personalizado</ArrowLink>
              </div>
            </section>

            <section id="etica" className="mt-12 scroll-mt-24 border-t-2 border-ink pt-8">
              <h2 className="u-display text-3xl sm:text-4xl">Ética, lei e bom senso</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/70">
                A ferramenta é neutra; o uso não. Esta é a nossa régua, resumida em cinco perguntas
                que você deve responder antes de começar.
              </p>
              <div className="mt-5 overflow-hidden border-2 border-ink">
                {[
                  {
                    q: "O alvo é meu ou eu tenho autorização?",
                    a: "Software seu, open source, laboratório próprio, CTF, bug bounty ou contrato. Sem isso, escolha outro alvo.",
                  },
                  {
                    q: "Meu objetivo é legal e legítimo?",
                    a: "Aprender, documentar, interoperar, corrigir o próprio produto, preservar software. Não: burlar licença, copiar produto alheio, trapacear, invadir.",
                  },
                  {
                    q: "Estou tocando dados de terceiros?",
                    a: "Não colete, não armazene e não publique dados pessoais de outras pessoas. LGPD vale aqui também.",
                  },
                  {
                    q: "Vou distribuir código ou ativos?",
                    a: "Extraia comportamento e reimplemente em sala limpa. Não redistribua código, imagens, marcas ou recursos proprietários.",
                  },
                  {
                    q: "Registrei a evidência e as limitações?",
                    a: "Documentar o que é hipótese protege você e quem for usar o seu trabalho. Sem isso, não é pesquisa.",
                  },
                ].map((item, index) => (
                  <div
                    key={item.q}
                    className={`grid gap-2 p-4 sm:grid-cols-[1fr_1.4fr] sm:gap-5 ${
                      index > 0 ? "border-t border-ink/25" : ""
                    } ${index % 2 === 0 ? "bg-cloud" : "bg-paper"}`}
                  >
                    <p className="font-display text-base font-bold leading-snug">{item.q}</p>
                    <p className="text-sm leading-relaxed text-ink/70">{item.a}</p>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-ink/55">
                Este guia é educacional e não constitui aconselhamento jurídico. Regras variam por
                país e por contrato. Em caso de dúvida, procure autorização por escrito.
              </p>
            </section>

            <section id="problemas" className="mt-12 scroll-mt-24 border-t-2 border-ink pt-8">
              <h2 className="u-display text-3xl sm:text-4xl">Problemas comuns</h2>
              <div className="mt-5 border-t-2 border-ink">
                {troubleshooting.map((item) => (
                  <details key={item.q} className="group border-b border-ink/25">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4 u-ease hover:text-cobalt">
                      <span className="font-display text-lg font-semibold leading-snug">
                        {item.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className="u-mono shrink-0 text-xl leading-none text-cobalt transition-transform group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <p className="pb-5 pr-8 text-sm leading-relaxed text-ink/70">{item.a}</p>
                  </details>
                ))}
              </div>
            </section>

            <section id="proximos" className="mt-12 scroll-mt-24 border-t-2 border-ink pt-8">
              <h2 className="u-display text-3xl sm:text-4xl">Para onde ir depois</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {[
                  {
                    href: "/construcoes",
                    title: "Ver construções reais",
                    text: "Projetos publicados, com link e lições. Escolha um parecido com o seu objetivo.",
                  },
                  {
                    href: "/categorias",
                    title: "Escolher o tipo de alvo",
                    text: "Jogos, APKs, sites, firmware, formatos. Cada caso tem uma explicação simples.",
                  },
                  {
                    href: "/prompts",
                    title: "Usar um prompt testado",
                    text: "Roteiros em português, com campos para preencher. Copie, cole e adapte.",
                  },
                  {
                    href: "/glossario",
                    title: "Tirar dúvidas de vocabulário",
                    text: "De “binário” a “sala limpa”, tudo explicado sem jargão.",
                  },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group border-2 border-ink bg-paper p-5 u-ease hover:bg-cobalt-dim"
                  >
                    <h3 className="font-display text-xl font-bold leading-tight u-ease group-hover:translate-x-1">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/70">{item.text}</p>
                    <span className="u-label-sm mt-4 inline-block text-cobalt">Abrir →</span>
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>

      <section className="border-t-2 border-ink bg-cobalt px-4 py-16 text-white sm:px-8">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-5 text-center">
          <p className="u-label text-cobalt-dim">Próximo passo</p>
          <h2 className="u-display text-4xl sm:text-6xl">Agora gere o seu primeiro prompt.</h2>
          <p className="max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
            Diga o app ou site, o que você quer entender e o seu nível. O gerador monta um prompt
            completo, com evidências e limites — mesmo se as IAs gratuitas estiverem fora do ar.
          </p>
          <Link
            href="/gerador"
            className="u-label inline-flex min-h-14 items-center gap-2 bg-paper px-8 py-5 text-ink u-ease hover:bg-ink hover:text-paper"
          >
            Abrir o gerador <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
