import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-[1600px] px-4 py-16 sm:px-8 sm:py-24">
      <p className="u-label text-cobalt">Erro 404 · endereço não encontrado</p>
      <h1 className="u-display mt-5 text-6xl sm:text-8xl lg:text-9xl">
        ESTA
        <br />
        PÁGINA
        <br />
        <span className="text-cobalt">NÃO EXISTE.</span>
      </h1>
      <div className="mt-8 grid gap-6 border-t-2 border-ink pt-6 sm:grid-cols-2">
        <p className="max-w-lg text-sm leading-relaxed text-ink/70">
          O link pode ter mudado, ou a construção que você procura ainda não está no catálogo. Nada
          de beco sem saída: abaixo estão os caminhos que funcionam de verdade.
        </p>
        <div className="flex flex-wrap gap-3 sm:justify-end">
          <Link
            href="/"
            className="u-label inline-flex min-h-11 items-center bg-cobalt px-4 py-3 text-white u-ease hover:bg-ink"
          >
            Voltar ao início →
          </Link>
          <Link
            href="/construcoes"
            className="u-label inline-flex min-h-11 items-center border border-ink px-4 py-3 u-ease hover:bg-ink hover:text-paper"
          >
            Ver construções
          </Link>
          <Link
            href="/prompts"
            className="u-label inline-flex min-h-11 items-center border border-ink px-4 py-3 u-ease hover:bg-ink hover:text-paper"
          >
            Usar um prompt
          </Link>
        </div>
      </div>
    </section>
  );
}
