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

const maxFieldLength = 500;

function clean(value: unknown) {
  if (typeof value !== "string") {
    return undefined;
  }

  return value.trim().slice(0, maxFieldLength);
}

function cleanTracking(tracking: unknown) {
  if (!tracking || typeof tracking !== "object") {
    return {};
  }

  return Object.fromEntries(
    Object.entries(tracking)
      .map(([key, value]) => [key, clean(value)])
      .filter((entry): entry is [string, string] => Boolean(entry[1])),
  );
}

export async function POST(request: Request) {
  let payload: LeadPayload;

  try {
    payload = (await request.json()) as LeadPayload;
  } catch {
    return NextResponse.json({ message: "JSON invalido." }, { status: 400 });
  }

  const nome = clean(payload.nome);
  const whatsapp = clean(payload.whatsapp);

  if (!nome || !whatsapp) {
    return NextResponse.json(
      { message: "Nome e WhatsApp são obrigatórios." },
      { status: 400 },
    );
  }

  const lead = {
    nome,
    whatsapp,
    email: clean(payload.email),
    idadeCrianca: clean(payload.idadeCrianca),
    principalQueixa: clean(payload.principalQueixa),
    sourceLabel: clean(payload.sourceLabel) ?? "site",
    pagePath: clean(payload.pagePath),
    referrer: clean(payload.referrer),
    tracking: cleanTracking(payload.tracking),
    createdAt: new Date().toISOString(),
  };

  const webhookUrl = process.env.LEAD_WEBHOOK_URL;

  if (webhookUrl) {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(lead),
    });

    if (!response.ok) {
      console.error("[lead-capture:webhook-error]", response.status, await response.text());
      return NextResponse.json(
        { message: "Nao foi possivel registrar o lead agora." },
        { status: 502 },
      );
    }
  } else {
    console.info("[lead-capture]", JSON.stringify(lead));
  }

  const source = encodeURIComponent(lead.sourceLabel);
  return NextResponse.json({ redirectUrl: `/obrigado?origem=${source}` });
}
