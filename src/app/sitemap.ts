import type { MetadataRoute } from "next";

import { seoRoutes } from "@/lib/content";

const baseUrl = "https://draclarissebraide.com.br";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return seoRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
