import type { MetadataRoute } from "next";

const baseUrl = "https://draclarissebraide.com.br";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/especialidades/", "/guias/"],
        disallow: ["/consulta-pediatra", "/campanhas/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
