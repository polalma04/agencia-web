import { getInitials, siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * Símbolo del logotipo: burbuja de chat con degradado coral → ámbar
 * y las siglas de la agencia, generadas desde `siteConfig`.
 */
export function LogoMark({ size = 32, id = "logo", className }: { size?: number; id?: string; className?: string }) {
  const initials = getInitials();
  const fontSize = initials.length > 2 ? 10.5 : 13;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FF6B4A" />
          <stop offset="1" stopColor="#FFB054" />
        </linearGradient>
      </defs>
      {/* Burbuja de chat con "cola" abajo a la izquierda */}
      <path
        d="M9 2h14a7 7 0 0 1 7 7v10a7 7 0 0 1-7 7H12.2l-5.6 4.2c-.66.5-1.6.03-1.6-.8V25.5A7 7 0 0 1 2 19V9a7 7 0 0 1 7-7z"
        fill={`url(#${id}-g)`}
      />
      <text
        x="16"
        y="14.5"
        textAnchor="middle"
        dominantBaseline="central"
        fill="#0B0D17"
        fontSize={fontSize}
        fontWeight={800}
        letterSpacing="-0.4"
        style={{ fontFamily: "var(--font-bricolage), system-ui, sans-serif" }}
      >
        {initials}
      </text>
    </svg>
  );
}

/** Logotipo completo: símbolo + nombre. */
export function Logo({ id, className }: { id?: string; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark id={id} />
      <span className="font-display text-[0.95rem] leading-none font-bold tracking-tight whitespace-nowrap sm:text-base">
        {siteConfig.name}
      </span>
    </span>
  );
}
