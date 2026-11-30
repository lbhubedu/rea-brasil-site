export default function Loading() {
  return (
    <div className="mx-auto max-w-[1600px] px-4 py-16 sm:px-8" role="status" aria-live="polite">
      <p className="u-label text-cobalt">Carregando · organizando o catálogo</p>
      <div className="mt-6 space-y-3" aria-hidden="true">
        <div className="h-10 w-3/4 animate-pulse bg-ink/10" />
        <div className="h-10 w-1/2 animate-pulse bg-ink/10" />
        <div className="h-10 w-2/3 animate-pulse bg-cobalt/20" />
      </div>
      <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5].map((item) => (
          <div key={item} className="border border-ink/20 p-4">
            <div className="h-3 w-1/3 animate-pulse bg-ink/10" />
            <div className="mt-4 h-5 w-4/5 animate-pulse bg-ink/10" />
            <div className="mt-3 h-3 w-full animate-pulse bg-ink/10" />
            <div className="mt-2 h-3 w-5/6 animate-pulse bg-ink/10" />
            <div className="mt-6 h-8 w-1/2 animate-pulse bg-ink/10" />
          </div>
        ))}
      </div>
      <span className="sr-only">Carregando o conteúdo do Rea Brasil LB.</span>
    </div>
  );
}
