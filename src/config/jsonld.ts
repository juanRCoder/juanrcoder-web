// ┌─────────────────────────────────┬───────────────────────────────────────────────────────────────────────┐
// │ Nicho                           │ @type                                                                 │
// ├─────────────────────────────────┼───────────────────────────────────────────────────────────────────────┤
// │ Clínica dental                  │ Dentist                                                               │
// │ Restaurante                     │ Restaurant (o CafeOrCoffeeShop, FastFoodRestaurant, Bakery, BarOrPub) │
// │ Gimnasio                        │ ExerciseGym                                                           │
// │ Inmobiliaria                    │ RealEstateAgent                                                       │
// │ Agencia, diseñador, consultor   │ LocalBusiness (NO ProfessionalService: schema.org lo desaconseja)     │
// │ SaaS que se usa en el navegador │ WebApplication                                                        │
// │ App de celular (Android o iOS)  │ MobileApplication                                                     │
// │ Programa de escritorio o mixto  │ SoftwareApplication                                                   │
// │ Juego                           │ VideoGame                                                             │
// └─────────────────────────────────┴───────────────────────────────────────────────────────────────────────┘

// Dos cosas que ayudan si agregas una sección de videos:
// - El texto alrededor del video: el título y la descripción de la sección, con palabras clave, ayudan a posicionar la página.
// - YouTube: si quieres que el video aparezca en búsquedas de video, súbelo ahí. Puedes incrustarlo en la página o dejar tu archivo .mp4 y poner el enlace en la descripción de YouTube.

// Qué bloques lleva el "@graph" de cada página:
// - Inicio:             [localBusiness, person, website, webpage]
// - Página de servicio: [localBusiness, person, website, webpage, breadcrumblist, service]
// - Página legal:       [localBusiness, person, website, webpage, breadcrumblist]
// webpages, breadcrumblists y services son listas: cada página busca el suyo por su URL.

import { WHATSAPP_NUMBER } from "./whatsapp";

/*
 * ─── NEGOCIO LOCAL ───────────────────────────────────────────────────────────
 */
export const localBusiness = {
  "@type": "LocalBusiness", // o subtipo: 'Dentist', 'Restaurant', 'ExerciseGym'...
  "@id": "https://juanrasoftware.lat/#business", // id único para enlazarlo desde otros objetos
  // --- Imprescindibles --------------------------------------------------------
  name: "juanra software", // igual al de tu Google Business Profile
  alternateName: ["Juanra Software", "juanrasoftware", "juanra"],
  description:
    "Desarrollo de páginas web, menús digitales y sistemas de gestión a medida en Lima, Perú",
  url: "https://juanrasoftware.lat/",
  telephone: `+${WHATSAPP_NUMBER}`,
  email: "juanrasoftware@gmail.com",
  logo: {
    "@type": "ImageObject",
    url: "https://juanrasoftware.lat/apple-touch-icon.png",
    width: 180,
    height: 180,
  },
  image: "https://juanrasoftware.lat/og-image.jpg",
  address: {
    "@type": "PostalAddress",
    // streetAddress: 'Av. Ejemplo 123', // solo si atiendes en un local
    addressLocality: "Lima", // ciudad o distrito
    addressRegion: "Lima", // región
    addressCountry: "PE", // código ISO del país
  },
  areaServed: [
    { "@type": "City", name: "Lima" },
    { "@type": "Country", name: "Perú" },
  ],
  // geo: { // solo si atiendes en un local
  //   '@type': 'GeoCoordinates',
  //   latitude: -12.0464, // EJEMPLO: clic derecho en Google Maps
  //   longitude: -77.0428,
  // },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "13:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "14:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday"], // domingo cerrado
      opens: "09:00",
      closes: "13:00",
    },
  ],
  hasMap: "https://www.google.com/maps?cid=956738372448995822", // ficha de Google Maps
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: `+${WHATSAPP_NUMBER}`,
    email: "juanrasoftware@gmail.com",
    url: `https://wa.me/${WHATSAPP_NUMBER}`,
    areaServed: "PE",
    availableLanguage: "es",
  },
  sameAs: [
    "https://www.instagram.com/juanra_software",
    "https://www.tiktok.com/@juanrasoftware",
  ],
  founder: { "@id": "https://juanrasoftware.lat/#person" },
  knowsLanguage: "es",
  // --- Servicios · OPCIÓN A: hasOfferCatalog --------------------------------
  // Solo para servicios que NO tienen página propia. Va DENTRO del negocio.
  // Páginas web y menús digitales ya tienen la suya: están en la OPCIÓN B
  // (abajo) y no se repiten aquí.
  // Cuando "sistemas a medida" tenga su página, pásalo a la OPCIÓN B y borra
  // este bloque.
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Servicios",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Sistemas de gestión y logística a medida",
          description:
            "Paneles administrativos, reservas, pedidos y control de stock y ventas.",
        },
      },
    ],
  },
};

/*
 * ─── PERSONA ─────────────────────────────────────────────────────────────────
 * Quién está detrás del negocio. Solo si la marca es personal.
 */
