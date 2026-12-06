/**
 * GUION DE LA DEMO INTERACTIVA (chat simulado, sin IA real)
 *
 * Cada sector es un pequeño árbol de conversación:
 *  - `nodes`: lo que dice el bot y los botones de respuesta rápida.
 *  - `keywords`: si el usuario escribe a mano, se busca la primera palabra
 *    clave que aparezca y se salta a ese nodo. Si no hay coincidencia, se usa
 *    `fallback`.
 */
import type { IconName } from "@/components/ui/icon";

export type DemoNode = {
  messages: string[];
  options?: { label: string; next: string }[];
};

export type DemoScript = {
  id: string;
  label: string;
  icon: IconName;
  businessName: string;
  businessTagline: string;
  start: string;
  fallback: string;
  keywords: { words: string[]; next: string }[];
  nodes: Record<string, DemoNode>;
};

export const demoUi = {
  inputPlaceholder: "Escribe tu pregunta…",
  send: "Enviar",
  restart: "Reiniciar conversación",
  typing: "El asistente está escribiendo",
  online: "En línea · responde al instante",
  sectorLabel: "Elige un sector",
  poweredBy: "Asistente creado por",
};

const commonMenu = (items: [string, string][]) => items.map(([label, next]) => ({ label, next }));

export const demoScripts: DemoScript[] = [
  {
    id: "clinica",
    label: "Clínica",
    icon: "stethoscope",
    businessName: "Clínica Dental Sonrisa",
    businessTagline: "Asistente virtual",
    start: "start",
    fallback: "fallback",
    keywords: [
      { words: ["cita", "reserv", "hueco", "turno"], next: "cita" },
      { words: ["precio", "cuesta", "cuánto", "cuanto", "tarifa", "€"], next: "precios" },
      { words: ["horario", "hora", "abr", "cierr"], next: "horario" },
      { words: ["seguro", "mutua", "adeslas", "sanitas", "dkv"], next: "seguros" },
      { words: ["persona", "humano", "llamar", "teléfono", "telefono"], next: "humano" },
      { words: ["urgencia", "dolor", "duele"], next: "urgencia" },
    ],
    nodes: {
      start: {
        messages: ["¡Hola! 👋 Soy el asistente de Clínica Dental Sonrisa.", "¿En qué te puedo ayudar?"],
        options: commonMenu([["Pedir cita", "cita"], ["Precios", "precios"], ["Horario", "horario"], ["¿Aceptáis mi seguro?", "seguros"]]),
      },
      cita: {
        messages: ["¡Genial! ¿Qué tratamiento necesitas?"],
        options: commonMenu([["Limpieza dental", "cita_dia"], ["Revisión", "cita_dia"], ["Tengo dolor", "urgencia"]]),
      },
      cita_dia: {
        messages: ["Estos son los próximos huecos libres:"],
        options: commonMenu([["Mañana 10:30", "cita_datos"], ["Mañana 17:00", "cita_datos"], ["Jueves 12:00", "cita_datos"]]),
      },
      cita_datos: {
        messages: [
          "¡Reservado! ✅",
          "En una web real ahora te pediría nombre y teléfono, la cita se guardaría en la agenda de la clínica y recibirías un recordatorio por WhatsApp.",
        ],
        options: commonMenu([["Ver precios", "precios"], ["Volver al inicio", "start"]]),
      },
      precios: {
        messages: [
          "Algunos precios orientativos:",
          "• Primera visita y revisión: gratis\n• Limpieza dental: 45 €\n• Blanqueamiento: desde 250 €",
          "¿Quieres que te reserve una revisión gratuita?",
        ],
        options: commonMenu([["Sí, pedir cita", "cita_dia"], ["¿Financiáis?", "financiacion"]]),
      },
      financiacion: {
        messages: ["Sí, financiamos tratamientos a partir de 300 € hasta en 12 meses sin intereses. 😊"],
        options: commonMenu([["Pedir cita", "cita"], ["Volver al inicio", "start"]]),
      },
      horario: {
        messages: ["Abrimos de lunes a viernes de 9:00 a 20:00 y los sábados de 10:00 a 14:00.", "Yo estoy disponible 24/7 para darte cita. 😉"],
        options: commonMenu([["Pedir cita", "cita"], ["¿Dónde estáis?", "ubicacion"]]),
      },
      ubicacion: {
        messages: ["Estamos en Calle Mayor 12, a 2 minutos del metro. Hay parking público justo enfrente. 🚗"],
        options: commonMenu([["Pedir cita", "cita"], ["Volver al inicio", "start"]]),
      },
      seguros: {
        messages: ["Trabajamos con las principales aseguradoras. Dime cuál tienes y te confirmo la cobertura, o te paso con recepción para revisarlo."],
        options: commonMenu([["Hablar con una persona", "humano"], ["Pedir cita", "cita"]]),
      },
      urgencia: {
        messages: ["Siento que tengas dolor. 😟 Guardamos huecos cada día para urgencias.", "Te puedo dar cita hoy a las 18:30. ¿Te la reservo?"],
        options: commonMenu([["Sí, resérvala", "cita_datos"], ["Hablar con una persona", "humano"]]),
      },
      humano: {
        messages: ["¡Claro! He avisado a recepción y te llamarán en unos minutos. 📞", "En una web real, aquí la clínica recibiría un aviso con el resumen de la conversación."],
        options: commonMenu([["Volver al inicio", "start"]]),
      },
      fallback: {
        messages: ["Esta es una demo con respuestas predefinidas y no tengo esa respuesta. 🙈", "Un asistente real se entrena con toda la información de tu negocio. Prueba con una de estas opciones:"],
        options: commonMenu([["Pedir cita", "cita"], ["Precios", "precios"], ["Horario", "horario"]]),
      },
    },
  },
  {
    id: "restaurante",
    label: "Restaurante",
    icon: "utensils",
    businessName: "La Taberna del Puerto",
    businessTagline: "Reservas y pedidos",
    start: "start",
    fallback: "fallback",
    keywords: [
      { words: ["mesa", "reserv", "cenar", "comer"], next: "reserva" },
      { words: ["carta", "menú", "menu", "plato", "comida"], next: "carta" },
      { words: ["alerg", "celiac", "celíac", "gluten", "vegano", "vegetariano"], next: "alergias" },
      { words: ["horario", "hora", "abr", "cierr"], next: "horario" },
      { words: ["domicilio", "llevar", "recoger", "pedido"], next: "pedido" },
    ],
    nodes: {
      start: {
        messages: ["¡Hola! 🍤 Bienvenido a La Taberna del Puerto.", "¿Qué te apetece?"],
        options: commonMenu([["Reservar mesa", "reserva"], ["Ver la carta", "carta"], ["Pedir para llevar", "pedido"], ["Alergias", "alergias"]]),
      },
      reserva: {
        messages: ["¡Perfecto! ¿Para cuántas personas?"],
        options: commonMenu([["2 personas", "reserva_dia"], ["4 personas", "reserva_dia"], ["6 o más", "grupo"]]),
      },
      reserva_dia: {
        messages: ["¿Qué día y a qué hora?"],
        options: commonMenu([["Hoy 21:00", "reserva_ok"], ["Viernes 21:30", "reserva_ok"], ["Sábado 14:00", "reserva_ok"]]),
      },
      reserva_ok: {
        messages: ["¡Mesa reservada! ✅ Te enviaremos un recordatorio el mismo día.", "¿Alguien del grupo tiene alguna alergia o intolerancia?"],
        options: commonMenu([["Sí", "alergias"], ["No, gracias", "fin"]]),
      },
      grupo: {
        messages: ["Para grupos de 6 o más tenemos menús cerrados desde 35 € por persona. Te paso con el encargado para cerrarlo. 🙌"],
        options: commonMenu([["Ver la carta", "carta"], ["Volver al inicio", "start"]]),
      },
      carta: {
        messages: ["Nuestros imprescindibles:", "• Arroz a banda: 16 €\n• Pulpo a la brasa: 19 €\n• Croquetas de jamón: 9 €\n• Tarta de queso: 6 €", "Menú del día (L-V): 14,90 €"],
        options: commonMenu([["Reservar mesa", "reserva"], ["Pedir para llevar", "pedido"]]),
      },
      alergias: {
        messages: ["Lo apuntamos para cocina. 👨‍🍳 Tenemos carta de alérgenos y opciones sin gluten y vegetarianas en casi todos los platos."],
        options: commonMenu([["Reservar mesa", "reserva"], ["Volver al inicio", "start"]]),
      },
      pedido: {
        messages: ["¡Claro! Puedes recogerlo en el local o pedirlo a domicilio (zona centro).", "En una web real, aquí verías la carta con fotos, añadirías platos al carrito y pagarías con tarjeta o Bizum."],
        options: commonMenu([["Ver la carta", "carta"], ["Volver al inicio", "start"]]),
      },
      horario: {
        messages: ["Abrimos de martes a domingo, de 13:00 a 16:00 y de 20:00 a 23:30. Los lunes descansamos. 😴"],
        options: commonMenu([["Reservar mesa", "reserva"], ["Volver al inicio", "start"]]),
      },
      fin: {
        messages: ["¡Genial! Os esperamos. 🙌"],
        options: commonMenu([["Volver al inicio", "start"]]),
      },
      fallback: {
        messages: ["Esta es una demo con respuestas predefinidas y no tengo esa respuesta. 🙈", "Prueba con una de estas opciones:"],
        options: commonMenu([["Reservar mesa", "reserva"], ["Ver la carta", "carta"], ["Horario", "horario"]]),
      },
    },
  },
  {
    id: "inmobiliaria",
    label: "Inmobiliaria",
    icon: "home",
    businessName: "Hogar Norte Inmobiliaria",
    businessTagline: "Asesor virtual",
    start: "start",
    fallback: "fallback",
    keywords: [
      { words: ["compr", "piso", "casa", "busco"], next: "comprar" },
      { words: ["alquil", "alquiler"], next: "alquilar" },
      { words: ["vend", "tasa", "valor"], next: "vender" },
      { words: ["visita", "ver"], next: "visita" },
      { words: ["hipoteca", "financ"], next: "hipoteca" },
    ],
    nodes: {
      start: {
        messages: ["¡Hola! 🏡 Soy el asesor virtual de Hogar Norte.", "¿Qué estás buscando?"],
        options: commonMenu([["Comprar", "comprar"], ["Alquilar", "alquilar"], ["Vender mi casa", "vender"]]),
      },
      comprar: {
        messages: ["¡Genial! ¿Cuál es tu presupuesto aproximado?"],
        options: commonMenu([["Hasta 200.000 €", "comprar_hab"], ["200.000 - 350.000 €", "comprar_hab"], ["Más de 350.000 €", "comprar_hab"]]),
      },
      comprar_hab: {
        messages: ["¿Cuántas habitaciones necesitas?"],
        options: commonMenu([["1-2", "resultados"], ["3", "resultados"], ["4 o más", "resultados"]]),
      },
      resultados: {
        messages: ["He encontrado 3 inmuebles que encajan contigo:", "🏠 Piso reformado · 92 m² · 3 hab.\n🏠 Ático con terraza · 85 m² · 3 hab.\n🏠 Dúplex · 110 m² · 3 hab.", "¿Quieres visitar alguno?"],
        options: commonMenu([["Agendar visita", "visita"], ["¿Y la hipoteca?", "hipoteca"]]),
      },
      visita: {
        messages: ["Tengo disponibilidad con nuestra agente Elena:"],
        options: commonMenu([["Jueves 18:00", "visita_ok"], ["Sábado 11:00", "visita_ok"], ["Sábado 12:30", "visita_ok"]]),
      },
      visita_ok: {
        messages: ["¡Visita agendada! ✅", "En una web real, Elena recibiría tu ficha (presupuesto, preferencias y contacto) y tú una confirmación por WhatsApp."],
        options: commonMenu([["Volver al inicio", "start"]]),
      },
      alquilar: {
        messages: ["Ahora mismo tenemos 12 pisos en alquiler en la zona. ¿Qué presupuesto mensual tienes?"],
        options: commonMenu([["Hasta 900 €", "resultados"], ["900 - 1.300 €", "resultados"], ["Más de 1.300 €", "resultados"]]),
      },
      vender: {
        messages: ["¡Te ayudamos! Hacemos una valoración gratuita de tu vivienda en 48 horas.", "¿Te llama un agente para concretarla?"],
        options: commonMenu([["Sí, que me llamen", "humano"], ["Volver al inicio", "start"]]),
      },
      hipoteca: {
        messages: ["Colaboramos con un asesor hipotecario que estudia tu caso gratis y negocia con varios bancos por ti. 💶"],
        options: commonMenu([["Agendar visita", "visita"], ["Hablar con un agente", "humano"]]),
      },
      humano: {
        messages: ["¡Hecho! Un agente te llamará hoy mismo. 📞"],
        options: commonMenu([["Volver al inicio", "start"]]),
      },
      fallback: {
        messages: ["Esta es una demo con respuestas predefinidas y no tengo esa respuesta. 🙈", "Prueba con una de estas opciones:"],
        options: commonMenu([["Comprar", "comprar"], ["Alquilar", "alquilar"], ["Vender mi casa", "vender"]]),
      },
    },
  },
];
