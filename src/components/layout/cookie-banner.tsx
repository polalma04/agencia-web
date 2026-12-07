"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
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
    const id = window.setTimeout(() => setVisible(true), 0);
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
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-3 bottom-3 z-[70] sm:right-auto sm:bottom-5 sm:left-5 sm:w-[24rem]"
        >
          <div className="sheet-lift rounded-card p-5">
            <h2 id="cookie-title" className="text-base font-semibold tracking-normal">
              {t.title}
            </h2>

            {view === "main" ? (
              <>
                <p id="cookie-desc" className="mt-2 text-sm leading-relaxed text-ink-2">
                  {t.description}{" "}
                  <Link href="/cookies" className="text-accent underline underline-offset-2">
                    {t.policyLink}
                  </Link>
                  .
                </p>
                {/* Aceptar y rechazar con el mismo peso visual (criterio AEPD) */}
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <Button variant="secondary" onClick={() => decide({ analytics: false, marketing: false })}>
                    {t.reject}
                  </Button>
                  <Button variant="secondary" onClick={() => decide({ analytics: true, marketing: true })}>
                    {t.accept}
                  </Button>
                  <Button variant="ghost" className="col-span-2 text-ink-2" onClick={() => setView("settings")}>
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
                      <li key={cat.id} className="rounded-inner bg-paper-2 p-3.5">
                        <div className="flex items-center justify-between gap-4">
                          <label htmlFor={`cookie-${cat.id}`} className="text-sm font-medium text-ink">
                            {cat.title}
                          </label>
                          {cat.required ? (
                            <span className="text-sm text-muted">{t.alwaysOn}</span>
                          ) : (
                            <button
                              id={`cookie-${cat.id}`}
                              type="button"
                              role="switch"
                              aria-checked={checked}
                              onClick={() => setPrefs((p) => ({ ...p, [cat.id]: !p[cat.id as keyof Prefs] }))}
                              className={cn(
                                "relative h-6 w-11 shrink-0 rounded-pill transition-colors duration-[var(--dur-short)]",
                                checked ? "bg-accent" : "bg-paper-3 shadow-[inset_0_1px_2px_var(--shade-2)]",
                              )}
                            >
                              <span
                                className={cn(
                                  "absolute top-0.5 left-0.5 size-5 rounded-pill bg-sheet shadow-[0_1px_2px_var(--shade-2)] transition-transform duration-[var(--dur-short)] ease-[var(--ease-in-out)]",
                                  checked && "translate-x-5",
                                )}
                              />
                            </button>
                          )}
                        </div>
                        <p className="mt-1.5 text-sm leading-snug text-ink-2">{cat.description}</p>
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
                  <Button variant="ghost" className="col-span-2 text-ink-2" onClick={() => decide({ analytics: true, marketing: true })}>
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
