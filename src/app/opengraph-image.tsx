import { ImageResponse } from "next/og";

import { clinic } from "@/lib/content";

export const alt = "Dra. Clarisse Braide - Pediatria em Salvador";
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f6f9ff",
          color: "#0d1b2a",
          padding: 72,
          fontFamily: "Arial",
        }}
      >
        <div
          style={{
            width: 120,
            height: 8,
            borderRadius: 999,
            background: "#ff9f0a",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ fontSize: 34, color: "#0953be", fontWeight: 700 }}>
            {clinic.city}
          </div>
          <div style={{ fontSize: 84, lineHeight: 1, fontWeight: 800 }}>
            {clinic.doctorName}
          </div>
          <div style={{ maxWidth: 920, fontSize: 38, lineHeight: 1.25, color: "#455468" }}>
            Pediatria humanizada, puericultura, alergia e imunologia infantil.
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30 }}>
          <span>{clinic.crm}</span>
          <span>{clinic.instagramHandle}</span>
        </div>
      </div>
    ),
    size,
  );
}
