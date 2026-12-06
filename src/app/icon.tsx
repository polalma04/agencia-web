import { ImageResponse } from "next/og";
import { getInitials } from "@/config/site";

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
          background: "linear-gradient(135deg, #FF6B4A, #FFB054)",
          borderRadius: 16,
          color: "#0B0D17",
          fontSize: initials.length > 2 ? 22 : 28,
          fontWeight: 800,
          letterSpacing: -1,
        }}
      >
        {initials}
      </div>
    ),
    size,
  );
}
