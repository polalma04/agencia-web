/**
 * CONTENIDO DE LA PÁGINA DE INICIO
 * Todos los textos de la home están aquí. Edítalos sin tocar los componentes.
 */
import type { IconName } from "@/components/ui/icon";

/* ─────────────── HERO ─────────────── */
export const hero = {
  title: "Tu negocio atiende aunque tú no estés",
  description: "Webs y asistentes con IA que contestan a tus clientes al instante.",
  primaryCta: { label: "Pide tu demo gratis", href: "/#contacto" },
  secondaryCta: { label: "Ver servicios", href: "/#servicios" },
};

/** Conversación animada del móvil del hero. */
export const heroChat = {
  contactName: "Clínica Dental Sonrisa",
  contactStatus: "Asistente virtual en línea",
  channel: "WhatsApp",
  messages: [
    { from: "user", text: "Hola! Tenéis cita mañana para una limpieza?", time: "22:47" },
    { from: "bot", text: "¡Hola, Marta! 😊 Sí, mañana tenemos hueco a las 10:30 y a las 17:00. ¿Cuál te viene mejor?", time: "22:47" },
    { from: "user", text: "A las 17:00 perfecto", time: "22:48" },
    { from: "bot", text: "¡Hecho! ✅ Cita confirmada mañana a las 17:00 con la Dra. López. Te recordaré la cita por la mañana.", time: "22:48" },
  ] as { from: "user" | "bot"; text: string; time: string }[],
  /** Agenda de mañana: la cita que reserva el asistente aparece al final de la conversación. */
  agenda: {
    label: "Agenda de mañana",
    hours: ["9", "10", "11", "12", "13", "16", "17", "18", "19"],
    /** Horas ocupadas de ejemplo (índices de `hours`). */
    busy: [0, 2, 3, 5, 7],
    /** Huecos ofrecidos por el asistente (índices de `hours`). */
    offered: [1, 6],
    booked: { index: 6, title: "Marta, limpieza", note: "Nueva cita agendada fuera de horario" },
  },
};

/* ─────────────── BARRA DE CONFIANZA ─────────────── */
/**
 * ⚠️ CIFRAS PROVISIONALES: sustitúyelas por datos reales.
 * Mientras `provisional` sea true, se muestra una nota discreta en la web.
 */
export const trustBar = {
  provisional: true,
  provisionalNote: "Cifras de ejemplo",
  stats: [
    { value: 40, suffix: "+", label: "proyectos lanzados" },
    { value: 12000, suffix: "+", label: "horas ahorradas a nuestros clientes" },
    { value: 24, suffix: "/7", label: "atención sin descanso" },
    { value: 3, suffix: " s", label: "de tiempo medio de respuesta" },
  ],
};

/* ─────────────── DEMO INTERACTIVA ─────────────── */
export const demoSection = {
  eyebrow: "Demo interactiva",
  title: "Pruébalo tú mismo",
  description:
    "Así funcionaría un asistente en la web de tu negocio. Elige un sector y hazle preguntas: pide cita, consulta precios o pregunta por el horario.",
  note: "Demo con respuestas predefinidas. Tu asistente real se entrena con la información de tu negocio.",
  points: [
    { icon: "zap", text: "Responde en segundos, a cualquier hora" },
    { icon: "user-check", text: "Recoge los datos de quien quiere comprar" },
    { icon: "headphones", text: "Pasa la conversación a tu equipo cuando hace falta" },
  ] as { icon: IconName; text: string }[],
};

