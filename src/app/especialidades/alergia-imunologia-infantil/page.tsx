import type { Metadata } from "next";

import { ServicePageShell } from "@/components/service-page-shell";

export const metadata: Metadata = {
  title: "Alergia e Imunologia Infantil em Salvador",
  description:
    "Consulta pediátrica para alergia e imunologia infantil: investigação diagnóstica, tratamento e plano de controle personalizado.",
  alternates: {
    canonical: "/especialidades/alergia-imunologia-infantil",
  },
};

export default function AlergiaImunologiaPage() {
  return (
    <ServicePageShell
      category="Especialidade Pediátrica"
      title="Alergia e imunologia infantil: diagnóstico preciso e tratamento seguro"
      description="Atendimento especializado para crianças com rinite, asma, dermatite atópica, urticária e alergias alimentares. A proposta combina investigação clínica cuidadosa com plano terapêutico baseado em evidências."
      canonicalPath="/especialidades/alergia-imunologia-infantil"
      keywords={["alergia infantil em Salvador", "imunologia infantil", "alergista pediatrico"]}
      bullets={[
        "Análise completa da história clínica e fatores desencadeantes",
        "Plano de controle de sintomas com orientação para casa e escola",
        "Acompanhamento de crises e prevenção de recorrências",
        "Educação da família para tomada de decisão em situações agudas",
      ]}
      ctaLabel="Agendar consulta de alergia infantil"
      faq={[
        {
          question: "Quando devo procurar um alergista pediátrico?",
          answer:
            "Quando a criança apresenta sintomas recorrentes como chiado, tosse persistente, coceiras, lesões de pele ou reação alimentar.",
        },
        {
          question: "A consulta inclui orientação para escola e cuidadores?",
          answer:
            "Sim. O plano inclui condutas práticas para rotina domiciliar e escolar, reduzindo riscos e insegurança da família.",
        },
      ]}
    />
  );
}