export const person = {
  "@type": "Person",
  "@id": "https://juanrasoftware.lat/#person",
  name: "Juanra",
  jobTitle: "Desarrollador web",
  url: "https://juanrasoftware.lat/",
  worksFor: { "@id": "https://juanrasoftware.lat/#business" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lima",
    addressCountry: "PE",
  },
  sameAs: [
    "https://www.instagram.com/juanra_software",
    "https://www.tiktok.com/@juanrasoftware",
    "https://www.linkedin.com/in/juan-ramirez-developer",
  ],
};

/*
 * ─── APP ─────────────────────────────────────────────────────────────────────
 * No se usa en este sitio: aquí se venden servicios, no una app.
 * Ejemplo completo en barra-bodega-landing/src/config/jsonld.ts
 */

/*
 * ─── WEBSITE ─────────────────────────────────────────────────────────────────
 */
export const website = {
  "@type": "WebSite",
  "@id": "https://juanrasoftware.lat/#website", // id único
  name: "juanra software", // nombre que Google muestra en vez de la URL
  alternateName: ["Juanra Software", "juanrasoftware", "juanra"], // otras formas de escribirlo
  url: "https://juanrasoftware.lat/", // la home, con barra final
  inLanguage: "es-PE", // idioma del sitio
  publisher: { "@id": "https://juanrasoftware.lat/#business" }, // enlaza al negocio por su @id
};

/*
 * ─── WEBPAGE ─────────────────────────────────────────────────────────────────
 * Una por página. `name` y `description` no van aquí: cada página agrega los
 * suyos (los mismos del <title> y la meta description) para no escribirlos dos veces.
 *
 * primaryImageOfPage: imagen que preferimos como miniatura en Google.
 */
const primaryImageOfPage = {
  "@type": "ImageObject",
  url: "https://juanrasoftware.lat/og-image.jpg",
  width: 1200,
  height: 630,
};

export const webpages = [
  {
    "@type": "WebPage",
    "@id": "https://juanrasoftware.lat/#webpage",
    url: "https://juanrasoftware.lat/",
    inLanguage: "es-PE",
    isPartOf: { "@id": "https://juanrasoftware.lat/#website" },
    about: { "@id": "https://juanrasoftware.lat/#business" },
    primaryImageOfPage,
  },
  {
    "@type": "WebPage",
    "@id": "https://juanrasoftware.lat/paginas-web/#webpage",
    url: "https://juanrasoftware.lat/paginas-web/",
    inLanguage: "es-PE",
    isPartOf: { "@id": "https://juanrasoftware.lat/#website" },
    breadcrumb: { "@id": "https://juanrasoftware.lat/paginas-web/#breadcrumb" },
    mainEntity: { "@id": "https://juanrasoftware.lat/paginas-web/#service" }, // el servicio de esta página
    primaryImageOfPage,
  },
  {
    "@type": "WebPage",
    "@id": "https://juanrasoftware.lat/menus-digitales/#webpage",
    url: "https://juanrasoftware.lat/menus-digitales/",
    inLanguage: "es-PE",
    isPartOf: { "@id": "https://juanrasoftware.lat/#website" },
    breadcrumb: {
      "@id": "https://juanrasoftware.lat/menus-digitales/#breadcrumb",
    },
    mainEntity: {
      "@id": "https://juanrasoftware.lat/menus-digitales/#service",
    },
    primaryImageOfPage,
  },
  {
    "@type": "WebPage",
    "@id": "https://juanrasoftware.lat/politicas-de-privacidad/#webpage",
    url: "https://juanrasoftware.lat/politicas-de-privacidad/",
    inLanguage: "es-PE",
    isPartOf: { "@id": "https://juanrasoftware.lat/#website" },
    breadcrumb: {
      "@id": "https://juanrasoftware.lat/politicas-de-privacidad/#breadcrumb",
    },
  },
  {
    "@type": "WebPage",
    "@id": "https://juanrasoftware.lat/terminos-de-servicio/#webpage",
    url: "https://juanrasoftware.lat/terminos-de-servicio/",
    inLanguage: "es-PE",
    isPartOf: { "@id": "https://juanrasoftware.lat/#website" },
    breadcrumb: {
      "@id": "https://juanrasoftware.lat/terminos-de-servicio/#breadcrumb",
    },
  },
];

/*
 * ─── BREADCRUMBLIST ──────────────────────────────────────────────────────────
 * Ruta de navegación que Google muestra en el resultado en vez de la URL:
 *   juanrasoftware.lat › Páginas web
 * Es el CAMINO hasta una página, NO la lista de todas tus páginas: un bloque por
 * cada página interna (no en la home). Un tercer nivel solo va si la página está
 * dentro de otra, por ejemplo: Inicio › Páginas web › Landing para restaurantes.
 * El @id, el último `item` y la página deben ser la MISMA dirección.
 */

