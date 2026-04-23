import type { Metadata } from "next";

import { LeadCaptureForm } from "@/components/lead-capture-form";

export const metadata: Metadata = {
  title: "Consulta Pediatra Particular em Salvador",
  description:
    "Página de conversão para agendamento de consulta pediátrica particular com foco em retorno rápido via WhatsApp.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ConsultaPediatraPage() {
  return (
    <main className="site-background min-h-screen pb-16">
      <section className="section-shell grid gap-8 py-12 md:grid-cols-[1.05fr_0.95fr] md:py-16">
        <article className="rounded-3xl bg-[var(--surface-elevated)] p-6 shadow-xl shadow-[rgba(23,57,39,0.08)] md:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-600)]">
            Página comercial
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-[var(--ink-strong)] md:text-5xl">
            Agende consulta pediátrica com atendimento humano e retorno rápido
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[var(--ink-soft)]">
            Estrutura desenvolvida para campanhas de tráfego pago com foco em conversão de
            lead qualificado e acompanhamento por WhatsApp.
          </p>

          <ul className="mt-6 space-y-3 text-sm text-[var(--ink-soft)]">
            <li className="flex items-start gap-2">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent-gold)]" />
              <span>Mensagem direta e proposta de valor nos primeiros segundos.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent-gold)]" />
              <span>Formulário com UTM para rastrear origem de cada lead.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent-gold)]" />
              <span>Fluxo de confirmação com página de obrigado para otimizar campanhas.</span>
            </li>
          </ul>

          <div className="mt-7 rounded-2xl border border-[rgba(23,57,39,0.12)] bg-[rgba(219,233,220,0.3)] p-4 text-sm text-[var(--ink-soft)]">
            <p className="font-semibold text-[var(--ink-strong)]">Objetivo de mídia:</p>
            <p>Conversão em lead via formulário e atendimento consultivo no WhatsApp.</p>
          </div>
        </article>

        <LeadCaptureForm
          sourceLabel="pagina-comercial"
          title="Fale com nossa equipe agora"
          subtitle="Preencha os dados e receba retorno para agendar a consulta no melhor horário."
          ctaText="Quero retorno da equipe"
        />
      </section>
    </main>
  );
}
