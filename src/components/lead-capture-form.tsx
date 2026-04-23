"use client";

import { FormEvent, useMemo, useState } from "react";

type LeadCaptureFormProps = {
  sourceLabel: string;
  title?: string;
  subtitle?: string;
  ctaText?: string;
  compact?: boolean;
  className?: string;
};

type LeadState = {
  nome: string;
  whatsapp: string;
  email: string;
  idadeCrianca: string;
  principalQueixa: string;
};

const defaultState: LeadState = {
  nome: "",
  whatsapp: "",
  email: "",
  idadeCrianca: "",
  principalQueixa: "",
};

const trackingKeys = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "gclid",
  "fbclid",
] as const;

function extractTracking(): Record<string, string> {
  if (typeof window === "undefined") {
    return {};
  }

  const params = new URLSearchParams(window.location.search);
  const tracking: Record<string, string> = {};

  trackingKeys.forEach((key) => {
    const value = params.get(key);
    if (value) {
      tracking[key] = value;
    }
  });

  return tracking;
}

export function LeadCaptureForm({
  sourceLabel,
  title = "Agende a consulta pediátrica",
  subtitle = "Receba retorno da equipe para encontrar o melhor horário para sua família.",
  ctaText = "Quero agendar pelo WhatsApp",
  compact = false,
  className = "",
}: LeadCaptureFormProps) {
  const [lead, setLead] = useState<LeadState>(defaultState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const formId = useMemo(
    () => `lead-form-${sourceLabel.toLowerCase().replace(/\s+/g, "-")}`,
    [sourceLabel],
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!lead.nome.trim() || !lead.whatsapp.trim()) {
      setError("Preencha nome e WhatsApp para continuar.");
      return;
    }

    setIsSubmitting(true);

    try {
      const tracking = extractTracking();

      const response = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...lead,
          sourceLabel,
          tracking,
          pagePath: window.location.pathname,
          referrer: document.referrer,
        }),
      });

      if (!response.ok) {
        throw new Error("Falha ao enviar lead");
      }

      const result = (await response.json()) as { redirectUrl?: string };
      window.location.href = result.redirectUrl ?? "/obrigado";
    } catch {
      setError("Não foi possível enviar agora. Tente novamente em alguns minutos.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className={`rounded-3xl bg-[var(--surface-elevated)] p-6 shadow-xl shadow-[rgba(29,67,52,0.09)] md:p-8 ${className}`}>
      <div className="mb-6 space-y-2">
        <h3 className="font-display text-2xl font-bold text-[var(--ink-strong)]">{title}</h3>
        <p className="text-sm text-[var(--ink-soft)]">{subtitle}</p>
      </div>

      <form id={formId} className="space-y-4" onSubmit={handleSubmit}>
        <label className="block space-y-2 text-sm">
          <span className="font-semibold text-[var(--ink-strong)]">Nome do responsável</span>
          <input
            type="text"
            value={lead.nome}
            onChange={(event) => setLead((prev) => ({ ...prev, nome: event.target.value }))}
            className="w-full rounded-xl border border-[rgba(29,67,52,0.15)] bg-white px-4 py-3 outline-none transition focus:border-[var(--brand-600)]"
            placeholder="Seu nome"
            required
          />
        </label>

        <label className="block space-y-2 text-sm">
          <span className="font-semibold text-[var(--ink-strong)]">WhatsApp</span>
          <input
            type="tel"
            value={lead.whatsapp}
            onChange={(event) => setLead((prev) => ({ ...prev, whatsapp: event.target.value }))}
            className="w-full rounded-xl border border-[rgba(29,67,52,0.15)] bg-white px-4 py-3 outline-none transition focus:border-[var(--brand-600)]"
            placeholder="(00) 00000-0000"
            required
          />
        </label>

        {!compact && (
          <>
            <label className="block space-y-2 text-sm">
              <span className="font-semibold text-[var(--ink-strong)]">E-mail</span>
              <input
                type="email"
                value={lead.email}
                onChange={(event) => setLead((prev) => ({ ...prev, email: event.target.value }))}
                className="w-full rounded-xl border border-[rgba(29,67,52,0.15)] bg-white px-4 py-3 outline-none transition focus:border-[var(--brand-600)]"
                placeholder="voce@email.com"
              />
            </label>

            <label className="block space-y-2 text-sm">
              <span className="font-semibold text-[var(--ink-strong)]">Faixa etária da criança</span>
              <select
                value={lead.idadeCrianca}
                onChange={(event) => setLead((prev) => ({ ...prev, idadeCrianca: event.target.value }))}
                className="w-full rounded-xl border border-[rgba(29,67,52,0.15)] bg-white px-4 py-3 outline-none transition focus:border-[var(--brand-600)]"
              >
                <option value="">Selecione</option>
                <option value="recem-nascido">Recém-nascido</option>
                <option value="bebe">Bebê até 2 anos</option>
                <option value="crianca">Criança de 3 a 10 anos</option>
                <option value="adolescente">Acima de 10 anos</option>
              </select>
            </label>

            <label className="block space-y-2 text-sm">
              <span className="font-semibold text-[var(--ink-strong)]">Principal dúvida ou queixa</span>
              <textarea
                rows={3}
                value={lead.principalQueixa}
                onChange={(event) =>
                  setLead((prev) => ({ ...prev, principalQueixa: event.target.value }))
                }
                className="w-full rounded-xl border border-[rgba(29,67,52,0.15)] bg-white px-4 py-3 outline-none transition focus:border-[var(--brand-600)]"
                placeholder="Ex: alergias frequentes, rotina de consultas, alimentação"
              />
            </label>
          </>
        )}

        {error && <p className="text-sm font-medium text-[var(--accent-danger)]">{error}</p>}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-xl bg-[var(--brand-700)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--brand-600)] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? "Enviando..." : ctaText}
        </button>
      </form>
    </div>
  );
}
