import { askAi } from "@/lib/ai-providers";
import { rateLimit } from "@/lib/rate-limit";
import { tools } from "@/data/tools";

export const dynamic = "force-dynamic";
export const maxDuration = 120;

const siteContext = {
  paginas: [
    { caminho: "/prompts", descricao: "Biblioteca REAP com 104 roteiros em 23 capítulos + pacotes para agentes" },
    { caminho: "/prompts/guia", descricao: "Guia da coleção REAP e download dos 26 pacotes de habilidades" },
    { caminho: "/gerador", descricao: "Gerador de prompt personalizado em português" },
    { caminho: "/repositorios", descricao: "Curadoria de 100 repositórios ativos de engenharia reversa" },
    { caminho: "/construcoes", descricao: "Catálogo de construções reais feitas com REA em português" },
    { caminho: "/categorias", descricao: "15 casos de uso de engenharia reversa explicados sem jargão" },
    { caminho: "/ferramentas", descricao: "Comparação lado a lado de 11 ferramentas de engenharia reversa" },
    { caminho: "/novidades", descricao: "Lançamentos oficiais recentes do REA, Ghidra e Frida lidos do GitHub" },
    { caminho: "/comecar", descricao: "Guia passo a passo para iniciantes" },
    { caminho: "/glossario", descricao: "Glossário sem jargão com 32 termos" },
    { caminho: "/enviar", descricao: "Enviar uma construção para a curadoria do diretório" },
    { caminho: "/sobre", descricao: "Sobre o Rea Brasil LB, fontes e limites éticos" },
  ],
  ferramentas: tools.map((tool) => ({ nome: tool.name, alvos: tool.targets, custo: tool.cost })),
};

const systemMessage = `Você é o assistente de dúvidas do site Rea Brasil LB, um diretório em português sobre engenharia reversa com agentes de IA e sobre a ferramenta REA (Reverse Engineer Anything, github.com/morluto/rea). Escreva em português do Brasil, para pessoas leigas, com respostas curtas (no máximo 180 palavras), sem markdown pesado e sem listas longas.

REGRAS ABSOLUTAS
- Baseie a resposta apenas no contexto do site fornecido e em conhecimento geral seguro sobre as ferramentas citadas nele.
- Quando não souber ou o site não cobrir a pergunta, diga claramente que não sabe e aponte a página mais próxima. Nunca invente links, comandos, nomes de função, versões ou resultados.
- Não dê instruções para piratear, quebrar licenças, contornar proteções de pagamento, atacar sistemas ou analisar software sem autorização. Se a pergunta pedir isso, recuse com uma frase e explique o escopo autorizado (software próprio, aberto ou com autorização explícita).
- Não declare vulnerabilidades, equivalências ou conclusões técnicas que exijam investigação real com evidências.
- Se perguntarem sobre privacidade ou dados, informe que o REA analisa localmente, mas o que você digitar nesta página é enviado a serviços de IA de terceiros e não é salvo por nós.`;

export async function POST(request: Request) {
  const limit = rateLimit(request, "duvidas", 4, 300_000);
  if (!limit.ok) {
    return Response.json(
      {
        error: `Muitas perguntas seguidas deste endereço. Tente novamente em ${limit.retryAfterSeconds} segundos.`,
      },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }
  try {
    const body = (await request.json()) as { question?: string };
    const question = typeof body.question === "string" ? body.question.trim().slice(0, 500) : "";
    if (question.length < 8) {
      return Response.json(
        { error: "Escreva sua dúvida com pelo menos 8 letras." },
        { status: 400 },
      );
    }
    const result = await askAi({
      system: systemMessage,
      user: `Contexto do site:\n${JSON.stringify(siteContext)}\n\nPergunta do visitante: ${question}`,
      timeoutMs: 40_000,
    });
    return Response.json({
      answer: result.content,
      provider: result.provider,
      model: result.model,
    });
  } catch (error) {
    console.error("duvidas", error);
    return Response.json(
      {
        error:
          "O serviço de IA gratuito não respondeu agora. Nada foi salvo. Consulte os guias ou tente novamente em alguns minutos.",
        suggestions: [
          { label: "Guia para iniciantes", href: "/comecar" },
          { label: "Guia da coleção REAP", href: "/prompts/guia" },
          { label: "Glossário sem jargão", href: "/glossario" },
          { label: "Comparar ferramentas", href: "/ferramentas" },
        ],
      },
      { status: 503 },
    );
  }
}
