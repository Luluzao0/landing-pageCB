import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { GuideArticleShell } from "@/components/guide-article-shell";
import { getGuideBySlug } from "@/lib/guides";

const guide = getGuideBySlug("sono-infantil-rotina-saudavel");

export const metadata: Metadata = {
  title: guide?.seoTitle ?? "Guia de Saúde Infantil",
  description: guide?.description,
  alternates: {
    canonical: "/guias/sono-infantil-rotina-saudavel",
  },
};

export default function SonoInfantilGuidePage() {
  if (!guide) {
    notFound();
  }

  return <GuideArticleShell guide={guide} />;
}
