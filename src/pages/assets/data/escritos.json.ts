/**
 * /assets/data/escritos.json — la lista de escritos que pinta assets/js/contenido.js,
 * armada desde el contenido editable (página «Escritos», bloque «lista») con la
 * MISMA forma que tenía el archivo estático. Se cachea como las páginas.
 */
import type { APIRoute } from 'astro';
import { contenido } from '16bc-plataforma/contenido';

export const prerender = false;

export const GET: APIRoute = async (ctx) => {
  const { items } = (await contenido(ctx as never, 'escritos' as never, 'lista' as never)) as any;
  const datos = items.map((e: any) => ({
    titulo: e.titulo, fecha: e.fecha, tipo: e.tipo, tema: e.tema, sello: e.sello, resumen: e.resumen, enlace: e.enlace.href ?? '',
  }));
  return new Response(JSON.stringify(datos, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
