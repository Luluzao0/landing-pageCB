import type { Metadata } from "next";

import { ServicePageShell } from "@/components/service-page-shell";

export const metadata: Metadata = {
  title: "Introdução Alimentar com Pediatra",
  description:
    "Consulta de introdução alimentar com orientação prática para pais: segurança, nutrição e rotina saudável desde os primeiros alimentos.",
  alternates: {
    canonical: "/especialidades/introducao-alimentar",
  },
};

export default function IntroducaoAlimentarPage() {
  return (
    <ServicePageShell
      category="Especialidade Pediátrica"
      title="Introdução alimentar sem estresse: passo a passo para famílias"
      description="Estratégia clínica para introdução alimentar com segurança e autonomia da criança. A consulta organiza rotina, consistências, horários e sinais de atenção para cada fase."
      canonicalPath="/especialidades/introducao-alimentar"
      keywords={["introducao alimentar em Salvador", "pediatra introducao alimentar", "seletividade alimentar infantil"]}
      bullets={[
        "Plano alimentar progressivo conforme idade e desenvolvimento",
        "Orientação para prevenção de engasgos e sinais de alerta",
        "Manejo de seletividade alimentar e recusa de alimentos",
        "Ajustes práticos de rotina para pais e cuidadores",
      ]}
      ctaLabel="Agendar consulta de introdução alimentar"
      faq={[
        {
          question: "Com quantos meses começar a introdução alimentar?",
          answer:
            "A recomendação geral é por volta dos 6 meses, após avaliação de sinais de prontidão e orientação pediátrica individualizada.",
        },
        {
          question: "Meu filho rejeita alimentos. Isso é comum?",
          answer:
            "Sim, pode acontecer. A consulta ajuda a diferenciar fases esperadas de sinais que precisam de intervenção estruturada.",
        },
      ]}
    />
  );
}
