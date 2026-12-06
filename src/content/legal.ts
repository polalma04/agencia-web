/**
 * TEXTOS LEGALES BASE
 * ⚠️ REVISAR: son plantillas genéricas para España (LSSI-CE, RGPD y LOPDGDD).
 * Antes de publicar, complétalas con tus datos reales en `src/config/site.ts`
 * (bloque `legal`) y que las revise un profesional.
 */
import { siteConfig } from "@/config/site";

export type LegalSection = { title: string; paragraphs?: string[]; list?: string[] };
export type LegalDoc = {
  slug: string;
  title: string;
  description: string;
  updated: string;
  sections: LegalSection[];
};

const { name, url, contact, legal } = siteConfig;

export const legalNotice =
  "Texto base genérico pendiente de revisión legal. Completa los datos del titular antes de publicar la web.";

export const legalDocs: Record<"avisoLegal" | "privacidad" | "cookies", LegalDoc> = {
  avisoLegal: {
    slug: "aviso-legal",
    title: "Aviso legal",
    description: `Información legal sobre el titular y las condiciones de uso del sitio web de ${name}.`,
    updated: "diciembre de 2026",
    sections: [
      {
        title: "1. Datos identificativos",
        paragraphs: [
          "En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa de los datos del titular de este sitio web:",
        ],
        list: [
          `Titular: ${legal.ownerName}`,
          `Nombre comercial: ${name}`,
          `NIF/CIF: ${legal.taxId}`,
          `Domicilio: ${legal.address}`,
          `Email: ${contact.email}`,
          `Teléfono: ${contact.phone}`,
          `Datos registrales: ${legal.registry}`,
        ],
      },
      {
        title: "2. Objeto",
        paragraphs: [
          `El presente aviso legal regula el acceso y uso del sitio web ${url}, cuya finalidad es informar sobre los servicios de ${name}: desarrollo de páginas web, aplicaciones SaaS y asistentes con inteligencia artificial para web, mensajería y llamadas.`,
          "El acceso al sitio web atribuye la condición de usuario e implica la aceptación de este aviso legal.",
        ],
      },
      {
        title: "3. Condiciones de uso",
        paragraphs: [
          "El usuario se compromete a hacer un uso adecuado de los contenidos y servicios del sitio web y a no emplearlos para realizar actividades ilícitas o contrarias a la buena fe y al orden público, ni para difundir contenidos de carácter racista, xenófobo, ilegal o que atenten contra los derechos humanos.",
        ],
      },
      {
        title: "4. Propiedad intelectual e industrial",
        paragraphs: [
          `Todos los contenidos del sitio web (textos, diseños, logotipos, código fuente, imágenes y demás elementos) son titularidad de ${legal.ownerName} o de terceros que han autorizado su uso, y están protegidos por la normativa de propiedad intelectual e industrial. Queda prohibida su reproducción, distribución o transformación sin autorización expresa.`,
        ],
      },
      {
        title: "5. Responsabilidad",
        paragraphs: [
          "El titular no se hace responsable de los daños derivados de interrupciones del servicio, errores técnicos, virus o del uso indebido del sitio web por parte de los usuarios. Los precios y cifras mostrados tienen carácter orientativo y no constituyen una oferta vinculante.",
          "Los enlaces a sitios de terceros se facilitan a título informativo; el titular no controla ni se responsabiliza de sus contenidos.",
        ],
      },
      {
        title: "6. Legislación aplicable y jurisdicción",
        paragraphs: [
          `Este aviso legal se rige por la legislación española. Para cualquier controversia, las partes se someten a los juzgados y tribunales que correspondan conforme a la normativa vigente, y en su caso a los de ${contact.city}.`,
        ],
      },
    ],
  },

  privacidad: {
    slug: "privacidad",
    title: "Política de privacidad",
    description: `Cómo trata ${name} tus datos personales y cómo ejercer tus derechos.`,
    updated: "diciembre de 2026",
    sections: [
      {
        title: "1. Responsable del tratamiento",
        list: [
          `Responsable: ${legal.ownerName}`,
          `NIF/CIF: ${legal.taxId}`,
          `Dirección: ${legal.address}`,
          `Email de contacto: ${contact.email}`,
        ],
      },
      {
        title: "2. Qué datos tratamos",
        paragraphs: [
          "Tratamos los datos que nos facilitas a través del formulario de contacto, WhatsApp, email o teléfono: nombre, email, teléfono, empresa, servicio de interés y el contenido de tu mensaje. Si nos das permiso, también datos de navegación mediante cookies de análisis (consulta la política de cookies).",
        ],
      },
      {
        title: "3. Finalidades y base legal",
        list: [
          "Responder a tus consultas y solicitudes de demo o presupuesto. Base legal: tu consentimiento y la aplicación de medidas precontractuales a petición tuya (art. 6.1.a y 6.1.b RGPD).",
          "Gestionar la relación contractual si contratas nuestros servicios. Base legal: ejecución del contrato (art. 6.1.b RGPD).",
          "Enviarte comunicaciones comerciales solo si lo has autorizado expresamente. Base legal: consentimiento (art. 6.1.a RGPD).",
          "Cumplir obligaciones legales, fiscales y contables. Base legal: obligación legal (art. 6.1.c RGPD).",
        ],
      },
      {
        title: "4. Plazo de conservación",
        paragraphs: [
          "Conservaremos tus datos mientras sean necesarios para atender tu solicitud o mantener la relación comercial y, después, durante los plazos legalmente exigidos. Las consultas que no deriven en contratación se eliminarán como máximo a los 12 meses.",
        ],
      },
      {
        title: "5. Destinatarios",
        paragraphs: [
          "No cedemos tus datos a terceros salvo obligación legal. Contamos con proveedores que actúan como encargados del tratamiento (alojamiento web, servicio de formularios, email y herramientas de mensajería), con los que tenemos firmados los contratos exigidos por el RGPD. Si alguno está fuera del Espacio Económico Europeo, las transferencias se realizan con las garantías adecuadas (cláusulas contractuales tipo o decisiones de adecuación).",
        ],
      },
      {
        title: "6. Tus derechos",
        paragraphs: [
          `Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad, así como retirar tu consentimiento en cualquier momento, escribiendo a ${contact.email} e indicando el derecho que deseas ejercer.`,
          "Si consideras que no hemos tratado tus datos correctamente, puedes presentar una reclamación ante la Agencia Española de Protección de Datos (www.aepd.es).",
        ],
      },
      {
        title: "7. Seguridad",
        paragraphs: [
          "Aplicamos las medidas técnicas y organizativas apropiadas para garantizar la confidencialidad, integridad y disponibilidad de tus datos.",
        ],
      },
    ],
  },

  cookies: {
    slug: "cookies",
    title: "Política de cookies",
    description: `Qué cookies utiliza ${name}, para qué sirven y cómo gestionarlas.`,
    updated: "diciembre de 2026",
    sections: [
      {
        title: "1. ¿Qué son las cookies?",
        paragraphs: [
          "Las cookies son pequeños archivos que se guardan en tu navegador cuando visitas una web. Permiten, por ejemplo, recordar tus preferencias o saber cómo se usa el sitio para mejorarlo. También usamos tecnologías similares como el almacenamiento local (localStorage).",
        ],
      },
      {
        title: "2. Cookies que utilizamos",
        list: [
          "Técnicas o necesarias (propias): guardan tu elección sobre las cookies (clave «cookie-consent» en el almacenamiento local). Son imprescindibles y no requieren consentimiento. Duración: hasta que borres los datos del navegador.",
          "Análisis (propias o de terceros): solo se activan si las aceptas. Nos permiten medir visitas y uso de la web de forma agregada. [REVISAR: indica la herramienta concreta, p. ej. Plausible, Google Analytics, y su duración].",
          "Marketing (terceros): solo se activan si las aceptas. Permiten medir campañas publicitarias. [REVISAR: indica las herramientas concretas o elimina esta categoría si no la usas].",
        ],
      },
      {
        title: "3. Cómo gestionar tu consentimiento",
        paragraphs: [
          "Al entrar por primera vez te mostramos un aviso para aceptar, rechazar o configurar las cookies no necesarias. Puedes cambiar tu decisión en cualquier momento desde el enlace «Configurar cookies» del pie de página o con el botón de esta página.",
          "También puedes bloquear o eliminar las cookies desde la configuración de tu navegador (Chrome, Firefox, Safari, Edge…). Ten en cuenta que, si bloqueas las necesarias, algunas funciones podrían no funcionar correctamente.",
        ],
      },
      {
        title: "4. Actualizaciones",
        paragraphs: [
          `${name} puede modificar esta política para adaptarla a cambios legales o técnicos. Te recomendamos revisarla periódicamente.`,
        ],
      },
    ],
  },
};
