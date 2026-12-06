/**
 * Gestión del consentimiento de cookies (RGPD / LSSI).
 * Se guarda en localStorage. Para cargar analítica solo con permiso:
 *
 *   import { getConsent, onConsentChange } from "@/lib/consent";
 *   if (getConsent()?.analytics) { ...cargar script... }
 */
export type Consent = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
  version: number;
};

const KEY = "cookie-consent";
/** Sube este número si cambias las categorías: se volverá a pedir el consentimiento. */
const VERSION = 1;
export const CONSENT_EVENT = "cookie-consent-change";
export const OPEN_SETTINGS_EVENT = "open-cookie-settings";

export function getConsent(): Consent | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Consent;
    return parsed.version === VERSION ? parsed : null;
  } catch {
    return null;
  }
}

export function saveConsent(choice: { analytics: boolean; marketing: boolean }) {
  const consent: Consent = {
    necessary: true,
    analytics: choice.analytics,
    marketing: choice.marketing,
    updatedAt: new Date().toISOString(),
    version: VERSION,
  };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(consent));
  } catch {
    /* modo privado: se ignora */
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: consent }));
  return consent;
}

export function onConsentChange(cb: (c: Consent) => void) {
  const handler = (e: Event) => cb((e as CustomEvent<Consent>).detail);
  window.addEventListener(CONSENT_EVENT, handler);
  return () => window.removeEventListener(CONSENT_EVENT, handler);
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
}
