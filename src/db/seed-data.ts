import type { BuildMetric } from "./schema";

export type SeedCategory = {
  slug: string;
  name: string;
  short: string;
  description: string;
  plain: string;
  position: number;
};

export type SeedBuild = {
  slug: string;
  name: string;
  summary: string;
  categorySlug: string;
  sourceType: string;
  authorName: string;
  authorHandle?: string;
  url: string;
  language?: string;
  metrics?: BuildMetric[];
  pick?: boolean;
  position: number;
};

export type SeedPrompt = {
  slug: string;
  title: string;
  category: string;
  level: string;
  goal: string;
  template: string;
  tip: string;
  position: number;
};

export const categorySeed: SeedCategory[] = [
  {
    slug: "native-binaries",
    name: "Binários nativos",
    short: "Executáveis e DLLs",
    description:
      "Executáveis e bibliotecas rastreados por funções, strings, referências e grafos de chamada.",
    plain:
      "Para quem quer entender um programa instalado no computador (o .exe, a .dll) sem ter o código-fonte em mãos.",
    position: 1,
  },
  {
    slug: "android",
    name: "Android / APK",
    short: "Apps de celular",
    description:
      "APKs publicados abertos para explicar uma função de ponta a ponta, do botão até a chamada de rede.",
    plain:
      "Para descobrir como um aplicativo Android funciona por dentro, com as telas, as permissões e as requisições que ele faz.",
    position: 2,
  },
  {
    slug: "apple-apps",
    name: "Apps iOS & macOS",
    short: "Apple",
    description:
      "Binários Mach-O, tipos Swift e runtimes Objective-C inspecionados com um agente.",
    plain:
      "Para investigar aplicativos do Mac e do iPhone: classes, frameworks usados e arquivos que o app grava.",
    position: 3,
  },
  {
    slug: "electron",
    name: "Electron e desktop JS",
    short: "Electron / ASAR",
    description:
      "JavaScript empacotado, arquivos ASAR, canais de IPC e módulos nativos mapeados.",
    plain:
      "Para abrir aqueles apps de desktop feitos com tecnologia web (Electron) e entender como as partes conversam.",
    position: 4,
  },
  {
    slug: "web",
    name: "Web apps e bundles",
    short: "Sites e bundles",
    description:
      "Bundles, rotas, tráfego de rede e comportamento em tempo real de sites publicados.",
    plain:
      "Para observar um site funcionando e entender quais pedidos ele faz, quais scripts rodam e onde ficam os dados.",
    position: 5,
  },
  {
    slug: "games",
    name: "Jogos",
    short: "Jogos e motores",
    description:
      "Regras de jogo, física e temporização recuperadas de versões publicadas e reconstruídas.",
    plain:
      "Para descobrir a fórmula por trás de uma mecânica (velocidade, dano, pontuação) e testá-la em uma versão própria.",
    position: 6,
  },
  {
    slug: "firmware",
    name: "Firmware e dispositivos",
    short: "Firmware / IoT",
    description:
      "Imagens de firmware, sistemas embarcados e aparelhos conectados analisados com evidências.",
    plain:
      "Para estudar o software que roda dentro de um aparelho: roteador, ECU de carro, teclado, controle ou brinquedo conectado.",
    position: 7,
  },
  {
    slug: "formats-protocols",
    name: "Formatos de arquivo e protocolos",
    short: "Formatos / protocolos",
    description:
      "Formatos não documentados e protocolos de rede decodificados a partir do código que os implementa.",
    plain:
      "Para entender como um arquivo é montado ou como dois programas conversam, campo por campo.",
    position: 8,
  },
  {
    slug: "wasm",
    name: "WebAssembly",
    short: "WASM",
    description:
      "Módulos Wasm, importações e exportações inspecionados e comparados.",
    plain:
      "Para analisar o código compilado que roda dentro do navegador em alta velocidade (WebAssembly).",
    position: 9,
  },
  {
    slug: "feature-rebuilds",
    name: "Recriação de funções",
    short: "Recriar funções",
    description:
      "Uma função encontrada em um programa real, reconstruída pequena e testável.",
    plain:
      "Para copiar o comportamento (não o código) de uma função específica e colocar ela no seu próprio projeto.",
    position: 10,
  },
  {
    slug: "interop",
    name: "Interoperabilidade e automação",
    short: "Interop / automação",
    description:
      "Entender um programa fechado o suficiente para integrar com ele ou automatizá-lo.",
    plain:
      "Para fazer seu sistema conversar com um programa que não oferece API pública, sem depender do fabricante.",
    position: 11,
  },
  {
    slug: "security-research",
    name: "Pesquisa de segurança",
    short: "Segurança",
    description:
      "Revisões defensivas com fronteiras de confiança, evidências e limites declarados.",
    plain:
      "Para revisar o risco do seu próprio produto ou de um alvo autorizado, com provas e sem achismo.",
    position: 12,
  },
  {
    slug: "agent-workflows",
    name: "Fluxos de trabalho e prompts",
    short: "Agentes / prompts",
    description:
      "Prompts, rotinas e hábitos que fazem agentes de código investigarem melhor.",
    plain:
      "Para aprender a pedir do jeito certo: instruções, checklists e rotinas que economizam horas de tentativa e erro.",
    position: 13,
  },
  {
    slug: "integrations",
    name: "Integrações e MCP",
    short: "MCP / integrações",
    description:
      "REA ligado ao Claude Code, Codex, Cursor e outros hosts de agentes.",
    plain:
      "Para conectar o REA ao agente de IA que você já usa, com exemplos de plugins, containers e servidores MCP.",
    position: 14,
  },
  {
    slug: "learning",
    name: "Aprendizado e tutoriais",
    short: "Aprender",
    description:
      "Passo a passo e primeiras investigações para quem está começando em engenharia reversa.",
    plain:
      "Para começar do zero, com laboratórios guiados, alvos pequenos e explicações sem jargão.",
    position: 15,
  },
];

type RawBuild = Omit<SeedBuild, "position">;

