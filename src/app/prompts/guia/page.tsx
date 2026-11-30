import Link from "next/link";
import { Icon } from "@/components/icons";
import { writingTips, chapters } from "@/lib/reap-index";
import { CopyButton } from "@/components/copy-button";
import { getPrompts } from "@/lib/data";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Guia da coleção REAP",
  description:
    "Aprenda a usar um roteiro, baixar a edição brasileira e instalar os 26 pacotes de habilidades no seu agente.",
};
export default async function GuidePage() {
  const all = await getPrompts();
  const reap = all.filter((p) => p.collection === "REAP");
  const adapted = reap.filter((p) => p.adapted).length;
  return (
    <div className="reap-guide">
      <div className="reap-container">
        <nav className="reading-crumb" aria-label="Trilha de navegação">
          <Link href="/prompts">Biblioteca</Link>
          <span>/</span>
          <span>Guia de uso</span>
        </nav>
        <header className="guide-intro">
          <div className="section-index technical">
            <span className="short-rule" />
            Manual do leitor / PT-BR
          </div>
          <h1>
            Da pergunta à <em>evidência.</em>
          </h1>
          <p>
            Um prompt é uma instrução para o agente. O REA oferece as
            ferramentas de leitura; o roteiro ajuda você a fazer uma pergunta e
            conferir a resposta.
          </p>
        </header>
        <div className="guide-layout">
          <aside>
            <nav aria-label="Índice do guia">
              <span className="technical">Neste guia</span>
              {[
                ["usar", "Usar um prompt"],
                ["pacotes", "Pacotes para agentes"],
                ["escrever", "Escrever melhor"],
                ["edicao", "Esta edição"],
                ["creditos", "Fontes e créditos"],
              ].map(([id, t], i) => (
                <a key={id} href={`#${id}`}>
                  <span>0{i + 1}</span>
                  {t}
                  <Icon name="arrow" size={13} />
                </a>
              ))}
            </nav>
          </aside>
          <div className="guide-body">
            <section id="usar">
              <span className="technical">01 / Uso individual</span>
              <h2>Seu primeiro roteiro</h2>
              <ol className="guide-steps">
                {[
                  [
                    "Prepare o agente",
                    "Abra o capítulo de instalação. O agente deve explicar o plano antes de alterar qualquer configuração.",
                  ],
                  [
                    "Escolha uma pergunta",
                    "Comece por uma função simples de um aplicativo seu, como exportar notas para uma planilha.",
                  ],
                  [
                    "Preencha e confira",
                    "Abra um roteiro e preencha os campos. A prévia muda na hora. Campos que ficaram vazios aparecem entre sinais < >.",
                  ],
                  [
                    "Copie para o agente",
                    "Use “Copiar prompt”. Leia o plano, aprove somente as ações que compreende e peça a evidência de cada conclusão.",
                  ],
                ].map(([t, d], i) => (
                  <li key={t}>
                    <b>{String(i + 1).padStart(2, "0")}</b>
                    <div>
                      <h3>{t}</h3>
                      <p>{d}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <Link
                className="action-primary"
                href="/prompts/instalar-e-verificar"
              >
                Abrir roteiro de instalação <Icon name="arrow" size={16} />
              </Link>
            </section>
            <section id="pacotes">
              <span className="technical">02 / Downloads</span>
              <h2>A biblioteca no seu agente</h2>
              <p>
                Uma habilidade, ou <i>skill</i>, é uma pasta de instruções que o
                agente pode consultar quando a tarefa pede. Baixe a edição
                brasileira; ela não executa análises nem instala o REA por conta
                própria.
              </p>
              <div className="guide-downloads">
                <a href="/api/prompts/exportar?formato=skills" download>
                  <Icon name="package" size={23} />
                  <strong>26 pacotes de habilidades</strong>
                  <span>23 capítulos + índice, coringa e dicas.</span>
                  <b>
                    Baixar arquivo .zip <Icon name="download" size={14} />
                  </b>
                </a>
                <a href="/api/prompts/exportar?formato=markdown" download>
                  <Icon name="file" size={23} />
                  <strong>Documento único</strong>
                  <span>A coleção REAP em system_prompt.md.</span>
                  <b>
                    Baixar arquivo .md <Icon name="download" size={14} />
                  </b>
                </a>
              </div>
              <h3>Instalar as habilidades</h3>
              <p>
                Extraia o ZIP em uma pasta nova e leia o LEIA-ME.md. Cada pasta
                em <code>Skills/</code> contém um <code>SKILL.md</code> com
                nome, descrição e instruções em português. Você pode copiar
                somente os capítulos que pretende usar.
              </p>
              <div className="agent-paths">
                {[
                  ["Hermes", "~/.hermes/skills"],
                  ["Claude Code", "~/.claude/skills"],
                  ["Codex", "~/.codex/skills"],
                  ["Antigravity", "~/.gemini/config/skills"],
                ].map(([name, dest]) => (
                  <div key={name}>
                    <strong>{name}</strong>
                    <code>{dest}</code>
                    <CopyButton text={dest} label="Copiar caminho" />
                  </div>
                ))}
              </div>
              <p className="guide-small">
                “~” significa sua pasta de usuário. No Windows, use a pasta de
                usuário correspondente. Confira o caminho na sua versão do
                agente e preserve as habilidades que já existem.
              </p>
              <details className="guide-detail">
                <summary>
                  Instalação assistida no computador{" "}
                  <Icon name="chevron" size={16} />
                </summary>
                <div>
                  <p>
                    Com Python 3 disponível, abra um terminal na pasta extraída.
                    Os scripts desta edição mostram o destino e pedem aprovação.
                    Não alteram pacotes já instalados.
                  </p>
                  <p>
                    <strong>macOS / Linux:</strong> <code>sh setup.sh</code>.
                    Para selecionar um agente: <code>sh setup.sh codex</code>.
                  </p>
                  <p>
                    <strong>Windows:</strong> execute <code>setup.bat</code> na
                    pasta extraída.
                  </p>
                  <p>
                    Seletores disponíveis: hermes, claude-code, codex,
                    antigravity e all. Sem argumento, o instalador considera
                    apenas agentes já encontrados. Reinicie o agente e peça a
                    lista de habilidades carregadas.
                  </p>
                  <p>
                    Para regenerar os arquivos após editar{" "}
                    <code>readme.md</code>, use{" "}
                    <code>tools/build_skills.py</code> e{" "}
                    <code>tools/build_system_prompt.py</code>. A instalação
                    assistida faz isso após a aprovação.
                  </p>
                </div>
              </details>
              <details className="guide-detail">
                <summary>
                  Usar sem instalar habilidades{" "}
                  <Icon name="chevron" size={16} />
                </summary>
                <div>
                  <p>
                    Abra <code>system_prompt.md</code>, revise o texto e use a
                    coleção nas instruções personalizadas do seu agente. Se o
                    limite de contexto for pequeno, importe apenas um capítulo.
                    As alterações só acontecem no seu computador; este site não
                    modifica o agente.
                  </p>
                </div>
              </details>
            </section>
            <section id="escrever">
              <span className="technical">03 / Método</span>
              <h2>Seis hábitos de uma boa pergunta</h2>
              <div className="tips-grid">
                {writingTips.map(([t, d], i) => (
                  <article key={t}>
                    <span className="technical">0{i + 1}</span>
                    <h3>{t}</h3>
                    <p>{d}</p>
                  </article>
                ))}
              </div>
            </section>
            <section id="edicao">
              <span className="technical">04 / Organização</span>
              <h2>O que há nesta edição</h2>
              <p>
                Os {reap.length} roteiros REAP correspondem às {chapters.length}{" "}
                seções numeradas e ao prompt coringa. O acervo anterior foi
                preservado: os modelos equivalentes usam uma ficha
                compartilhada, e os {all.length - reap.length} modelos
                exclusivos continuam no acervo complementar.
              </p>
              <p>
                {adapted} roteiros estão identificados como{" "}
                <strong>adaptações defensivas</strong>. Nessas fichas,
                instruções operacionais de exploração, evasão, contorno de
                proteções ou coleta de segredos foram substituídas por
                documentação, detecção e mitigação. A mesma adaptação vale para
                os downloads.
              </p>
              <div className="guide-inline-links">
                <Link href="/prompts/reap-coringa">
                  Usar o coringa <Icon name="arrow" size={14} />
                </Link>
                <Link href="/prompts?visao=complementares#acervo">
                  Acervo complementar <Icon name="arrow" size={14} />
                </Link>
              </div>
            </section>
            <section id="creditos">
              <span className="technical">05 / Expediente</span>
              <h2>Fontes e créditos</h2>
              <p>
                REA Investigation Prompts, de{" "}
                <strong>Joas Antonio dos Santos</strong>. Nome REAP por{" "}
                <strong>zazencodes</strong>. Tradução e edição brasileira
                independente: REA Brasil LB.
              </p>
              <div className="source-links">
                {[
                  [
                    "Coleção REAP original",
                    "https://github.com/joasasantos/rea-prompts",
                  ],
                  ["REA: ferramentas e guias", "https://rea.tools/"],
                  ["Galeria Made with REA", "https://madewithrea.com/prompts"],
                  [
                    "Base do acervo brasileiro",
                    "https://github.com/lbhubedu/REA-Prompts",
                  ],
                  [
                    "Histórico de estrelas do REAP",
                    "https://www.star-history.com/?repos=joasasantos%2Frea-prompts&type=date",
                  ],
                  [
                    "Apresentação por codila",
                    "https://x.com/0xCodila/status/2109623431763292649",
                  ],
                  [
                    "Publicação de Matthew Berman",
                    "https://x.com/MatthewBerman/status/2108245653843509415",
                  ],
                  ["Crédito do nome: zazencodes", "https://x.com/zazencodes"],
                ].map(([t, url]) => (
                  <a
                    href={url}
                    key={url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t}
                    <Icon name="upRight" size={14} />
                  </a>
                ))}
              </div>
              <p className="guide-small">
                Os prompts REAP são distribuídos sob{" "}
                <a
                  href="/licencas/reap-mit.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  licença MIT
                </a>
                . O aviso original acompanha a edição para download. O REA e sua
                documentação têm seus próprios avisos de licença.
              </p>
            </section>
            <section>
              <h2>E depois da investigação?</h2>
              <p>
                Veja resultados da comunidade e compartilhe um estudo
                verificável, com o escopo, os créditos e as evidências.
              </p>
              <div className="guide-inline-links">
                <Link href="/construcoes">
                  Ver construções <Icon name="arrow" size={14} />
                </Link>
                <Link href="/enviar">
                  Enviar seu projeto <Icon name="upRight" size={14} />
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
