import type { Metadata } from "next";
import Link from "next/link";

import { LeadCaptureForm } from "@/components/lead-capture-form";
import {
  clinic,
  commercialHighlights,
  faqs,
  instagramPillars,
  services,
  testimonials,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Pediatra em Salvador | Consulta Infantil Humanizada",
  description:
    "Consulta pediátrica com foco em alergia e imunologia infantil, com conteúdo educativo inspirado no Instagram da Dra. Clarisse Braide.",
  alternates: {
    canonical: "/",
  },
};

const physicianSchema = {
  "@context": "https://schema.org",
  "@type": "Physician",
  name: clinic.doctorName,
  medicalSpecialty: ["Pediatrics", "Allergy and Immunology"],
  areaServed: clinic.city,
  email: clinic.email,
  telephone: clinic.whatsapp,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Salvador",
    addressRegion: "BA",
    addressCountry: "BR",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function Home() {
  return (
    <div className="site-background min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(physicianSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />

      <header className="sticky top-0 z-50 border-b border-[rgba(13,27,42,0.07)] glass-nav">
        <div className="section-shell flex items-center justify-between py-4">
          <div>
            <p className="font-display text-lg font-semibold text-[var(--brand-700)] md:text-2xl">
              {clinic.doctorName}
            </p>
            <p className="text-xs uppercase tracking-[0.24em] text-[var(--ink-soft)]">
              {clinic.city}
            </p>
          </div>

          <nav className="hidden items-center gap-6 text-sm font-semibold text-[var(--ink-soft)] md:flex">
            <a href="#instagram" className="transition hover:text-[var(--brand-700)]">
              Instagram
            </a>
            <a href="#especialidades" className="transition hover:text-[var(--brand-700)]">
              Especialidades
            </a>
            <a href="#depoimentos" className="transition hover:text-[var(--brand-700)]">
              Depoimentos
            </a>
            <a href="#faq" className="transition hover:text-[var(--brand-700)]">
              FAQ
            </a>
            <a href="#agendar" className="transition hover:text-[var(--brand-700)]">
              Agendar
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={clinic.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-full border border-[rgba(13,27,42,0.15)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-700)] transition hover:border-[var(--brand-700)] md:inline-flex"
            >
              Instagram
            </a>
            <a
              href="#agendar"
              className="rounded-full bg-[var(--brand-700)] px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-[var(--brand-600)] md:text-sm"
            >
              Agendar Consulta
            </a>
          </div>
        </div>
      </header>

      <main className="pb-28 md:pb-20">
        <section className="section-shell grid gap-10 py-14 md:grid-cols-[1.15fr_0.85fr] md:py-20">
          <div className="space-y-8">
            <p className="fade-up inline-flex w-fit items-center gap-2 rounded-full bg-[rgba(9,83,190,0.12)] px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--brand-700)]">
              Conteúdo educativo + consulta especializada
            </p>

            <h1 className="fade-up fade-delay-1 font-display text-4xl leading-tight text-[var(--ink-strong)] md:text-6xl">
              Pediatria comercial com alma humana: da informação no Instagram ao cuidado no consultório.
            </h1>

            <p className="fade-up fade-delay-2 max-w-2xl text-lg leading-relaxed text-[var(--ink-soft)] md:text-xl">
              Atendimento pediátrico para famílias que buscam clareza e segurança em temas
              como alergia infantil, desenvolvimento, sono e introdução alimentar.
            </p>

            <div className="fade-up fade-delay-3 flex flex-col gap-4 sm:flex-row">
              <a
                href="#agendar"
                className="rounded-2xl bg-[var(--brand-700)] px-7 py-4 text-center text-sm font-semibold uppercase tracking-[0.08em] text-white transition hover:bg-[var(--brand-600)]"
              >
                Quero agendar agora
              </a>
              <a
                href={clinic.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-[rgba(13,27,42,0.2)] px-7 py-4 text-center text-sm font-semibold uppercase tracking-[0.08em] text-[var(--brand-700)] transition hover:border-[var(--brand-700)]"
              >
                Ver perfil no Instagram
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                [clinic.crm, "Registro profissional"],
                [clinic.specialty, "Especialidade"],
                [clinic.instagramHandle, "Canal ativo"],
              ].map((item) => (
                <div
                  key={item[1]}
                  className="rounded-2xl bg-[var(--surface-elevated)] p-4 shadow-lg shadow-[rgba(9,83,190,0.1)]"
                >
                  <p className="font-display text-xl font-bold text-[var(--brand-700)]">{item[0]}</p>
                  <p className="text-sm text-[var(--ink-soft)]">{item[1]}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="soft-grid rounded-[var(--radius-xl)] border border-[rgba(9,83,190,0.1)] bg-[var(--surface-elevated)] p-6 md:p-8">
            <div className="mb-6 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand-600)]">
                O que as famílias buscam primeiro
              </p>
              <h2 className="font-display text-3xl font-bold text-[var(--ink-strong)] md:text-4xl">
                Cuidado direto ao ponto com foco em resultado clínico
              </h2>
              <p className="text-sm leading-relaxed text-[var(--ink-soft)]">
                {clinic.instagramFocus}
              </p>
            </div>

            <div className="space-y-3 text-sm text-[var(--ink-soft)]">
              {commercialHighlights.map((highlight) => (
                <div key={highlight.title} className="rounded-xl bg-white/90 px-4 py-3">
                  <p className="font-semibold text-[var(--ink-strong)]">{highlight.title}</p>
                  <p className="mt-1">{highlight.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell py-10 md:py-16" id="instagram">
          <div className="mb-8 space-y-4 md:mb-12">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand-600)]">
              Motor de conteúdo
            </p>
            <h2 className="font-display text-3xl font-bold text-[var(--ink-strong)] md:text-5xl">
              Do Instagram para o atendimento: temas que viram consulta resolutiva
            </h2>
            <p className="max-w-3xl text-[var(--ink-soft)]">
              Organizamos a comunicação comercial com base nos assuntos que mais geram
              dúvidas das famílias no perfil {clinic.instagramHandle}.
            </p>
            <div className="accent-line" />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {instagramPillars.map((pillar) => (
              <article
                key={pillar.title}
                className="rounded-3xl bg-[var(--surface-elevated)] p-6 shadow-lg shadow-[rgba(9,83,190,0.09)]"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-600)]">
                  {pillar.tag} | {pillar.format}
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold text-[var(--ink-strong)]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">
                  {pillar.description}
                </p>
                <p className="mt-4 rounded-2xl bg-[var(--surface)] px-4 py-3 text-sm font-medium text-[var(--ink-strong)]">
                  Objetivo comercial: {pillar.objective}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-shell py-10 md:py-16" id="especialidades">
          <div className="mb-8 space-y-4 md:mb-12">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand-600)]">
              Especialidades
            </p>
            <h2 className="font-display text-3xl font-bold text-[var(--ink-strong)] md:text-5xl">
              Linhas de cuidado para cada fase da infância
            </h2>
            <div className="accent-line" />
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.slug}
                className="rounded-3xl bg-[var(--surface-elevated)] p-6 shadow-lg shadow-[rgba(9,83,190,0.09)]"
              >
                <h3 className="font-display text-2xl font-bold text-[var(--ink-strong)]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">{service.summary}</p>

                <ul className="mt-5 space-y-2 text-sm text-[var(--ink-soft)]">
                  {service.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent-gold)]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/especialidades/${service.slug}`}
                  className="mt-6 inline-flex text-sm font-semibold text-[var(--brand-700)] underline decoration-[var(--brand-300)] underline-offset-4"
                >
                  Ver página otimizada de {service.title.toLowerCase()}
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="section-shell py-10 md:py-16">
          <div className="rounded-3xl bg-[var(--surface-elevated)] p-7 shadow-lg shadow-[rgba(9,83,190,0.09)] md:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand-600)]">
              Como funciona
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-[var(--ink-strong)] md:text-4xl">
              Processo simples para agendar e começar o cuidado
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                ["1", "Preencha o formulário", "Envie os dados básicos da criança e principal dúvida."],
                ["2", "Receba contato da equipe", "Confirmamos horários e orientamos o melhor formato de atendimento."],
                ["3", "Consulta com plano claro", "Saia com condutas objetivas e acompanhamento personalizado."],
              ].map((step) => (
                <div key={step[1]} className="rounded-2xl bg-[var(--surface)] p-5">
                  <p className="font-display text-3xl font-bold text-[var(--brand-700)]">{step[0]}</p>
                  <h3 className="mt-2 font-semibold text-[var(--ink-strong)]">{step[1]}</h3>
                  <p className="mt-2 text-sm text-[var(--ink-soft)]">{step[2]}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell py-10 md:py-16" id="depoimentos">
          <div className="grid items-start gap-8 md:grid-cols-[0.85fr_1.15fr]">
            <div className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand-600)]">
                Relatos reais
              </p>
              <h2 className="font-display text-3xl font-bold text-[var(--ink-strong)] md:text-5xl">
                Confiança construída consulta após consulta
              </h2>
              <p className="text-[var(--ink-soft)]">
                Nossa proposta combina cuidado técnico e acolhimento emocional para reduzir a
                ansiedade dos pais e trazer previsibilidade para o tratamento.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {testimonials.map((item) => (
                <blockquote
                  key={item.author}
                  className="rounded-3xl bg-[var(--surface-elevated)] p-6 shadow-lg shadow-[rgba(9,83,190,0.09)]"
                >
                  <p className="text-base leading-relaxed text-[var(--ink-soft)]">&quot;{item.text}&quot;</p>
                  <footer className="mt-4">
                    <p className="font-semibold text-[var(--ink-strong)]">{item.author}</p>
                    <p className="text-sm text-[var(--ink-soft)]">{item.context}</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell py-10 md:py-16" id="faq">
          <div className="mb-8 space-y-3">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand-600)]">
              Perguntas frequentes
            </p>
            <h2 className="font-display text-3xl font-bold text-[var(--ink-strong)] md:text-5xl">
              Dúvidas comuns de pais e responsáveis
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((item) => (
              <details
                key={item.question}
                className="rounded-2xl bg-[var(--surface-elevated)] p-5 shadow-md shadow-[rgba(9,83,190,0.08)]"
              >
                <summary className="cursor-pointer list-none font-semibold text-[var(--ink-strong)]">
                  {item.question}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="section-shell py-10 md:py-16" id="agendar">
          <div className="grid gap-8 md:grid-cols-[1fr_1fr]">
            <div className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand-600)]">
                Agendamento
              </p>
              <h2 className="font-display text-3xl font-bold text-[var(--ink-strong)] md:text-5xl">
                Vamos cuidar da saúde do seu filho com previsibilidade e acolhimento
              </h2>
              <p className="text-[var(--ink-soft)]">
                Envie seus dados e nossa equipe entra em contato para organizar o melhor
                horário. Se preferir, use também nossa versão de captação dedicada a
                campanhas em <Link href="/campanhas/meta-puericultura" className="font-semibold text-[var(--brand-700)] underline">meta</Link> e <Link href="/campanhas/google-alergia-infantil" className="font-semibold text-[var(--brand-700)] underline">google</Link>.
              </p>

              <div className="rounded-2xl border border-[rgba(9,83,190,0.15)] bg-[rgba(255,255,255,0.82)] p-5 text-sm text-[var(--ink-soft)]">
                <p className="font-semibold text-[var(--ink-strong)]">Canal rápido:</p>
                <p>{clinic.whatsapp}</p>
                <p>{clinic.email}</p>
                <a
                  href={clinic.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex font-semibold text-[var(--brand-700)] underline"
                >
                  Acompanhar {clinic.instagramHandle}
                </a>
              </div>
            </div>

            <LeadCaptureForm sourceLabel="landing-organica" />
          </div>
        </section>

        <section className="section-shell py-8">
          <div className="rounded-3xl bg-[var(--brand-700)] p-8 text-white md:flex md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[rgba(255,255,255,0.72)]">
                Conteúdo para ranqueamento
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">
                Explore nossos guias sobre saúde infantil
              </h2>
            </div>
            <div className="mt-4 flex flex-wrap gap-3 md:mt-0">
              <Link
                href="/guias"
                className="inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-[var(--brand-700)]"
              >
                Acessar hub de conteúdo
              </Link>
              <Link
                href="/consulta-pediatra"
                className="inline-flex rounded-full border border-[rgba(255,255,255,0.5)] px-6 py-3 text-sm font-semibold text-white"
              >
                Página comercial
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="section-shell border-t border-[rgba(23,57,39,0.1)] py-8 text-sm text-[var(--ink-soft)]">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <p>
            {clinic.doctorName} | {clinic.specialty}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/guias">Guias</Link>
            <Link href="/especialidades/puericultura">Puericultura</Link>
            <Link href="/especialidades/alergia-imunologia-infantil">Alergia e Imunologia</Link>
            <Link href="/consulta-pediatra">Página Comercial</Link>
            <a href={clinic.instagramUrl} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          </div>
        </div>
      </footer>

      <a
        href="#agendar"
        className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-1.5rem)] -translate-x-1/2 rounded-full bg-[var(--brand-700)] px-6 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-[rgba(9,83,190,0.35)] md:hidden"
      >
        Agendar pelo WhatsApp
      </a>
    </div>
  );
}
