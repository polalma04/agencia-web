import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

/*
 * primary: píldora de hoja con un tapón de goma a la izquierda (la acción de la página).
 * secondary: píldora de hoja sin tapón.
 * ghost: solo texto.
 */
const variants: Record<Variant, string> = {
  primary: "pill text-ink hover:bg-paper-2 !pl-1.5",
  secondary: "pill text-ink hover:bg-paper-2",
  ghost: "text-ink hover:bg-paper-2 rounded-pill",
};

const sizes: Record<Size, string> = {
  md: "min-h-12 px-5 text-[0.9375rem]",
  lg: "min-h-13 px-6 text-base",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(
    "press group inline-flex items-center justify-center gap-3 font-medium whitespace-nowrap select-none",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
    "disabled:cursor-not-allowed disabled:opacity-55 aria-disabled:cursor-not-allowed aria-disabled:opacity-55",
    variants[variant],
    sizes[size],
    className,
  );
}

type CommonProps = { variant?: Variant; size?: Size; className?: string; children: React.ReactNode };

function Cap({ size }: { size: Size }) {
  const outer = size === "lg" ? "size-10" : "size-9";
  const inner = size === "lg" ? "size-8" : "size-7";
  return (
    <span className={cn("rec", outer)} aria-hidden="true">
      <span className={cn("rec__cap", inner)}>
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
          <path d="M3 8h9m0 0L8.5 4.5M12 8l-3.5 3.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </span>
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  external,
  ...props
}: CommonProps & { href: string; external?: boolean } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const classes = buttonClasses(variant, size, className);
  const content = (
    <>
      {variant === "primary" && <Cap size={size} />}
      {children}
    </>
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...props}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...props}>
      {content}
    </Link>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: CommonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={buttonClasses(variant, size, className)} {...props}>
      {variant === "primary" && <Cap size={size} />}
      {children}
    </button>
  );
}

/**
 * Antes era una flecha pegada al texto del botón. La flecha vive ahora en el
 * tapón del botón principal; se mantiene el export para no romper llamadas.
 */
export function ButtonArrow() {
  return null;
}
