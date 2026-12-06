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
| `DATABASE_URL` | String de conexão PostgreSQL (ex.: Neon pooled). Opcional para navegação no catálogo (servido em memória); usada para salvar histórico do gerador, submissões e newsletter. |
| `NEXT_PUBLIC_SITE_URL` | URL pública (ex.: `https://rea-brasil-site.vercel.app`) para `robots.txt` e `sitemap.xml`. |

## Desenvolvimento e banco de dados

Os catálogos estáticos (104 roteiros REAP + complementares, 73 construções, 15 categorias e 100 repositórios) são servidos diretamente em memória, sem consultas ao banco por pageview. As tabelas mutáveis (`reap_generated_prompts`, `reap_submissions` e `subscribers`) são criadas automaticamente (`CREATE TABLE IF NOT EXISTS`) no primeiro acesso, preservando eventuais tabelas legadas no Neon.

```bash
npm ci              # instala dependências fixadas
npm run dev         # servidor local
npm run lint        # eslint
npm run typecheck   # tsc --noEmit
npm run build       # build de produção (funciona sem DATABASE_URL)
npm run db:push     # opcional: aplica schema via drizzle-kit
```

Testes E2E com Playwright. O `playwright.config.ts` sobe o servidor automaticamente (`npm run build && npm run start`, que funciona sem `DATABASE_URL`), então basta instalar as dependências e os navegadores:

```bash
npm ci                      # instala dependências (inclui @playwright/test)
npx playwright install      # baixa os navegadores do Playwright
npm run test                # executa tests/reap.spec.ts
```

Para apontar os testes a um servidor já em execução, defina `TEST_BASE_URL`.
