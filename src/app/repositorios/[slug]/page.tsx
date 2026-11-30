import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CopyButton } from "@/components/copy-button";
import { RepositoryCard, formatPushDate, formatStars } from "@/components/repository-card";
import { ArrowLink, PageHeader, Pill } from "@/components/ui";
import { AWESOME_CUTOFF, AWESOME_SOURCE_URL } from "@/db/awesome-categories";
import {
  getRelatedRepositories,
  getRepositoryBySlug,
  getRepositoryCategories,
} from "@/lib/repositories";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const repository = await getRepositoryBySlug(slug);
  if (!repository) return { title: "Repositório não encontrado" };
  return {
    title: `${repository.name} — explicação para iniciantes`,
    description: `${repository.summary} ${repository.beginner}`,
  };
}

export default async function RepositoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const repository = await getRepositoryBySlug(slug);
  if (!repository) notFound();

  const [categories, related] = await Promise.all([
    getRepositoryCategories(),
    getRelatedRepositories(repository.categorySlug, repository.slug, 3),
  ]);
  const category = categories.find((item) => item.slug === repository.categorySlug);

  const researchPrompt = `Analise o repositório ${repository.fullName} (${repository.url}) antes de recomendar qualquer instalação.\n\nExplique em português do Brasil e em linguagem simples:\n1. qual problema ele resolve e para quem;\n2. quais são os requisitos reais de sistema, hardware, contas e dependências;\n3. como instalar usando apenas instruções confirmadas no README e na documentação;\n4. quais permissões e acessos ele solicita;\n5. o que a licença permite e o que ainda preciso verificar;\n6. quais riscos existem para meus dados, meu dispositivo e meus arquivos.\n\nNão execute nada sem me mostrar o plano e pedir aprovação. Não invente comandos: se uma instrução não estiver na fonte, marque como DESCONHECIDO e mostre o link para eu conferir.`;

  return (
    <>
      <PageHeader
        kicker={`${category?.name ?? "Repositório"} · ativo na verificação`}
        breadcrumb={[
          { href: "/repositorios", label: "Repositórios" },
          { href: `/repositorios/${repository.slug}`, label: repository.name },
        ]}
        title={
          <>
            <span className="block text-[0.35em] tracking-normal text-ink/45">
              {repository.owner} /
            </span>
            {repository.name}
          </>
        }
        intro={
          <>
            <p>{repository.summary}</p>
            <p className="mt-3 border-l-4 border-cobalt pl-4 text-ink/70">{repository.beginner}</p>
          </>
        }
        meta={[
          { label: "Último push", value: formatPushDate(repository.pushedAt) },
          { label: "Estrelas na fonte", value: formatStars(repository.stars) },
          { label: "Linguagem", value: repository.language ?? "não informada" },
          { label: "Arquivado", value: "Não" },
        ]}
      />

      <div className="mx-auto grid max-w-[1600px] gap-10 px-4 py-10 sm:px-8 sm:py-14 lg:grid-cols-12">
        <div className="space-y-12 lg:col-span-8">
          <section aria-labelledby="para-que-serve">
            <div className="flex flex-wrap gap-2">
              <Pill tone="cobalt">Push depois de 10/10/2026</Pill>
              <Pill>{repository.language ?? "Linguagem não informada"}</Pill>
              <Pill tone={repository.license ? "paper" : "ink"}>
                {repository.license ?? "Licença a conferir"}
              </Pill>
            </div>
            <h2 id="para-que-serve" className="u-display mt-5 text-3xl sm:text-4xl">
              Para que serve, sem jargão
            </h2>
            <div className="u-prose mt-4">
              <p>{repository.summary}</p>
              <p>{repository.beginner}</p>
              <p>
                Esta explicação foi escrita pelo Rea Brasil LB para ajudar na escolha inicial. Ela
                não substitui o README: comandos, compatibilidade e requisitos mudam, então confira
                sempre a documentação do autor antes de instalar.
              </p>
            </div>
          </section>

          <section aria-labelledby="filtro-passou" className="border-t-2 border-ink pt-8">
            <h2 id="filtro-passou" className="u-display text-3xl sm:text-4xl">
              Por que passou no nosso filtro
            </h2>
            <dl className="mt-5 overflow-hidden border-2 border-ink">
              {[
                {
                  label: "Não está arquivado",
                  value: "Confirmado",
                  text: "O proprietário não marcou o repositório como arquivado na fotografia consultada.",
                },
                {
                  label: "Atividade depois do corte",
                  value: formatPushDate(repository.pushedAt),
                  text: `A data de push é posterior a ${formatPushDate(AWESOME_CUTOFF)}. Usamos push porque ele aponta alteração de código, não apenas movimento social.`,
                },
                {
                  label: "Família bem definida",
                  value: category?.name ?? repository.categorySlug,
                  text: category?.plain ?? "Projeto classificado por seu caso de uso principal.",
                },
                {
                  label: "Licença identificada na fonte",
                  value: repository.license ?? "Não identificada",
                  text: repository.license
                    ? "A licença foi informada no índice. Abra o arquivo LICENSE para conferir a versão atual e possíveis exceções."
                    : "A fonte não informou uma licença. Antes de copiar ou redistribuir, verifique o repositório; ausência de licença não significa permissão livre.",
                },
              ].map((item, index) => (
                <div
                  key={item.label}
                  className={`grid gap-2 p-4 sm:grid-cols-[0.9fr_0.6fr_1.5fr] sm:gap-4 ${
                    index > 0 ? "border-t border-ink/20" : ""
                  } ${index % 2 === 0 ? "bg-cloud" : "bg-paper"}`}
                >
                  <dt className="u-label-sm text-ink/55">{item.label}</dt>
                  <dd className="font-display text-base font-bold text-cobalt">{item.value}</dd>
                  <dd className="text-sm leading-relaxed text-ink/65">{item.text}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs leading-relaxed text-ink/50">
              Metadados consultados em {formatPushDate(repository.checkedAt)} no Awesome
              Reverse-Engineered. O estado pode ter mudado desde então.
            </p>
          </section>

          <section aria-labelledby="avaliar" className="border-t-2 border-ink pt-8">
            <h2 id="avaliar" className="u-display text-3xl sm:text-4xl">
              Como avaliar em dez minutos
            </h2>
            <ol className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                ["Leia o começo do README", "Confirme se o problema resolvido é realmente o seu e se o projeto ainda é recomendado pelo autor."],
                ["Veja releases e requisitos", "Push recente não significa versão pronta. Procure uma release, sistema suportado e dependências."],
                ["Abra issues e pull requests", "Observe erros recorrentes, resposta dos mantenedores e avisos de mudança na plataforma."],
                ["Confira a licença", "Leia o arquivo LICENSE. Ela define cópia, modificação, uso comercial e redistribuição."],
                ["Revise permissões", "Entenda quais contas, arquivos, tokens, dispositivos ou acessos de administrador serão necessários."],
                ["Teste sem risco", "Use backup, conta de teste, máquina virtual ou dispositivo descartável. Nunca comece no único equipamento que você tem."],
              ].map(([title, text], index) => (
                <li key={title} className="border border-ink/25 bg-paper p-4">
                  <p className="u-label-sm text-cobalt">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 font-display text-lg font-bold leading-tight">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/65">{text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="prompt-agente" className="border-t-2 border-ink pt-8">
            <h2 id="prompt-agente" className="u-display text-3xl sm:text-4xl">
              Peça para o agente conferir com você
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/65">
              Este prompt não presume comandos nem compatibilidade. Ele obriga o agente a ler a
              fonte, explicar os riscos e pedir sua aprovação antes de executar qualquer coisa.
            </p>
            <div className="mt-4 border-2 border-ink">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/20 px-4 py-3">
                <span className="u-label-sm text-ink/55">PROMPT · {repository.fullName}</span>
                <CopyButton text={researchPrompt} label="Copiar prompt" variant="cobalt" />
              </div>
              <pre className="u-mono max-h-80 overflow-auto whitespace-pre-wrap bg-white p-4 text-xs leading-6">
                {researchPrompt}
              </pre>
            </div>
          </section>
        </div>

        <aside aria-label="Dados e fonte" className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <div className="border-2 border-ink bg-paper">
              <p className="u-label border-b border-ink/20 px-4 py-3 text-cobalt">Ficha da fonte</p>
              <dl className="divide-y divide-ink/15">
                {[
                  ["Nome completo", repository.fullName],
                  ["Autor ou organização", repository.owner],
                  ["Categoria", category?.name ?? repository.categorySlug],
                  ["Categoria original", category?.originalName ?? "—"],
                  ["Linguagem principal", repository.language ?? "não informada"],
                  ["Licença informada", repository.license ?? "a conferir"],
                  ["Último push", formatPushDate(repository.pushedAt)],
                  ["Verificado em", formatPushDate(repository.checkedAt)],
                ].map(([label, value]) => (
                  <div key={label} className="px-4 py-3">
                    <dt className="u-label-sm text-ink/45">{label}</dt>
                    <dd className="mt-1 break-words text-sm leading-snug">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="grid gap-2 p-4">
                <a
                  href={repository.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="u-label inline-flex min-h-11 items-center justify-center gap-2 bg-cobalt px-4 py-3 text-white u-ease hover:bg-ink"
                >
                  Abrir no GitHub <span aria-hidden="true">↗</span>
                </a>
                <Link
                  href={`/repositorios?categoria=${repository.categorySlug}`}
                  className="u-label inline-flex min-h-11 items-center justify-center border border-ink px-4 py-3 u-ease hover:bg-ink hover:text-paper"
                >
                  Ver esta categoria
                </Link>
              </div>
            </div>

            <div className="mt-4 border-2 border-ink bg-ink p-4 text-paper">
              <p className="u-label text-cobalt-dim">Importante</p>
              <p className="mt-3 text-sm leading-relaxed text-paper/75">
                Estrelas e commits não são auditoria de segurança. Baixe releases pelo canal do
                autor, verifique assinaturas quando existirem e desconfie de instruções copiadas de
                comentários.
              </p>
              <a
                href={AWESOME_SOURCE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="u-label-sm mt-4 inline-block text-cobalt-dim underline decoration-paper/30 underline-offset-4"
              >
                Consultar o índice original ↗
              </a>
            </div>
          </div>
        </aside>
      </div>

      {related.length > 0 ? (
        <section aria-labelledby="repos-relacionados" className="border-t-2 border-ink bg-cloud">
          <div className="mx-auto max-w-[1600px] px-4 py-10 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 id="repos-relacionados" className="u-display text-2xl sm:text-3xl">
                Outros projetos desta família
              </h2>
              <ArrowLink href={`/repositorios?categoria=${repository.categorySlug}`}>
                Ver os cinco projetos
              </ArrowLink>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {related.map((item, index) => (
                <RepositoryCard
                  key={item.id}
                  repository={item}
                  categoryName={category?.name}
                  index={index + 1}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
