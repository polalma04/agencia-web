/**
 * CONTENIDO DE LOS SERVICIOS
 * Se usa en la home (tarjetas) y en cada página /servicios/[slug].
 * Edita los textos libremente; el `slug` es la URL de la página.
 */
import { siteConfig } from "@/config/site";
import type { IconName } from "@/components/ui/icon";

export type ChatLine = { from: "user" | "bot"; text: string };

export type Service = {
  slug: string;
  icon: IconName;
  /** Nombre corto (menú, selector del formulario). */
  name: string;
  /** Titular de la tarjeta en la home. */
  title: string;
  /** Beneficio principal en una frase. */
  benefit: string;
  /** Etiquetas cortas que se muestran en la tarjeta. */
  tags: string[];
  seo: { title: string; description: string };
  hero: { eyebrow: string; title: string; description: string };
  problem: { title: string; points: string[] };
  solution: { title: string; description: string; points: string[] };
  features: { icon: IconName; title: string; description: string }[];
  example: {
    title: string;
    description: string;
    /** Título de la ventana del ejemplo (p. ej. nombre del negocio ficticio). */
    context: string;
    channel: "web" | "whatsapp" | "instagram" | "voice" | "browser";
    lines: ChatLine[];
  };
  faq: { question: string; answer: string }[];
  cta: { title: string; description: string };
};

