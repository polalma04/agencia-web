"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { navigation } from "@/content/ui";
import { services } from "@/content/services";
import { cn } from "@/lib/cn";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLLIElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Fondo del header al hacer scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Cerrar menús al cambiar de página
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMobileOpen(false);
    setServicesOpen(false);
  }

  // Bloquear scroll del body con el menú móvil abierto + Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  // Cerrar el desplegable de servicios al hacer clic fuera o con Escape
  useEffect(() => {
    if (!servicesOpen) return;
    const onClick = (e: MouseEvent) => {
      if (!dropdownRef.current?.contains(e.target as Node)) setServicesOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setServicesOpen(false);
    document.addEventListener("mousedown", onClick);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      window.removeEventListener("keydown", onKey);
    };
  }, [servicesOpen]);

  const solid = scrolled || mobileOpen;

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-3 sm:pt-4">
      <a
        href="#contenido"
        className="sr-only rounded-pill bg-ink px-4 py-2 font-medium text-paper focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60]"
      >
        {navigation.skipToContent}
      </a>
      <Container>
        <div
          className={cn(
            "flex h-16 items-center justify-between gap-4 rounded-pill py-2 pr-2 pl-5 transition-[background-color,box-shadow] duration-[var(--dur-short)]",
            solid
              ? "bg-sheet/85 shadow-[0_0_0_1px_var(--shade-1),0_12px_28px_-16px_var(--shade-2)] backdrop-blur-xl"
              : "bg-transparent",
          )}
        >
          <Link href="/" className="rounded-pill">
            <Logo />
            <span className="sr-only">, {navigation.homeLabel}</span>
          </Link>

          {/* Navegación de escritorio */}
          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navigation.main.map((item) =>
                item.children ? (
                  <li
                    key={item.label}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => window.matchMedia("(hover: hover)").matches && setServicesOpen(true)}
                    onMouseLeave={() => window.matchMedia("(hover: hover)").matches && setServicesOpen(false)}
                  >
                    <button
                      type="button"
                      aria-expanded={servicesOpen}
                      aria-controls="menu-servicios"
                      onClick={() => setServicesOpen((v) => !v)}
                      className="flex h-11 items-center gap-1 rounded-pill px-4 text-[0.9375rem] text-ink-2 transition-colors duration-[var(--dur-short)] hover:bg-paper-2 hover:text-ink"
                    >
                      {item.label}
                      <ChevronDown
                        size={15}
                        aria-hidden="true"
                        className={cn("transition-transform duration-[var(--dur-short)]", servicesOpen && "rotate-180")}
                      />
                    </button>
                    <AnimatePresence>
                      {servicesOpen && (
                        <m.div
                          id="menu-servicios"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 4, transition: { duration: 0.12 } }}
                          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute top-full left-1/2 w-[30rem] -translate-x-1/2 pt-3"
                        >
                          <div className="sheet-lift rounded-card p-2">
                            <p className="px-4 pt-3 pb-2 text-sm text-muted">{navigation.servicesMenuLabel}</p>
                            <ul className="grid">
                              {services.map((s) => (
                                <li key={s.slug}>
                                  <Link
                                    href={`/servicios/${s.slug}`}
                                    className="flex items-baseline justify-between gap-6 rounded-inner px-4 py-3 transition-colors duration-[var(--dur-short)] hover:bg-paper-2"
                                  >
                                    <span className="font-medium text-ink">{s.name}</span>
                                    <span className="truncate text-sm text-muted">{s.tags[0]}</span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </m.div>
                      )}
                    </AnimatePresence>
                  </li>
                ) : (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="flex h-11 items-center rounded-pill px-4 text-[0.9375rem] text-ink-2 transition-colors duration-[var(--dur-short)] hover:bg-paper-2 hover:text-ink"
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <ButtonLink href={navigation.cta.href} variant="secondary" size="md">
                {navigation.cta.label}
              </ButtonLink>
            </div>
            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="menu-movil"
              aria-label={mobileOpen ? navigation.closeMenu : navigation.openMenu}
              onClick={() => setMobileOpen((v) => !v)}
              className="press grid size-12 place-items-center rounded-pill text-ink hover:bg-paper-2 lg:hidden"
            >
              {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </Container>

      {/* Menú móvil */}
      <AnimatePresence>
        {mobileOpen && (
          <m.div
            id="menu-movil"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6, transition: { duration: 0.15 } }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-[5.5rem] bottom-0 overflow-y-auto bg-paper lg:hidden"
          >
            <nav aria-label="Menú móvil">
              <Container className="flex min-h-full flex-col gap-8 py-6">
                <div>
                  <p className="text-sm text-muted">{navigation.servicesMenuLabel}</p>
                  <ul className="mt-2 grid">
                    {services.map((s) => (
                      <li key={s.slug} className="border-b border-rule">
                        <Link href={`/servicios/${s.slug}`} className="block py-3.5 text-lg font-medium text-ink">
                          {s.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <ul className="grid">
                  {navigation.main
                    .filter((i) => !i.children)
                    .map((item) => (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="block py-2 text-[1.75rem] font-semibold tracking-[-0.02em] text-ink"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                </ul>
                <ButtonLink
                  href={navigation.cta.href}
                  size="lg"
                  onClick={() => setMobileOpen(false)}
                  className="mt-auto w-full"
                >
                  {navigation.cta.label}
                </ButtonLink>
              </Container>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
