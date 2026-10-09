// Configuración de Astro.
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
// La URL sale de site.ts: así se cambia en un solo lugar.
import { SITE } from './src/config/site.ts';

export default defineConfig({
  // URL base: la usan los canonical y el sitemap.
  site: SITE.url,
  // Todas las URLs terminan en "/" (ej: /contacto/), igual que en el sitemap y los canonical.
  trailingSlash: 'always',
  // Salida 100 % estática: HTML generado en el build.
  output: 'static',
  build: {
    // Genera /contacto/index.html en vez de /contacto.html (coincide con la barra final).
    format: 'directory',
  },
  integrations: [sitemap()],
});
