export type Tool = {
  slug: string;
  name: string;
  summary: string;
  targets: string;
  analysis: string;
  needs: string;
  cost: string;
  best: string;
  caution: string;
  install?: string;
  source: string;
};

export const tools: Tool[] = [
  {
    slug: "rea",
    name: "REA — Reverse Engineer Anything",
    summary:
      "Um único servidor MCP que conecta seu agente de programação a várias ferramentas de investigação e oferece orientação de fluxo.",
    targets:
      "Programas nativos, Android, apps Apple, JavaScript/Electron, sites, .NET, firmware, WASM e capturas de rede",
    analysis: "Estática e dinâmica, incluindo Frida, navegador e captura de processos",
    needs:
      "Muitos formatos funcionam sem extras; pseudocódigo nativo usa Hopper, Ghidra, IDA ou Kuna",
    cost: "MIT; motores pagos são opcionais",
    best: "Uma instalação para vários tipos de alvo, com evidências e limites em cada resultado",
    caution:
      "Pode exigir ferramentas externas por tipo de alvo; alguns recursos de execução são exclusivos do Linux",
    install: "npx rea-agents@latest setup",
    source: "https://github.com/morluto/rea",
  },
  {
    slug: "leanrea",
    name: "leanrea",
    summary:
      "Um pequeno arquivo de habilidade que orienta o agente a usar ferramentas comuns de terminal. Não utiliza servidor MCP.",
    targets: "Variedade semelhante ao REA, por ferramentas de linha de comando",
    analysis: "Estática e dinâmica pelo shell",
    needs: "Nenhum requisito próprio; usa o que já está instalado",
    cost: "MIT",
    best: "Reconhecimento leve quando o agente já tem terminal e ferramentas",
    caution:
      "Não cria evidências estruturadas ou sessões; o resultado depende das ferramentas e do modelo",
    install: "npx skills add aicodeking/leanrea",
    source: "https://github.com/aicodeking/leanrea",
  },
  {
    slug: "ghidra-mcp",
    name: "GhidraMCP",
    summary:
      "Plugin Ghidra com ponte MCP para descompilar, renomear e listar funções, importações e exportações.",
    targets: "Programas nativos",
    analysis: "Estática",
    needs: "Ghidra gratuito com a interface gráfica aberta",
    cost: "Apache-2.0",
    best: "A ponte Ghidra gratuita mais simples e conhecida",
    caution: "Conjunto enxuto de ferramentas; exige GUI e plugin ativos",
    source: "https://github.com/LaurieWired/GhidraMCP",
  },
  {
    slug: "ghidra-mcp-headless",
    name: "ghidra-mcp",
    summary:
      "Uma integração Ghidra ampla, com modos gráfico e headless e suporte a Docker.",
    targets: "Programas nativos",
    analysis: "Estática",
    needs: "Ghidra 12.1.4 e Java 21",
    cost: "Apache-2.0",
    best: "Trabalho profundo ou automatizado, inclusive sem interface",
    caution: "Ligado a uma versão exata; muitas ferramentas consomem mais contexto",
    source: "https://github.com/bethington/ghidra-mcp",
  },
  {
    slug: "reva",
    name: "ReVa",
    summary:
      "Extensão Ghidra com ferramentas pequenas e amigáveis a modelos, planejadas para sessões longas.",
    targets: "Programas nativos e firmware",
    analysis: "Estática",
    needs: "Ghidra com ou sem interface",
    cost: "Código aberto",
    best: "Sessões longas com binários grandes ou imagens completas",
    caution: "Somente Ghidra; projetos headless não permanecem entre sessões",
    source: "https://github.com/cyberkaida/reverse-engineering-assistant",
  },
  {
    slug: "ida-mcp",
    name: "IDA Pro MCP",
    summary:
      "Integração IDA Pro recomendada em modo headless, com ferramentas opcionais de depuração.",
    targets: "Programas nativos",
    analysis: "Estática e depuração opcional",
    needs: "IDA Pro 8.3 ou superior; IDA Free não é suportado",
    cost: "Integração MIT; IDA Pro é comercial",
    best: "Equipes que já possuem IDA Pro e seu descompilador",
    caution: "Exige licença comercial do IDA Pro",
    source: "https://github.com/mrexodia/ida-pro-mcp",
  },
  {
    slug: "binary-ninja-mcp",
    name: "Binary Ninja MCP",
    summary:
      "Plugin e ponte MCP instaláveis pelo gerenciador de plugins do Binary Ninja.",
    targets: "Programas nativos",
    analysis: "Estática",
    needs: "Binary Ninja com interface gráfica",
    cost: "GPL-3.0; Binary Ninja é pago",
    best: "Quem já trabalha no Binary Ninja",
    caution: "Exige licença e o ritmo de desenvolvimento diminuiu",
    source: "https://github.com/fosdickio/binary_ninja_mcp",
  },
  {
    slug: "binary-ninja-headless",
    name: "Binary Ninja Headless MCP",
    summary:
      "Integração somente headless com patch, desfazer e automação por scripts.",
    targets: "Programas nativos",
    analysis: "Estática e patch",
    needs: "Licença Binary Ninja com suporte headless",
    cost: "GPL-2.0; licença comercial",
    best: "Agentes em contêineres ou integração contínua",
    caution: "A licença headless tem custo mais alto",
    source: "https://github.com/mrphrazer/binary-ninja-headless-mcp",
  },
  {
    slug: "radare2-mcp",
    name: "radare2 MCP (r2mcp)",
    summary:
      "Servidor MCP construído sobre as APIs nativas do radare2, com modos somente leitura e sandbox.",
    targets: "Programas nativos",
    analysis: "Estática; conecta-se a sessões r2 ou iaito",
    needs: "radare2 gratuito",
    cost: "MIT",
    best: "Opção gratuita, leve e programável para código nativo",
    caution: "Saída de mais baixo nível que os descompiladores Ghidra ou IDA",
    install: "r2pm -Uci r2mcp",
    source: "https://github.com/radareorg/radare2-mcp",
  },
  {
    slug: "jadx-mcp",
    name: "JADX AI MCP",
    summary:
      "Plugin para a interface JADX com servidor MCP que expõe classes e métodos Android descompilados.",
    targets: "Android APK e DEX",
    analysis: "Estática",
    needs: "JADX GUI gratuito com o plugin",
    cost: "Apache-2.0",
    best: "Revisão estática de aplicativos Android",
    caution: "Projeto em estágio inicial e precisa do jadx-gui aberto",
    source: "https://github.com/zinja-coder/jadx-ai-mcp",
  },
  {
    slug: "x64dbg-mcp",
    name: "x64dbg MCP Server",
    summary:
      "Plugin nativo que permite ao agente operar o depurador x64dbg por MCP.",
    targets: "Processos Windows x86 e x64",
    analysis: "Dinâmica com depurador",
    needs: "x64dbg gratuito",
    cost: "MIT",
    best: "Depuração ao vivo de executáveis Windows",
    caution: "Somente Windows; depura em vez de descompilar",
    source: "https://github.com/duty1g/x64dbg-mcp-server",
  },
];
