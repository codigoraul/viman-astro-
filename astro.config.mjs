import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// SITE_URL: dominio público (https). ASTRO_BASE: subcarpeta (p. ej. /prueba).
const site = process.env.SITE_URL || 'https://viman.cl';

export default defineConfig({
  site,
  integrations: [
    tailwind(),
    sitemap({
      // Páginas internas que no deben indexarse
      filter: (page) => !/\/(diagnostico|404|api)(\/|$)/.test(page),
    }),
  ],
  output: 'static',
  base: process.env.ASTRO_BASE || '/'
});
