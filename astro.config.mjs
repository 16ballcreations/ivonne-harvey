// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import plataforma16bc from '16bc-plataforma';
import { menuAsistente } from './scripts/menu-asistente.mjs';

const entorno = /** @type {Record<string, string | undefined>} */ (/** @type {any} */ (globalThis).process?.env ?? {});

// El sitio de Ivonne Harvey con el panel de Modularity · Vitrina: las páginas
// leen sus textos de D1 (módulo de contenido) y el manual de marca (/marca/)
// sigue siendo HTML estático en public/.
export default defineConfig({
  site: entorno.SITE_URL ?? 'https://ivonne-harvey.16ballcreations.workers.dev',
  output: 'static',
  adapter: cloudflare({ imageService: 'passthrough' }),
  session: false,
  // El HTML sale con los mismos espacios que la página estática (Astro 7 por defecto usa 'jsx').
  compressHTML: false,
  trailingSlash: 'ignore',
  // «Asistente» en el menú del panel (src/pages/admin/asistente/).
  vite: { plugins: [menuAsistente()] },
  integrations: [
    plataforma16bc({
      marca: {
        nombre: 'Ivonne Harvey',
        logo: '/assets/img/marca/sello.svg',
        // El salmón de su marca (MARCA.md): el panel usa el color de la clienta.
        acento: '#D9413C',
        // WhatsApp de 16 Ball (soporte del panel), no el de la clienta.
        soporte: '573104949979',
        // Provisional hasta tener su dominio.
        dominio: 'ivonne-harvey.16ballcreations.workers.dev',
      },
      panel: { saludo: 'Ivonne' },
      modulos: ['contenido'],
      contenido: {},
    }),
  ],
});