const rawBuilds: RawBuild[] = [
  // ── Binários nativos ────────────────────────────────────────────────
  {
    slug: "kuna-descompilador-rust-para-agentes",
    name: "Kuna: descompilador Rust feito para agentes",
    summary:
      "Descompilador open source em Rust, portado do Ghidra e pensado para ser refinado por agentes. Tem CLI, versão web em WebAssembly, backend Ghidra e uma skill instalável para Claude Code, Codex e OpenCode.",
    categorySlug: "native-binaries",
    sourceType: "GitHub",
    authorName: "Noelo-Lab",
    url: "https://github.com/Noelo-Lab/kuna",
    language: "Rust",
    metrics: [
      { label: "Agentes", value: "Claude Code, Codex, OpenCode" },
      { label: "Velocidade relatada", value: "binário de 19 MB em menos de 3 min" },
    ],
    pick: true,
  },
  {
    slug: "x64dbg-mcp-plugin-nativo",
    name: "x64dbg-MCP: plugin nativo para controlar o depurador por IA",
    summary:
      "Plugin nativo do x64dbg escrito em Zig que expõe breakpoints, step, memória, registradores e referências cruzadas via MCP, para assistentes de IA conduzirem sessões de engenharia reversa.",
    categorySlug: "native-binaries",
    sourceType: "GitHub",
    authorName: "duty1g",
    url: "https://github.com/duty1g/x64dbg-mcp-server",
    language: "Zig",
    metrics: [
      { label: "Transporte", value: "HTTP + SSE" },
      { label: "Estrelas", value: "2.597" },
    ],
  },
  {
    slug: "disklens-analisador-de-disco",
    name: "DiskLens: analisador de disco no estilo WinDirStat",
    summary:
      "Analisador de disco para Windows 11; o REA examinou o binário do WinDirStat 2.5.0 para confirmar o comportamento de varredura e do mapa de árvore.",
    categorySlug: "native-binaries",
    sourceType: "GitHub",
    authorName: "Christoffer Karlsson",
    authorHandle: "@KarlssonChristoffer",
    url: "https://github.com/KarlssonChristoffer/DiskLens",
  },
  {
    slug: "calculadora-do-windows-e-o-botao-porcentagem",
    name: "Calculadora do Windows: por que 200 + 10% dá 220?",
    summary:
      "Uma publicação no X relata que o REA leu a Calculadora instalada no Windows e descobriu que o código checa o operador antes de tratar a tecla de porcentagem — o que explica os dois resultados diferentes.",
    categorySlug: "native-binaries",
    sourceType: "Publicação no X",
    authorName: "Myttle",
    authorHandle: "@xmyttle",
    url: "https://x.com/xmyttle/status/2112158823859572822",
    metrics: [{ label: "Alvo", value: "Calculadora do Windows instalada" }],
  },
  {
    slug: "recurse-ide-de-engenharia-reversa-agentica",
    name: "Recurse: IDE de engenharia reversa com agente",
    summary:
      "App desktop em Tauri e crates Rust onde um agente LLM conduz desmontagem, referências cruzadas, descompilação e um lifter no estilo VTIL. Usa backend nativo, radare2 ou IDA e inclui servidor MCP.",
    categorySlug: "native-binaries",
    sourceType: "GitHub",
    authorName: "Recurse-Labs",
    url: "https://github.com/Recurse-Labs/recurse",
    language: "Rust",
    metrics: [
      { label: "Estrelas", value: "293" },
      { label: "Backends", value: "nativo, radare2, IDA Pro" },
    ],
  },
  {
    slug: "whisper-cli-saida-txt-com-rea",
    name: "whisper.cpp: como o texto reconhecido vira arquivo .txt",
    summary:
      "Claude com REA e o provedor Ghidra inspecionou o whisper-cli.exe para rastrear como a fala reconhecida é gravada em um arquivo .txt, usando busca de strings, referências e descompilação.",
    categorySlug: "native-binaries",
    sourceType: "GitHub",
    authorName: "Jaweria-Tahir",
    url: "https://github.com/Jaweria-Tahir/whisper-txt-writer-REA",
    metrics: [
      { label: "Provedor", value: "Ghidra 12.1.4" },
      { label: "Encontrado", value: "912 funções, 630 strings" },
    ],
  },

  // ── Android ─────────────────────────────────────────────────────────
  {
    slug: "ar-condicionado-inteligente-app-proprio",
    name: "Ar-condicionado inteligente controlado por um app próprio",
    summary:
      "Kamlesh Bachani usou REA com Claude Code para inspecionar o APK oficial de um ar-condicionado e os pacotes de rede, depois criou um app que conversa direto com o aparelho e mostra a temperatura do ambiente.",
    categorySlug: "android",
    sourceType: "Artigo",
    authorName: "Kamlesh Bachani",
    url: "https://lnkd.in/p/dkdePVgT",
    metrics: [
      { label: "Protocolo analisado em", value: "algumas horas" },
      { label: "Construção total", value: "1 dia" },
    ],
    pick: true,
  },
  {
    slug: "droid-asc-descompilador-android-para-agentes",
    name: "Droid ASC: descompilador Android rápido para agentes",
    summary:
      "Descompilador Android sem estado que busca e descompila APKs direto, sem pré-processamento. Feito para agentes e comparado com o JADX em APKs de até 352 MB.",
    categorySlug: "android",
    sourceType: "GitHub",
    authorName: "MG1937",
    url: "https://github.com/MG1937/ASC",
    metrics: [
      { label: "Busca de strings", value: "62x a 302x mais rápido" },
      { label: "Memória", value: "28x a 125x menor" },
    ],
  },
  {
    slug: "esim-helper-pixel-watch",
    name: "Watch eSIM Helper: gravar eSIM no Pixel Watch",
    summary:
      "Codex com REA encontrou um destino escondido de download de eSIM no APK do app companheiro do Google Pixel Watch; o autor criou um app Android que lê um QR code e abre esse destino.",
    categorySlug: "android",
    sourceType: "GitHub",
    authorName: "AllMySlop",
    url: "https://github.com/AllMySlop/pixel-watch-esim-writer",
    metrics: [{ label: "Testado em", value: "Pixel Watch 2 LTE" }],
  },
  {
    slug: "jadx-headless-mcp",
    name: "jadx-headless-mcp: análise de APK por LLM",
    summary:
      "Servidor MCP em Kotlin construído sobre o jadx-core que expõe cerca de 26 ferramentas via stdio, para um LLM carregar um APK e ler classes, smali, referências, manifesto e recursos sem abrir a interface do JADX.",
    categorySlug: "android",
    sourceType: "GitHub",
    authorName: "1013503897",
    url: "https://github.com/1013503897/jadx-headless-mcp",
    language: "Kotlin",
    metrics: [
      { label: "Ferramentas MCP", value: "cerca de 26" },
      { label: "Transporte", value: "MCP via stdio" },
    ],
  },
  {
    slug: "dexsql-consultas-sql-em-apk",
    name: "DexSQL: consultas SQL em APK/DEX para agentes",
    summary:
      "Permite que agentes consultem classes, métodos, strings e referências de chamada em APKs e DEX com SQL, por servidor MCP ou CLI. Os benchmarks refazem a análise do Douyin 40.7.0.",
    categorySlug: "android",
    sourceType: "GitHub",
    authorName: "LSPosed",
    url: "https://github.com/LSPosed/dexsql-release",
    metrics: [
      { label: "Interface", value: "servidor MCP e CLI" },
      { label: "Benchmark", value: "Douyin 40.7.0 (343 MiB)" },
    ],
  },
  {
    slug: "acode-reconstruido-do-apk",
    name: "Acode: projeto Android reconstruído a partir do APK",
    summary:
      "Árvore de código, bundle Cordova, plugins nativos e scripts do APK do Acode (F-Droid) reconstruídos, com relatório de análise do REA e pacote de evidências. Pode ser compilado em um APK assinado.",
    categorySlug: "android",
    sourceType: "GitHub",
    authorName: "tnq54",
    url: "https://github.com/tnq54/acode-reconstructed",
    metrics: [
      { label: "Alvo", value: "com.foxdebug.acode v1.13.2" },
      { label: "Classes", value: "129 classes Java" },
    ],
  },

  // ── Apple ───────────────────────────────────────────────────────────
  {
    slug: "glide-gravador-de-tela-em-rust",
    name: "Glide: gravador de tela em Rust inspirado no Screen Studio",
    summary:
      "Gravador de tela nativo para macOS com zoom automático, redesenho do cursor e exportação por GPU. O comportamento foi estudado a partir do Screen Studio com REA e Claude Code.",
    categorySlug: "apple-apps",
    sourceType: "GitHub",
    authorName: "michaelshimeles",
    url: "https://github.com/michaelshimeles/glide",
    language: "Rust",
    metrics: [{ label: "Alvo", value: "Screen Studio (macOS)" }],
  },
  {
    slug: "paper-rs-canvas-infinito",
    name: "paper-rs: canvas infinito em Rust",
    summary:
      "App de design com canvas infinito escrito em Rust, em sala limpa, a partir do comportamento observado no app Paper para desktop. Não reutiliza código nem identidade visual do original.",
    categorySlug: "apple-apps",
    sourceType: "GitHub",
    authorName: "Michael Shimeles",
    authorHandle: "@michaelshimeles",
    url: "https://github.com/michaelshimeles/paper-rs",
    language: "Rust",
  },
  {
    slug: "rec-rs-gravador-macos",
    name: "rec-rs: gravador de tela macOS em Rust",
    summary:
      "Gravador de tela para macOS, em sala limpa e em Rust, modelado a partir da arquitetura do OBS. Um exemplo de como descrever o comportamento antes de reescrever.",
    categorySlug: "apple-apps",
    sourceType: "GitHub",
    authorName: "Michael Shimeles",
    authorHandle: "@michaelshimeles",
    url: "https://github.com/michaelshimeles/rec-rs",
    language: "Rust",
  },
  {
    slug: "wispr-flow-ditado-local",
    name: "Flow: ditado por voz local inspirado no Wispr Flow",
    summary:
      "O autor usou REA para estudar como o Wispr Flow funciona, depois criou o Flow, um app macOS local de ditado inspirado no modelo de interação, e comparou a transcrição lado a lado em uma demonstração.",
    categorySlug: "apple-apps",
    sourceType: "Artigo",
    authorName: "Priyanshu Jaiswal",
    url: "https://lnkd.in/p/dAw53aB4",
    metrics: [
      { label: "Resultado", value: "Flow, ditado local para macOS" },
      { label: "Comparação", value: "Wispr Flow acertou mais pontuação" },
    ],
  },
  {
    slug: "ledger-reborn-contabilidade-desktop",
    name: "Ledger Reborn: contabilidade desktop inspirada no QuickBooks",
    summary:
      "App de contabilidade desktop em Python com banco SQLite local, construído de forma independente após investigar o QuickBooks Desktop for Mac com REA. Tem builds de prévia para macOS e Windows e testes públicos.",
    categorySlug: "apple-apps",
    sourceType: "GitHub",
    authorName: "lxistired",
    url: "https://github.com/lxistired/ledger-reborn",
    language: "Python",
    metrics: [
      { label: "Plataformas", value: "macOS e Windows" },
      { label: "Versão", value: "2026.10.12-preview.1" },
    ],
    pick: true,
  },

  // ── Electron ────────────────────────────────────────────────────────
  {
    slug: "open-claude-ui-componentes-reconstruidos",
    name: "Open Claude UI: interface do Claude Desktop reconstruída",
    summary:
      "O app empacotado do Claude Desktop foi analisado com REA, com extração de AST, desobfuscação e desempacotamento ASAR. Os tokens de design e a física das animações viraram 30 módulos React documentados em um manual de mais de 3.000 linhas.",
    categorySlug: "electron",
    sourceType: "GitHub",
    authorName: "Caho1",
    url: "https://github.com/Caho1/open-claude-ui",
    metrics: [
      { label: "Saída", value: "30 módulos React, 242 tokens" },
      { label: "Ferramenta", value: "REA v6.8.0" },
    ],
    pick: true,
  },
  {
    slug: "rea-groundtruth-comparacao-de-relatorios",
    name: "rea-groundtruth: o que o REA acerta e onde erra",
    summary:
      "Compara relatórios do REA com código conhecido e documenta pontos cegos reproduzíveis, como processos principais de Electron empacotados com webpack.",
    categorySlug: "electron",
    sourceType: "Investigação",
    authorName: "UnknownHacker1",
    authorHandle: "@UnknownHacker1",
    url: "https://github.com/UnknownHacker1/rea-groundtruth",
  },
  {
    slug: "quixidesk-claude-desktop-em-rust",
    name: "QuixiDesk: rebuild nativo em Rust do Claude Desktop",
    summary:
      "Mais de 1.400 canais IPC, protocolos auxiliares do macOS e handlers app:// de um app Electron foram mapeados com REA e reconstruídos como um workspace Rust nativo de 10 crates.",
    categorySlug: "electron",
    sourceType: "GitHub",
    authorName: "QuixiAI",
    url: "https://github.com/QuixiAI/QuixiDesk",
    metrics: [
      { label: "Canais IPC", value: "1.400+" },
      { label: "Saída", value: "10 crates Rust" },
    ],
    pick: true,
  },

  // ── Web ─────────────────────────────────────────────────────────────
  {
    slug: "terminal-rs-terminal-de-mercado-em-rust",
    name: "terminal-rs: terminal de mercado com UX de gráficos estudada",
    summary:
      "Terminal de negociação em Rust com gráficos por GPU. A experiência de gráficos veio de capturas passivas do modo site do REA na página pública de gráficos do TradingView, documentadas em docs/analysis.",
    categorySlug: "web",
    sourceType: "GitHub",
    authorName: "michaelshimeles",
    url: "https://github.com/michaelshimeles/terminal-rs",
    language: "Rust",
    metrics: [
      { label: "Modo", value: "REA website, captura passiva" },
      { label: "Alvo", value: "página pública do TradingView" },
    ],
  },

  // ── Jogos ───────────────────────────────────────────────────────────
  {
    slug: "mechwarrior-3-reescrito-em-cpp",
    name: "MechWarrior 3: Mech3.exe reescrito em C++",
    summary:
      "Rebuild feito por fã do MechWarrior 3 (1999). O Mech3.exe do patch 1.2 foi desmontado e reescrito função por função em C++, com a maior parte verificada contra o original rodando em emulador.",
    categorySlug: "games",
    sourceType: "GitHub",
    authorName: "telltaleatheist",
    url: "https://github.com/telltaleatheist/mw3-re",
    language: "C++",
    metrics: [
      { label: "Alvo", value: "Mech3.exe (patch 1.2)" },
      { label: "Verificação", value: "comparação com o original" },
    ],
  },
  {
    slug: "dx-ball-reconstrucao-byte-exata",
    name: "DX-Ball 1.07: reconstrução verificada contra o x86 original",
    summary:
      "Reconstrução função por função do executável do DX-Ball 1.07 (Windows, 1996) em C/C++ legível. Codex usou REA e Ghidra, e as funções reconstruídas foram comparadas byte a byte com o original usando o Visual C++ 4.0.",
    categorySlug: "games",
    sourceType: "GitHub",
    authorName: "N0zoM1z0",
    url: "https://github.com/N0zoM1z0/dx-ball",
    metrics: [
      { label: "Agente", value: "Codex" },
      { label: "REA / Ghidra", value: "6.5.0 / 12.1.4" },
    ],
    pick: true,
  },
  {
    slug: "desktop-games-nostalgia",
    name: "Desktop Games Nostalgia: brinquedo de quebrar a tela",
    summary:
      "Port para macOS e navegador de um brinquedo de desktop do ano 2000; o REA com Ghidra recuperou detalhes de codec, temporizador e coordenadas.",
    categorySlug: "games",
    sourceType: "GitHub",
    authorName: "ucodia",
    authorHandle: "@ucodia",
    url: "https://github.com/ucodia/desktop-games-nostalgia",
  },
  {
    slug: "snowball-war-ski-or-die",
    name: "Snowball War: minigame do Ski or Die em Rust",
    summary:
      "Reconstrução em Rust/SDL2 de um minigame de DOS a partir de uma especificação apoiada em evidências. O projeto não distribui nenhum recurso original do jogo.",
    categorySlug: "games",
    sourceType: "GitHub",
    authorName: "tuunanet",
    authorHandle: "@tuunanet",
    url: "https://github.com/tuunanet/rea-ski-or-die-reconstruction",
    language: "Rust/SDL2",
  },
  {
    slug: "open-scrantic-johnny-castaway",
    name: "Open Scrantic: protetor de tela Johnny Castaway em Rust",
    summary:
      "Reimplementação em Rust do protetor de tela de 1992. Você usa os seus próprios arquivos de dados originais.",
    categorySlug: "games",
    sourceType: "GitHub",
    authorName: "Glauber Lima",
    authorHandle: "@glauberlima",
    url: "https://github.com/glauberlima/open-scrantic",
    language: "Rust",
  },
  {
    slug: "console-skill-ps2-para-pc",
    name: "Console skill: 11 skills para levar seus jogos de PS2 ao PC",
    summary:
      "Pacote de skills para Claude que orienta a engenharia reversa de jogos de PlayStation 2 com Ghidra e PS2Recomp, e depois reconstrói renderização, gráficos, som e controles, com espaço para mods — sempre a partir de um disco que você possui.",
    categorySlug: "games",
    sourceType: "GitHub",
    authorName: "Jakeschincariol",
    url: "https://github.com/Jakeschincariol/console-skill",
    metrics: [
      { label: "Skills", value: "11" },
      { label: "Stack", value: "PS2Recomp, Ghidra, GhydraMCP" },
    ],
  },
  {
    slug: "decomp-wtf-descompilacao-comparavel",
    name: "decomp.wtf: C equivalente para jogos que você possui",
    summary:
      "Ferramenta local baseada em MCP que entrega o jogo ao agente de IA uma função por vez, compila cada tentativa com o compilador original e compara byte a byte. Arquivada na v0.10.6.",
    categorySlug: "games",
    sourceType: "GitHub",
    authorName: "i12bp8",
    url: "https://github.com/i12bp8/decomp.wtf",
    metrics: [
      { label: "Estrelas", value: "534" },
      { label: "Plataformas", value: "N64, PS1/PS2, GameCube, Wii, GBA" },
    ],
  },
  {
    slug: "bonkheads-remake-nativo-mac",
    name: "Bonkheads: remake nativo para Mac a partir de análise estática",
    summary:
      "A demo de 2003 foi analisada estaticamente com REA e Ghidra, com o Claude lendo o código descompilado. A física, a IA das pragas, os controles e o formato de fase viraram um remake em Swift/SpriteKit com fases em JSON.",
    categorySlug: "games",
    sourceType: "GitHub",
    authorName: "needleinahaystack3107",
    url: "https://github.com/needleinahaystack3107/bonkheads",
    metrics: [
      { label: "Alvo", value: "Bonkheads Demo v1.2.0 (2003)" },
      { label: "Saída", value: "remake Swift/SpriteKit" },
    ],
  },
  {
    slug: "reverseport-portabilidade-de-jogos",
    name: "ReversePort: MCP e CLI para portar jogos com agente",
    summary:
      "Servidor MCP, CLI e plugin para Claude Code que permitem a agentes ler builds de Godot, Unity e nativos, comparar versões, registrar provas para cada afirmação e portar jogos com checagem de paridade.",
    categorySlug: "games",
    sourceType: "GitHub",
    authorName: "laaielichter",
    url: "https://github.com/laaielichter/Reverseport",
    language: "TypeScript",
    metrics: [
      { label: "Instalação", value: "npx reverseport setup" },
      { label: "Licença", value: "MIT" },
    ],
  },
  {
    slug: "co-op-anything-mods-cooperativos",
    name: "Co-op Anything: mods cooperativos criados por agentes",
    summary:
      "Servidor MCP, playbook e skills para agentes estudarem um jogo single-player e sua engine, depois construir, testar e publicar um mod cooperativo. Lista vários mods lançados e em andamento.",
    categorySlug: "games",
    sourceType: "GitHub",
    authorName: "cranebeaker",
    url: "https://github.com/cranebeaker/coop-anything",
    language: "Python",
    metrics: [
      { label: "Estrelas", value: "1.869" },
      { label: "Agentes", value: "Claude Code, Codex, Gemini CLI" },
    ],
  },
  {
    slug: "chrome-t-rex-runner-reconstruido",
    name: "Chrome T-Rex Runner: o jogo do dinossauro reconstruído",
    summary:
      "O REA inspecionou passivamente os scripts do jogo do dinossauro do Chrome via DevTools. O Codex usou as descobertas para criar um jogo em HTML5 Canvas com a regra de velocidade verificada e testes de regressão.",
    categorySlug: "games",
    sourceType: "GitHub",
    authorName: "zhxunzh84",
    url: "https://github.com/zhxunzh84/rea-dino-reverse-engineering",
    metrics: [
      { label: "Descoberta", value: "SPEED=6, ACCELERATION=0.001, MAX=13" },
      { label: "Agente", value: "Codex + REA MCP" },
    ],
    pick: true,
  },
  {
    slug: "alpha-centauri-regras-com-hermes-agent",
    name: "Alpha Centauri: regras do jogo recuperadas com Hermes Agent",
    summary:
      "Hermes Agent com plugin do REA analisou estática e dinamicamente o terran.exe do Sid Meier's Alpha Centauri no Wine e no gdb, recuperando fórmulas de produção, economia e crescimento, um registro de endereços e logs de evidência.",
    categorySlug: "games",
    sourceType: "GitHub",
    authorName: "wronglebowsk",
    url: "https://github.com/wronglebowsk/smac-re",
    metrics: [
      { label: "Alvo", value: "terran.exe (PE 32 bits)" },
      { label: "Contexto", value: "262.144 tokens" },
    ],
  },
  {
    slug: "bully-reconstrucao-em-unreal",
    name: "Bully: Scholarship Edition reconstruído em Unreal",
    summary:
      "Análise assistida por IA do executável, dos scripts Lua e dos formatos de recurso do Bully, alimentando um protótipo novo em Unreal Engine. O conteúdo do jogo não é incluso: quem possui usa a própria cópia.",
    categorySlug: "games",
    sourceType: "GitHub",
    authorName: "HunterStile",
    url: "https://github.com/HunterStile/Rea_Bully",
    metrics: [
      { label: "Engine", value: "Unreal Engine 5.8" },
      { label: "Testes", value: "214 testes Python aprovados" },
    ],
  },

  // ── Firmware ────────────────────────────────────────────────────────
  {
    slug: "saab-trionic-5-referencia-de-firmware",
    name: "Saab Trionic 5: referência de firmware da ECU",
    summary:
      "Referência de engenharia reversa da ECU Saab Trionic 5 (m68k, imagem de 256 KiB): guias por subsistema, 361 símbolos documentados, 350 funções descompiladas com Ghidra, desmontagem anotada e um AGENTS.md para agentes.",
    categorySlug: "firmware",
    sourceType: "GitHub",
    authorName: "jordanmcs",
    url: "https://github.com/jordanmcs",
    metrics: [
      { label: "Ferramentas", value: "REA + Ghidra (m68k)" },
      { label: "Símbolos", value: "361 documentados" },
    ],
  },

  // ── Formatos e protocolos ───────────────────────────────────────────
  {
    slug: "openremote-protocolo-android-tv",
    name: "OpenRemote: protocolo do Android TV recuperado do APK",
    summary:
      "Controle remoto independente para Google TV / Android TV (Python e app Android) construído sobre o protocolo Remote v2, recuperado do APK do Google Home com REA. Cobre descoberta mDNS, pareamento POLO, teclas, texto e voz.",
    categorySlug: "formats-protocols",
    sourceType: "GitHub",
    authorName: "cyberbuddhy",
    url: "https://github.com/cyberbuddhy/OpenRemote",
    metrics: [
      { label: "Alvo", value: "Google Home APK 4.34.22.2" },
      { label: "Protocolo", value: "Android TV Remote v2" },
    ],
  },

  // ── Recriação de funções ────────────────────────────────────────────
  {
    slug: "wispr-flow-teardown-linha-a-linha",
    name: "Wispr Flow: teardown com veredito para cada afirmação",
    summary:
      "Análise estática do caminho de fala até a colagem de texto do Wispr Flow, com cada afirmação marcada como comprovada, inferida ou oculta, mais uma pequena reconstrução local.",
    categorySlug: "feature-rebuilds",
    sourceType: "Investigação",
    authorName: "az9713",
    authorHandle: "@az9713",
    url: "https://github.com/az9713/wispr-flow-rea-teardown",
  },
  {
    slug: "codex-exec-reconstruido-em-python",
    name: "Codex CLI: modo `codex exec` reconstruído em Python",
    summary:
      "Claude Code com REA reconstruiu o modo não interativo do Codex CLI da OpenAI a partir dos arquivos instalados. O repositório traz o teste oculto, um servidor falso da API Responses, avaliadores e as notas da IA.",
    categorySlug: "feature-rebuilds",
    sourceType: "GitHub",
    authorName: "softsweb",
    url: "https://github.com/softsweb/codex-clone-hidden-test-kit",
    metrics: [
      { label: "Resultado", value: "320/325 = 98,5%" },
      { label: "Custo da IA", value: "cerca de US$ 16,80" },
    ],
  },
  {
    slug: "hexgrab-seletor-de-cores-dotnet",
    name: "hexgrab: seletor de cores em .NET 10",
    summary:
      "Estudou os binários publicados do Color Picker do PowerToys com REA, construiu uma versão independente e deu nota 8 de 9 ao REA na comparação com o código-fonte real.",
    categorySlug: "feature-rebuilds",
    sourceType: "GitHub",
    authorName: "Mukesh Murugan",
    authorHandle: "@iammukeshm",
    url: "https://github.com/iammukeshm/hexgrab",
    language: ".NET 10",
  },
  {
    slug: "mail-track-rastreador-de-email",
    name: "Mail Track: mecânica da extensão Mailsuite recuperada",
    summary:
      "A extensão Mailsuite/Mailtrack foi analisada com REA e seu pixel de rastreamento, redirecionamento de links, estados de check e painel WebSocket foram reconstruídos em Node.js e extensão Chrome.",
    categorySlug: "feature-rebuilds",
    sourceType: "GitHub",
    authorName: "Naveenkr1",
    url: "https://github.com/Naveenkr1/MailTrack",
    metrics: [
      { label: "Alvo", value: "mailsuite.crx v12.99.1" },
      { label: "Saída", value: "servidor Node.js + extensão" },
    ],
  },
  {
    slug: "ananasar-modbus-tcp-em-rust",
    name: "Ananasar: ferramenta Modbus/TCP portada para Rust",
    summary:
      "Cliente e servidor Modbus/TCP em Rust (GUI, CLI e MCP) portados da ferramenta Ananas para Windows, com testes de paridade das respostas no nível do protocolo.",
    categorySlug: "feature-rebuilds",
    sourceType: "GitHub",
    authorName: "andy778",
    url: "https://github.com/andy778/ananasar",
    language: "Rust",
  },
  {
    slug: "kachraclean-limpeza-macos",
    name: "KachraClean: limpeza de armazenamento para desenvolvedores",
    summary:
      "Limpador de armazenamento open source para macOS, com um estudo de caso em que REA e um agente observaram metadados de bundle, rastros no sistema de arquivos e telas de resultado de um limpador comercial para escrever especificações.",
    categorySlug: "feature-rebuilds",
    sourceType: "GitHub",
    authorName: "nikhilrdeshpande",
    url: "https://github.com/nikhilrdeshpande/KachraClean",
    metrics: [
      { label: "Método", value: "observação de caixa-preta, sem descompilar" },
    ],
  },
  {
    slug: "jtrac-3-reconstruido",
    name: "JTrac 3: sistema de tickets reconstruído em Java 25",
    summary:
      "O último binário público do JTrac (2.3.3) foi estudado com REA MCP e o sistema foi reescrito do zero em Java 25, Spring Boot 4, React 19 e PostgreSQL 18.",
    categorySlug: "feature-rebuilds",
    sourceType: "GitHub",
    authorName: "Jerophin123",
    url: "https://github.com/Jerophin123/JTrac",
    metrics: [
      { label: "Ferramenta", value: "REA MCP" },
      { label: "Stack", value: "Java 25, Spring Boot 4, React 19" },
    ],
  },
  {
    slug: "snipclone-ferramenta-de-captura",
    name: "SnipClone: clone em sala limpa da Ferramenta de Captura",
    summary:
      "Claude Code usou o REA MCP para inspecionar os metadados WinRT e o manifesto da Ferramenta de Captura do Windows e escreveu um clone em C#/WPF com os modos de captura e o editor.",
    categorySlug: "feature-rebuilds",
    sourceType: "GitHub",
    authorName: "AndroPlus",
    url: "https://github.com/AndroPlus/snipclone",
    language: "C# / WPF",
    metrics: [{ label: "Stack", value: "C# / WPF no .NET 9" }],
  },
  {
    slug: "sketch-canvas-infinito-rust",
    name: "Sketch: reimplementação em sala limpa do Paper",
    summary:
      "App de design com canvas infinito em Rust (egui/wgpu) reconstruído a partir do comportamento observado do Paper Desktop 0.5.15, com um artigo sobre a arquitetura.",
    categorySlug: "feature-rebuilds",
    sourceType: "GitHub",
    authorName: "michaelshimeles",
    url: "https://github.com/michaelshimeles/sketch",
    language: "Rust",
  },
  {
    slug: "quire-lousa-no-navegador",
    name: "Quire: lousa de desenho no navegador inspirada no Excalidraw",
    summary:
      "Lousa estática no navegador (formas, setas, tinta, texto e notas adesivas) construída como reconstrução original depois de estudar o whiteboard público do Excalidraw com REA.",
    categorySlug: "feature-rebuilds",
    sourceType: "GitHub",
    authorName: "silatanui",
    url: "https://github.com/silatanui/quire",
  },
  {
    slug: "canvas-notes-quadro-de-notas",
    name: "Canvas Notes: quadro de notas auto-hospedado",
    summary:
      "App de notas visuais auto-hospedado. As funções do Milanote foram catalogadas a partir das strings da interface com REA e comparadas com o que foi construído, incluindo um documento sobre como o modelo de dados foi estudado.",
    categorySlug: "feature-rebuilds",
    sourceType: "GitHub",
    authorName: "yashsuthar00",
    url: "https://github.com/yashsuthar00/CanvasNotes",
    language: "TypeScript",
  },
  {
    slug: "reacut-editor-de-video-open-source",
    name: "ReaCut: editor de vídeo inspirado em pesquisas com o CapCut",
    summary:
      "Editor de vídeo Electron/React/FFmpeg para macOS, informado por um estudo assistido por REA do comportamento de interface e dos formatos de projeto locais do Jianying/CapCut, sem copiar código ou recursos proprietários.",
    categorySlug: "feature-rebuilds",
    sourceType: "GitHub",
    authorName: "Xiangyu-CAS",
    url: "https://github.com/Xiangyu-CAS/rea-capcut",
    metrics: [
      { label: "Stack", value: "Electron, React, TypeScript, FFmpeg" },
      { label: "Versão", value: "v0.7.1 preview (macOS arm64)" },
    ],
  },

  // ── Interop ─────────────────────────────────────────────────────────
  {
    slug: "blender-agent-sdk",
    name: "Blender Agent SDK: controle do Blender por Python",
    summary:
      "SDK Python, servidor MCP e CLI que permitem a agentes de IA controlar o Blender. O projeto nasceu de uma passada de engenharia reversa com REA (provedor Ghidra) sobre o binário do Blender 5.2.2.",
    categorySlug: "interop",
    sourceType: "GitHub",
    authorName: "yazzang-homelab",
    url: "https://github.com/yazzang-homelab/blender-agent-sdk",
    metrics: [
      { label: "Alvo", value: "Blender 5.2.2" },
      { label: "Plataformas", value: "Linux, Windows, macOS" },
    ],
  },
  {
    slug: "virtual-desktop-streamer-linux",
    name: "Virtual Desktop Streamer: porte não oficial para Linux",
    summary:
      "Porte do streamer de desktop VR para Linux; o REA analisou os instaladores oficiais e recuperou o comportamento de escala da rolagem.",
    categorySlug: "interop",
    sourceType: "GitHub",
    authorName: "cudanexus",
    authorHandle: "@cudanexus",
    url: "https://github.com/cudanexus/vd-streamer-linux",
  },
  {
    slug: "redmi-g-acpi-wmi",
    name: "Redmi G 2021: protocolo ACPI WMI decodificado",
    summary:
      "O REA analisou o GamingBoxHost.exe e as tabelas ACPI SSD5/DSDT de um Redmi G 2021 Ryzen, produzindo um protocolo WMAA documentado e scripts leves em PowerShell e Python para controlar ventoinha e modo de desempenho.",
    categorySlug: "interop",
    sourceType: "GitHub",
    authorName: "ZoKa12739",
    url: "https://github.com/ZoKa12739/RedmiG-2021-Ryzen-ACPI-Reverse",
    metrics: [
      { label: "Alvo", value: "GamingBoxHost.exe + BIOS ACPI" },
      { label: "Saída", value: "scripts PowerShell e Python" },
    ],
  },
  {
    slug: "soyo-b550m-argb-linux",
    name: "SOYO B550M: controle ARGB no Linux",
    summary:
      "O autor usou REA para analisar o GamingLightControl, exclusivo do Windows, e reescreveu o controle de LED do controlador USB SONiX 0c45:7125 como CLI e GUI em Rust para Linux.",
    categorySlug: "interop",
    sourceType: "GitHub",
    authorName: "Guilherme-AVVO",
    url: "https://github.com/Guilherme-AVVO/b550m-soyo-argb",
    language: "Rust",
    metrics: [{ label: "Dispositivo", value: "SONiX USB 0c45:7125" }],
  },
  {
    slug: "sk75-tmr-driver-linux",
    name: "SK75 TMR: driver Linux a partir do driver Electron",
    summary:
      "REA e modelos de IA gratuitos foram usados para desempacotar o instalador e o JavaScript Electron do Womier Driver 3.2.15, recuperar o protocolo de feature reports via HID do teclado analógico SK75 TMR e reescrevê-lo como driver Rust para Linux.",
    categorySlug: "interop",
    sourceType: "GitHub",
    authorName: "SqrtMz",
    url: "https://github.com/SqrtMz/sk75-tmr-driver",
    language: "Rust",
    metrics: [{ label: "Alvo", value: "WOMIER Driver 3.2.15 (NSIS + Electron)" }],
  },
  {
    slug: "ru5600-rfid-linux",
    name: "RU5600: leitor RFID UHF com cliente Linux",
    summary:
      "Cliente GTK/CLI não oficial para o leitor RFID UHF INVETON RU5600. O protocolo foi recuperado das DLLs SWHidApi.dll e SWNetApi.dll e testado em um leitor real.",
    categorySlug: "interop",
    sourceType: "GitHub",
    authorName: "Jeanjo1310",
    url: "https://github.com/Jeanjo1310/RU5600-usb-app",
    metrics: [
      { label: "Ferramentas", value: "REA + Ghidra" },
      { label: "Verificação", value: "leitor RU5600 real" },
    ],
  },

  // ── Segurança ───────────────────────────────────────────────────────
  {
    slug: "papertrade-pesquisa-defensiva",
    name: "Papertrade: frontend, contratos, taxas e recompensas",
    summary:
      "Análise independente do Papertrade, um protocolo de perpétuos na HyperEVM: fluxos de frontend, bytecode dos contratos, custos de negociação, liquidações, emissão de PAPER e dividendos, com o REA como ferramenta.",
    categorySlug: "security-research",
    sourceType: "GitHub",
    authorName: "KoNit-K",
    url: "https://github.com/KoNit-K",
    metrics: [
      { label: "Alvo", value: "Papertrade (HyperEVM 999)" },
      { label: "Status", value: "prévia de pesquisa" },
    ],
  },

  // ── Fluxos de trabalho ──────────────────────────────────────────────
  {
    slug: "rea-reconstruction-companion",
    name: "REA Reconstruction Companion",
    summary:
      "Skill de agente que transforma as evidências do REA em requisitos, um roteiro e reconstruções validadas — útil para não se perder no meio de uma investigação longa.",
    categorySlug: "agent-workflows",
    sourceType: "GitHub",
    authorName: "ShadowSwaps",
    authorHandle: "@ShadowSwaps",
    url: "https://github.com/ShadowSwaps/REA-Reconstruction-Companion",
  },
  {
    slug: "harness-orquestrador-claude-code",
    name: "Harness: orquestrador e especialista Claude Code isolado",
    summary:
      "App desktop e interface de terminal em que um orquestrador LLM planeja tarefas e um especialista Claude Code em container Docker faz a engenharia reversa usando REA e Cheat Engine via MCP.",
    categorySlug: "agent-workflows",
    sourceType: "GitHub",
    authorName: "protonspy",
    url: "https://github.com/protonspy/harness-for-rea",
    metrics: [
      { label: "Isolamento", value: "Docker" },
      { label: "Plataforma", value: "Windows, macOS" },
    ],
    pick: true,
  },
  {
    slug: "reagraph-memoria-em-grafo",
    name: "REAgraph: memória persistente e diff estrutural",
    summary:
      "Ferramenta Python que guarda os resultados do REA em um grafo persistente, compara duas builds pela estrutura (não pelo offset dos bytes) e atesta artefatos entregues contra os grafos de origem.",
    categorySlug: "agent-workflows",
    sourceType: "GitHub",
    authorName: "Graphify-Labs",
    url: "https://github.com/Graphify-Labs/REAgraph",
    language: "Python",
    metrics: [
      { label: "Demo de diff", value: "1 mudou contra 59 de 56 nós" },
      { label: "Estrelas", value: "11" },
    ],
  },
  {
    slug: "tocode-binarios-como-projetos",
    name: "ToCode: exportar binários como projetos legíveis",
    summary:
      "Ferramenta Python open source que usa IDA, radare2, angr ou Binary Ninja para transformar binários, APKs e assemblies .NET em árvores de projeto com AGENTS.md e metadados para agentes de código.",
    categorySlug: "agent-workflows",
    sourceType: "GitHub",
    authorName: "buzzer-re",
    url: "https://github.com/buzzer-re/ToCode",
    language: "Python",
    metrics: [{ label: "Estrelas", value: "42" }],
  },
  {
    slug: "ghidra-rpc-skill",
    name: "ghidra-rpc: skill de Ghidra para agentes LLM",
    summary:
      "CLI e daemon persistente do Ghidra que permite a agentes descompilar, rastrear grafos de chamada, anotar, recuperar tipos, aplicar patches e comparar binários, devolvendo JSON estruturado.",
    categorySlug: "agent-workflows",
    sourceType: "GitHub",
    authorName: "cellebrite-labs",
    url: "https://github.com/cellebrite-labs/ghidra-rpc",
    language: "Python",
    metrics: [
      { label: "Agentes", value: "pi, Claude Code, Cursor" },
      { label: "Estrelas", value: "389" },
    ],
  },
  {
    slug: "reverify-verificacao-de-afirmacoes",
    name: "Reverify: verificar cada afirmação da IA contra o binário",
    summary:
      "Servidor MCP e CLI em Python em que o LLM propõe afirmações sobre binários e ferramentas determinísticas (desmontagem, emulação, busca de padrões) devolvem VERIFICADO ou REFUTADO com evidência. Também inclui renovação de sessão para agentes.",
    categorySlug: "agent-workflows",
    sourceType: "GitHub",
    authorName: "2akouwu",
    url: "https://github.com/2akouwu/reverify",
    metrics: [
      { label: "Benchmark", value: "71 arquivos reais do Windows" },
      { label: "Resposta errada aceita", value: "0 de 71 afirmações" },
    ],
    pick: true,
  },
  {
    slug: "rea-lab-estudo-de-eficacia",
    name: "rea-lab: o REA realmente ajuda?",
    summary:
      "Cinco estudos pré-registrados sobre se o REA ajuda o Claude Code no Windows em crackmes; o resultado não mostrou ganho mensurável, com cerca do dobro de tempo e custo.",
    categorySlug: "agent-workflows",
    sourceType: "Investigação",
    authorName: "Pablo Díaz Jorge",
    authorHandle: "@pablodiazjorge",
    url: "https://github.com/pablodiazjorge/rea-lab",
  },

  // ── Integrações ─────────────────────────────────────────────────────
  {
    slug: "eleven-app-de-engenharia-reversa",
    name: "Eleven: app de engenharia reversa com agente",
    summary:
      "App desktop em que qualquer agente ACP (Claude, Codex, Gemini, Cursor e outros) lê, renomeia, anota e propõe patches para binários Mach-O/ELF/PE, APKs e kernels de GPU, usando Ghidra via REA, Rizin e jadx.",
    categorySlug: "integrations",
    sourceType: "GitHub",
    authorName: "Zfinix",
    url: "https://github.com/Zfinix/eleven",
    metrics: [
      { label: "Estrelas", value: "848" },
      { label: "Plataformas", value: "macOS, Windows, Linux" },
    ],
  },
  {
    slug: "computer-skill-reverse-engineer",
    name: "Computer: REA como skill /reverse-engineer",
    summary:
      "Anúncio de que o REA virou uma skill dentro do Computer, capaz de inspecionar como um app funciona sem o código-fonte e então construir uma versão que funciona.",
    categorySlug: "integrations",
    sourceType: "Publicação no X",
    authorName: "Computer",
    authorHandle: "@AskPerplexity",
    url: "https://x.com/AskPerplexity/status/2111120664543596957",
    metrics: [{ label: "Skill", value: "/reverse-engineer" }],
  },
  {
    slug: "reafuse-fusao-de-projetos",
    name: "ReaFuse: fundir dois projetos em um novo",
    summary:
      "Analisa dois projetos com REA, propõe ideias fundidas e então constrói e testa um projeto novo com verificação de cópia.",
    categorySlug: "integrations",
    sourceType: "GitHub",
    authorName: "sickpyramid",
    authorHandle: "@sickpyramid",
    url: "https://github.com/sickpyramid/ReaFuse",
  },
  {
    slug: "rea-mcp-plugin-lm-studio",
    name: "rea-mcp: plugin para o LM Studio",
    summary:
      "Plugin que leva as ferramentas do REA ao LM Studio, permitindo investigações locais com modelos rodando na sua máquina.",
    categorySlug: "integrations",
    sourceType: "GitHub",
    authorName: "Nowng",
    url: "https://github.com/Nowng/rea-mcp",
  },
  {
    slug: "rea-agent-docker",
    name: "rea-agent-docker: REA em contêineres",
    summary:
      "Imagens Docker do REA, uma por desmontador (Ghidra, Hopper, IDA), com um harness de verificação para checar a instalação.",
    categorySlug: "integrations",
    sourceType: "GitHub",
    authorName: "alexmi256",
    authorHandle: "@alexmi256",
    url: "https://github.com/alexmi256/rea-agent-docker",
  },
  {
    slug: "rea-safe-agent",
    name: "REA Safe Agent: análise contida",
    summary:
      "Skill que roda REA, Ghidra e JADX com Claude Code ou Codex dentro de contêineres Docker restritos. Sem rede, compartilha apenas cópias aprovadas por hash e inclui checagens de fronteira repetíveis.",
    categorySlug: "integrations",
    sourceType: "GitHub",
    authorName: "dagoSte",
    url: "https://github.com/dagoSte/rea-safe-agents",
    metrics: [
      { label: "Sandbox", value: "2 contêineres, sem rede" },
      { label: "Ferramentas MCP", value: "27 na lista de permissão" },
    ],
  },
  {
    slug: "era-bancada-de-analise",
    name: "ERA: bancada de análise sobre o REA",
    summary:
      "Agente e Studio open source para desktop/navegador construído sobre o REA. Encaminha alvos para os fluxos do REA, registra execuções, normaliza evidências em relatórios e apoia revisão por múltiplos agentes em cópias isoladas.",
    categorySlug: "integrations",
    sourceType: "GitHub",
    authorName: "dav1dngy",
    url: "https://github.com/dav1dngy/era-agent",
    metrics: [
      { label: "Versão", value: "v0.2.0 (REA 6.4.0)" },
      { label: "Plataforma validada", value: "macOS arm64" },
    ],
  },
  {
    slug: "superghidra-daemon-mcp",
    name: "SuperGhidra: daemon Ghidra quente + MCP",
    summary:
      "Kit Python que mantém uma instância Ghidra somente leitura pronta para scripts rápidos, recupera RTTI do MSVC e classes MFC, e expõe o Ghidra a agentes por um servidor MCP com limites.",
    categorySlug: "integrations",
    sourceType: "GitHub",
    authorName: "yuatemycat",
    url: "https://github.com/yuatemycat/SuperGhidra",
    language: "Python",
    metrics: [{ label: "Licença", value: "AGPL-3.0-or-later" }],
  },
  {
    slug: "decomp-anything-bancada",
    name: "decomp.anything: bancada com ponte REA",
    summary:
      "Fork do decomp.wtf em que agentes escrevem C/C++ para bater byte a byte com binários PE do Windows e ELF do Linux, e abrem outros alvos como projetos do REA com um console RE.",
    categorySlug: "integrations",
    sourceType: "GitHub",
    authorName: "giveen",
    url: "https://github.com/giveen/decomp.anything",
    language: "Python",
    metrics: [{ label: "Estrelas", value: "80" }],
  },

  // ── Aprendizado ─────────────────────────────────────────────────────
  {
    slug: "rea-casebook",
    name: "rea-casebook: evidências sempre à vista",
    summary:
      "Mod do Claude Code que mantém os registros de evidência do REA em um painel ao vivo, obrigando cada descoberta a citar um evidence_id real.",
    categorySlug: "learning",
    sourceType: "GitHub",
    authorName: "Pablo Díaz Jorge",
    authorHandle: "@pablodiazjorge",
    url: "https://github.com/pablodiazjorge/rea-casebook",
  },
  {
    slug: "rea-playbook",
    name: "rea-playbook: laboratório prático",
    summary:
      "Laboratório hands-on com um alvo Electron mínimo, um extrator de evidências para relatório e um ciclo de recriação — bom primeiro exercício depois da instalação.",
    categorySlug: "learning",
    sourceType: "Guia",
    authorName: "jinshi666888",
    authorHandle: "@jinshi666888",
    url: "https://github.com/jinshi666888/rea-playbook",
  },
];

