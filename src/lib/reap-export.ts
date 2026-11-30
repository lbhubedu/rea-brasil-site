import { readFile } from "node:fs/promises";
import path from "node:path";
import { chapters, chapterNumber, writingTips } from "@/lib/reap-index";
import type { Prompt } from "@/db/schema";
import { kitFiles } from "./reap-kit";

const credit =
  "Coleção original: REAP, de Joas Antonio dos Santos (joasasantos/rea-prompts). Tradução e adaptação editorial: REA Brasil LB. Nome REAP: zazencodes. Licença dos prompts: MIT.";
const boundaries =
  "Use somente material próprio ou autorizado. Comece pela leitura estática. Separe evidências confirmadas, inferências e dúvidas. Roteiros sensíveis desta edição orientam prevenção, detecção e correção; não reproduzem ataques, exploração, evasão ou extração de credenciais. Nenhuma ação é autorizada automaticamente.";
const slugify = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
const render = (p: Prompt) =>
  `### ${p.title}\n\n${p.goal}\n\nNível: ${p.level}.${p.adapted ? " Adaptação defensiva." : ""}\n\n${p.template.replace(/\{\{(\w+)\}\}/g, (_, s: string) => `<${s.replaceAll("_", " ")}>`)}\n\nDica: ${p.tip}\n`;
function pack(name: string, description: string, body: string) {
  return `---\nname: ${name}\ndescription: ${JSON.stringify(description)}\n---\n\n${body}\n\n${boundaries}\n\n${credit}\n`;
}
export async function makeReapExport(
  prompts: Prompt[],
  format: "markdown" | "skills",
) {
  const license = await readFile(
    path.join(process.cwd(), "public/licencas/reap-mit.txt"),
    "utf8",
  );
  const items = prompts.filter((p) => p.collection === "REAP");
  const chapterBodies = chapters.map(
    (c) =>
      `## ${chapterNumber(c.number)} — ${c.title}\n\n${c.description}\n\n${items
        .filter((p) => p.chapter === c.number)
        .map(render)
        .join("\n")}\n`,
  );
  const wildcard = items
    .filter((p) => p.chapter === -1)
    .map(render)
    .join("\n");
  const tips = writingTips
    .map(([t, d], i) => `${i + 1}. **${t}.** ${d}`)
    .join("\n");
  const index = chapters
    .map((c) => `${chapterNumber(c.number)}. ${c.title} — ${c.description}`)
    .join("\n");
  const md = `# Biblioteca REAP — edição brasileira\n\n${credit}\n\n${boundaries}\n\nResponda sempre em português do Brasil. Escolha um roteiro relevante, preencha os campos entre < > e peça confirmação do escopo. Não execute a coleção inteira como uma sequência de tarefas.\n\n## Índice\n\n${index}\n\n${chapterBodies.join("\n")}\n## Roteiro coringa\n\n${wildcard}\n## Como escrever prompts\n\n${tips}\n\n## Licença original\n\n${license}`;
  if (format === "markdown") return new TextEncoder().encode(md);
  const files: Record<string, string> = {
    ...kitFiles,
    "readme.md": md,
    "system_prompt.md": md,
    LICENSE: license,
  };
  for (const c of chapters) {
    const name = `reap-${chapterNumber(c.number)}-${slugify(c.title)}`;
    files[`Skills/${name}/SKILL.md`] = pack(
      name,
      c.description,
      chapterBodies[c.number],
    );
  }
  files["Skills/reap-prompts/SKILL.md"] = pack(
    "reap-prompts",
    "Escolha o capítulo REAP adequado à sua pergunta.",
    `# Índice da coleção\n\n${index}`,
  );
  files["Skills/reap-coringa/SKILL.md"] = pack(
    "reap-coringa",
    "Comece uma investigação de comportamento autorizada.",
    wildcard,
  );
  files["Skills/reap-dicas/SKILL.md"] = pack(
    "reap-dicas",
    "Escreva perguntas específicas, com evidências e uma entrega clara.",
    tips,
  );
  files["LEIA-ME.md"] =
    `# Habilidades REAP em português\n\n${credit}\n\nSão 23 capítulos, um índice, um coringa e um guia de escrita. Este pacote contém a edição brasileira, incluindo adaptações defensivas assinaladas. Não inclui nem instala o REA, Node.js ou um motor de análise.\n\n## Instalação assistida\n\nCom Python 3 disponível, revise setup.sh ou setup.bat e tools/instalar.py. Use sh setup.sh no macOS/Linux ou setup.bat no Windows. Selecione hermes, claude-code, codex, antigravity ou all, ou omita o argumento para detectar agentes. A opção --plano não grava arquivos. Somente depois de digitar INSTALAR os arquivos são gerados e as pastas ausentes são copiadas.\n\n## Regenerar os textos\n\nreadme.md é a fonte desta edição. tools/build_skills.py gera as 26 pastas e tools/build_system_prompt.py atualiza o documento único. A instalação assistida faz essas duas etapas após a aprovação.\n\n## Instalação manual\n\n1. Extraia o ZIP em uma pasta nova. Leia os arquivos SKILL.md.\n2. Feche o agente. Copie somente os pacotes desejados da pasta Skills/ para o diretório de habilidades do seu agente. Não substitua pacotes existentes sem fazer uma cópia.\n3. Destinos: Hermes ~/.hermes/skills; Claude Code ~/.claude/skills; Codex ~/.codex/skills; Antigravity ~/.gemini/config/skills. No Windows, use sua pasta de usuário no lugar de ~. Confirme o diretório nas preferências da sua versão.\n4. Reinicie o agente e peça que liste as habilidades reconhecidas.\n\nAlternativa: leia e importe system_prompt.md nas instruções personalizadas do agente se houver espaço. Para contextos menores, use somente um capítulo.\n\n${boundaries}\n`;
  return zipText(files);
}
// ZIP sem compressão (UTF-8), sem processos externos, arquivos temporários ou entrada de caminhos do usuário.
const crcTable = Array.from({ length: 256 }, (_, n) => {
  let x = n;
  for (let j = 0; j < 8; j++) x = x & 1 ? 0xedb88320 ^ (x >>> 1) : x >>> 1;
  return x >>> 0;
});
function zipText(files: Record<string, string>): Uint8Array<ArrayBuffer> {
  const chunks: Buffer[] = [];
  const directory: Buffer[] = [];
  let offset = 0;
  for (const [file, text] of Object.entries(files)) {
    const name = Buffer.from(file),
      data = Buffer.from(text);
    let crc = 0xffffffff;
    for (const b of data) crc = (crc >>> 8) ^ crcTable[(crc ^ b) & 255];
    crc = (crc ^ 0xffffffff) >>> 0;
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(2048, 6);
    local.writeUInt16LE(33, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(data.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(name.length, 26);
    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50);
    central.writeUInt16LE(20, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(2048, 8);
    central.writeUInt16LE(33, 14);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(data.length, 20);
    central.writeUInt32LE(data.length, 24);
    central.writeUInt16LE(name.length, 28);
    central.writeUInt32LE(offset, 42);
    chunks.push(local, name, data);
    directory.push(central, name);
    offset += local.length + name.length + data.length;
  }
  const table = Buffer.concat(directory),
    end = Buffer.alloc(22),
    count = Object.keys(files).length;
  end.writeUInt32LE(0x06054b50);
  end.writeUInt16LE(count, 8);
  end.writeUInt16LE(count, 10);
  end.writeUInt32LE(table.length, 12);
  end.writeUInt32LE(offset, 16);
  return Uint8Array.from(Buffer.concat([...chunks, table, end]));
}
