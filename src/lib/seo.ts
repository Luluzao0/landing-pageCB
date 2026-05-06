import { clinic, seoRoutes } from "@/lib/content";
import { guides } from "@/lib/guides";

export const siteUrl = "https://draclarissebraide.com.br";
export const siteName = "Dra. Clarisse Braide";
export const defaultSeoDescription =
  "Pediatra em Salvador com atendimento humanizado, puericultura, alergia e imunologia infantil, introducao alimentar e guias para familias.";
export const defaultOgImage = "/opengraph-image";
export const lastContentUpdate = "2026-05-05";

export function absoluteUrl(path = "/") {
  return new URL(path, siteUrl).toString();
}

export function jsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function breadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteName,
  url: siteUrl,
  inLanguage: "pt-BR",
  potentialAction: {
    "@type": "SearchAction",
    target: `${siteUrl}/guias?busca={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

export const physicianSchema = {
  "@context": "https://schema.org",
  "@type": ["Physician", "MedicalBusiness"],
  name: clinic.doctorName,
  url: siteUrl,
  medicalSpecialty: ["Pediatrics", "Allergy and Immunology"],
  areaServed: {
    "@type": "City",
    name: "Salvador",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Salvador",
    addressRegion: "BA",
    addressCountry: "BR",
  },
  email: clinic.email,
  telephone: clinic.whatsapp,
  sameAs: [clinic.instagramUrl],
};

export function faqSchema(faq: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function articleSchema({
  title,
  description,
  path,
  keywords,
}: {
  title: string;
  description: string;
  path: string;
  keywords: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    headline: title,
    name: title,
    description,
    url: absoluteUrl(path),
    inLanguage: "pt-BR",
    datePublished: lastContentUpdate,
    dateModified: lastContentUpdate,
    keywords,
    publisher: physicianSchema,
    reviewedBy: physicianSchema,
  };
}

export const sitemapEntries = seoRoutes.map((path) => {
  const isHome = path === "/";
  const isService = path.startsWith("/especialidades/");
  const isGuideHub = path === "/guias";
  const isGuide = guides.some((guide) => path === `/guias/${guide.slug}`);

  return {
    path,
    priority: isHome ? 1 : isService ? 0.85 : isGuideHub ? 0.78 : isGuide ? 0.72 : 0.65,
    changeFrequency: isHome || isGuideHub ? "weekly" : "monthly",
  } as const;
});