export const buildSeed: SeedBuild[] = rawBuilds.map((build, index) => ({
  ...build,
  position: index + 1,
}));

export const promptSeed: SeedPrompt[] = [
  {
    slug: "primeiro-olhar",
    title: "Primeiro olhar sobre um app desconhecido",
    category: "Primeiros passos",
    level: "Iniciante",
    goal: "Um mapa curto do programa, com os pontos de entrada e as 3 funções que valem investigar primeiro.",
    template:
      "Use o REA para me dar um mapa de {{programa}}: quais são as partes principais, os pontos de entrada e as três funcionalidades que valem investigar primeiro. Seja curto e aponte a evidência de cada afirmação.",
    tip: "Comece largo e raso. O mapa serve para escolher a próxima pergunta, não para explicar tudo.",
    position: 1,
  },
  {
    slug: "explicar-uma-funcao",
    title: "Explicar uma funcionalidade",
    category: "Qualquer programa",
    level: "Iniciante",
    goal: "Um passo a passo do que acontece, com o código ou a evidência de execução de cada etapa.",
    template:
      "Use o REA para inspecionar {{programa}}. Explique como {{funcionalidade}} funciona, passo a passo, e mostre o código ou a evidência de execução por trás de cada etapa. Liste tudo o que você não conseguiu confirmar.",
    tip: "Uma funcionalidade por pedido. Pedidos amplos recebem respostas superficiais.",
    position: 2,
  },
  {
    slug: "recuperar-regra-e-reconstruir",
    title: "Recuperar uma regra e reconstruir",
    category: "Qualquer programa",
    level: "Iniciante",
    goal: "A regra escrita em português claro, uma versão mínima executável e uma entrada que prove a igualdade.",
    template:
      "Use o REA para encontrar a regra que controla {{comportamento}} em {{programa}}. Escreva a regra em palavras simples, depois construa uma versão mínima e independente que eu consiga rodar, e me dê uma entrada que prove que ela corresponde ao original.",
    tip: "A prova é o que separa engenharia reversa de adivinhação. Sempre peça uma entrada de teste.",
    position: 3,
  },
  {
    slug: "reconstrucao-sala-limpa",
    title: "Reconstrução em sala limpa de uma função",
    category: "Qualquer programa",
    level: "Intermediário",
    goal: "Uma especificação curta do comportamento e uma versão própria, sem copiar código.",
    template:
      "Use o REA para estudar como {{funcionalidade}} funciona em {{programa}}. Escreva uma especificação curta do comportamento e depois construa minha própria versão em {{linguagem}} a partir dessa especificação, sem copiar nenhum código. Teste contra três entradas do original.",
    tip: "Sala limpa significa extrair comportamento, não código, marca ou recurso proprietário.",
    position: 4,
  },
  {
    slug: "comparar-duas-versoes",
    title: "Comparar duas versões",
    category: "Qualquer programa",
    level: "Intermediário",
    goal: "O que mudou de comportamento entre versões e qual trecho de código explica a mudança.",
    template:
      "Use o REA para comparar {{versao_a}} e {{versao_b}} de {{programa}}. Foque em {{foco}}. Mostre o que mudou no comportamento e aponte as diferenças de código que explicam isso.",
    tip: "Separar mudança de build de mudança de comportamento evita sustos.",
    position: 5,
  },
  {
    slug: "botao-ate-o-efeito",
    title: "Seguir um botão até o efeito",
    category: "Apps desktop",
    level: "Iniciante",
    goal: "Todo o caminho entre o clique e o arquivo, a requisição ou a tela final.",
    template:
      "Use o REA em {{programa}}. Comece no botão {{botao}} e siga o que acontece até o resultado ser gravado, enviado ou exibido. Nomeie cada módulo ou função do caminho e o que cada um faz.",
    tip: "Ótimo primeiro exercício: você vê o programa virar um fluxo compreensível.",
    position: 6,
  },
  {
    slug: "mapear-funcao-web",
    title: "Mapear uma função de um site",
    category: "Web",
    level: "Iniciante",
    goal: "As requisições, scripts e estados que participam da função, separando cliente e servidor.",
    template:
      "Use o REA para observar {{site}} enquanto eu uso {{funcionalidade}}. Liste as requisições, os scripts e as mudanças de estado envolvidas, depois resuma como a função funciona e o que roda no cliente e o que roda no servidor.",
    tip: "Use apenas sites que você pode acessar e não sobrecarregue o serviço com automações.",
    position: 7,
  },
  {
    slug: "funcao-em-apk",
    title: "Encontrar uma função dentro de um APK",
    category: "Android",
    level: "Intermediário",
    goal: "Activities, services e chamadas de rede do caminho, com o código descompilado de cada etapa.",
    template:
      "Use o REA no APK {{caminho_apk}}. Descubra como {{funcionalidade}} funciona: as activities, os services e as chamadas de rede envolvidas. Mostre o código descompilado de cada etapa e liste o que não conseguiu confirmar.",
    tip: "APKs grandes pedem uma pergunta pequena. Vá de tela em tela.",
    position: 8,
  },
  {
    slug: "documentar-api-android",
    title: "Documentar a API de um aplicativo",
    category: "Android",
    level: "Avançado",
    goal: "Endpoints, campos de requisição e resposta, autenticação e um cliente mínimo funcional.",
    template:
      "Use o REA no APK {{caminho_apk}} e no tráfego enquanto eu uso {{aplicativo}}. Documente as chamadas de API: endpoints, campos de requisição e resposta e autenticação. Depois escreva um cliente pequeno que eu consiga rodar com a minha própria conta.",
    tip: "Documentar a API do seu próprio app é interoperabilidade; acessar dados de terceiros sem permissão não é.",
    position: 9,
  },
  {
    slug: "olhar-dentro-app-mac",
    title: "Olhar dentro de um app do Mac",
    category: "Apple",
    level: "Intermediário",
    goal: "Classes Swift/Objective-C, frameworks e arquivos envolvidos, com ponteiro para o código.",
    template:
      "Use o REA em {{app}}.app no macOS. Descubra como {{funcionalidade}} está implementada: as classes Swift ou Objective-C, os frameworks chamados e os arquivos gravados. Aponte o código de cada etapa.",
    tip: "Apps assinados e sandbox exigem cuidado extra. Nunca contorne proteções sem autorização.",
    position: 10,
  },
  {
    slug: "comando-em-binario",
    title: "Seguir um comando através de um binário",
    category: "Binários nativos",
    level: "Intermediário",
    goal: "Funções chamadas, arquivos e chamadas de sistema tocadas, e como a saída é produzida.",
    template:
      "Use o REA no binário {{binario}}. Explique o que acontece quando eu rodo com {{argumentos}}: as funções chamadas, os arquivos e chamadas de sistema tocadas e como a saída é produzida. Use código descompilado como evidência.",
    tip: "Peça os endereços. Eles permitem verificar cada afirmação depois.",
    position: 11,
  },
  {
    slug: "mecanica-de-jogo",
    title: "Descobrir a mecânica de um jogo",
    category: "Jogos",
    level: "Iniciante",
    goal: "A fórmula em palavras simples e um pequeno simulador que reproduza um exemplo real.",
    template:
      "Use o REA na minha cópia single-player de {{jogo}}. Descubra como {{mecanica}} é calculada, escreva a fórmula em palavras simples e construa um simulador pequeno que reproduza um exemplo.",
    tip: "Use a sua própria cópia e mantenha o estudo offline, sem tocar em partidas de outras pessoas.",
    position: 12,
  },
  {
    slug: "entender-formato-arquivo",
    title: "Entender um formato de arquivo",
    category: "Formatos e protocolos",
    level: "Intermediário",
    goal: "A estrutura campo por campo, onde cada campo é lido e um leitor que imprima um arquivo de exemplo.",
    template:
      "Use o REA em {{programa}} para descobrir como ele lê e grava {{formato}}. Descreva a estrutura campo por campo, mostre onde cada campo é interpretado e escreva um leitor pequeno que imprima um arquivo de exemplo.",
    tip: "Um arquivo pequeno e conhecido vale mais que cem amostras desconhecidas.",
    position: 13,
  },
  {
    slug: "decodificar-protocolo",
    title: "Decodificar o protocolo de um aparelho",
    category: "Formatos e protocolos",
    level: "Avançado",
    goal: "Formato das mensagens, tipos e ordem, com um parser que leia uma captura.",
    template:
      "Use o REA para observar {{aparelho}} conversando com {{programa}}. Decodifique o formato das mensagens: campos, tipos e ordem. Escreva um parser que imprima uma mensagem capturada e liste os campos que você não conseguiu identificar.",
    tip: "Anote sempre o que ficou desconhecido: isso define a próxima coleta.",
    position: 14,
  },
  {
    slug: "revisar-dados",
    title: "Revisar como meus dados são tratados",
    category: "Revisão defensiva",
    level: "Intermediário",
    goal: "Caminhos de armazenamento e envio, situação de criptografia e riscos concretos com evidência.",
    template:
      "Eu tenho autorização para analisar {{programa}}. Use o REA para descobrir onde ele armazena ou envia {{tipo_de_dado}}. Mostre os caminhos de código, diga se os dados são criptografados em repouso e em trânsito e liste riscos concretos com evidência.",
    tip: "Ferramenta certa, alvo autorizado. Esse é o limite da pesquisa defensiva.",
    position: 15,
  },
  {
    slug: "retomar-investigacao",
    title: "Retomar de onde parou",
    category: "Primeiros passos",
    level: "Iniciante",
    goal: "Uma lista do que ainda não foi demonstrado e as próximas análises priorizadas.",
    template:
      "Revise as evidências e as notas desta investigação. Use audit_residual_unknowns, se estiver disponível, para listar o que ainda não foi demonstrado. Priorize as próximas análises pelo que reduz mais incerteza. Atualize um arquivo INVESTIGATION.md com achados, evidências, hipóteses descartadas e próximos passos.",
    tip: "Investigações longas morrem sem notas. Um arquivo de investigação é o seu seguro.",
    position: 16,
  },
  {
    slug: "checar-reconstrucao",
    title: "Conferir uma reconstrução contra o original",
    category: "Qualquer programa",
    level: "Intermediário",
    goal: "Casos que passam, divergências e comportamentos ainda não testados.",
    template:
      "Compare {{minha_implementacao}} com o comportamento observado de {{programa_original}}. Use verify_reconstruction, se estiver disponível. Verifique resultados, erros, limites e transições de estado. Apresente os casos que passam, as divergências e os comportamentos ainda não testados. Não considere a equivalência demonstrada só porque alguns exemplos passaram.",
    tip: "Paridade é uma afirmação forte. Peça contraexemplos, não aplausos.",
    position: 17,
  },
  {
    slug: "descobrir-porque-quebra",
    title: "Descobrir por que está quebrando",
    category: "Qualquer programa",
    level: "Avançado",
    goal: "Hipóteses ligadas às funções envolvidas e o menor experimento para distinguir cada uma.",
    template:
      "Use o REA para investigar este travamento em {{programa}}. Evidências disponíveis: {{stack_trace_logs}}. Relacione o erro com as funções envolvidas, formule hipóteses e indique qual evidência apoia cada uma. Proponha o menor experimento necessário para distinguir as hipóteses e validar a causa.",
    tip: "Liste o que você já sabe e o que já descartou. Isso evita repetir testes.",
    position: 18,
  },
  {
    slug: "traco-de-exportacao",
    title: "Rastrear uma exportação de dados",
    category: "Apps desktop",
    level: "Iniciante",
    goal: "Do clique em exportar até a gravação do arquivo, com os campos exportados.",
    template:
      "Use o REA para investigar o que acontece quando eu clico em {{botao_exportar}} em {{programa}}. Rastreie o fluxo do botão até a gravação do arquivo. Mostre onde o arquivo é criado, quais campos ele contém e quais funções provam cada etapa.",
    tip: "Comece com um programa pequeno e um arquivo de saída simples, como um CSV.",
    position: 19,
  },
  {
    slug: "mapear-electron",
    title: "Mapear um app Electron",
    category: "Apps desktop",
    level: "Intermediário",
    goal: "Processos principal e renderer, preloads, canais IPC e o caminho de uma função.",
    template:
      "Use o REA para analisar {{caminho_app_electron}}. Localize os arquivos JavaScript e eventuais arquivos app.asar. Mapeie os processos principal e renderer, os scripts de preload e os canais IPC. Depois rastreie {{funcionalidade}} da interface até a implementação, incluindo chamadas de rede e operações de arquivo. Mostre as evidências.",
    tip: "O arquivo app.asar guarda quase tudo. Peça também os canais IPC expostos.",
    position: 20,
  },
  {
    slug: "automatizar-funcao-web",
    title: "Automatizar uma função web que você já usa",
    category: "Web",
    level: "Avançado",
    goal: "Os passos exatos que a interface executa, com um script pequeno e observações de limite.",
    template:
      "Use o REA para observar {{site}} enquanto eu executo {{tarefa}}. Descreva exatamente os passos que a interface faz, incluindo as requisições e o que cada uma precisa. Depois escreva um script pequeno que execute a mesma tarefa na minha própria conta e liste os limites de uso e os cuidados necessários.",
    tip: "Automatize apenas a sua conta e respeite os termos e limites do serviço.",
    position: 21,
  },
  {
    slug: "apk-ofuscado",
    title: "Se virar em um APK ofuscado",
    category: "Android",
    level: "Avançado",
    goal: "O protetor identificado, o que está visível e o caminho mínimo para o código real.",
    template:
      "Use o REA no APK {{caminho_apk}}, que parece ofuscado ou empacotado. Identifique o protetor (impressões digitais de strings e classes, stub do carregador nas bibliotecas nativas), mapeie o que está visível estaticamente e o que só aparece em execução, e proponha os passos mínimos e seguros para chegar ao código real do dex/nativo.",
    tip: "Se você não tem autorização para analisar o app, escolha outro alvo.",
    position: 22,
  },
  {
    slug: "olhar-app-ios",
    title: "Olhar dentro de um app de iPhone",
    category: "Apple",
    level: "Avançado",
    goal: "Classes, frameworks e arquivos, com limites da análise declarados.",
    template:
      "Use o REA no binário {{app}}.ipa ou na instalação do simulador para explicar como {{funcionalidade}} funciona: classes, frameworks chamados, arquivos gravados e o que não pode ser confirmado sem executar o app. Aponte a evidência de cada etapa.",
    tip: "IPAs da App Store são criptografados. Use builds de desenvolvimento que você possui.",
    position: 23,
  },
  {
    slug: "aprofundar-funcao",
    title: "Aprofundar uma única função",
    category: "Binários nativos",
    level: "Avançado",
    goal: "Pseudocódigo, quem chama, quem é chamado, estruturas de dados e strings tocadas.",
    template:
      "Use o REA em {{binario}}. Escolha a função que trata {{operacao}} e produza: pseudocódigo descompilado, seus chamadores e chamados, as estruturas de dados que lê ou escreve e cada string/global que toca. Anote cada achado com a faixa de endereço que o comprova.",
    tip: "Funções pequenas rendem respostas verificáveis. Evite começar pela maior.",
    position: 24,
  },
  {
    slug: "triagem-binario",
    title: "Triagem de um binário sem executar",
    category: "Binários nativos",
    level: "Intermediário",
    goal: "Mapa de triagem com formato, arquitetura, imports agrupados, strings e candidatos a ponto de entrada.",
    template:
      "Use o REA em {{binario}}. Produza um mapa de triagem: formato e arquitetura, layout de seções, bibliotecas e imports agrupados por capacidade (rede, arquivos, criptografia, processos, registro/IPC), strings interessantes com seus endereços e os principais candidatos a ponto de entrada para {{funcionalidade}}. Sinalize sinais de packing, ofuscação ou achatamento de fluxo de controle.",
    tip: "Triagem é o mapa antes da viagem: não execute nada ainda.",
    position: 25,
  },
  {
    slug: "triagem-firmware",
    title: "Triagem de uma imagem de firmware",
    category: "Firmware",
    level: "Avançado",
    goal: "Formato do contêiner, partições extraídas, arquiteturas e scripts de inicialização.",
    template:
      "Use o REA para analisar {{imagem_firmware}}. Identifique o formato do contêiner, extraia as partições/sistemas de arquivos (JFFS2, SquashFS, UBI, cramfs...), mapeie cada região com arquitetura e endereço de carga, localize o kernel e o rootfs e liste entradas de boot, scripts de init e serviços. Mostre offsets, observações de entropia e a evidência de cada afirmação. Comece pela análise estática; não grave nem execute nada.",
    tip: "Firmware de aparelho seu ou autorizado. Nunca grave uma imagem sem saber como voltar.",
    position: 26,
  },
  {
    slug: "explicar-wasm",
    title: "Explicar um módulo WebAssembly",
    category: "WebAssembly",
    level: "Avançado",
    goal: "Importações, exportações e memória, com uma hipótese verificável de uso.",
    template:
      "Use o REA para analisar o módulo WebAssembly {{arquivo_wasm}} carregado por {{site}}. Liste importações, exportações, seções e memória, explique o que cada parte faz em linguagem simples e mostre como o JavaScript ao redor chama esse módulo. Aponte a evidência e marque o que ainda é hipótese.",
    tip: "Wasm legível depende de nomes e de ferramentas auxiliares como WABT.",
    position: 27,
  },
  {
    slug: "decodificar-save",
    title: "Decodificar um arquivo de save",
    category: "Jogos",
    level: "Intermediário",
    goal: "Campos identificados, um leitor simples e uma alteração segura em cópia descartável.",
    template:
      "Use o REA para analisar {{arquivo_save}} do jogo {{jogo}} que eu possuo. Descubra como os dados são organizados, campo por campo, e escreva um leitor que imprima os valores. Depois mostre uma alteração pequena e segura em uma cópia descartável do arquivo, explicando o efeito esperado.",
    tip: "Sempre em cópia. Save original guardado, jogo offline, sem tocar em serviços online.",
    position: 28,
  },
  {
    slug: "seguranca-electron",
    title: "Revisar a segurança de um app Electron",
    category: "Revisão defensiva",
    level: "Avançado",
    goal: "Canais IPC, validações e qualquer caminho do renderer até um destino privilegiado.",
    template:
      "Use o REA no app Electron {{app}}. Enumere todos os handlers ipcMain e os canais expostos via contextBridge/preload. Para cada canal: quais argumentos aceita, se chega a shell.openExternal, child_process, fs ou navegação de webview, e qual validação existe. Sinalize qualquer handler em que entrada controlada pelo renderer alcance um destino privilegiado sem checagem, com evidência de arquivo e função.",
    tip: "Só faça isso no seu app ou com autorização por escrito.",
    position: 29,
  },
  {
    slug: "driver-de-fabricante",
    title: "Transformar uma ferramenta de fabricante no seu driver",
    category: "Formatos e protocolos",
    level: "Avançado",
    goal: "O protocolo do dispositivo e um driver próprio que funcione em outro sistema.",
    template:
      "Use o REA para analisar {{ferramenta_do_fabricante}} e descobrir como ela conversa com {{dispositivo}}. Recupere o protocolo (descoberta, comandos, respostas, erros), escreva um parser e um cliente mínimo em {{linguagem}} e liste o que ficou incerto. Vou testar em um aparelho meu.",
    tip: "Interoperabilidade com hardware seu é um dos usos mais legítimos da engenharia reversa.",
    position: 30,
  },
  {
    slug: "telas-escondidas",
    title: "Encontrar telas escondidas e deep links",
    category: "Android",
    level: "Intermediário",
    goal: "As rotas internas do app, os parâmetros e como abrir cada tela diretamente.",
    template:
      "Use o REA no APK {{caminho_apk}} para listar as telas internas e os deep links que o app suporta: activities exportadas, intents, parâmetros esperados e o que cada tela faz. Mostre a evidência no manifesto e no código descompilado e me dê os comandos adb para abrir cada tela no meu aparelho.",
    tip: "Telas escondidas revelam funcionalidades não documentadas — ótimo para documentação.",
    position: 31,
  },
  {
    slug: "app-controla-aparelho",
    title: "Recuperar como um app controla um aparelho",
    category: "Android",
    level: "Avançado",
    goal: "O caminho entre o toque no app e o comando que chega ao aparelho.",
    template:
      "Use o REA no APK {{caminho_apk}} e no tráfego de rede enquanto eu uso {{funcionalidade}}. Descubra como o app envia comandos para {{aparelho}}: o transporte, o formato das mensagens, a autenticação e os estados. Escreva um cliente pequeno que reproduza um comando seguro em um aparelho meu e liste o que não ficou claro.",
    tip: "Nada de enviar comandos para aparelhos de outras pessoas. Restrinja ao seu laboratório.",
    position: 32,
  },
  {
    slug: "instalar-e-verificar",
    title: "Instalar e verificar o REA",
    category: "Primeiros passos",
    level: "Iniciante",
    goal: "O REA conectado ao seu agente, com as ferramentas listadas e testadas.",
    template:
      "Instale o REA e conecte ao meu agente usando: npx rea-agents@latest setup. Primeiro, mostre o plano de instalação e as mudanças de configuração para eu aprovar. Depois da instalação, verifique a conexão e liste as ferramentas e os fluxos de trabalho disponíveis.",
    tip: "Leia o plano antes de aprovar. A instalação altera configurações do seu agente.",
    position: 33,
  },
];

