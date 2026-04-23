import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://draclarissebraide.com.br"),
  title: {
    default: "Dra. Clarisse Braide | Pediatria Humanizada",
    template: "%s | Dra. Clarisse Braide",
  },
  description:
    "Landing page oficial da Dra. Clarisse Braide com foco em puericultura, alergia e imunologia infantil. Atendimento pediátrico acolhedor e baseado em evidências.",
  keywords: [
    "pediatra em Salvador",
    "pediatria humanizada",
    "alergia infantil",
    "imunologia infantil",
    "puericultura",
    "introdução alimentar",
  ],
  openGraph: {
    title: "Dra. Clarisse Braide | Pediatria Humanizada",
    description:
      "Cuidado pediátrico de excelência com escuta ativa, medicina baseada em evidências e acolhimento para toda a família.",
    url: "https://draclarissebraide.com.br",
    siteName: "Dra. Clarisse Braide",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dra. Clarisse Braide | Pediatria Humanizada",
    description:
      "Atendimento pediátrico com foco em prevenção, alergia/imunologia infantil e desenvolvimento saudável.",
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
