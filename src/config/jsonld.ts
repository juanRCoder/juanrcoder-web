/*
 * Datos estructurados (JSON-LD) de juanra software.
 * ÚNICA fuente: si cambia un dato del negocio, se cambia solo aquí.
 *
 * Reglas:
 * - Nombre, teléfono, ciudad y horario deben ser iguales a Google Business Profile.
 * - Solo datos reales que también se vean en la web (no precios ni reseñas que no estén publicados).
 * - Cada página usa `pageGraph()`, que junta negocio + persona + sitio + página.
 */
import { WHATSAPP_NUMBER } from "./whatsapp";

type Node = Record<string, unknown>;

const SITE_URL = new URL("/", import.meta.env.SITE).href; // "site" de astro.config.mjs
const abs = (path: string) => new URL(path, SITE_URL).href;
const ref = (id: string) => ({ "@id": id });

// Ids únicos para enlazar los objetos entre sí. No cambiarlos: Google ya los conoce.
const BUSINESS_ID = `${SITE_URL}#business`;
const PERSON_ID = `${SITE_URL}#person`;
const WEBSITE_ID = `${SITE_URL}#website`;

const PHONE = `+${WHATSAPP_NUMBER}`;
const EMAIL = "juanrasoftware@gmail.com";
const SOCIAL = [
  "https://www.instagram.com/juanra_software",
  "https://www.tiktok.com/@juanrasoftware",
];
const AREA_SERVED = [
  { "@type": "City", name: "Lima" },
  { "@type": "Country", name: "Perú" },
];

const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const hours = (dayOfWeek: string[], opens: string, closes: string) => ({
  "@type": "OpeningHoursSpecification",
  dayOfWeek,
  opens,
  closes,
});

/*
 * ─── NEGOCIO ─────────────────────────────────────────────────────────────────
 * LocalBusiness y no ProfessionalService: schema.org desaconseja ese tipo.
 * Sin local físico: va la ciudad y areaServed, sin streetAddress ni geo.
 */
export const localBusiness: Node = {
  "@type": "LocalBusiness",
  "@id": BUSINESS_ID,
  name: "juanra software",
  alternateName: ["Juanra Software", "juanrasoftware", "juanra"],
  description:
    "Desarrollo de páginas web, menús digitales y sistemas de gestión a medida en Lima, Perú",
  url: SITE_URL,
  telephone: PHONE,
  email: EMAIL,
  logo: {
    "@type": "ImageObject",
    url: abs("/apple-touch-icon.png"),
    width: 180,
    height: 180,
  },
  image: abs("/og-image.jpg"),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lima",
    addressRegion: "Lima",
    addressCountry: "PE",
  },
  areaServed: AREA_SERVED,
  openingHoursSpecification: [
    hours(WEEKDAYS, "09:00", "13:00"),
    hours(WEEKDAYS, "14:00", "19:00"),
    hours(["Saturday"], "09:00", "13:00"),
  ],
  hasMap: "https://www.google.com/maps?cid=956738372448995822",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: PHONE,
    email: EMAIL,
    url: `https://wa.me/${WHATSAPP_NUMBER}`,
    areaServed: "PE",
    availableLanguage: "es",
  },
  sameAs: SOCIAL,
  founder: ref(PERSON_ID),
  knowsLanguage: "es",
  // Resumen de servicios. Cuando uno tenga página propia, agrega su `path`
  // y en esa página usa `service()` con el detalle.
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Servicios",
    itemListElement: [
      {
        name: "Páginas web para negocios",
        path: "/paginas-web/",
      },
      {
        name: "Menús digitales para negocios",
        path: "/menus-digitales/",
      },
      {
        name: "Sistemas de gestión y logística a medida",
        description:
          "Paneles administrativos, reservas, pedidos y control de stock y ventas.",
      },
    ].map(({ name, description, path }) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        ...(path && { "@id": `${abs(path)}#service`, url: abs(path) }),
        name,
        description,
      },
    })),
  },
};

/*
 * ─── PERSONA ─────────────────────────────────────────────────────────────────
 */
export const person: Node = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Juanra",
  jobTitle: "Desarrollador web",
  url: SITE_URL,
  worksFor: ref(BUSINESS_ID),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lima",
    addressCountry: "PE",
  },
  sameAs: [...SOCIAL, "https://www.linkedin.com/in/juan-ramirez-developer"],
};

/*
 * ─── SITIO WEB ───────────────────────────────────────────────────────────────
 * `name` es el nombre que Google muestra en vez de la URL.
 */
export const website: Node = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: "juanra software",
  alternateName: ["Juanra Software", "juanrasoftware", "juanra"],
  url: SITE_URL,
  inLanguage: "es-PE",
  publisher: ref(BUSINESS_ID),
};

/*
 * ─── SERVICIO ────────────────────────────────────────────────────────────────
 * Para páginas de un solo servicio. `options` son sus planes; `id` es el ancla
 * de cada card dentro de la página.
 */
interface ServiceInput {
  pathname: string;
  name: string;
  serviceType: string;
  description: string;
  options?: { id: string; name: string; description: string }[];
}

export const service = ({
  pathname,
  name,
  serviceType,
  description,
  options = [],
}: ServiceInput): Node => {
  const url = abs(pathname);
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    serviceType,
    description,
    url,
    image: abs("/og-image.jpg"),
    provider: ref(BUSINESS_ID),
    areaServed: AREA_SERVED,
    ...(options.length > 0 && {
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `Opciones de ${name.toLowerCase()}`,
        itemListElement: options.map((option) => ({
          "@type": "Offer",
          url: `${url}#${option.id}`,
          itemOffered: {
            "@type": "Service",
            name: option.name,
            description: option.description,
          },
        })),
      },
    }),
  };
};

/*
 * ─── GRAFO DE CADA PÁGINA ────────────────────────────────────────────────────
 * - `breadcrumb`: nombre de la página en la ruta "Inicio › ...". No va en el inicio.
 * - `mainEntity`: de qué trata la página (por ejemplo, un `service()`).
 */
interface PageInput {
  pathname: string;
  title: string;
  description: string;
  breadcrumb?: string;
  mainEntity?: Node;
}

export const pageGraph = ({
  pathname,
  title,
  description,
  breadcrumb,
  mainEntity,
}: PageInput): Node => {
  const url = abs(pathname);
  const breadcrumbId = `${url}#breadcrumb`;

  const webpage: Node = {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: "es-PE",
    isPartOf: ref(WEBSITE_ID),
    about: ref(BUSINESS_ID),
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: abs("/og-image.jpg"),
      width: 1200,
      height: 630,
    },
    ...(breadcrumb && { breadcrumb: ref(breadcrumbId) }),
    ...(mainEntity && { mainEntity: ref(String(mainEntity["@id"])) }),
  };

  const breadcrumbList: Node = {
    "@type": "BreadcrumbList",
    "@id": breadcrumbId,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: breadcrumb, item: url },
    ],
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      localBusiness,
      person,
      website,
      webpage,
      ...(breadcrumb ? [breadcrumbList] : []),
      ...(mainEntity ? [mainEntity] : []),
    ],
  };
};
