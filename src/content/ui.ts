/**
 * TEXTOS GENERALES DE LA INTERFAZ
 * Navegación, footer, formulario, cookies, WhatsApp y página 404.
 */
import { siteConfig } from "@/config/site";
import { services } from "@/content/services";

/* ─────────────── NAVEGACIÓN ─────────────── */
export const navigation = {
  main: [
    { label: "Servicios", href: "/#servicios", children: true },
    { label: "Demo", href: "/#demo" },
    { label: "Cómo trabajamos", href: "/#proceso" },
    { label: "Precios", href: "/#precios" },
    { label: "FAQ", href: "/#faq" },
  ],
  cta: { label: "Pide tu demo", href: "/#contacto" },
  skipToContent: "Saltar al contenido",
  openMenu: "Abrir menú",
  closeMenu: "Cerrar menú",
  servicesMenuLabel: "Nuestros servicios",
  homeLabel: `${siteConfig.name}, ir al inicio`,
};

/* ─────────────── FOOTER ─────────────── */
export const footer = {
  description:
    "Webs, SaaS y asistentes con IA para que tu negocio atienda, reserve y venda las 24 horas.",
  columns: [
    {
      title: "Servicios",
      links: services.map((s) => ({ label: s.name, href: `/servicios/${s.slug}` })),
    },
    {
      title: "Agencia",
      links: [
        { label: "Cómo trabajamos", href: "/#proceso" },
        { label: "Casos de uso", href: "/#sectores" },
        { label: "Precios", href: "/#precios" },
        { label: "Preguntas frecuentes", href: "/#faq" },
        { label: "Contacto", href: "/contacto" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Aviso legal", href: "/aviso-legal" },
        { label: "Política de privacidad", href: "/privacidad" },
        { label: "Política de cookies", href: "/cookies" },
      ],
    },
  ],
  cookieSettings: "Configurar cookies",
  contactTitle: "Contacto",
  socialTitle: "Síguenos",
  rights: "Todos los derechos reservados.",
  madeWith: "Hecho con cariño en España",
};

/* ─────────────── FORMULARIO DE CONTACTO ─────────────── */
export const contactForm = {
  title: "Pide tu demo gratuita",
  description: "Rellena el formulario y te contactamos en menos de 24 horas laborables.",
  fields: {
    name: { label: "Nombre", placeholder: "Tu nombre", error: "Dinos tu nombre" },
    email: { label: "Email", placeholder: "tu@email.com", error: "Introduce un email válido" },
    phone: { label: "Teléfono", placeholder: "600 000 000", optional: "(opcional)", error: "Introduce un teléfono válido" },
    service: {
      label: "¿Qué te interesa?",
      placeholder: "Elige una opción",
      options: [...services.map((s) => s.name), "Aún no lo sé, quiero asesoramiento"],
      error: "Elige una opción",
    },
    message: {
      label: "Cuéntanos sobre tu negocio",
      placeholder: "Ej.: Tengo una clínica dental y pierdo muchas llamadas cuando estoy en consulta…",
      error: "Cuéntanos un poco más (mínimo 10 caracteres)",
    },
    privacy: {
      before: "He leído y acepto la",
      link: "política de privacidad",
      error: "Debes aceptar la política de privacidad",
    },
  },
  submit: "Enviar solicitud",
  sending: "Enviando…",
  success: {
    title: "¡Mensaje recibido!",
    description: "Gracias por escribirnos. Te responderemos en menos de 24 horas laborables.",
    again: "Enviar otro mensaje",
  },
  error: "No hemos podido enviar el mensaje. Inténtalo de nuevo o escríbenos por WhatsApp.",
  notConfigured:
    "El envío automático aún no está configurado. Al pulsar el botón se abrirá tu programa de correo con el mensaje ya escrito.",
  legalNote: `Responsable: ${siteConfig.legal.ownerName}. Finalidad: responder a tu solicitud. Puedes ejercer tus derechos de acceso, rectificación y supresión escribiendo a ${siteConfig.contact.email}.`,
};

/* ─────────────── PÁGINA DE CONTACTO ─────────────── */
export const contactPage = {
  seo: {
    title: "Contacto",
    description: `Pide una demo gratuita o cuéntanos tu proyecto. Te respondemos en menos de 24 horas.`,
  },
  eyebrow: "Contacto",
  title: "Hablemos de tu negocio",
  description:
    "Cuéntanos qué necesitas y te enseñamos cómo podemos ayudarte. Sin compromiso, sin tecnicismos y en menos de 24 horas.",
  channelsTitle: "Otras formas de contactar",
  channels: {
    whatsapp: { label: "WhatsApp", description: "La forma más rápida" },
    email: { label: "Email", description: "Te respondemos en 24 h" },
    phone: { label: "Teléfono", description: siteConfig.contact.hours },
    location: { label: "Ubicación", description: "Trabajamos en remoto con toda España" },
  },
};

/* ─────────────── BOTÓN DE WHATSAPP ─────────────── */
export const whatsappButton = {
  label: "Escríbenos por WhatsApp",
  tooltip: "¿Hablamos? Te respondemos al momento",
};

/* ─────────────── COOKIES ─────────────── */
export const cookieBanner = {
  title: "Tu privacidad importa",
  description:
    "Usamos cookies propias necesarias para que la web funcione y, solo si nos das permiso, cookies de análisis para mejorarla. Puedes aceptarlas, rechazarlas o elegir cuáles permites.",
  policyLink: "Política de cookies",
  accept: "Aceptar todas",
  reject: "Rechazar",
  configure: "Configurar",
  save: "Guardar preferencias",
  back: "Volver",
  categories: [
    {
      id: "necessary",
      title: "Necesarias",
      description: "Imprescindibles para que la web funcione (por ejemplo, recordar tus preferencias de cookies). No se pueden desactivar.",
      required: true,
    },
    {
      id: "analytics",
      title: "Análisis",
      description: "Nos ayudan a entender cómo se usa la web para mejorarla. Datos agregados y anónimos.",
      required: false,
    },
    {
      id: "marketing",
      title: "Marketing",
      description: "Permiten medir campañas publicitarias y mostrarte contenido relevante.",
      required: false,
    },
  ] as const,
  alwaysOn: "Siempre activas",
};

/* ─────────────── 404 ─────────────── */
export const notFoundPage = {
  title: "Esta página se ha ido de vacaciones",
  description:
    "No encontramos lo que buscas. Puede que el enlace esté roto o que la página haya cambiado de sitio.",
  botMessage: "Ups… he buscado por todas partes y no encuentro esta página. ¿Te llevo a un sitio mejor?",
  home: "Volver al inicio",
  contact: "Hablar con nosotros",
};

/* ─────────────── PÁGINAS DE SERVICIO (textos comunes) ─────────────── */
export const servicePage = {
  breadcrumbHome: "Inicio",
  breadcrumbServices: "Servicios",
  problemEyebrow: "El problema",
  solutionEyebrow: "La solución",
  featuresEyebrow: "Funcionalidades",
  featuresTitle: "Todo lo que incluye",
  exampleEyebrow: "Ejemplo real",
  faqEyebrow: "Preguntas frecuentes",
  faqTitle: "Dudas habituales",
  otherServices: "Otros servicios",
  ctaPrimary: "Pide tu demo gratis",
  ctaSecondary: "Escríbenos por WhatsApp",
};
