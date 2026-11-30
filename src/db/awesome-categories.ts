export const AWESOME_CUTOFF = "2026-10-10";
export const AWESOME_CHECKED_AT = "2026-11-18";
export const AWESOME_SOURCE_TOTAL = 17677;
export const AWESOME_ELIGIBLE_TOTAL = 6023;
export const AWESOME_SOURCE_URL =
  "https://github.com/alexgaoth/awesome-reverse-engineered";
export const AWESOME_DATA_URL =
  "https://raw.githubusercontent.com/alexgaoth/awesome-reverse-engineered/main/data/entries.json";

export type AwesomeCategorySeed = {
  slug: string;
  name: string;
  originalName: string;
  plain: string;
  position: number;
};

export const awesomeCategorySeed: AwesomeCategorySeed[] = [
  {
    slug: "ia-e-llms",
    name: "IA e clientes de LLM",
    originalName: "AI Tools & LLM Clients",
    plain:
      "Ferramentas para conectar agentes, modelos e serviços de IA por caminhos que nem sempre têm API pública.",
    position: 1,
  },
  {
    slug: "frontends-alternativos",
    name: "Interfaces alternativas",
    originalName: "Alternative Frontends",
    plain:
      "Outros jeitos de usar serviços conhecidos, geralmente com menos rastreamento, outra interface ou mais controle.",
    position: 2,
  },
  {
    slug: "apple",
    name: "Ecossistema Apple",
    originalName: "Apple Ecosystem",
    plain:
      "Automação, acesso a dispositivos e integrações para iPhone, iPad, Mac, iCloud e HomeKit.",
    position: 3,
  },
  {
    slug: "automotivo",
    name: "Carros e mobilidade",
    originalName: "Automotive",
    plain:
      "Leitura de dados do carro, recarga elétrica e comunicação pela rede CAN usada entre as peças do veículo.",
    position: 4,
  },
  {
    slug: "plataformas-asiaticas",
    name: "Plataformas asiáticas",
    originalName: "Chinese & Asian Platforms",
    plain:
      "Clientes e integrações para serviços populares na China e em outros países asiáticos.",
    position: 5,
  },
  {
    slug: "colecoes",
    name: "Coleções e listas",
    originalName: "Collections & Awesome Lists",
    plain:
      "Mapas curados para você encontrar ferramentas, estudos e projetos sem começar a pesquisa do zero.",
    position: 6,
  },
  {
    slug: "programas-recriados",
    name: "Programas recriados",
    originalName: "Desktop Software Reimplementations",
    plain:
      "Alternativas abertas que reproduzem o comportamento de programas conhecidos, sem depender do código original.",
    position: 7,
  },
  {
    slug: "dispositivos-iot",
    name: "Dispositivos e IoT",
    originalName: "Devices, IoT & Hardware",
    plain:
      "Controle local de aparelhos, acessórios e dispositivos inteligentes, muitas vezes sem depender da nuvem do fabricante.",
    position: 8,
  },
  {
    slug: "drivers-hardware",
    name: "Drivers e hardware",
    originalName: "Drivers & Low-level Hardware",
    plain:
      "Software que conversa diretamente com monitores, notebooks, sensores e outros componentes do computador.",
    position: 9,
  },
  {
    slug: "formatos-arquivo",
    name: "Formatos de arquivo",
    originalName: "File Formats",
    plain:
      "Leitores, conversores e inspetores para abrir arquivos mesmo quando o formato não tem documentação pública.",
    position: 10,
  },
  {
    slug: "firmware-embarcado",
    name: "Firmware e embarcados",
    originalName: "Firmware & Embedded",
    plain:
      "Sistemas alternativos e ferramentas para o software que roda dentro de roteadores e pequenos aparelhos.",
    position: 11,
  },
  {
    slug: "jogos-emuladores",
    name: "Jogos e emuladores",
    originalName: "Game Decompilations & Reimplementations",
    plain:
      "Engines recriadas e emuladores que permitem estudar ou executar jogos em plataformas diferentes. Use seus próprios arquivos.",
    position: 12,
  },
  {
    slug: "industria-automacao",
    name: "Indústria e automação",
    originalName: "Industrial & Building Automation",
    plain:
      "Integrações com controladores industriais, caldeiras, medidores e máquinas usadas em fábricas e edifícios.",
    position: 13,
  },
  {
    slug: "mensagens-social",
    name: "Mensagens e redes sociais",
    originalName: "Messaging & Social Apps",
    plain:
      "Clientes, exportadores e bibliotecas para conversar com serviços de mensagem usando a sua própria conta.",
    position: 14,
  },
  {
    slug: "apps-moveis",
    name: "Aplicativos móveis",
    originalName: "Mobile Apps",
    plain:
      "Apps alternativos para Android e iOS, com foco em privacidade, recursos locais ou uma experiência diferente.",
    position: 15,
  },
  {
    slug: "redes-protocolos",
    name: "Redes e protocolos",
    originalName: "Network & Wire Protocols",
    plain:
      "Implementações abertas das ‘conversas’ que computadores e aparelhos fazem pela rede, como RDP e AirPlay.",
    position: 16,
  },
  {
    slug: "servicos-revividos",
    name: "Serviços revividos",
    originalName: "Online Service Revivals",
    plain:
      "Projetos que devolvem utilidade a produtos cujos servidores ou serviços oficiais foram desligados.",
    position: 17,
  },
  {
    slug: "ferramentas-re",
    name: "Ferramentas de engenharia reversa",
    originalName: "RE Tooling",
    plain:
      "Descompiladores, depuradores e utilitários para abrir, observar e entender programas por dentro.",
    position: 18,
  },
  {
    slug: "clientes-terceiros",
    name: "Clientes de terceiros",
    originalName: "Third-party Clients",
    plain:
      "Aplicativos independentes para usar serviços conhecidos com outra interface ou em sistemas não suportados oficialmente.",
    position: 19,
  },
  {
    slug: "apis-nao-oficiais",
    name: "APIs e clientes não oficiais",
    originalName: "Unofficial Web/App API Clients",
    plain:
      "Bibliotecas e programas que acessam dados e recursos de serviços por interfaces não documentadas oficialmente.",
    position: 20,
  },
];
