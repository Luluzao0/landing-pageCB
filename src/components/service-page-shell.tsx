import Link from "next/link";

import { JsonLd } from "@/components/json-ld";
import { articleSchema, breadcrumbSchema, faqSchema } from "@/lib/seo";

type ServicePageShellProps = {
  category: string;
  title: string;
  description: string;
  canonicalPath: string;
  keywords: string[];
  bullets: string[];
  ctaLabel: string;
  faq: Array<{ question: string; answer: string }>;
};

export function ServicePageShell({
  category,
  title,
  description,
  canonicalPath,
  keywords,
  bullets,
  ctaLabel,
  faq,
}: ServicePageShellProps) {
  return (
    <main className="site-background min-h-screen pb-16">
      <JsonLd
        data={articleSchema({
          title,
          description,
          path: canonicalPath,
          keywords,
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Inicio", path: "/" },
          { name: "Especialidades", path: "/#especialidades" },
          { name: title, path: canonicalPath },
        ])}
      />
      <JsonLd data={faqSchema(faq)} />

      <section className="section-shell py-14 md:py-20">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand-600)]">{category}</p>
        <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-tight text-[var(--ink-strong)] md:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[var(--ink-soft)]">{description}</p>
      </section>

      <section className="section-shell grid gap-6 rounded-3xl bg-[var(--surface-elevated)] p-6 shadow-lg shadow-[rgba(23,57,39,0.08)] md:grid-cols-2 md:p-10">
        <article>
          <h2 className="font-display text-3xl font-bold text-[var(--ink-strong)]">O que está incluso</h2>
          <ul className="mt-5 space-y-3 text-[var(--ink-soft)]">
            {bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-3">
                <span className="mt-2 h-2 w-2 rounded-full bg-[var(--accent-gold)]" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </article>

        <aside className="rounded-2xl bg-[rgba(219,233,220,0.45)] p-6">
          <h3 className="font-display text-2xl font-bold text-[var(--ink-strong)]">Atendimento com foco em resultado clínico</h3>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">
            Cada consulta considera história familiar, rotina da criança, sinais de alerta e
            condutas claras para o dia a dia. Nosso objetivo é reduzir crises e trazer
            previsibilidade para a família.
          </p>
          <Link
            href="/consulta-pediatra"
            className="mt-5 inline-flex rounded-full bg-[var(--brand-700)] px-6 py-3 text-sm font-semibold text-white"
          >
            {ctaLabel}
          </Link>
        </aside>
      </section>

      <section className="section-shell py-10 md:py-14">
        <h2 className="font-display text-3xl font-bold text-[var(--ink-strong)] md:text-4xl">Perguntas frequentes</h2>
        <div className="mt-5 space-y-3">
          {faq.map((item) => (
            <details
              key={item.question}
              className="rounded-2xl bg-[var(--surface-elevated)] p-4 shadow-md shadow-[rgba(23,57,39,0.06)]"
            >
              <summary className="cursor-pointer list-none font-semibold text-[var(--ink-strong)]">
                {item.question}
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section-shell rounded-3xl bg-[var(--brand-700)] p-8 text-white">
        <h2 className="font-display text-2xl font-bold md:text-3xl">Precisa de avaliação pediátrica agora?</h2>
        <p className="mt-2 max-w-2xl text-sm text-[rgba(255,255,255,0.85)]">
          Envie sua solicitação em menos de 1 minuto e nossa equipe orienta os próximos passos.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/#agendar"
            className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[var(--brand-700)]"
          >
            Ir para agendamento
          </Link>
          <Link
            href="/guias"
            className="rounded-full border border-[rgba(255,255,255,0.45)] px-6 py-3 text-sm font-semibold text-white"
          >
            Ver conteúdos educativos
          </Link>
        </div>
      </section>
    </main>
  );
}
