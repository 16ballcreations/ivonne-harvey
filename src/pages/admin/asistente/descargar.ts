/**
 * /admin/asistente/descargar — la skill del sitio en un ZIP.
 *
 * Se arma con los archivos del repositorio en cada publicación, así que la
 * descarga nunca queda atrás. Incluye MARCA.md y los tokens, que la skill
 * manda leer. Al estar bajo /admin, la puerta del panel exige sesión.
 */
import type { APIRoute } from 'astro';
import marca from '../../../../MARCA.md?raw';
import tokens from '../../../../public/assets/css/marca.css?raw';
import { crearZip } from '../../../panel/zip';

export const prerender = false;

const NOMBRE = 'ivonne-harvey-web';
const RAIZ = `/.claude/skills/${NOMBRE}/`;
const skill = import.meta.glob<string>('/.claude/skills/ivonne-harvey-web/**/*.md', { query: '?raw', import: 'default', eager: true });

const archivos = [
  ...Object.entries(skill).map(([ruta, texto]) => ({ ruta: ruta.slice(RAIZ.length), texto })),
  { ruta: 'MARCA.md', texto: marca },
  { ruta: 'public/assets/css/marca.css', texto: tokens },
].map((a) => ({ ...a, ruta: `${NOMBRE}/${a.ruta}` }));

if (!archivos.some((a) => a.ruta === `${NOMBRE}/SKILL.md`)) throw new Error('Falta SKILL.md en la descarga del asistente.');

export const GET: APIRoute = () =>
  new Response(crearZip(archivos), {
    headers: {
      'Content-Type': 'application/zip',
      'Content-Disposition': `attachment; filename="${NOMBRE}.zip"`,
    },
  });
