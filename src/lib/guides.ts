export type GuideSection = {
  heading: string;
  paragraphs: string[];
};

export type Guide = {
  slug: string;
  title: string;
  description: string;
  seoTitle: string;
  readingTime: string;
  keywords: string[];
  sections: GuideSection[];
};

export const guides: Guide[] = [
  {
    slug: "alergia-alimentar-infantil",
    title: "Alergia alimentar infantil: sinais, diagnóstico e primeiros passos",
    seoTitle: "Alergia Alimentar Infantil: Guia Completo para Pais",
    description:
      "Entenda os principais sinais de alergia alimentar em crianças, quando procurar atendimento e como organizar o cuidado em casa e na escola.",
    readingTime: "7 min",
    keywords: ["alergia alimentar infantil", "pediatra alergia", "alergia em crianças"],
    sections: [
      {
        heading: "Quando suspeitar de alergia alimentar",
        paragraphs: [
          "Reações como urticária, coceira, inchaço de lábios, vômitos recorrentes ou chiado após determinados alimentos merecem investigação. Nem toda reação é alergia, mas todo episódio recorrente precisa de avaliação.",
          "O diagnóstico começa por uma história clínica detalhada. A observação da família sobre o contexto da reação costuma ser decisiva para definir os próximos exames e condutas.",
        ],
      },
      {
        heading: "Por que evitar autodiagnóstico",
        paragraphs: [
          "Retirar grupos alimentares sem orientação pode prejudicar o crescimento e o estado nutricional da criança. A condução adequada busca segurança sem restrições desnecessárias.",
          "Com diagnóstico correto, a família ganha clareza sobre o que realmente precisa ser evitado, como agir em intercorrências e quais sinais indicam urgência.",
        ],
      },
      {
        heading: "Plano prático para casa e escola",
        paragraphs: [
          "Além da prescrição médica, é importante ter orientação escrita para cuidadores e escola. Isso reduz erros, melhora a prevenção e traz confiança para a rotina.",
          "Acompanhamento periódico é essencial para revisar evolução clínica, possibilidade de reintrodução e atualização das condutas ao longo do crescimento.",
        ],
      },
    ],
  },
  {
    slug: "introducao-alimentar-sem-stress",
    title: "Introdução alimentar sem estresse: rotina, segurança e autonomia",
    seoTitle: "Introdução Alimentar: Como Fazer Sem Estresse",
    description:
      "Veja como organizar a introdução alimentar com segurança e previsibilidade, respeitando o ritmo da criança e da família.",
    readingTime: "6 min",
    keywords: [
      "introdução alimentar",
      "introdução alimentar bebê",
      "pediatra introdução alimentar",
    ],
    sections: [
      {
        heading: "Começo seguro e progressivo",
        paragraphs: [
          "A introdução alimentar deve ocorrer quando o bebê apresenta sinais de prontidão. O processo envolve oferta progressiva de consistências e variedade de alimentos in natura.",
          "A meta não é volume imediato, e sim adaptação gradual. Comer é uma habilidade em construção, e o ambiente da refeição influencia muito no resultado.",
        ],
      },
      {
        heading: "Como lidar com recusa alimentar",
        paragraphs: [
          "Oscilações de apetite são esperadas em algumas fases. O que ajuda é manter rotina, reduzir distrações e evitar trocas por ultraprocessados como solução rápida.",
          "A recusa persistente deve ser avaliada para identificar fatores comportamentais, sensoriais ou clínicos que possam estar contribuindo.",
        ],
      },
      {
        heading: "Sinais de alerta que exigem avaliação",
        paragraphs: [
          "Engasgos frequentes, vômitos repetidos, dificuldade importante de evolução de consistência e queda de crescimento são pontos de atenção.",
          "Com orientação pediátrica, é possível ajustar estratégia alimentar e preservar a relação positiva da criança com a comida.",
        ],
      },
    ],
  },
  {
    slug: "sono-infantil-rotina-saudavel",
    title: "Sono infantil: como construir uma rotina saudável",
    seoTitle: "Sono Infantil: Rotina Saudável para Bebês e Crianças",
    description:
      "Estratégias práticas para melhorar o sono infantil, reduzir despertares e alinhar expectativas da família de forma realista.",
    readingTime: "6 min",
    keywords: ["sono infantil", "rotina do bebê", "pediatra sono infantil"],
    sections: [
      {
        heading: "O sono muda em cada fase",
        paragraphs: [
          "Despertares noturnos podem ser fisiológicos em determinadas idades. O papel da consulta é diferenciar o esperado do que indica necessidade de investigação.",
          "Entender a fase da criança evita metas irreais e reduz frustração da família.",
        ],
      },
      {
        heading: "Pilares de uma rotina noturna consistente",
        paragraphs: [
          "Horários previsíveis, ambiente com baixa luminosidade e rituais curtos antes de dormir ajudam a sinalizar transição para o sono.",
          "A rotina deve ser simples e sustentável. Ajustes pequenos, mantidos com consistência, geram melhores resultados do que mudanças radicais.",
        ],
      },
      {
        heading: "Quando procurar orientação pediátrica",
        paragraphs: [
          "Roncos intensos, pausas respiratórias, despertares muito frequentes e sonolência excessiva diurna merecem avaliação médica.",
          "Com orientação adequada, é possível melhorar o sono da criança e também a qualidade de vida de toda a família.",
        ],
      },
    ],
  },
];

export function getGuideBySlug(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}
