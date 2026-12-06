import { ImageResponse } from "next/og";
import { getInitials, siteConfig } from "@/config/site";

/** Imagen para redes sociales (Open Graph), generada desde `siteConfig`. */
export const alt = `${siteConfig.name} · ${siteConfig.slogan}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(circle at 85% 10%, rgba(255,107,74,0.35), transparent 45%), #0B0D17",
          color: "#F4F1EC",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 20,
              background: "linear-gradient(135deg, #FF6B4A, #FFB054)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#0B0D17",
              fontSize: 30,
              fontWeight: 800,
            }}
          >
            {getInitials()}
          </div>
          <div style={{ fontSize: 34, fontWeight: 700 }}>{siteConfig.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, maxWidth: 980 }}>
            {siteConfig.slogan}
          </div>
          <div style={{ fontSize: 30, color: "#A1A5B8", maxWidth: 900 }}>
            Webs, SaaS y asistentes con IA para web, WhatsApp, Instagram y teléfono.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
