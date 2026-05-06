import type { Metadata } from "next";

import { ServicePageShell } from "@/components/service-page-shell";

export const metadata: Metadata = {
  title: "Puericultura em Salvador",
  description:
    "Acompanhamento de puericultura para bebês e crianças: crescimento, desenvolvimento, prevenção e orientação para famílias.",
  alternates: {
    canonical: "/especialidades/puericultura",
  },
};

export default function PuericulturaPage() {
  return (
    <ServicePageShell
      category="Especialidade Pediátrica"
      title="Puericultura em Salvador: acompanhamento preventivo completo"
      description="A puericultura é a base da pediatria preventiva. Acompanhamos crescimento, desenvolvimento neuropsicomotor, sono, alimentação e vacinação para que cada fase da infância seja vivida com segurança."
      canonicalPath="/especialidades/puericultura"
      keywords={["puericultura em Salvador", "consulta pediatra bebe", "pediatra preventiva"]}
      bullets={[
        "Consultas periódicas com avaliação física e comportamental",
        "Roteiro individual de marcos do desenvolvimento infantil",
        "Orientações sobre sono, amamentação e introdução alimentar",
        "Revisão de calendário vacinal e condutas preventivas",
      ]}
      ctaLabel="Agendar consulta de puericultura"
      faq={[
        {
          question: "Qual a frequência ideal das consultas de puericultura?",
          answer:
            "A frequência varia por faixa etária, sendo maior no primeiro ano de vida. O plano é individualizado em consulta.",
        },
        {
          question: "A puericultura ajuda mesmo quando a criança está saudável?",
          answer:
            "Sim. O objetivo principal é prevenção, identificação precoce de alterações e promoção do desenvolvimento saudável.",
        },
      ]}
    />
  );
}
