"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { ButtonArrow, ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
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
    <header className="fixed inset-x-0 top-0 z-50">
      <a
        href="#contenido"
        className="sr-only rounded-full bg-accent px-4 py-2 font-semibold text-bg focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60]"
      >
        {navigation.skipToContent}
      </a>
      <div
        className={cn(
          "border-b transition-[background-color,border-color,backdrop-filter] duration-300",
          solid
            ? "border-white/[0.07] bg-bg/80 backdrop-blur-xl backdrop-saturate-150"
            : "border-transparent bg-transparent",
        )}
      >
        <Container className="flex h-16 items-center justify-between gap-4 md:h-[4.5rem]">
          <Link href="/" className="press -m-1 rounded-xl p-1">
            <Logo id="logo-header" />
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
                      className="flex h-10 items-center gap-1 rounded-full px-3.5 text-sm font-medium text-muted transition-colors duration-150 hover:text-fg"
                    >
                      {item.label}
                      <ChevronDown
                        size={15}
                        aria-hidden="true"
                        className={cn("transition-transform duration-200", servicesOpen && "rotate-180")}
                      />
                    </button>
                    <AnimatePresence>
                      {servicesOpen && (
                        <m.div
                          id="menu-servicios"
                          initial={{ opacity: 0, y: 6, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 4, scale: 0.98, transition: { duration: 0.12 } }}
                          transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                          style={{ transformOrigin: "top center" }}
                          className="absolute top-full left-1/2 w-[34rem] -translate-x-1/2 pt-2"
                        >
                          <div className="rounded-3xl bg-surface/95 p-2 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08),0_24px_60px_-12px_rgb(0_0_0/0.7)] backdrop-blur-xl">
                            <p className="px-4 pt-3 pb-2 font-mono text-[11px] tracking-[0.14em] text-subtle uppercase">
                              {navigation.servicesMenuLabel}
                            </p>
                            <ul className="grid grid-cols-2 gap-1">
                              {services.map((s) => (
                                <li key={s.slug} className={s.slug === "bots-de-voz" ? "col-span-2" : undefined}>
                                  <Link
                                    href={`/servicios/${s.slug}`}
                                    className="group/item flex gap-3 rounded-2xl p-3 transition-colors duration-150 hover:bg-white/[0.05]"
                                  >
                                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
                                      <Icon name={s.icon} size={18} />
                                    </span>
                                    <span>
                                      <span className="block text-sm font-semibold text-fg">{s.name}</span>
                                      <span className="mt-0.5 line-clamp-2 block text-[13px] leading-snug text-muted">
                                        {s.title}
                                      </span>
                                    </span>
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
                      className="flex h-10 items-center rounded-full px-3.5 text-sm font-medium text-muted transition-colors duration-150 hover:text-fg"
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
              <ButtonLink href={navigation.cta.href} size="md" className="h-10">
                {navigation.cta.label}
                <ButtonArrow />
              </ButtonLink>
            </div>
            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="menu-movil"
              aria-label={mobileOpen ? navigation.closeMenu : navigation.openMenu}
              onClick={() => setMobileOpen((v) => !v)}
              className="press grid size-11 place-items-center rounded-full text-fg hover:bg-white/[0.06] lg:hidden"
            >
              {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </Container>
      </div>

      {/* Menú móvil */}
      <AnimatePresence>
        {mobileOpen && (
          <m.div
            id="menu-movil"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6, transition: { duration: 0.15 } }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto bg-bg/97 backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="Menú móvil">
              <Container className="flex min-h-full flex-col gap-8 py-8">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.14em] text-subtle uppercase">
                    {navigation.servicesMenuLabel}
                  </p>
                  <ul className="mt-3 grid gap-1">
                    {services.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/servicios/${s.slug}`}
                          className="flex items-center gap-3 rounded-2xl py-2.5 text-lg font-medium"
                        >
                          <span className="grid size-9 place-items-center rounded-xl bg-accent-soft text-accent">
                            <Icon name={s.icon} size={18} />
                          </span>
                          {s.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <ul className="grid gap-1 border-t border-line pt-6">
                  {navigation.main
                    .filter((i) => !i.children)
                    .map((item) => (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="block py-2.5 font-display text-2xl font-semibold tracking-tight"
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
                  <ButtonArrow />
                </ButtonLink>
              </Container>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
