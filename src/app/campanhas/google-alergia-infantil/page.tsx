import type { Metadata } from "next";

import { LeadCaptureForm } from "@/components/lead-capture-form";

export const metadata: Metadata = {
  title: "Campanha Google | Alergia Infantil",
  description: "Página de campanha Google Ads para consulta de alergia e imunologia infantil.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function GoogleAlergiaInfantilCampaignPage() {
  return (
    <main className="site-background min-h-screen py-10">
      <section className="section-shell grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
        <article className="rounded-3xl bg-[var(--surface-elevated)] p-6 shadow-xl shadow-[rgba(23,57,39,0.08)] md:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-600)]">
            Campanha Google Ads
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-[var(--ink-strong)] md:text-5xl">
            Seu filho com crises alérgicas frequentes?
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--ink-soft)]">
            Agende avaliação em alergia e imunologia infantil para investigação correta,
            redução de crises e rotina mais segura para a família.
          </p>

          <div className="mt-6 grid gap-3 text-sm text-[var(--ink-soft)]">
            <div className="rounded-2xl border border-[rgba(23,57,39,0.1)] bg-white/70 p-4">
              Diagnóstico com abordagem baseada em evidências.
            </div>
            <div className="rounded-2xl border border-[rgba(23,57,39,0.1)] bg-white/70 p-4">
              Plano de tratamento adaptado para casa e escola.
            </div>
            <div className="rounded-2xl border border-[rgba(23,57,39,0.1)] bg-white/70 p-4">
              Atendimento pediátrico especializado em Salvador - BA.
            </div>
          </div>
        </article>

        <LeadCaptureForm
          sourceLabel="campanha-google-alergia"
          title="Peça seu retorno agora"
          subtitle="Envie os dados para receber orientação de agendamento."
          ctaText="Quero avaliação de alergia"
          compact
        />
      </section>
    </main>
  );
}