export const services: Service[] = [
  {
    slug: "desarrollo-web",
    icon: "monitor",
    name: "Páginas web",
    title: "Páginas web que venden",
    benefit:
      "Webs corporativas, landings y tiendas online rápidas, bonitas y pensadas para convertir visitas en clientes.",
    tags: ["Corporativas", "Landings", "E-commerce"],
    seo: {
      title: "Diseño y desarrollo de páginas web para pymes",
      description:
        "Creamos webs corporativas, landings y tiendas online rápidas, optimizadas para Google y pensadas para captar clientes. Presupuesto cerrado y sin sorpresas.",
    },
    hero: {
      eyebrow: "Desarrollo web",
      title: "Una web que trabaja para ti, no un folleto bonito",
      description:
        "Diseñamos y programamos webs a medida que cargan al instante, se ven perfectas en el móvil y llevan al visitante directo a reservar, comprar o pedir presupuesto.",
    },
    problem: {
      title: "¿Te suena alguno de estos problemas?",
      points: [
        "Tu web es lenta, se ve mal en el móvil o lleva años sin actualizarse.",
        "Recibes visitas, pero casi nadie te llama ni rellena el formulario.",
        "No apareces en Google cuando alguien busca lo que ofreces en tu zona.",
        "Cada cambio pequeño depende de alguien que tarda semanas en responder.",
      ],
    },
    solution: {
      title: "Diseño a medida, tecnología moderna y foco en resultados",
      description:
        "Partimos de tu negocio y de tus clientes, no de una plantilla. Cada página tiene un objetivo claro y todo está medido para que sepas qué funciona.",
      points: [
        "Diseño único alineado con tu marca",
        "Carga en menos de 2 segundos",
        "SEO técnico y local desde el primer día",
        "Panel sencillo para editar textos e imágenes",
      ],
    },
    features: [
      { icon: "smartphone", title: "Pensada para el móvil", description: "Más del 70 % de tus visitas llegan desde el móvil. Diseñamos primero para ellas." },
      { icon: "gauge", title: "Velocidad extrema", description: "Tecnología moderna (Next.js) y alojamiento optimizado. Google premia las webs rápidas." },
      { icon: "search", title: "SEO local", description: "Estructura, metadatos y datos de Google Business para que te encuentren en tu ciudad." },
      { icon: "shopping-bag", title: "Tienda online", description: "Catálogo, pagos con tarjeta y Bizum, envíos y gestión de pedidos sin complicaciones." },
      { icon: "pen-line", title: "Fácil de editar", description: "Cambia textos, fotos o precios tú mismo, sin tocar código ni llamar a nadie." },
      { icon: "bar-chart", title: "Medición clara", description: "Analítica respetuosa con la privacidad para saber de dónde vienen tus clientes." },
    ],
    example: {
      title: "Ejemplo: web para una academia de idiomas",
      description:
        "Landing con prueba de nivel online, calendario de cursos y botón de matrícula. Las solicitudes llegan directamente al correo y al WhatsApp de la academia.",
      context: "academia-ejemplo.es",
      channel: "browser",
      lines: [
        { from: "bot", text: "Inglés para adultos · Grupos reducidos · Centro de Valencia" },
        { from: "user", text: "Hacer prueba de nivel gratis →" },
        { from: "bot", text: "¡Listo! Nivel B1. Te recomendamos el grupo de martes y jueves a las 19:00." },
        { from: "user", text: "Reservar plaza" },
      ],
    },
    faq: [
      { question: "¿Cuánto tarda en estar lista una web?", answer: "Una landing suele estar en 2-3 semanas y una web corporativa completa en 4-6 semanas. Una tienda online, de 6 a 10 semanas según el catálogo." },
      { question: "¿Podré modificar la web yo mismo?", answer: "Sí. Te dejamos un panel sencillo para cambiar textos, imágenes, precios o entradas del blog, y te enseñamos a usarlo en una videollamada." },
      { question: "¿El dominio y el alojamiento están incluidos?", answer: "Te ayudamos a registrar el dominio a tu nombre (es tuyo siempre). El alojamiento del primer año está incluido en la mayoría de los planes." },
      { question: "Ya tengo web, ¿podéis mejorarla en lugar de hacer una nueva?", answer: "Claro. Primero hacemos una auditoría gratuita y te decimos con honestidad si compensa mejorarla o empezar de cero." },
    ],
    cta: {
      title: "¿Hablamos de tu nueva web?",
      description: "Cuéntanos qué necesitas y te enviamos una propuesta con precio cerrado en 48 horas.",
    },
  },
  {
    slug: "desarrollo-saas",
    icon: "layers",
    name: "SaaS a medida",
    title: "Aplicaciones web a medida",
    benefit:
      "Herramientas internas, portales de clientes y plataformas SaaS que eliminan el Excel y el trabajo manual.",
    tags: ["Paneles", "Portales", "Automatización"],
    seo: {
      title: "Desarrollo de SaaS y aplicaciones web a medida",
      description:
        "Desarrollamos aplicaciones web y SaaS a medida para empresas: paneles de gestión, portales de clientes, reservas y automatizaciones. Del prototipo a producción.",
    },
    hero: {
      eyebrow: "Desarrollo de SaaS",
      title: "El software exacto que tu empresa necesita",
      description:
        "Convertimos tus procesos en una aplicación web propia: rápida, segura y fácil de usar. Sin licencias que no usas y sin adaptar tu negocio a un programa genérico.",
    },
    problem: {
      title: "Cuando las herramientas genéricas se quedan cortas",
      points: [
        "Tu equipo pierde horas copiando datos entre hojas de cálculo y programas.",
        "Pagas varias suscripciones que no hablan entre sí.",
        "Los clientes te piden información que solo tú puedes consultar a mano.",
        "Tienes una idea de producto digital, pero no sabes por dónde empezar.",
      ],
    },
    solution: {
      title: "De la idea al producto, por fases y sin riesgos",
      description:
        "Empezamos con un prototipo clicable para validar la idea antes de invertir en desarrollo. Después construimos por entregas cortas para que veas avances cada semana.",
      points: [
        "Prototipo navegable en 2 semanas",
        "Entregas semanales con demo",
        "Código y datos 100 % tuyos",
        "Integración con tus herramientas actuales",
      ],
    },
    features: [
      { icon: "layout-dashboard", title: "Paneles de gestión", description: "Toda la información de tu negocio en un solo sitio, con permisos por usuario." },
      { icon: "users", title: "Portal de clientes", description: "Tus clientes consultan pedidos, citas, facturas o documentos sin llamarte." },
      { icon: "calendar", title: "Reservas y agendas", description: "Sistemas de citas con recordatorios automáticos y pagos por adelantado." },
      { icon: "plug", title: "Integraciones", description: "Conectamos con tu CRM, ERP, pasarela de pago, Google Workspace o cualquier API." },
      { icon: "shield", title: "Seguridad y RGPD", description: "Servidores en la UE, copias de seguridad diarias y control de accesos." },
      { icon: "sparkles", title: "IA integrada", description: "Resúmenes automáticos, clasificación de documentos o asistentes dentro de tu app." },
    ],
    example: {
      title: "Ejemplo: portal para una gestoría",
      description:
        "Los clientes suben sus facturas desde el móvil, la IA las clasifica sola y el equipo de la gestoría ve en un panel qué falta de cada cliente antes de cada trimestre.",
      context: "Portal de clientes · Gestoría",
      channel: "browser",
      lines: [
        { from: "user", text: "📎 factura_luz_marzo.pdf subida" },
        { from: "bot", text: "Clasificada como Suministros · 84,20 € · IVA 21 %. Ya está en tu trimestre." },
        { from: "user", text: "¿Qué me falta para el T1?" },
        { from: "bot", text: "Solo 2 facturas de proveedores. Te aviso si no llegan antes del día 15." },
      ],
    },
    faq: [
      { question: "¿Cuánto cuesta desarrollar un SaaS?", answer: "Depende del alcance. Un primer producto mínimo (MVP) suele empezar en torno a 4.000-6.000 €. Tras una reunión de análisis te damos un presupuesto cerrado por fases." },
      { question: "¿De quién es el código?", answer: "Tuyo. Al terminar cada fase te entregamos el código fuente y los accesos. No hay permanencia ni dependencia obligatoria con nosotros." },
      { question: "¿Podéis continuar un proyecto que empezó otra empresa?", answer: "Sí, tras revisar el código. Te diremos con transparencia el estado en el que está y qué conviene hacer." },
      { question: "¿Quién mantiene la aplicación después?", answer: "Ofrecemos planes de mantenimiento mensuales con soporte, actualizaciones de seguridad y pequeñas mejoras incluidas." },
    ],
    cta: {
      title: "Cuéntanos tu idea",
      description: "En una llamada de 30 minutos te decimos si es viable, cuánto costaría y cómo lo haríamos.",
    },
  },
  {
    slug: "chatbots-web",
    icon: "message-square",
    name: "Chatbots para webs",
    title: "Chatbots con IA para tu web",
    benefit:
      "Un asistente que atiende a cada visita al momento, resuelve dudas y te pasa los contactos ya cualificados.",
    tags: ["Atención 24/7", "Captación de leads", "IA"],
    seo: {
      title: "Chatbot con IA para tu página web",
      description:
        "Asistentes con inteligencia artificial que atienden a las visitas de tu web 24/7, responden dudas con tu información y captan clientes potenciales.",
    },
    hero: {
      eyebrow: "Chatbots para webs",
      title: "Tu mejor comercial, despierto las 24 horas",
      description:
        "Un asistente con IA entrenado con la información de tu negocio que responde al instante, recomienda tus servicios y recoge los datos de quienes quieren comprar.",
    },
    problem: {
      title: "Las visitas se van sin preguntar",
      points: [
        "La mayoría de visitantes abandona tu web sin dejar sus datos.",
        "Respondes siempre las mismas preguntas por correo y teléfono.",
        "Fuera de horario, las consultas se quedan sin contestar hasta el día siguiente.",
        "Los chatbots “de botones” que has visto frustran más de lo que ayudan.",
      ],
    },
    solution: {
      title: "Un asistente que entiende y conoce tu negocio",
      description:
        "Lo entrenamos con tus servicios, precios, horarios y políticas. Responde con naturalidad, sabe cuándo pasar la conversación a una persona y nunca se inventa lo que no sabe.",
      points: [
        "Respuestas con tu información, no genéricas",
        "Captura nombre, email y teléfono",
        "Traspaso a una persona cuando hace falta",
        "Se instala en cualquier web en minutos",
      ],
    },
    features: [
      { icon: "brain", title: "Entrenado con tus datos", description: "Webs, PDFs, catálogos o preguntas frecuentes: aprende de lo que ya tienes." },
      { icon: "user-check", title: "Cualificación de leads", description: "Hace las preguntas clave y te envía solo los contactos con intención real." },
      { icon: "calendar", title: "Reserva citas", description: "Se conecta a tu calendario y agenda sin idas y venidas." },
      { icon: "languages", title: "Multidioma", description: "Atiende en español, inglés, francés… y detecta el idioma del visitante." },
      { icon: "headphones", title: "Traspaso humano", description: "Si la consulta lo requiere, avisa a tu equipo por email, WhatsApp o Slack." },
      { icon: "bar-chart", title: "Informes", description: "Qué preguntan tus clientes, cuántos leads capta y qué dudas no estaban resueltas." },
    ],
    example: {
      title: "Ejemplo: asistente para una inmobiliaria",
      description:
        "El bot filtra a los interesados según presupuesto y zona, propone pisos disponibles y agenda la visita directamente en el calendario del agente.",
      context: "Asistente · Inmobiliaria",
      channel: "web",
      lines: [
        { from: "user", text: "Busco un piso de 3 habitaciones en Ruzafa, hasta 300.000 €" },
        { from: "bot", text: "Tengo 2 opciones que encajan: uno de 95 m² por 289.000 € y otro de 102 m² con terraza por 299.000 €. ¿Quieres verlos?" },
        { from: "user", text: "El de la terraza, ¿se puede visitar el sábado?" },
        { from: "bot", text: "Sí, el sábado a las 11:00 o a las 12:30. ¿A nombre de quién lo reservo?" },
      ],
    },
    faq: [
      { question: "¿Puede inventarse respuestas?", answer: "Lo configuramos para que responda solo con tu información. Si no sabe algo, lo dice y ofrece hablar con una persona." },
      { question: "¿Funciona con mi web actual?", answer: "Sí. Se instala con una línea de código en WordPress, Wix, Shopify, Webflow o cualquier web a medida." },
      { question: "¿Qué pasa con la privacidad de las conversaciones?", answer: "Usamos proveedores que cumplen el RGPD, avisamos al usuario de que habla con un asistente y puedes borrar los datos cuando quieras." },
      { question: "¿Tiene coste mensual?", answer: "Sí, una cuota que incluye el uso de la IA, el alojamiento, el mantenimiento y las mejoras. Te lo detallamos sin letra pequeña." },
    ],
    cta: {
      title: "Pruébalo con tu propia web",
      description: "Te preparamos una demo gratuita entrenada con la información de tu negocio.",
    },
  },
  {
    slug: "bots-whatsapp-instagram",
    icon: "message-circle",
    name: "Bots de WhatsApp e Instagram",
    title: "Bots para WhatsApp e Instagram",
    benefit:
      "Responde mensajes, gestiona reservas y vende por los canales donde ya están tus clientes, sin estar pegado al móvil.",
    tags: ["WhatsApp Business", "Instagram DM", "Reservas"],
    seo: {
      title: "Bots de WhatsApp e Instagram para negocios",
      description:
        "Automatiza la atención por WhatsApp e Instagram: respuestas al instante, reservas, pedidos y recordatorios. Integración oficial con la API de WhatsApp Business.",
    },
    hero: {
      eyebrow: "Bots de mensajería",
      title: "Contesta cada WhatsApp en segundos, aunque estés trabajando",
      description:
        "Un asistente que responde mensajes de WhatsApp e Instagram con tu tono, toma reservas, envía recordatorios y cierra ventas mientras tú atiendes lo importante.",
    },
    problem: {
      title: "El móvil no para y no das abasto",
      points: [
        "Pasas horas al día contestando los mismos mensajes.",
        "Pierdes clientes porque tardas en responder (o se te olvida).",
        "Las reservas por mensaje se apuntan a mano y hay errores.",
        "Los DM de Instagram se acumulan sin respuesta.",
      ],
    },
    solution: {
      title: "Atención inmediata con tu voz de marca",
      description:
        "Conectamos tu número de forma oficial con la API de WhatsApp Business y tu cuenta de Instagram. El bot atiende lo repetitivo y te avisa solo cuando hace falta una persona.",
      points: [
        "Integración oficial de Meta (sin riesgo de bloqueos)",
        "Entiende texto, audios y fotos",
        "Reservas y pedidos conectados a tu sistema",
        "Recordatorios automáticos para reducir ausencias",
      ],
    },
    features: [
      { icon: "mic", title: "Entiende audios", description: "Transcribe y responde notas de voz, igual que haría una persona." },
      { icon: "calendar", title: "Reservas y citas", description: "Consulta disponibilidad real y confirma al momento. Adiós a la libreta." },
      { icon: "bell", title: "Recordatorios", description: "Avisos antes de la cita con opción de confirmar o cambiar. Menos plantones." },
      { icon: "shopping-bag", title: "Ventas y pedidos", description: "Catálogo, carrito y enlace de pago dentro de la conversación." },
      { icon: "instagram", title: "Instagram DM", description: "Responde mensajes y comentarios, y convierte seguidores en clientes." },
      { icon: "users", title: "Bandeja compartida", description: "Tu equipo puede intervenir en cualquier conversación desde el ordenador." },
    ],
    example: {
      title: "Ejemplo: reservas para un restaurante",
      description:
        "El bot toma reservas por WhatsApp a cualquier hora, comprueba la disponibilidad real de mesas, pide alergias y envía un recordatorio el mismo día.",
      context: "Restaurante · WhatsApp",
      channel: "whatsapp",
      lines: [
        { from: "user", text: "Hola! Mesa para 4 este viernes a las 21:30?" },
        { from: "bot", text: "¡Hola! 😊 El viernes a las 21:30 tenemos mesa en terraza o en el salón. ¿Cuál preferís?" },
        { from: "user", text: "Terraza. Uno de nosotros es celíaco" },
        { from: "bot", text: "Perfecto, reservado: viernes 21:30, 4 personas, terraza. Lo anoto para cocina 🌾 ¡Os esperamos!" },
      ],
    },
    faq: [
      { question: "¿Puedo seguir usando mi número de WhatsApp?", answer: "Sí. Lo migramos a la API oficial de WhatsApp Business. Te explicamos el proceso; normalmente se hace en un día." },
      { question: "¿El bot entiende audios?", answer: "Sí. Transcribe las notas de voz y responde por escrito (o con audio, si lo prefieres)." },
      { question: "¿Meta cobra por los mensajes?", answer: "Meta aplica una tarifa por conversación según el tipo de mensaje. En la mayoría de pymes son pocos euros al mes; te lo calculamos antes de empezar." },
      { question: "¿Puedo intervenir en una conversación?", answer: "Cuando quieras. Desde una bandeja compartida ves todas las conversaciones y puedes tomar el control en cualquier momento." },
    ],
    cta: {
      title: "Deja de vivir pegado al móvil",
      description: "Te enseñamos en una demo cómo respondería el bot a tus clientes reales.",
    },
  },
  {
    slug: "bots-de-voz",
    icon: "phone",
    name: "Bots de voz",
    title: "Agentes de voz para llamadas",
    benefit:
      "Una voz natural que contesta el teléfono, da citas, resuelve dudas y llama a tus clientes potenciales por ti.",
    tags: ["Llamadas entrantes", "Llamadas salientes", "Citas"],
    seo: {
      title: "Bots de voz con IA para atender llamadas",
      description:
        "Agentes de voz con inteligencia artificial que contestan y hacen llamadas: citas, soporte y cualificación de clientes. Voz natural en español, 24/7.",
    },
    hero: {
      eyebrow: "Bots de voz",
      title: "Nunca más una llamada perdida",
      description:
        "Un agente de voz con IA que habla con naturalidad, entiende a tus clientes y resuelve la llamada: da citas, responde dudas o pasa la llamada a tu equipo cuando hace falta.",
    },
    problem: {
      title: "Cada llamada sin contestar es un cliente que llama a otro",
      points: [
        "No puedes atender el teléfono mientras estás con un cliente.",
        "Fuera de horario las llamadas se pierden (y no todos dejan mensaje).",
        "Tu equipo dedica horas a confirmar citas y hacer seguimientos.",
        "Contratar más personal para el teléfono no es rentable.",
      ],
    },
    solution: {
      title: "Una recepcionista virtual que nunca se cansa",
      description:
        "Configuramos un agente con voz natural en español de España, entrenado con tu información y conectado a tu agenda. Atiende varias llamadas a la vez y te deja un resumen de cada una.",
      points: [
        "Voz natural, sin menús de “pulse 1”",
        "Atiende llamadas simultáneas",
        "Resumen y grabación de cada llamada",
        "Transferencia a una persona cuando hace falta",
      ],
    },
    features: [
      { icon: "phone-incoming", title: "Llamadas entrantes", description: "Contesta al primer tono, entiende el motivo y lo resuelve o deriva." },
      { icon: "phone-outgoing", title: "Llamadas salientes", description: "Confirma citas, reactiva clientes o cualifica contactos de tus campañas." },
      { icon: "calendar", title: "Gestión de citas", description: "Da, cambia y cancela citas directamente en tu calendario o software." },
      { icon: "file-text", title: "Resúmenes automáticos", description: "Recibe por email o WhatsApp un resumen de cada llamada con los datos clave." },
      { icon: "languages", title: "Varios idiomas", description: "Español, catalán, inglés… y acentos naturales." },
      { icon: "shield", title: "Cumplimiento", description: "Aviso de grabación, consentimiento y datos alojados en la UE." },
    ],
    example: {
      title: "Ejemplo: recepción de una clínica de fisioterapia",
      description:
        "El agente atiende las llamadas mientras los fisios están en consulta, da citas según la agenda real y envía por WhatsApp la confirmación al paciente.",
      context: "Llamada entrante · Clínica",
      channel: "voice",
      lines: [
        { from: "bot", text: "Clínica Fisio Centro, buenos días, soy Lucía, la asistente virtual. ¿En qué puedo ayudarte?" },
        { from: "user", text: "Quería cita para esta semana, tengo una contractura en la espalda." },
        { from: "bot", text: "Vaya, lo siento. Tengo hueco el jueves a las 18:00 o el viernes a las 10:30. ¿Qué te va mejor?" },
        { from: "user", text: "El jueves." },
        { from: "bot", text: "Perfecto, te he reservado el jueves a las 18:00. Te envío la confirmación por WhatsApp. ¡Que te mejores!" },
      ],
    },
    faq: [
      { question: "¿Se nota que es una máquina?", answer: "La voz es muy natural y conversa sin menús. Aun así, por transparencia, el agente se presenta como asistente virtual." },
      { question: "¿Puedo mantener mi número de teléfono?", answer: "Sí. Puedes desviar las llamadas a tu número actual (siempre, si no contestas o fuera de horario) o usar un número nuevo." },
      { question: "¿Cuánto cuesta por minuto?", answer: "Trabajamos con una cuota mensual que incluye un paquete de minutos. Para la mayoría de pymes sale mucho más barato que una persona a media jornada." },
      { question: "¿Qué pasa si el cliente pide hablar con una persona?", answer: "El agente transfiere la llamada a tu equipo o, si no hay nadie disponible, toma nota y programa la devolución de la llamada." },
    ],
    cta: {
      title: "Escucha cómo sonaría tu agente",
      description: "Te preparamos una llamada de prueba con la información de tu negocio. Gratis y sin compromiso.",
    },
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

/** Texto común de la sección de servicios en la home. */
export const servicesSection = {
  eyebrow: "Servicios",
  title: "Todo lo que necesitas para atender y vender más",
  description: `En ${siteConfig.name} unimos diseño, desarrollo e inteligencia artificial para que tu negocio esté disponible siempre, en todos los canales.`,
  linkLabel: "Ver servicio",
};
