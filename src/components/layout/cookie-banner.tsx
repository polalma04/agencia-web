"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Cookie } from "lucide-react";
import { cookieBanner as t } from "@/content/ui";
import { getConsent, OPEN_SETTINGS_EVENT, openCookieSettings, saveConsent } from "@/lib/consent";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

type Prefs = { analytics: boolean; marketing: boolean };

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [view, setView] = useState<"main" | "settings">("main");
  const [prefs, setPrefs] = useState<Prefs>({ analytics: false, marketing: false });
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stored = getConsent();
    if (stored) return;
    // Pequeño retraso para no competir con la carga inicial
    const id = window.setTimeout(() => setVisible(true), 600);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    const open = () => {
      const stored = getConsent();
      if (stored) setPrefs({ analytics: stored.analytics, marketing: stored.marketing });
      setView("settings");
      setVisible(true);
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, open);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, open);
  }, []);

  // Avisar al resto de la página (botón de WhatsApp) de la altura del banner
  useEffect(() => {
    const root = document.documentElement;
    if (!visible || !ref.current) {
      delete root.dataset.cookieBanner;
      return;
    }
    root.dataset.cookieBanner = "open";
    const el = ref.current;
    const ro = new ResizeObserver(() => root.style.setProperty("--cookie-banner-h", `${el.offsetHeight}px`));
    ro.observe(el);
    return () => {
      ro.disconnect();
      delete root.dataset.cookieBanner;
    };
  }, [visible, view]);

  const decide = (choice: Prefs) => {
    saveConsent(choice);
    setPrefs(choice);
    setVisible(false);
    window.setTimeout(() => setView("main"), 300);
  };

  return (
    <AnimatePresence>
      {visible && (
        <m.div
          ref={ref}
          role="dialog"
          aria-modal="false"
          aria-labelledby="cookie-title"
          aria-describedby="cookie-desc"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10, transition: { duration: 0.15 } }}
          transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
          className="fixed inset-x-3 bottom-3 z-[70] sm:right-auto sm:bottom-5 sm:left-5 sm:w-[26rem]"
        >
          <div className="rounded-3xl bg-surface-2/95 p-5 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1),0_24px_60px_-12px_rgb(0_0_0/0.8)] backdrop-blur-xl sm:p-6">
            <div className="flex items-center gap-2.5">
              <span className="grid size-8 place-items-center rounded-full bg-accent-soft text-accent">
                <Cookie size={16} aria-hidden="true" />
              </span>
              <h2 id="cookie-title" className="text-base font-bold">
                {t.title}
              </h2>
            </div>

            {view === "main" ? (
              <>
                <p id="cookie-desc" className="mt-3 text-sm leading-relaxed text-muted">
                  {t.description}{" "}
                  <Link href="/cookies" className="text-fg underline decoration-white/30 underline-offset-2 hover:decoration-accent">
                    {t.policyLink}
                  </Link>
                  .
                </p>
                {/* Aceptar y rechazar con el mismo peso visual (criterio AEPD) */}
                <div className="mt-5 grid grid-cols-2 gap-2">
                  <Button variant="secondary" onClick={() => decide({ analytics: false, marketing: false })}>
                    {t.reject}
                  </Button>
                  <Button variant="secondary" onClick={() => decide({ analytics: true, marketing: true })}>
                    {t.accept}
                  </Button>
                  <Button variant="ghost" className="col-span-2 h-10 text-muted" onClick={() => setView("settings")}>
                    {t.configure}
                  </Button>
                </div>
              </>
            ) : (
              <>
                <p id="cookie-desc" className="sr-only">
                  {t.description}
                </p>
                <ul className="mt-4 space-y-2">
                  {t.categories.map((cat) => {
                    const checked = cat.required ? true : prefs[cat.id as keyof Prefs];
                    return (
                      <li key={cat.id} className="rounded-2xl bg-white/[0.03] p-3.5 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.06)]">
                        <div className="flex items-center justify-between gap-4">
                          <label htmlFor={`cookie-${cat.id}`} className="text-sm font-semibold">
                            {cat.title}
                          </label>
                          {cat.required ? (
                            <span className="font-mono text-[11px] text-subtle uppercase">{t.alwaysOn}</span>
                          ) : (
                            <button
                              id={`cookie-${cat.id}`}
                              type="button"
                              role="switch"
                              aria-checked={checked}
                              onClick={() => setPrefs((p) => ({ ...p, [cat.id]: !p[cat.id as keyof Prefs] }))}
                              className={cn(
                                "relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200",
                                checked ? "bg-accent" : "bg-white/15",
                              )}
                            >
                              <span
                                className={cn(
                                  "absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow transition-transform duration-200 ease-out",
                                  checked && "translate-x-5",
                                )}
                              />
                            </button>
                          )}
                        </div>
                        <p className="mt-1.5 text-[13px] leading-snug text-muted">{cat.description}</p>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <Button variant="secondary" onClick={() => decide({ analytics: false, marketing: false })}>
                    {t.reject}
                  </Button>
                  <Button variant="secondary" onClick={() => decide(prefs)}>
                    {t.save}
                  </Button>
                  <Button variant="ghost" className="col-span-2 h-10 text-muted" onClick={() => decide({ analytics: true, marketing: true })}>
                    {t.accept}
                  </Button>
                </div>
              </>
            )}
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}

/** Botón para reabrir la configuración (footer, página de cookies). */
export function CookieSettingsButton({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <button type="button" onClick={openCookieSettings} className={className}>
      {children}
    </button>
  );
}
