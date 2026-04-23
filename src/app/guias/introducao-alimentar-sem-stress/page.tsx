import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { GuideArticleShell } from "@/components/guide-article-shell";
import { getGuideBySlug } from "@/lib/guides";

const guide = getGuideBySlug("introducao-alimentar-sem-stress");

export const metadata: Metadata = {
  title: guide?.seoTitle ?? "Guia de Saúde Infantil",
  description: guide?.description,
  alternates: {
    canonical: "/guias/introducao-alimentar-sem-stress",
  },
};

export default function IntroducaoAlimentarGuidePage() {
  if (!guide) {
    notFound();
  }

  return <GuideArticleShell guide={guide} />;
}
