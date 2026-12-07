import { cn } from "@/lib/cn";

/**
 * Cabecera de sección: un título y, como mucho, una línea debajo.
 * Sin "eyebrow": el título se presenta solo. `eyebrow` se acepta y se ignora
 * para no romper el contenido existente.
 */
export function SectionHeading({
  title,
  description,
  align = "left",
  as: Tag = "h2",
  id,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  as?: "h1" | "h2";
  id?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-4", align === "center" && "items-center text-center", className)}>
      <Tag id={id} className={Tag === "h1" ? "max-w-[18ch]" : "max-w-[22ch]"}>
        {title}
      </Tag>
      {description && <p className="lead text-muted">{description}</p>}
    </div>
  );
}

