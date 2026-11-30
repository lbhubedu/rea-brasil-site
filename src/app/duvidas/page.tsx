import Link from "next/link";
import type { Metadata } from "next";
import { DuvidasForm } from "@/components/duvidas-form";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Tirar dúvidas",
  description:
    "Faça uma pergunta em português sobre engenharia reversa com IA, o REA e as ferramentas do diretório. Respostas por IA gratuita, sem salvar dados.",
};

export default function DuvidasPage() {
  return (
    <>
      <PageHeader
        kicker="Assistente de dúvidas · IA gratuita"
        breadcrumb={[{ href: "/duvidas", label: "Dúvidas" }]}
        title={
          <>
            Tire suas <span className="text-cobalt">dúvidas.</span>
          </>
        }
        intro={
          <p>
            Pergunte em linguagem simples sobre o REA, ferramentas de análise e como começar uma
            investigação com evidências. O que você escreve é enviado aos provedores gratuitos de IA
            e não é salvo no nosso banco.
          </p>
        }
        meta={[
          { label: "Idioma", value: "PT-BR" },
          { label: "Persistência", value: "Nenhuma" },
          { label: "Custo", value: "Gratuito" },
          { label: "Escopo", value: "Educacional" },
        ]}
      />

      <DuvidasForm />

      <section className="mx-auto max-w-[1600px] px-4 py-10 sm:px-8 sm:py-14">
        <div className="border-2 border-ink bg-white">
          <div className="border-b-2 border-ink p-6 sm:p-8">
            <p className="u-label text-cobalt">Atalhos úteis</p>
            <h2 className="u-display mt-3 text-3xl sm:text-4xl">
              Muitas respostas já estão escritas
            </h2>
            <p className="mt-3 text-sm text-ink/65">
              Comece por estes caminhos — eles não dependem de IA e são revisados editorialmente.
            </p>
          </div>
          <div className="grid divide-y divide-ink/20 md:grid-cols-3 md:divide-x md:divide-y-0">
            {[
              {
                title: "Guia para iniciantes",
                text: "Conceitos básicos de engenharia reversa explicados do zero, sem jargão.",
                href: "/comecar",
              },
              {
                title: "Guia da coleção REAP",
                text: "Como preencher roteiros, exportar os 26 pacotes e instalar no seu agente.",
                href: "/prompts/guia",
              },
              {
                title: "Comparar ferramentas",
                text: "Veja lado a lado REA, Ghidra, IDA, Binary Ninja, radare2, JADX e x64dbg.",
                href: "/ferramentas",
              },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block p-6 u-ease hover:bg-cobalt-dim/50"
              >
                <p className="font-display text-lg font-semibold text-ink">{item.title} →</p>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{item.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
