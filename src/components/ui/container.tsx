import { cn } from "@/lib/cn";

/** Contenedor único de la web: 1440px de máximo, centrado; en pantallas grandes crecen los márgenes. */
export function Container({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("container", className)} {...props} />;
}
