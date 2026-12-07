import { NextResponse, type NextRequest } from "next/server";
import { services } from "@/content/services";

const validSlugs = new Set(services.map((s) => s.slug));

/**
 * Devuelve un 404 real (no solo la página de error) cuando alguien entra
 * en /servicios/<algo-que-no-existe>. Así Google no lo indexa como página válida.
 */
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (slug && !validSlugs.has(slug)) {
    return NextResponse.rewrite(new URL("/pagina-no-encontrada", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/servicios/:slug+",
};
