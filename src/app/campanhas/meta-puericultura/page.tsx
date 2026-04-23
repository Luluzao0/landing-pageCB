import type { Metadata } from "next";

import { LeadCaptureForm } from "@/components/lead-capture-form";

export const metadata: Metadata = {
  title: "Campanha Meta | Puericultura",
  description: "Página de campanha Meta Ads focada em consultas de puericultura.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function MetaPuericulturaCampaignPage() {
  return (
    <main className="site-background min-h-screen py-10">
      <section className="section-shell grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
        <article className="rounded-3xl bg-[var(--surface-elevated)] p-6 shadow-xl shadow-[rgba(23,57,39,0.08)] md:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-600)]">
            Campanha Meta Ads
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-[var(--ink-strong)] md:text-5xl">
            Consulta de puericultura para acompanhar cada fase do seu filho
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--ink-soft)]">
            Acompanhamento preventivo para bebês e crianças, com orientação prática para sono,
            alimentação, vacinação e desenvolvimento.
          </p>

          <div className="mt-6 grid gap-3 text-sm text-[var(--ink-soft)]">
            <div className="rounded-2xl border border-[rgba(23,57,39,0.1)] bg-white/70 p-4">
              Consultas com escuta ativa e plano personalizado para sua realidade.
            </div>
            <div className="rounded-2xl border border-[rgba(23,57,39,0.1)] bg-white/70 p-4">
              Retorno da equipe para agendamento no horário mais conveniente.
            </div>
            <div className="rounded-2xl border border-[rgba(23,57,39,0.1)] bg-white/70 p-4">
              Atendimento pediátrico humanizado em Salvador - BA.
            </div>
          </div>
        </article>

        <LeadCaptureForm
          sourceLabel="campanha-meta-puericultura"
          title="Solicite seu agendamento"
          subtitle="Preencha os dados para receber retorno da equipe."
          ctaText="Quero agendar puericultura"
          compact
        />
      </section>
    </main>
  );
}
