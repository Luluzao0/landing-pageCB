import type { MetadataRoute } from "next";

import { absoluteUrl, lastContentUpdate, sitemapEntries } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapEntries.map((entry) => ({
    url: absoluteUrl(entry.path),
    lastModified: lastContentUpdate,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
}
