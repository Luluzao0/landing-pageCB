import type { Metadata } from "next";
import Link from "next/link";

import { JsonLd } from "@/components/json-ld";
import { guides } from "@/lib/guides";
import { absoluteUrl, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Guias de Saúde Infantil",
  description:
    "Conteúdos educativos sobre pediatria, alergia infantil, introdução alimentar e sono para pais e responsáveis.",
  alternates: {
    canonical: "/guias",
  },
};

export default function GuiasPage() {
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Guias de saude infantil",
    itemListElement: guides.map((guide, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: absoluteUrl(`/guias/${guide.slug}`),
      name: guide.title,
    })),
  };

  return (
    <main className="site-background min-h-screen pb-16">
      <JsonLd data={itemListSchema} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Inicio", path: "/" },
          { name: "Guias", path: "/guias" },
        ])}
      />

      <section className="section-shell py-14 md:py-20">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand-600)]">
          Conteúdo para ranqueamento
        </p>
        <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-tight text-[var(--ink-strong)] md:text-6xl">
          Guias práticos para famílias com crianças
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[var(--ink-soft)]">
          Biblioteca de artigos com linguagem simples e orientação baseada em evidências para apoiar decisões do dia a dia.
        </p>
      </section>

      <section className="section-shell grid gap-5 md:grid-cols-3">
        {guides.map((guide) => (
          <article
            key={guide.slug}
            className="rounded-3xl bg-[var(--surface-elevated)] p-6 shadow-lg shadow-[rgba(23,57,39,0.08)]"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-600)]">
              Leitura {guide.readingTime}
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold text-[var(--ink-strong)]">{guide.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">{guide.description}</p>
            <Link
              href={`/guias/${guide.slug}`}
              className="mt-5 inline-flex text-sm font-semibold text-[var(--brand-700)] underline decoration-[var(--brand-300)] underline-offset-4"
            >
              Ler artigo
            </Link>
          </article>
        ))}
      </section>

      <section className="section-shell py-12">
        <div className="rounded-3xl bg-[var(--brand-700)] p-8 text-white">
          <h2 className="font-display text-2xl font-bold md:text-3xl">Quer apoio personalizado para sua criança?</h2>
          <p className="mt-3 max-w-2xl text-sm text-[rgba(255,255,255,0.86)]">
            Conteúdo ajuda, mas avaliação clínica individual faz toda a diferença para decisões seguras.
          </p>
          <Link
            href="/consulta-pediatra"
            className="mt-5 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-[var(--brand-700)]"
          >
            Agendar consulta
          </Link>
        </div>
      </section>
    </main>
  );
}
