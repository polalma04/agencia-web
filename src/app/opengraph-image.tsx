import { ImageResponse } from "next/og";
import { getInitials, siteConfig } from "@/config/site";
import { brandColors as c } from "@/lib/brand-colors";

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
          background: c.paper,
          color: c.ink,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 36,
              background: `radial-gradient(circle at 50% 20%, ${c.rubberHi}, ${c.rubber})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: c.accentInk,
              fontSize: 28,
              fontWeight: 600,
            }}
          >
            {getInitials()}
          </div>
          <div style={{ fontSize: 34, fontWeight: 600 }}>{siteConfig.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 76, fontWeight: 600, lineHeight: 1.04, letterSpacing: -2, maxWidth: 980 }}>
            {siteConfig.slogan}
          </div>
          <div style={{ fontSize: 30, color: c.muted, maxWidth: 900 }}>
            Webs, SaaS y asistentes con IA para web, WhatsApp, Instagram y teléfono.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
