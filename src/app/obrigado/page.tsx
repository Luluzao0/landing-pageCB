import Link from "next/link";

export const metadata = {
  title: "Solicitacao recebida",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function ObrigadoPage({
  searchParams,
}: {
  searchParams: Promise<{ origem?: string | string[] }>;
}) {
  const params = await searchParams;
  const origemParam = Array.isArray(params.origem) ? params.origem[0] : params.origem;
  const origem = origemParam ? decodeURIComponent(origemParam) : "site";

  return (
    <main className="site-background flex min-h-screen items-center py-10">
      <section className="section-shell w-full rounded-3xl bg-[var(--surface-elevated)] p-8 text-center shadow-xl shadow-[rgba(23,57,39,0.08)] md:p-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-600)]">Lead recebido</p>
        <h1 className="mt-4 font-display text-4xl font-bold text-[var(--ink-strong)] md:text-5xl">
          Obrigado! Sua solicitação foi enviada.
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[var(--ink-soft)]">
          Nossa equipe vai retornar em breve para confirmar os detalhes do agendamento.
          Origem registrada: <strong>{origem}</strong>.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="rounded-full bg-[var(--brand-700)] px-6 py-3 text-sm font-semibold text-white"
          >
            Voltar para o site principal
          </Link>
          <Link
            href="/guias"
            className="rounded-full border border-[rgba(23,57,39,0.2)] px-6 py-3 text-sm font-semibold text-[var(--brand-700)]"
          >
            Ler guias de saúde infantil
          </Link>
        </div>
      </section>
    </main>
  );
}
