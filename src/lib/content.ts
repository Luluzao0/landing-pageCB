export type Service = {
  slug: string;
  title: string;
  summary: string;
  audience: string;
  highlights: string[];
};

export const clinic = {
  doctorName: "Dra. Clarisse Braide",
  specialty: "Pediatria e Alergia/Imunologia Infantil",
  crm: "CRM-BA 10578 | RQE 6326",
  city: "Salvador - BA",
  whatsapp: "+55 71 99999-9999",
  email: "contato@draclarissebraide.com.br",
};

export const services: Service[] = [
  {
    slug: "puericultura",
    title: "Puericultura",
    summary:
      "Acompanhamento contínuo do crescimento, desenvolvimento e prevenção desde os primeiros dias de vida.",
    audience: "Recém-nascidos, bebês e crianças em todas as fases da infância.",
    highlights: [
      "Avaliação de marcos do desenvolvimento",
      "Revisão de vacinação e prevenção",
      "Plano de saúde personalizado para cada fase",
    ],
  },
  {
    slug: "alergia-imunologia-infantil",
    title: "Alergia e Imunologia Infantil",
    summary:
      "Investigação e tratamento de rinite, asma, alergias alimentares, dermatite e outras condições imunoalérgicas.",
    audience: "Crianças com sintomas recorrentes respiratórios, cutâneos ou gastrointestinais.",
    highlights: [
      "Diagnóstico com protocolo baseado em evidências",
      "Plano terapêutico com foco na qualidade de vida",
      "Acompanhamento próximo com orientação para a família",
    ],
  },
  {
    slug: "introducao-alimentar",
    title: "Introdução Alimentar e Nutrição",
    summary:
      "Estratégias práticas para uma relação saudável com os alimentos, respeitando o desenvolvimento e a rotina da família.",
    audience: "Bebês em fase de introdução alimentar e crianças com seletividade.",
    highlights: [
      "Plano alimentar seguro e progressivo",
      "Orientação para seletividade alimentar",
      "Suporte para pais e cuidadores no dia a dia",
    ],
  },
];

export const testimonials = [
  {
    author: "Mariana S.",
    text: "A consulta foi extremamente cuidadosa. Saímos com um plano claro e com a tranquilidade que não tínhamos há meses.",
    context: "Mãe do Lucas, 4 anos",
  },
  {
    author: "Rafael e Ana",
    text: "Atendimento humano e técnico ao mesmo tempo. A Dra. Clarisse escuta de verdade e explica tudo com clareza.",
    context: "Pais da Helena, 2 anos",
  },
  {
    author: "Camila P.",
    text: "A evolução da minha filha com o acompanhamento de alergia foi impressionante. Hoje temos rotina e segurança.",
    context: "Mãe da Sofia, 6 anos",
  },
];

export const faqs = [
  {
    question: "Com quantos dias de vida devo levar meu bebê à primeira consulta?",
    answer:
      "Idealmente nos primeiros 7 dias, para avaliar ganho de peso, amamentação, icterícia e orientar os cuidados iniciais.",
  },
  {
    question: "Vocês atendem alergia alimentar e respiratória?",
    answer:
      "Sim. O acompanhamento inclui investigação diagnóstica, controle de sintomas e plano terapêutico individualizado.",
  },
  {
    question: "A consulta inclui plano de acompanhamento?",
    answer:
      "Sim. Ao final, a família recebe condutas claras e um plano de acompanhamento conforme a necessidade da criança.",
  },
  {
    question: "Há atendimento por teleconsulta?",
    answer:
      "Sim, em casos selecionados e quando clinicamente apropriado. A triagem inicial define o melhor formato de atendimento.",
  },
];

export const seoRoutes = [
  "/",
  "/especialidades/puericultura",
  "/especialidades/alergia-imunologia-infantil",
  "/especialidades/introducao-alimentar",
  "/guias",
  "/guias/alergia-alimentar-infantil",
  "/guias/introducao-alimentar-sem-stress",
  "/guias/sono-infantil-rotina-saudavel",
];
