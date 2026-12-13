/** Plan de una página de servicio (ver ServicePlans.astro). */
export interface Plan {
  id: string; // ancla de la card: /pagina/#id
  number: string;
  category: string;
  title: string;
  description: string;
  idealFor: string;
  features: string[];
  quoteLabel: string;
  quoteMessage: string; // mensaje de WhatsApp
  theme: "dark" | "lime";
}