export const glossary = [
  {
    term: "Engenharia reversa",
    plain:
      "Descobrir como um software funciona olhando para o próprio software, e não para o código-fonte original. É como desmontar um brinquedo para entender o mecanismo.",
  },
  {
    term: "REA (Reverse Engineer Anything)",
    plain:
      "Kit open source que dá ao seu agente de IA ferramentas para inspecionar programas, jogos, sites, APKs e firmwares, devolvendo as evidências de cada descoberta.",
  },
  {
    term: "Agente de código",
    plain:
      "Assistente de IA que lê e escreve arquivos e executa comandos no seu projeto. Exemplos: Claude Code, Codex, Cursor, Gemini CLI.",
  },
  {
    term: "MCP",
    plain:
      "Model Context Protocol: a 'tomada' padrão que conecta o agente a ferramentas externas, como o REA.",
  },
  {
    term: "Binário",
    plain:
      "O arquivo executável que o computador realmente roda (.exe, .dll, .so, .dylib). Ele não é texto legível: é instrução de máquina.",
  },
  {
    term: "Evidência",
    plain:
      "A prova de uma afirmação: um endereço, um trecho de código, uma requisição capturada. Sem evidência, é só palpite.",
  },
  {
    term: "Descompilador",
    plain:
      "Ferramenta que tenta transformar código de máquina de volta em algo parecido com linguagem de programação (Ghidra, IDA, Hopper, Kuna).",
  },
  {
    term: "Ghidra / IDA / Hopper",
    plain:
      "Programas de análise usados por profissionais. O REA conversa com eles para obter pseudocódigo, desmontagem e referências.",
  },
  {
    term: "Desmontagem (disassembly)",
    plain:
      "A tradução do binário para as instruções do processador, uma linha por instrução. É a camada de baixo, onde tudo é visível e pouco é explicado.",
  },
  {
    term: "Pseudocódigo",
    plain:
      "O resultado 'arrumado' de um descompilador: parece C, mas pode estar incompleto. Serve para entender a intenção, não para compilar direto.",
  },
  {
    term: "APK",
    plain:
      "O pacote de instalação de um app Android. Por dentro tem o dex (código), recursos, manifesto e, às vezes, bibliotecas nativas.",
  },
  {
    term: "DEX / smali",
    plain:
      "DEX é o código compilado do Android; smali é a representação legível desse bytecode. São o mapa do app antes de qualquer ferramenta mais amigável.",
  },
  {
    term: "JADX",
    plain:
      "Descompilador de APK que gera código Java aproximado a partir do DEX. O REA pode usar o JADX por baixo dos panos.",
  },
  {
    term: "Electron / ASAR",
    plain:
      "Electron é a tecnologia de apps desktop feitos com web. ASAR é o arquivo compactado onde vive o JavaScript do app.",
  },
  {
    term: "IPC",
    plain:
      "Comunicação entre processos. Em apps Electron, os canais IPC são as portas entre a interface e o sistema operacional.",
  },
  {
    term: "Firmware",
    plain:
      "O software gravado dentro de um aparelho (roteador, ECU, teclado, drone). É pequeno, específico e costuma ser mal documentado.",
  },
  {
    term: "WebAssembly (Wasm)",
    plain:
      "Código compilado que roda no navegador. É rápido, compacto e não é JavaScript — por isso precisa de ferramentas específicas para leitura.",
  },
  {
    term: "Sala limpa (clean-room)",
    plain:
      "Método em que você descreve o comportamento e reescreve do zero, sem copiar código, imagens, marcas ou mecanismos de licença.",
  },
  {
    term: "Reconstrução verificada",
    plain:
      "Reescrever uma função e comparar o resultado com o original para provar que o comportamento bate. É o selo de qualidade do REA.",
  },
  {
    term: "Prova de paridade",
    plain:
      "Conjunto de entradas que passam na sua versão e no original. Se alguma falha, ainda não está pronto.",
  },
  {
    term: "MCP server",
    plain:
      "Programa que expõe ferramentas ao agente. O REA tem um servidor MCP; existem também plugins para LM Studio, Docker e outros hosts.",
  },
  {
    term: "Triagem",
    plain:
      "Primeira olhada organizada em um alvo: formato, arquitetura, dependências e pontos de entrada. Serve para decidir onde investir tempo.",
  },
  {
    term: "Sandbox",
    plain:
      "Ambiente isolado para analisar algo sem risco para a sua máquina ou a sua rede.",
  },
  {
    term: "Escopo autorizado",
    plain:
      "A autorização explícita para analisar um alvo: o seu próprio software, um laboratório, um CTF, um bug bounty ou um contrato.",
  },
  {
    term: "Repositório",
    plain:
      "A pasta pública de um projeto, com código, documentação e histórico. No GitHub, costuma ter o endereço github.com/dono/nome.",
  },
  {
    term: "Push",
    plain:
      "O envio de alterações de código para o repositório. A data do último push ajuda a saber se o projeto ainda recebe trabalho, mas não garante que esteja pronto para uso.",
  },
  {
    term: "Repositório arquivado",
    plain:
      "Um projeto que o dono marcou como somente leitura. Normalmente não recebe mais correções; por isso esses projetos ficaram fora da nossa curadoria ativa.",
  },
  {
    term: "Issue",
    plain:
      "Um chamado público no projeto: pode ser um erro, uma dúvida ou um pedido de recurso. Ler issues ajuda a descobrir problemas que o README não conta.",
  },
  {
    term: "Release",
    plain:
      "Uma versão empacotada e publicada pelos mantenedores. Um repositório pode ter commits novos e ainda não ter uma release estável com essas mudanças.",
  },
  {
    term: "Licença open source",
    plain:
      "O documento que diz o que você pode fazer com o código: usar, modificar, vender ou redistribuir. Se não houver licença, não presuma que copiar é permitido.",
  },
  {
    term: "Fork",
    plain:
      "Uma cópia de um repositório que passa a ter desenvolvimento próprio. Pode servir para propor melhorias ou continuar um projeto por outro caminho.",
  },
  {
    term: "Estrelas no GitHub",
    plain:
      "Uma forma de marcar interesse em um projeto. Muitas estrelas indicam popularidade, não segurança, qualidade ou compatibilidade com o seu caso.",
  },
];
