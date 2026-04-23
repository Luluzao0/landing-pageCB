import { NextResponse } from "next/server";

type LeadPayload = {
  nome?: string;
  whatsapp?: string;
  email?: string;
  idadeCrianca?: string;
  principalQueixa?: string;
  sourceLabel?: string;
  tracking?: Record<string, string>;
  pagePath?: string;
  referrer?: string;
};

export async function POST(request: Request) {
  const payload = (await request.json()) as LeadPayload;

  if (!payload.nome || !payload.whatsapp) {
    return NextResponse.json(
      { message: "Nome e WhatsApp são obrigatórios." },
      { status: 400 },
    );
  }

  const lead = {
    ...payload,
    createdAt: new Date().toISOString(),
  };

  // Placeholder para integração com CRM ou planilha.
  console.info("[lead-capture]", JSON.stringify(lead));

  const source = encodeURIComponent(payload.sourceLabel ?? "site");
  return NextResponse.json({ redirectUrl: `/obrigado?origem=${source}` });
}