/* ─────────────── CÓMO TRABAJAMOS ─────────────── */
export const processSection = {
  eyebrow: "Cómo trabajamos",
  title: "De la primera llamada a tu bot funcionando, en 4 pasos",
  description: "Un proceso claro, con plazos cerrados y sin tecnicismos. Siempre sabrás en qué punto estamos.",
  steps: [
    { icon: "search", title: "Análisis", duration: "Semana 1", weeks: [1, 1], description: "Conocemos tu negocio, tus clientes y qué tareas te roban más tiempo. Te proponemos la solución y un presupuesto cerrado." },
    { icon: "pen-line", title: "Diseño", duration: "Semana 1-2", weeks: [1, 2], description: "Diseñamos la web y las conversaciones del asistente con tu tono de marca. Lo revisas y lo ajustamos hasta que te encante." },
    { icon: "code", title: "Desarrollo", duration: "Semana 2-4", weeks: [2, 4], description: "Lo construimos, lo entrenamos con tu información y lo conectamos con tus herramientas: agenda, CRM, tienda…" },
    { icon: "rocket", title: "Lanzamiento y soporte", duration: "Siempre", weeks: [5, 5], description: "Lo ponemos en marcha, formamos a tu equipo y seguimos mejorándolo cada mes con datos reales." },
  ] as { icon: IconName; title: string; duration: string; weeks: [number, number]; description: string }[],
  /** Columnas de la línea de tiempo del proceso. La 5 es "después del lanzamiento". */
  weekLabels: ["Semana 1", "Semana 2", "Semana 3", "Semana 4", "Después"],
};

/* ─────────────── CASOS POR SECTOR ─────────────── */
export const sectorsSection = {
  eyebrow: "Casos de uso",
  title: "Lo que haría un asistente en tu negocio",
  description: "Cada sector tiene sus preguntas y sus tareas repetitivas. Así es como las automatizamos.",
  sectors: [
    {
      id: "clinica",
      icon: "stethoscope",
      label: "Clínica",
      title: "Clínicas dentales, de fisioterapia y estética",
      quote: "“Perdíamos llamadas cada vez que estábamos en consulta.”",
      tasks: [
        "Da, cambia y cancela citas según tu agenda real",
        "Envía recordatorios y reduce las ausencias",
        "Responde dudas sobre tratamientos, precios y seguros",
        "Atiende llamadas mientras estás con un paciente",
      ],
      channels: ["Teléfono", "WhatsApp", "Web"],
      metric: { value: "−35 %", label: "de ausencias a citas" },
    },
    {
      id: "restaurante",
      icon: "utensils",
      label: "Restaurante",
      title: "Restaurantes, bares y cafeterías",
      quote: "“El teléfono sonaba en pleno servicio y no podíamos cogerlo.”",
      tasks: [
        "Gestiona reservas por WhatsApp, Instagram y teléfono",
        "Informa sobre la carta, alérgenos y horarios",
        "Toma pedidos para recoger o a domicilio",
        "Pide reseñas en Google después de la visita",
      ],
      channels: ["WhatsApp", "Instagram", "Teléfono"],
      metric: { value: "+28 %", label: "de reservas fuera de horario" },
    },
    {
      id: "inmobiliaria",
      icon: "home",
      label: "Inmobiliaria",
      title: "Inmobiliarias y agencias de alquiler",
      quote: "“Dedicábamos horas a contestar a curiosos que no iban a comprar.”",
      tasks: [
        "Filtra a los interesados por presupuesto, zona y plazos",
        "Responde dudas de cada inmueble al instante",
        "Agenda visitas en el calendario de cada agente",
        "Llama a los nuevos contactos de los portales en minutos",
      ],
      channels: ["Web", "WhatsApp", "Teléfono"],
      metric: { value: "×2", label: "visitas cualificadas" },
    },
    {
      id: "ecommerce",
      icon: "shopping-bag",
      label: "E-commerce",
      title: "Tiendas online y comercios",
      quote: "“Siempre las mismas preguntas: ¿dónde está mi pedido?, ¿hacéis envíos?”",
      tasks: [
        "Resuelve el estado de pedidos, envíos y devoluciones",
        "Recomienda productos según lo que busca cada cliente",
        "Recupera carritos abandonados por WhatsApp",
        "Atiende en varios idiomas sin ampliar el equipo",
      ],
      channels: ["Web", "WhatsApp", "Instagram"],
      metric: { value: "−60 %", label: "de consultas repetitivas" },
    },
  ] as {
    id: string;
    icon: IconName;
    label: string;
    title: string;
    quote: string;
    tasks: string[];
    channels: string[];
    metric: { value: string; label: string };
  }[],
  /** ⚠️ Las métricas de cada sector son ejemplos ilustrativos. */
  metricNote: "Resultado orientativo",
};

