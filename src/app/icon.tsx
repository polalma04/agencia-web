import { ImageResponse } from "next/og";
import { getInitials } from "@/config/site";
import { brandColors as c } from "@/lib/brand-colors";

/** Favicon generado a partir de las siglas de `siteConfig`. */
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  const initials = getInitials();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: `radial-gradient(circle at 50% 20%, ${c.rubberHi}, ${c.rubber})`,
          borderRadius: 32,
          color: c.accentInk,
          fontSize: initials.length > 2 ? 22 : 28,
          fontWeight: 600,
          letterSpacing: -1,
        }}
      >
        {initials}
      </div>
    ),
    size,
  );
}
