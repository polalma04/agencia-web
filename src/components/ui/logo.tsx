import { getInitials, siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

/** Símbolo: un tapón de goma con las siglas generadas desde `siteConfig`. */
export function LogoMark({ size = 28, className }: { size?: number; id?: string; className?: string }) {
  const initials = getInitials();
  return (
    <span
      aria-hidden="true"
      className={cn("rec__cap shrink-0 font-semibold leading-none", className)}
      style={{ width: size, height: size, fontSize: initials.length > 2 ? size * 0.32 : size * 0.4 }}
    >
      {initials}
    </span>
  );
}

/** Logotipo completo: símbolo + nombre. */
export function Logo({ className }: { id?: string; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="text-[1.0625rem] leading-none font-semibold tracking-[-0.01em] whitespace-nowrap text-ink">
        {siteConfig.name}
      </span>
    </span>
  );
}
