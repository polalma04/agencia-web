/**
 * ─────────────────────────────────────────────────────────────
 *  CONFIGURACIÓN CENTRAL DE LA AGENCIA
 * ─────────────────────────────────────────────────────────────
 *  Cambia aquí el nombre, el eslogan y los datos de contacto.
 *  Todo el sitio (logo, textos, SEO, footer, WhatsApp, páginas
 *  legales…) lee estos valores: no hay que tocar nada más.
 */

export const siteConfig = {
  /** Nombre comercial. Aparece en el logo, títulos, SEO y textos. */
  name: "NOMBRE AGENCIA",

  /**
   * Siglas para el logotipo (el cuadrado del logo y el favicon).
   * Déjalo vacío ("") y se calculan solas a partir de `name`.
   */
  initials: "",

  /** Eslogan corto (header, footer, Open Graph). */
  slogan: "Atiende, vende y crece en piloto automático",

  /** Descripción para buscadores y redes (máx. ~160 caracteres). */
  description:
    "Agencia digital para pymes: páginas web, SaaS a medida y asistentes con IA para tu web, WhatsApp, Instagram y llamadas. Atiende 24/7 y capta más clientes.",

  /**
   * URL pública del sitio, sin barra final.
   * Se puede sobrescribir con la variable de entorno NEXT_PUBLIC_SITE_URL.
   */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),

  /** Idioma y región. */
  locale: "es_ES",

  contact: {
    email: "hola@tudominio.com",
    /** Teléfono tal y como se muestra en la web. */
    phone: "+34 600 000 000",
    /** Teléfono en formato internacional, sin espacios (para enlaces tel:). */
    phoneHref: "+34600000000",
    /** Ciudad / zona que aparece en el footer y en los datos estructurados. */
    city: "Madrid",
    region: "Comunidad de Madrid",
    country: "ES",
    /** Horario de atención humana (el bot está 24/7). */
    hours: "De lunes a viernes, de 9:00 a 19:00",
  },

  whatsapp: {
    /** Número en formato internacional SIN "+" ni espacios. */
    number: "34600000000",
    /** Mensaje que se escribe solo al abrir el chat. */
    defaultMessage:
      "¡Hola! Vengo de vuestra web y me gustaría pedir una demo gratuita.",
  },

  /** Redes sociales. Deja la cadena vacía ("") para ocultar una red. */
  social: {
    instagram: "https://instagram.com/tuagencia",
    linkedin: "https://linkedin.com/company/tuagencia",
    tiktok: "",
    x: "",
    youtube: "",
  },

  /**
   * Datos del titular para las páginas legales.
   * ⚠️ REVISAR: rellena con los datos reales antes de publicar.
   */
  legal: {
    ownerName: "[Razón social o nombre del titular]",
    taxId: "[NIF/CIF]",
    address: "[Dirección postal completa]",
    registry: "[Datos registrales, si es sociedad]",
  },
} as const;

/** Siglas del logo (calculadas si `initials` está vacío). */
export function getInitials(): string {
  const custom: string = siteConfig.initials;
  if (custom) return custom.slice(0, 3).toUpperCase();
  const words = siteConfig.name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

/** Enlace de WhatsApp con mensaje opcional. */
export function getWhatsAppUrl(message: string = siteConfig.whatsapp.defaultMessage) {
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

/** Redes activas (las que tienen URL). */
export function getActiveSocials() {
  return (Object.entries(siteConfig.social) as [keyof typeof siteConfig.social, string][])
    .filter(([, url]) => url.length > 0)
    .map(([network, url]) => ({ network, url }));
}

/**
 * Endpoint del formulario de contacto (Formspree u otro compatible).
 * Se define con la variable NEXT_PUBLIC_FORM_ENDPOINT. Ej.:
 *   NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/abcdwxyz
 */
export const formEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "";
