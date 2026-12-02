// Número único de WhatsApp (mismo que Google Business Profile y JSON-LD).
export const WHATSAPP_NUMBER = "51936803108";

/** Enlace wa.me con mensaje predeterminado. */
export const whatsappUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

// Mensajes por sección
export const WA_MESSAGES = {
  hero: "¡Hola Juanra! 👋 Vi tu web y me gustaría cotizar un proyecto para mi negocio.",
  navbar: "¡Hola Juanra! 👋 Vi tu web y me gustaría conversar sobre una idea para mi negocio.",
  cta: "¡Hola Juanra! 👋 Quiero hacer crecer mi negocio con una solución digital. ¿Me ayudas a cotizar?",
  legal: "¡Hola Juanra! 👋 Tengo una consulta sobre tus servicios.",
} as const;