export const breadcrumblists = [
  // Páginas web: Inicio › Páginas web
  {
    "@type": "BreadcrumbList",
    "@id": "https://juanrasoftware.lat/paginas-web/#breadcrumb",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1, // orden, empieza en 1
        name: "Inicio", // texto que se muestra
        item: "https://juanrasoftware.lat/", // URL absoluta
      },
      {
        "@type": "ListItem",
        position: 2, // la página actual, siempre la última
        name: "Páginas web",
        item: "https://juanrasoftware.lat/paginas-web/",
      },
    ],
  },
  // Menús digitales: Inicio › Menús digitales
  {
    "@type": "BreadcrumbList",
    "@id": "https://juanrasoftware.lat/menus-digitales/#breadcrumb",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Inicio",
        item: "https://juanrasoftware.lat/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Menús digitales",
        item: "https://juanrasoftware.lat/menus-digitales/",
      },
    ],
  },
  // Políticas de privacidad: Inicio › Políticas de privacidad
  {
    "@type": "BreadcrumbList",
    "@id": "https://juanrasoftware.lat/politicas-de-privacidad/#breadcrumb",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Inicio",
        item: "https://juanrasoftware.lat/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Políticas de privacidad",
        item: "https://juanrasoftware.lat/politicas-de-privacidad/",
      },
    ],
  },
  // Términos de servicio: Inicio › Términos de servicio
  {
    "@type": "BreadcrumbList",
    "@id": "https://juanrasoftware.lat/terminos-de-servicio/#breadcrumb",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Inicio",
        item: "https://juanrasoftware.lat/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Términos de servicio",
        item: "https://juanrasoftware.lat/terminos-de-servicio/",
      },
    ],
  },
];

/*
 * ─── SERVICIOS · OPCIÓN B: Service suelto ───────────────────────────────────
 * Úsala cuando cada servicio tiene SU PROPIA página (/paginas-web/,
 * /menus-digitales/...).
 *
 * Para agregar otro servicio:
 * 1. Copia un bloque { ... } de esta lista y cambia sus datos (sobre todo @id
 *    y url, que deben ser únicos).
 * 2. Haz lo mismo en `webpages` y `breadcrumblists`.
 *
 * Uso en el @graph de la página de cada servicio (solo el suyo):
 *   const service = services.find((s) => s.url.endsWith("/paginas-web/"));
 *   "@graph": [localBusiness, person, website, webpage, breadcrumblist, service]
 */
export const services = [
  {
    "@type": "Service",
    "@id": "https://juanrasoftware.lat/paginas-web/#service", // id único por servicio
    name: "Páginas web para negocios", // nombre del servicio
    serviceType: "Diseño y desarrollo de páginas web", // categoría general
    description:
      "Página web de una sola página o sitio web con varias páginas para negocios en Lima, con diseño a medida, SEO básico y WhatsApp.",
    provider: { "@id": "https://juanrasoftware.lat/#business" }, // quién lo ofrece
    areaServed: [
      { "@type": "City", name: "Lima" },
      { "@type": "Country", name: "Perú" },
    ],
    url: "https://juanrasoftware.lat/paginas-web/",
    image: "https://juanrasoftware.lat/og-image.jpg",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Planes de páginas web",
      itemListElement: [
        {
          "@type": "Offer",
          url: "https://juanrasoftware.lat/paginas-web/#una-pagina",
          itemOffered: {
            "@type": "Service",
            name: "Página web de una sola página (landing page)",
            description:
              "Todo tu negocio en una página que se recorre de arriba a abajo y termina en tu WhatsApp.",
          },
        },
        {
          "@type": "Offer",
          url: "https://juanrasoftware.lat/paginas-web/#sitio-web",
          itemOffered: {
            "@type": "Service",
            name: "Sitio web con varias páginas",
            description:
              "Una página para cada tema: inicio, servicios, nosotros, contacto y las que tu negocio necesite.",
          },
        },
      ],
    },
  },
  {
    "@type": "Service",
    "@id": "https://juanrasoftware.lat/menus-digitales/#service",
    name: "Menús digitales para negocios",
    serviceType: "Diseño y desarrollo de menús y catálogos digitales",
    description:
      "Menú digital para restaurantes y catálogo para tiendas en Lima, con fotos, precios y carrito que envía el pedido a WhatsApp.",
    provider: { "@id": "https://juanrasoftware.lat/#business" },
    areaServed: [
      { "@type": "City", name: "Lima" },
      { "@type": "Country", name: "Perú" },
    ],
    url: "https://juanrasoftware.lat/menus-digitales/",
    image: "https://juanrasoftware.lat/og-image.jpg",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Planes de menús digitales",
      itemListElement: [
        {
          "@type": "Offer",
          url: "https://juanrasoftware.lat/menus-digitales/#esencial",
          itemOffered: {
            "@type": "Service",
            name: "Menú digital Esencial (15 productos)",
            description:
              "Tu carta o catálogo en línea, con fotos, precios y pedidos que llegan directo a tu WhatsApp.",
          },
        },
        {
          "@type": "Offer",
          url: "https://juanrasoftware.lat/menus-digitales/#profesional",
          itemOffered: {
            "@type": "Service",
            name: "Menú digital Profesional (35 productos)",
            description:
              "Un menú o catálogo que manejas tú: cambias precios, fotos y stock desde tu propio panel.",
          },
        },
      ],
    },
  },
];
