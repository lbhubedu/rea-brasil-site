import type { Metadata } from "next";
import { ToolsExplorer } from "@/components/tools-explorer";
import { PageHeader } from "@/components/ui";
import { tools } from "@/data/tools";

export const metadata: Metadata = {
  title: "Comparar ferramentas",
  description:
    "Compare 11 ferramentas e pontes MCP de engenharia reversa: REA, leanrea, GhidraMCP, ReVa, IDA Pro MCP, Binary Ninja, radare2, JADX e x64dbg.",
};

export default function FerramentasPage() {
  return (
    <>
      <PageHeader
        kicker={`Guia de ferramentas · ${tools.length} opções`}
        breadcrumb={[{ href: "/ferramentas", label: "Ferramentas" }]}
        title={
          <>
            Escolha a <span className="text-cobalt">ferramenta certa.</span>
          </>
        }
        intro={
          <p>
            Compare o que cada opção analisa, o que precisa estar instalado, quanto custa e onde
            estão os limites. A seleção é baseada nas documentações oficiais de cada projeto.
          </p>
        }
        meta={[
          { label: "Ferramentas", value: String(tools.length) },
          { label: "Comparação", value: "Até 3 juntas" },
          { label: "Foco", value: "MCP & CLI" },
          { label: "Editorial", value: "Independente" },
        ]}
      />
      <ToolsExplorer />
    </>
  );
}
