import Link from "next/link";

import { JsonLd } from "@/components/json-ld";
import type { Guide } from "@/lib/guides";
import { articleSchema, breadcrumbSchema } from "@/lib/seo";

type GuideArticleShellProps = {
  guide: Guide;
};

export function GuideArticleShell({ guide }: GuideArticleShellProps) {
  const path = `/guias/${guide.slug}`;

  return (
    <main className="site-background min-h-screen pb-16">
      <JsonLd
        data={articleSchema({
          title: guide.title,
          description: guide.description,
          path,
          keywords: guide.keywords,
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Inicio", path: "/" },
          { name: "Guias", path: "/guias" },
          { name: guide.title, path },
        ])}
      />

      <article className="section-shell py-14 md:py-20">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand-600)]">
          Guia clínico para famílias
        </p>
        <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-tight text-[var(--ink-strong)] md:text-6xl">
          {guide.title}
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[var(--ink-soft)]">{guide.description}</p>

        <div className="mt-10 space-y-10">
          {guide.sections.map((section) => (
            <section key={section.heading} className="rounded-3xl bg-[var(--surface-elevated)] p-6 shadow-lg shadow-[rgba(23,57,39,0.08)] md:p-8">
              <h2 className="font-display text-3xl font-bold text-[var(--ink-strong)]">{section.heading}</h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-[var(--ink-soft)]">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </article>

      <section className="section-shell rounded-3xl bg-[var(--brand-700)] p-8 text-white">
        <h2 className="font-display text-2xl font-bold md:text-3xl">Precisa de avaliação pediátrica personalizada?</h2>
        <p className="mt-2 max-w-3xl text-sm text-[rgba(255,255,255,0.84)]">
          Cada criança tem um contexto único. Consulta médica individual evita tentativas e erros no cuidado diário.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/consulta-pediatra"
            className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[var(--brand-700)]"
          >
            Agendar consulta
          </Link>
          <Link
            href="/guias"
            className="rounded-full border border-[rgba(255,255,255,0.4)] px-6 py-3 text-sm font-semibold text-white"
          >
            Voltar para os guias
          </Link>
        </div>
      </section>
    </main>
  );
}
