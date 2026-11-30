"use client";
import Link from "next/link";
import { useState } from "react";
import type { Prompt } from "@/db/schema";
import { Icon } from "./icons";
import { useSaved } from "./library-shared";
import { CopyButton } from "./copy-button";
const accents: Record<string, string> = {
  operacao: "operação",
  funcao: "função",
  funcionalidade: "funcionalidade",
  versao: "versão",
  investigacao: "investigação",
  binario: "binário",
  especificacao: "especificação",
  aplicacao: "aplicação",
  autenticacao: "autenticação",
  codigo: "código",
  compilacao: "compilação",
  referencia: "referência",
  atualizacao: "atualização",
  inventario: "inventário",
  protecao: "proteção",
  modulo: "módulo",
  politica: "política",
  implementacao: "implementação",
  mecanica: "mecânica",
  linguagem: "linguagem",
  registros: "registros",
  correcao: "correção",
  configuracao: "configuração",
  interacao: "interação",
  distribuicao: "distribuição",
  informacoes: "informações",
  relatorio: "relatório",
  copia: "cópia",
  declaracao: "declaração",
};
function readable(k: string) {
  const s = k
    .split("_")
    .map((w) => accents[w] ?? w)
    .join(" ");
  return s.charAt(0).toUpperCase() + s.slice(1);
}
function example(k: string) {
  if (/funcionalidade|comportamento|operacao|botao/.test(k))
    return "Ex.: exportação de notas em CSV";
  if (/programa|aplicativo/.test(k)) return "Ex.: meu aplicativo de notas";
  if (/caminho|arquivo|pasta/.test(k))
    return "Informe o caminho do seu arquivo";
  if (/linguagem/.test(k)) return "Ex.: Python";
  if (/versao/.test(k)) return "Ex.: versão 2.1";
  return `Informe: ${readable(k).toLocaleLowerCase("pt-BR")}`;
}
export function PromptWorkbench({ prompt: p }: { prompt: Prompt }) {
  const [values, setValues] = useState<Record<string, string>>({});
  const { saved, toggle } = useSaved();
  const marked = saved.includes(p.slug);
  const keys = [
    ...new Set(Array.from(p.template.matchAll(/\{\{(\w+)\}\}/g), (m) => m[1])),
  ];
  const assembled = p.template.replace(
    /\{\{(\w+)\}\}/g,
    (_, k: string) => values[k]?.trim() || `<${readable(k).toLowerCase()}>`,
  );
  const filled = keys.filter((k) => values[k]?.trim()).length;
  function download() {
    const url = URL.createObjectURL(
      new Blob(
        [
          `# ${p.title}\n\n${assembled}\n\n---\nREA Brasil LB · ${p.collection}${p.adapted ? " · adaptação defensiva" : ""}`,
        ],
        { type: "text/markdown;charset=utf-8" },
      ),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = `${p.slug}.md`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  const target = keys.find((k) =>
    /programa|aplicativo|jogo|caminho|binario|site/.test(k),
  );
  const param = new URLSearchParams({ modelo: p.slug });
  if (target && values[target]?.trim())
    param.set("alvo", values[target].trim());
  return (
    <div className="workbench">
      <section className="work-fields">
        <div className="section-index technical">
          <span className="short-rule" />
          01 / Personalizar
        </div>
        <h2>{keys.length ? "Preencha os campos" : "Pronto para usar"}</h2>
        <p>
          {keys.length
            ? "Use dados de exemplo, sem senhas nem informações pessoais. Campos em branco continuam marcados no texto."
            : "Este roteiro não precisa de campos. Leia a prévia e copie o texto para o seu agente."}
        </p>
        {keys.map((k) => (
          <label className="work-field" key={k} htmlFor={`campo-${k}`}>
            <span>{readable(k)}</span>
            <input
              value={values[k] ?? ""}
              id={`campo-${k}`}
              maxLength={600}
              placeholder={example(k)}
              onChange={(e) =>
                setValues((v) => ({ ...v, [k]: e.target.value }))
              }
            />
          </label>
        ))}
        {keys.length > 0 && (
          <div className="field-progress">
            <span className="technical">
              {filled} de {keys.length} preenchidos
            </span>
            <button disabled={!filled} onClick={() => setValues({})}>
              Limpar
            </button>
          </div>
        )}
        <aside className="work-advice">
          <Icon name="compass" size={18} />
          <div>
            <strong>Dica de leitura</strong>
            <p>{p.tip}</p>
          </div>
        </aside>
        <Link href={`/gerador?${param}`} className="generator-inline">
          <Icon name="spark" size={16} />
          Personalizar com o gerador <Icon name="upRight" size={14} />
        </Link>
      </section>
      <section className="work-output">
        <header>
          <span className="technical">
            <Icon name="terminal" size={15} />
            02 / Prompt montado
          </span>
          <span className="technical">PT-BR</span>
        </header>
        <pre id="assembled-prompt">{assembled}</pre>
        <div className="work-actions">
          <CopyButton text={assembled} label="Copiar prompt" variant="cobalt" />
          <button
            className={`action-secondary ${marked ? "saved-on" : ""}`}
            aria-pressed={marked}
            onClick={() => toggle(p.slug)}
          >
            <Icon name="bookmark" size={15} filled={marked} />
            {marked ? "Salvo" : "Salvar"}
          </button>
          <button
            className="work-download"
            onClick={download}
            title="Baixar este prompt em Markdown"
            aria-label="Baixar este prompt em Markdown"
          >
            <Icon name="download" size={17} />
          </button>
        </div>
        <p className="output-note">
          <Icon name="info" size={13} />
          Revise o texto antes de colar no seu agente.
        </p>
      </section>
    </div>
  );
}
