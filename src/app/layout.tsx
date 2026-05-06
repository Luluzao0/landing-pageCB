import type { Metadata } from "next";
import "./globals.css";

import { defaultOgImage, defaultSeoDescription, siteName, siteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: siteName,
  authors: [{ name: "Dra. Clarisse Braide" }],
  creator: "Dra. Clarisse Braide",
  publisher: "Dra. Clarisse Braide",
  category: "healthcare",
  title: {
    default: "Dra. Clarisse Braide | Pediatria Humanizada",
    template: "%s | Dra. Clarisse Braide",
  },
  description: defaultSeoDescription,
  keywords: [
    "pediatra em Salvador",
    "pediatra particular em Salvador",
    "pediatria humanizada",
    "alergia infantil",
    "imunologia infantil",
    "puericultura",
    "introdução alimentar",
  ],
  openGraph: {
    title: "Dra. Clarisse Braide | Pediatria Humanizada",
    description: defaultSeoDescription,
    url: siteUrl,
    siteName,
    images: [
      {
        url: defaultOgImage,
        width: 1200,
        height: 630,
        alt: "Dra. Clarisse Braide - Pediatria em Salvador",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dra. Clarisse Braide | Pediatria Humanizada",
    description: defaultSeoDescription,
    images: [defaultOgImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