/* ─────────────── PLANES Y PRECIOS ─────────────── */
/**
 * Cambia aquí los precios. `price` es el número que aparece tras "desde".
 * `monthly` es la cuota mensual opcional (deja "" si no aplica).
 */
export const pricingSection = {
  eyebrow: "Precios orientativos",
  title: "Planes claros, sin letra pequeña",
  description: "Precios de partida para que te hagas una idea. Tras analizar tu caso te damos un presupuesto cerrado.",
  taxNote: "IVA no incluido. Sin permanencia en las cuotas mensuales.",
  plans: [
    {
      name: "Presencia",
      description: "Para negocios que necesitan una web profesional que capte clientes.",
      price: "690",
      monthly: "",
      features: [
        "Web o landing a medida (hasta 5 secciones)",
        "Diseño adaptado al móvil",
        "SEO local básico y Google Business",
        "Formulario y botón de WhatsApp",
        "Alojamiento el primer año",
      ],
      cta: "Quiero mi web",
      featured: false,
    },
    {
      name: "Atención 24/7",
      description: "Un asistente con IA que atiende y reserva por ti en un canal.",
      price: "490",
      monthly: "59",
      features: [
        "Bot para web, WhatsApp o Instagram",
        "Entrenado con la información de tu negocio",
        "Reservas y captación de contactos",
        "Traspaso a una persona",
        "Informe mensual y mejoras continuas",
      ],
      cta: "Quiero mi asistente",
      featured: true,
      badge: "El más elegido",
    },
    {
      name: "Crecimiento",
      description: "Web + asistentes en todos tus canales, conectados entre sí.",
      price: "1.490",
      monthly: "129",
      features: [
        "Todo lo del plan Presencia",
        "Asistente en web, WhatsApp e Instagram",
        "Integración con tu agenda o CRM",
        "Recordatorios y seguimientos automáticos",
        "Soporte prioritario",
      ],
      cta: "Quiero crecer",
      featured: false,
    },
  ],
  custom: {
    name: "A medida",
    description: "Bots de voz, SaaS, integraciones complejas o varios centros. Diseñamos una solución exacta para tu caso.",
    cta: "Pedir presupuesto",
  },
  fromLabel: "desde",
  currency: "€",
  monthlyLabel: "/mes",
  setupLabel: "pago inicial",
};

/* ─────────────── TESTIMONIOS ─────────────── */
/**
 * ⚠️ CONTENIDO PROVISIONAL — TESTIMONIOS DE EJEMPLO.
 * Sustitúyelos por opiniones reales (con permiso del cliente) antes de publicar.
 * Mientras `placeholder` sea true, cada tarjeta muestra la etiqueta "Ejemplo"
 * para que nunca se publiquen como reales por error.
 */
export const testimonialsSection = {
  eyebrow: "Testimonios",
  title: "Negocios que ya no pierden clientes",
  description: "Lo que cuentan quienes ya han automatizado su atención.",
  placeholder: true,
  placeholderLabel: "Ejemplo",
  testimonials: [
    {
      quote: "Antes perdíamos llamadas cada vez que estábamos con un paciente. Ahora el asistente da las citas solo y la agenda está llena. Es como tener una recepcionista más.",
      name: "Laura Martín",
      role: "Directora de una clínica de fisioterapia",
      city: "Valencia",
    },
    {
      quote: "El bot de WhatsApp gestiona casi todas las reservas, incluso de madrugada. Nos ha quitado un montón de trabajo durante el servicio.",
      name: "Javier Ortega",
      role: "Propietario de un restaurante",
      city: "Sevilla",
    },
    {
      quote: "Nos hicieron la web nueva y un asistente que filtra a los interesados. Ahora solo hacemos visitas con gente que de verdad quiere comprar.",
      name: "Carmen Ruiz",
      role: "Gerente de una inmobiliaria",
      city: "Málaga",
    },
  ],
};

