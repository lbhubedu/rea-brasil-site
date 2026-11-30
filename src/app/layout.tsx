import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";
import "./library.css";
import "./reader.css";

export const metadata: Metadata = {
  title: {
    default:
      "Rea Brasil LB — engenharia reversa com agentes de IA, em português",
    template: "%s · Rea Brasil LB",
  },
  description:
    "O diretório brasileiro de engenharia reversa com agentes de IA. 73 construções reais, 15 casos de uso e uma biblioteca de prompts explicada do zero — mais um gerador de prompts personalizados.",
  keywords: [
    "engenharia reversa",
    "REA",
    "agentes de IA",
    "prompts",
    "Made with REA",
    "Rea Brasil",
  ],
  authors: [{ name: "Rea Brasil LB" }],
  openGraph: {
    title: "Rea Brasil LB — engenharia reversa com agentes de IA, em português",
    description:
      "Descubra como qualquer software funciona. Guia para leigos, catálogo completo de construções e gerador de prompts com IA gratuita.",
    locale: "pt_BR",
    type: "website",
    siteName: "Rea Brasil LB",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link
          rel="preload"
          href="/fonts/space-grotesk.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <meta name="theme-color" content="#F5F5F2" />
      </head>
      <body className="min-h-dvh bg-paper font-sans text-ink antialiased">
        <a
          href="#conteudo"
          className="u-label sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:bg-cobalt focus:px-4 focus:py-3 focus:text-white"
        >
          Pular para o conteúdo
        </a>
        <SiteNav />
        <main id="conteudo" className="pt-16">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
