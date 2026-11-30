import Link from "next/link";
import { CopyButton } from "@/components/copy-button";
import { GeneratorForm } from "@/components/generator-form";
import { PageHeader } from "@/components/ui";
import { getPrompts, getRecentGenerations } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Gerador de prompt personalizado com IA gratuita",
  description:
    "Descreva o app ou site que você quer investigar e receba um prompt de engenharia reversa sob medida. Usa Kilo Gateway e Pollinations, sem chave de API, com fallback local.",
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function pickString(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

const curlExample = `curl -X POST https://SEU-DOMINIO/api/generate \\
  -H "Content-Type: application/json" \\
  -d '{
    "targetName": "Meu app de notas",
    "targetType": "desktop",
    "goal": "entender-funcionalidade",
    "level": "leigo",
    "provider": "auto",
    "authorization": true
  }'`;

export default async function GeradorPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const modelo = pickString(params.modelo);
  const alvo = pickString(params.alvo);
  const objetivo = pickString(params.objetivo);

  const [prompts, recent] = await Promise.all([getPrompts(), getRecentGenerations(6)]);
  const templates = prompts.map((prompt) => ({
    slug: prompt.slug,
    title: prompt.title,
    category: prompt.category,
    adapted: prompt.adapted,
  }));

  return (
    <>
      <PageHeader
        kicker="Gerador com IA · Kilo Gateway + Pollinations"
        breadcrumb={[{ href: "/gerador", label: "Gerador IA" }]}
        title={
          <>
            Um prompt
            <br />
            <span className="text-cobalt">sob medida</span> para o seu alvo.
          </>
        }
        intro={
          <>
            <p>
              Você diz qual app, site ou programa quer investigar e o que quer no final. O gerador
              monta um prompt completo — papel, escopo, evidências, entregáveis e limites — e
              adapta a linguagem ao seu nível, inclusive para quem nunca programou.
            </p>
            <p className="mt-3 text-sm text-ink/60">
              Usa modelos gratuitos que não exigem chave. Se as duas APIs falharem, um motor local
              entrega o prompt completo em português, do mesmo jeito.
            </p>
          </>
        }
        meta={[
          { label: "Custo", value: "R$ 0" },
          { label: "Cadastro", value: "não precisa" },
          { label: "Provedores", value: "2 + local" },
          { label: "Idioma", value: "PT-BR" },
        ]}
      />

      <GeneratorForm
        templates={templates}
        initialTemplate={modelo}
        initialTarget={alvo}
        initialGoal={objetivo}
      />

      <section aria-labelledby="como-funciona-gerador" className="border-t-2 border-ink">
        <div className="mx-auto max-w-[1600px] px-4 py-12 sm:px-8">
          <h2 id="como-funciona-gerador" className="u-label text-cobalt">
            Como o backend decide
          </h2>
          <div className="mt-4 grid gap-px border-2 border-ink bg-ink/20 md:grid-cols-3">
            {[
              {
                n: "01",
                title: "Kilo Gateway",
                text: "Endpoint compatível com OpenAI em api.kilo.ai, com modelos gratuitos que não pedem autenticação. É a primeira tentativa do modo automático.",
                tag: "api.kilo.ai/api/gateway",
              },
              {
                n: "02",
                title: "Pollinations",
                text: "Endpoint de texto gratuito e sem chave em text.pollinations.ai, usando o formato OpenAI. Entra quando o primeiro não responde bem.",
                tag: "text.pollinations.ai/openai",
              },
              {
                n: "03",
                title: "Motor local",
                text: "Se nenhuma IA responder (limite, queda ou bloqueio de rede), o site monta o prompt com o próprio gerador. Nada de tela de erro.",
                tag: "rea-brasil-lb/prompt-builder",
              },
            ].map((item) => (
              <div key={item.n} className="bg-paper p-5">
                <p className="u-label-sm text-cobalt">{item.n}</p>
                <h3 className="mt-2 font-display text-xl font-bold leading-tight">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{item.text}</p>
                <code className="u-mono mt-3 block break-all border border-ink/20 bg-cloud px-2 py-1.5 text-[11px]">
                  {item.tag}
                </code>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs leading-relaxed text-ink/50">
            As APIs gratuitas são mantidas por terceiros e podem mudar sem aviso. Nós não guardamos
            chaves — não há chave para guardar. Os prompts gerados ficam registrados sem vínculo com
            a sua identidade.
          </p>
        </div>
      </section>

      <section aria-labelledby="api-titulo" className="border-t-2 border-ink bg-ink text-paper">
        <div className="mx-auto grid max-w-[1600px] gap-8 px-4 py-12 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="u-label text-cobalt-dim">Para quem programa</p>
            <h2 id="api-titulo" className="u-display mt-3 text-3xl sm:text-4xl">
              A mesma geração, via API
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-paper/75">
              O endpoint <code className="u-mono">POST /api/generate</code> devolve o prompt final,
              o provedor usado, o modelo e uma observação sobre o caminho percorrido. Limite de 6
              gerações por minuto por IP.
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-paper/75">
              Também expomos o catálogo em <code className="u-mono">GET /api/builds</code> e{" "}
              <code className="u-mono">GET /api/prompts</code>. Tudo em JSON, sem autenticação.
            </p>
          </div>
          <div className="lg:col-span-7">
            <div className="border border-paper/30">
              <div className="flex items-center justify-between gap-2 border-b border-paper/25 px-3 py-2">
                <span className="u-label-sm text-paper/60">Exemplo de requisição</span>
                <CopyButton text={curlExample} label="Copiar curl" variant="light" />
              </div>
              <pre className="u-mono overflow-x-auto whitespace-pre p-4 text-[11px] leading-6 text-paper/85">
                {curlExample}
              </pre>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="historico-titulo" className="border-t-2 border-ink">
        <div className="mx-auto max-w-[1600px] px-4 py-12 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-ink/20 pb-4">
            <div>
              <p className="u-label text-cobalt">Atividade recente</p>
              <h2 id="historico-titulo" className="u-display mt-2 text-2xl sm:text-3xl">
                Últimos prompts gerados
              </h2>
            </div>
            <p className="u-label-sm text-ink/50">Sem nomes, e-mails ou contas</p>
          </div>

          {recent.length > 0 ? (
            <div className="mt-4 overflow-x-auto u-scroll">
              <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                <caption className="sr-only">Histórico anônimo de prompts gerados</caption>
                <thead>
                  <tr className="border-b-2 border-ink">
                    <th scope="col" className="u-label-sm py-3 pr-4 text-ink/55">Alvo</th>
                    <th scope="col" className="u-label-sm py-3 pr-4 text-ink/55">Tipo</th>
                    <th scope="col" className="u-label-sm py-3 pr-4 text-ink/55">Provedor</th>
                    <th scope="col" className="u-label-sm py-3 text-ink/55">Quando</th>
                  </tr>
                </thead>
                <tbody>
                  {recent.map((item) => (
                    <tr key={item.id} className="border-b border-ink/15">
                      <td className="py-3 pr-4 font-medium">{item.targetName}</td>
                      <td className="py-3 pr-4 text-ink/60">{item.targetType}</td>
                      <td className="py-3 pr-4">
                        <span className="u-label-sm border border-ink/20 bg-cloud px-2 py-1">
                          {item.provider}
                        </span>
                      </td>
                      <td className="py-3 text-ink/60">
                        {new Intl.DateTimeFormat("pt-BR", {
                          dateStyle: "short",
                          timeStyle: "short",
                          timeZone: "America/Sao_Paulo",
                        }).format(new Date(item.createdAt))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="mt-4 border border-dashed border-ink/30 p-6 text-sm text-ink/60">
              Nenhum prompt gerado ainda. Seja a primeira pessoa a testar o gerador.
            </p>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/prompts"
              className="u-label inline-flex min-h-11 items-center border-2 border-ink px-4 py-3 u-ease hover:bg-ink hover:text-paper"
            >
              Ver prompts prontos →
            </Link>
            <Link
              href="/comecar"
              className="u-label inline-flex min-h-11 items-center px-2 py-3 text-cobalt u-ease hover:underline"
            >
              Aprender a usar o prompt →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
