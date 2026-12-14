import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://juanrasoftware.lat',
  trailingSlash: 'always',
  // Las páginas legales llevan noindex (LegalLayout), por eso no van en el sitemap.
  integrations: [
    sitemap({
      filter: (page) =>
        !/\/(politicas-de-privacidad|terminos-de-servicio)\/$/.test(page),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
