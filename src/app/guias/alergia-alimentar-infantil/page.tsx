import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { GuideArticleShell } from "@/components/guide-article-shell";
import { getGuideBySlug } from "@/lib/guides";

const guide = getGuideBySlug("alergia-alimentar-infantil");

export const metadata: Metadata = {
  title: guide?.seoTitle ?? "Guia de Saúde Infantil",
  description: guide?.description,
  alternates: {
    canonical: "/guias/alergia-alimentar-infantil",
  },
};

export default function AlergiaAlimentarGuidePage() {
  if (!guide) {
    notFound();
  }

  return <GuideArticleShell guide={guide} />;
}
