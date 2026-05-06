import type { MetadataRoute } from "next";

import { siteName, siteUrl } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteName} - Pediatria em Salvador`,
    short_name: siteName,
    description:
      "Pediatria humanizada em Salvador com foco em puericultura, alergia e imunologia infantil.",
    start_url: siteUrl,
    display: "standalone",
    background_color: "#f3f7ff",
    theme_color: "#0953be",
    lang: "pt-BR",
  };
}