/* ─────────────── FAQ ─────────────── */
export const faqSection = {
  eyebrow: "Preguntas frecuentes",
  title: "Resolvemos tus dudas",
  description: "¿No encuentras la tuya? Escríbenos y te respondemos en menos de 24 horas.",
  items: [
    { question: "¿Cuánto cuesta un chatbot o un bot de WhatsApp?", answer: "Nuestros asistentes parten de un pago inicial de 490 € más una cuota mensual desde 59 € que incluye el uso de la IA, el mantenimiento y las mejoras. El precio final depende de los canales y las integraciones que necesites; te damos un presupuesto cerrado antes de empezar." },
    { question: "¿Cuánto tardáis en tenerlo funcionando?", answer: "Un asistente para un canal suele estar listo en 2-3 semanas. Una web corporativa, en 4-6 semanas. Los proyectos a medida los planificamos por fases con fechas cerradas." },
    { question: "¿El bot entiende audios de WhatsApp?", answer: "Sí. Transcribe las notas de voz y responde con normalidad, igual que si te hubieran escrito. También puede interpretar fotos, como una receta o una captura." },
    { question: "¿Se integra con mi web actual?", answer: "Sí. El chatbot se instala con una línea de código en WordPress, Wix, Shopify, Webflow o cualquier web a medida. No hace falta rehacer tu web." },
    { question: "¿Y si el cliente quiere hablar con una persona?", answer: "El asistente detecta cuándo hace falta una persona y avisa a tu equipo por WhatsApp, email o teléfono, con un resumen de la conversación para no hacer repetir nada al cliente." },
    { question: "¿Puede equivocarse o inventarse cosas?", answer: "Lo configuramos para que responda solo con la información que tú nos das. Si no sabe algo, lo reconoce y ofrece el contacto con tu equipo. Además, revisamos las conversaciones para mejorarlo cada mes." },
    { question: "¿Necesito conocimientos técnicos?", answer: "Ninguno. Nos encargamos de todo: configuración, integraciones y mantenimiento. Tú solo nos cuentas cómo funciona tu negocio." },
    { question: "¿Puedo usar mi número de WhatsApp actual?", answer: "Sí. Lo conectamos a la API oficial de WhatsApp Business, lo que evita bloqueos y te permite seguir respondiendo tú cuando quieras." },
    { question: "¿Cumple con el RGPD?", answer: "Sí. Trabajamos con proveedores que alojan los datos en la UE o con garantías adecuadas, informamos al usuario de que habla con un asistente y firmamos contigo el contrato de encargado del tratamiento." },
    { question: "¿Hay permanencia?", answer: "No. Las cuotas mensuales son sin permanencia: si no te aporta valor, puedes darte de baja con un mes de preaviso. La web y los contenidos son tuyos." },
  ],
};

/* ─────────────── CTA FINAL + CONTACTO ─────────────── */
export const finalCta = {
  eyebrow: "Empieza hoy",
  title: "¿Cuántos clientes se te escapan cada semana?",
  description:
    "Pide una demo gratuita y te enseñamos cómo funcionaría un asistente con la información de tu negocio. Sin compromiso y en 30 minutos.",
  bullets: [
    "Demo personalizada para tu negocio",
    "Presupuesto cerrado en 48 horas",
    "Sin permanencia ni letra pequeña",
  ],
  contactTitle: "¿Prefieres hablar ya?",
  whatsappLabel: "Escríbenos por WhatsApp",
  emailLabel: "Envíanos un email",
  phoneLabel: "Llámanos",
};

