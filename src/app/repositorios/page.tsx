import Link from "next/link";
import { RepositoryCard, formatPushDate, formatStars } from "@/components/repository-card";
import { ArrowLink, PageHeader, Pill } from "@/components/ui";
import {
  getRepositories,
  getRepositoryCategories,
  getRepositoryLanguages,
  getRepositoryStats,
} from "@/lib/repositories";
import {
  AWESOME_CHECKED_AT,
  AWESOME_CUTOFF,
  AWESOME_DATA_URL,
  AWESOME_SOURCE_URL,
} from "@/db/awesome-categories";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "100 repositórios ativos de engenharia reversa",
  description:
    "Curadoria brasileira do Awesome Reverse-Engineered: 100 projetos não arquivados, com push depois de 10/10/2026, explicados em português simples.",
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function textParam(value: string | string[] | undefined, fallback = "") {
  if (Array.isArray(value)) return value[0] ?? fallback;
  return value ?? fallback;
}

function pageParam(value: string | string[] | undefined) {
  const parsed = Number(textParam(value, "1"));
  return Number.isFinite(parsed) && parsed > 0 ? Math.trunc(parsed) : 1;
}

export default async function RepositoriosPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const q = textParam(params.q);
  const category = textParam(params.categoria, "todas");
  const language = textParam(params.linguagem, "todas");
  const license = textParam(params.licenca, "todas");
  const orderParam = textParam(params.ordem, "recentes");
  const order =
    orderParam === "estrelas" || orderParam === "nome" ? orderParam : "recentes";
  const requestedPage = pageParam(params.pagina);

  const [categories, languages, stats, result] = await Promise.all([
    getRepositoryCategories(),
    getRepositoryLanguages(),
    getRepositoryStats(),
    getRepositories({
      q,
      category,
      language,
      license,
      order,
      page: requestedPage,
    }),
  ]);

  const categoryName = (slug: string) =>
    categories.find((item) => item.slug === slug)?.name ?? slug;

  function pageHref(page: number) {
    const query = new URLSearchParams();
    if (q) query.set("q", q);
    if (category !== "todas") query.set("categoria", category);
    if (language !== "todas") query.set("linguagem", language);
    if (license !== "todas") query.set("licenca", license);
    if (order !== "recentes") query.set("ordem", order);
    if (page > 1) query.set("pagina", String(page));
    const serialized = query.toString();
    return `/repositorios${serialized ? `?${serialized}` : ""}`;
  }

  const hasFilters =
    q || category !== "todas" || language !== "todas" || license !== "todas" || order !== "recentes";

  return (
    <>
      <PageHeader
        kicker="Curadoria Awesome Reverse-Engineered · edição Brasil"
        breadcrumb={[{ href: "/repositorios", label: "Repositórios" }]}
        title={
          <>
            100 projetos vivos.
            <br />
            Nada de código <span className="text-cobalt">esquecido.</span>
          </>
        }
        intro={
          <>
            <p>
              Selecionamos 100 repositórios úteis do Awesome Reverse-Engineered e explicamos cada um
              em português simples. Todos estão <strong>não arquivados</strong> e tiveram push em
              data posterior a <strong>10/10/2026</strong>.
            </p>
            <p className="mt-3 text-sm text-ink/60">
              Usamos a data do último push, não a data genérica de atualização: assim, uma estrela
              ou um comentário novo não faz um projeto parado parecer ativo. Verificação da fonte em{" "}
              {formatPushDate(AWESOME_CHECKED_AT)}.
            </p>
          </>
        }
        meta={[
          { label: "Na curadoria", value: String(stats.total) },
          { label: "Elegíveis na fonte", value: formatStars(stats.eligibleTotal) },
          { label: "Corte de atividade", value: "> 10/10/2026" },
          { label: "Arquivados", value: "0" },
        ]}
      />

      <section aria-labelledby="criterios-titulo" className="border-b-2 border-ink">
        <div className="mx-auto max-w-[1600px] px-4 py-8 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-ink/20 pb-4">
            <div>
              <p className="u-label text-cobalt">O funil, sem esconder números</p>
              <h2 id="criterios-titulo" className="u-display mt-2 text-3xl sm:text-4xl">
                De 17.677 para 100 escolhas explicadas
              </h2>
            </div>
            <a
              href={AWESOME_SOURCE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="u-label inline-flex min-h-11 items-center border border-ink px-4 py-3 u-ease hover:bg-ink hover:text-paper"
            >
              Abrir índice original ↗
            </a>
          </div>

          <ol className="mt-5 grid gap-px border-2 border-ink bg-ink/20 md:grid-cols-4">
            {[
              {
                number: formatStars(stats.sourceTotal),
                label: "Projetos no índice",
                text: "A fonte reúne clientes, drivers, parsers, emuladores e ferramentas de muitos tipos.",
              },
              {
                number: formatStars(stats.eligibleTotal),
                label: "Passam no corte técnico",
                text: "Não arquivados e com push posterior a 10/10/2026 na fotografia consultada.",
              },
              {
                number: String(stats.total),
                label: "Entram na curadoria",
                text: "Cinco por categoria, priorizando utilidade, clareza, licença e diversidade de casos.",
              },
              {
                number: "100%",
                label: "Explicados em PT-BR",
                text: "Cada ficha tem resumo e uso prático escritos para quem não conhece o projeto.",
              },
            ].map((item, index) => (
              <li key={item.label} className="bg-paper p-5">
                <p className="u-label-sm text-cobalt">0{index + 1}</p>
                <p className="mt-2 font-display text-3xl font-bold tracking-tight">{item.number}</p>
                <h3 className="mt-1 font-display text-base font-bold leading-snug">{item.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{item.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-xs leading-relaxed text-ink/50">
            Estrelas são popularidade, não certificado de segurança. “Ativo” significa apenas que
            houve push no período; não garante estabilidade, compatibilidade ou revisão de código.
            Projetos sem licença identificada ficam sinalizados para conferência antes de reutilização.
          </p>
        </div>
      </section>

      <section aria-labelledby="filtros-repositorios" className="border-b-2 border-ink bg-cloud">
        <div className="mx-auto max-w-[1600px] px-4 py-8 sm:px-8">
          <h2 id="filtros-repositorios" className="sr-only">
            Filtrar repositórios
          </h2>
          <form method="get" action="/repositorios" className="border-2 border-ink bg-paper">
            <div className="grid gap-3 border-b border-ink/20 p-4 md:grid-cols-2 xl:grid-cols-12 xl:items-end">
              <div className="md:col-span-2 xl:col-span-4">
                <label htmlFor="repo-busca" className="u-label-sm text-ink/55">
                  Buscar por nome, autor ou utilidade
                </label>
                <input
                  id="repo-busca"
                  name="q"
                  type="search"
                  defaultValue={q}
                  placeholder="Ex.: senhas, Android, CAN, AirPlay, Python"
                  className="u-field mt-1.5"
                />
              </div>
              <div className="xl:col-span-3">
                <label htmlFor="repo-categoria" className="u-label-sm text-ink/55">
                  Família
                </label>
                <select
                  id="repo-categoria"
                  name="categoria"
                  defaultValue={category}
                  className="u-field mt-1.5"
                >
                  <option value="todas">Todas as 20 famílias</option>
                  {categories.map((item) => (
                    <option key={item.slug} value={item.slug}>
                      {item.name} ({item.total})
                    </option>
                  ))}
                </select>
              </div>
              <div className="xl:col-span-2">
                <label htmlFor="repo-linguagem" className="u-label-sm text-ink/55">
                  Linguagem
                </label>
                <select
                  id="repo-linguagem"
                  name="linguagem"
                  defaultValue={language}
                  className="u-field mt-1.5"
                >
                  <option value="todas">Todas</option>
                  {languages.map((item) => (
                    <option key={item.language} value={item.language}>
                      {item.language} ({item.total})
                    </option>
                  ))}
                </select>
              </div>
              <div className="xl:col-span-1">
                <label htmlFor="repo-licenca" className="u-label-sm text-ink/55">
                  Licença
                </label>
                <select
                  id="repo-licenca"
                  name="licenca"
                  defaultValue={license}
                  className="u-field mt-1.5"
                >
                  <option value="todas">Todas</option>
                  <option value="declarada">Declarada</option>
                  <option value="nao-informada">A conferir</option>
                </select>
              </div>
              <div className="xl:col-span-2">
                <label htmlFor="repo-ordem" className="u-label-sm text-ink/55">
                  Ordenar
                </label>
                <select id="repo-ordem" name="ordem" defaultValue={order} className="u-field mt-1.5">
                  <option value="recentes">Push mais recente</option>
                  <option value="estrelas">Mais estrelas</option>
                  <option value="nome">Nome (A–Z)</option>
                </select>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 p-4">
              <p className="u-label-sm text-ink/60" aria-live="polite">
                {result.total} {result.total === 1 ? "projeto encontrado" : "projetos encontrados"}
                {result.total > 0
                  ? ` · página ${result.page} de ${result.pages}`
                  : ""}
              </p>
              <div className="flex items-center gap-2">
                {hasFilters ? (
                  <Link
                    href="/repositorios"
                    className="u-label-sm px-2 py-2 text-cobalt u-ease hover:underline"
                  >
                    Limpar filtros ✕
                  </Link>
                ) : null}
                <button
                  type="submit"
                  className="u-label inline-flex min-h-11 items-center bg-cobalt px-5 py-3 text-white u-ease hover:bg-ink"
                >
                  Filtrar projetos
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      <section aria-labelledby="resultados-repositorios" className="mx-auto max-w-[1600px] px-4 py-10 sm:px-8 sm:py-14">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/20 pb-4">
          <h2 id="resultados-repositorios" className="u-label text-ink">
            {category === "todas" ? "Curadoria completa" : categoryName(category)}
          </h2>
          <div className="flex flex-wrap gap-2">
            <Pill tone="cobalt">Push depois de 10/10/2026</Pill>
            <Pill>Não arquivado</Pill>
          </div>
        </div>

        {result.items.length > 0 ? (
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {result.items.map((repository, index) => (
              <RepositoryCard
                key={repository.id}
                repository={repository}
                categoryName={categoryName(repository.categorySlug)}
                index={(result.page - 1) * result.pageSize + index + 1}
              />
            ))}
          </div>
        ) : (
          <div className="mt-6 border-2 border-dashed border-ink/40 p-10 text-center">
            <p className="font-display text-2xl font-bold">Nenhum projeto com esses filtros.</p>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-ink/65">
              Tente buscar pelo problema (“monitor”, “senha”, “Android”) ou escolha “todas” nos
              filtros. A curadoria tem cinco projetos por família.
            </p>
            <Link
              href="/repositorios"
              className="u-label mt-5 inline-flex min-h-11 items-center bg-cobalt px-4 py-3 text-white u-ease hover:bg-ink"
            >
              Ver os 100 projetos
            </Link>
          </div>
        )}

        {result.pages > 1 ? (
          <nav aria-label="Paginação de repositórios" className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {result.page > 1 ? (
              <Link
                href={pageHref(result.page - 1)}
                className="u-label inline-flex min-h-11 items-center border border-ink px-4 py-3 u-ease hover:bg-ink hover:text-paper"
              >
                ← Anterior
              </Link>
            ) : null}
            {Array.from({ length: result.pages }, (_, index) => index + 1).map((page) => (
              <Link
                key={page}
                href={pageHref(page)}
                aria-current={page === result.page ? "page" : undefined}
                aria-label={`Página ${page}`}
                className={`u-label inline-flex h-11 w-11 items-center justify-center border u-ease ${
                  page === result.page
                    ? "border-cobalt bg-cobalt text-white"
                    : "border-ink/30 bg-paper text-ink hover:border-ink hover:bg-cobalt-dim"
                }`}
              >
                {page}
              </Link>
            ))}
            {result.page < result.pages ? (
              <Link
                href={pageHref(result.page + 1)}
                className="u-label inline-flex min-h-11 items-center border border-ink px-4 py-3 u-ease hover:bg-ink hover:text-paper"
              >
                Próxima →
              </Link>
            ) : null}
          </nav>
        ) : null}
      </section>

      <section aria-labelledby="ler-ficha" className="border-y-2 border-ink bg-ink text-paper">
        <div className="mx-auto grid max-w-[1600px] gap-8 px-4 py-12 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="u-label text-cobalt-dim">Antes de clicar em instalar</p>
            <h2 id="ler-ficha" className="u-display mt-3 text-3xl sm:text-4xl">
              Repositório vivo ainda precisa de revisão
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-paper/75">
              O filtro elimina abandono evidente, não risco. Leia o README, confira releases,
              issues, permissões e a licença. Para firmware e automação, teste primeiro em ambiente
              isolado e mantenha uma forma de voltar atrás.
            </p>
            <ArrowLink href="/comecar#etica" inverse>
              Rever os cuidados
            </ArrowLink>
          </div>
          <div className="grid gap-px border border-paper/25 bg-paper/25 lg:col-span-7 sm:grid-cols-2">
            {[
              ["Push recente", "Houve alteração no código depois do corte. Não significa que uma versão estável foi publicada."],
              ["Estrelas", "Mostram interesse da comunidade na data da coleta. Não medem segurança nem qualidade."],
              ["Licença", "Diz o que você pode fazer com o código. Se estiver ausente, não presuma permissão para copiar."],
              ["Escopo", "Use suas contas, seus dispositivos e seus dados. APIs não oficiais podem violar termos ou quebrar sem aviso."],
            ].map(([title, text]) => (
              <div key={title} className="bg-ink p-4">
                <h3 className="u-label text-cobalt-dim">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/70">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-4 py-10 sm:px-8">
        <div className="grid gap-4 border-2 border-ink bg-cloud p-5 sm:grid-cols-[1fr_auto] sm:items-center sm:p-7">
          <div>
            <p className="u-label text-cobalt">Não encontrou o que precisava?</p>
            <h2 className="u-display mt-2 text-2xl sm:text-3xl">
              Peça ao agente para investigar antes de reinventar.
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/70">
              Gere um prompt que pesquisa o índice original, compara atividade e licença e explica
              qual projeto faz sentido para o seu caso.
            </p>
          </div>
          <ArrowLink href="/gerador?objetivo=entender-funcionalidade&alvo=Awesome%20Reverse-Engineered">
            Gerar prompt de pesquisa
          </ArrowLink>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-ink/50">
          Fonte dos metadados:{" "}
          <a
            href={AWESOME_DATA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-ink/30 underline-offset-4"
          >
            data/entries.json
          </a>
          , consultada em {formatPushDate(AWESOME_CHECKED_AT)}. Corte: push &gt; {AWESOME_CUTOFF}.
          A lista e os dados originais são CC0; cada repositório mantém sua própria licença. Esta é
          uma curadoria independente em português, não uma tradução integral dos 17.677 projetos.
        </p>
      </section>
    </>
  );
}
