# Rea Brasil LB — site (edição Biblioteca REAP + portal)

Portal público em português do Brasil sobre engenharia reversa com agentes de IA e REA (*Reverse Engineer Anything*).

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS 4** + Google Fonts (`Space Grotesk`, `Inter`, `IBM Plex Mono`)
- **Drizzle ORM** + **PostgreSQL** (conexão lazy otimizada para Vercel + Neon)
- **IA gratuita sem chave de API**: Kilo Gateway e Pollinations, com fallback para motor local determinístico

## Funcionalidades

- **Biblioteca REAP (`/`, `/prompts`, `/prompts/capitulo/[numero]`, `/prompts/[slug]`, `/prompts/guia`)**: 104 roteiros REAP (capítulos `00`–`22` + coringa) + prompts complementares, workbench interativo de placeholders `{{...}}`, favoritos locais e exportação de `system_prompt.md` ou `REAP-Brasil-26-skills.zip` (26 `SKILL.md` + scripts assistidos).
- **Curadoria de Repositórios (`/repositorios`, `/repositorios/[slug]`)**: 100 projetos ativos do *Awesome Reverse-Engineered* em 20 categorias com busca, filtros e paginação.
- **Catálogo de Construções (`/construcoes`, `/categorias`, `/enviar`)**: 73 construções reais em 15 casos de uso + fila de submissões no PostgreSQL.
- **Gerador de Prompts (`/gerador`, `/api/generate`)**: personalização assistida por IA gratuita (corrida Kilo + Pollinations) com fallback local e proteção para roteiros defensivos (`adapted: true`).
- **Novidades (`/novidades`, `/api/novidades-resumo`)**: releases oficiais do GitHub (REA, Ghidra, Frida) com cache diário (`revalidate = 86400`) e resumo opcional por IA (cache de 6h).
- **Assistente de Dúvidas (`/duvidas`, `/api/duvidas`)**: respostas curtas por IA gratuita contextualizadas no portal, sem persistência de dados.
- **Comparador de Ferramentas (`/ferramentas`)**: comparação lado a lado de até 3 das 11 ferramentas e pontes MCP catalogadas.
- **Guias, Glossário e SEO**: `/comecar`, `/visao-geral`, `/glossario`, `/sobre`, `robots.txt` e `sitemap.xml`.

## Variáveis de ambiente

Copie `.env.example` para `.env.local` em desenvolvimento:

| Variável | Uso |
| --- | --- |
| `DATABASE_URL` | String de conexão PostgreSQL (ex.: Neon pooled). O `next build` funciona sem ela; o banco é exigido em runtime nas rotas dinâmicas. |
| `NEXT_PUBLIC_SITE_URL` | URL pública (ex.: `https://rea-brasil-site.vercel.app`) para `robots.txt` e `sitemap.xml`. |

## Desenvolvimento e banco de dados

> **Atenção ao migrar da `main` anterior:** este schema usa `serial` e tabelas de catálogo (`categories`, `builds`, `prompts`, `repository_categories`, `repositories`) diferentes do schema anterior baseado em `uuid`. Ao testar em preview na Vercel, use um **Neon branch** separado ou um banco limpo antes de rodar `npm run db:push`.

```bash
npm ci              # instala dependências fixadas
npm run db:push     # cria as tabelas no DATABASE_URL configurado
npm run dev         # servidor local (o primeiro acesso popula o seed automaticamente)
npm run lint        # eslint
npm run typecheck   # tsc --noEmit
npm run build       # build de produção (funciona sem DATABASE_URL)
```

Testes E2E (requer servidor rodando com PostgreSQL e `@playwright/test` instalado):

```bash
npx playwright test tests/reap.spec.ts
```
