/**
 * /assets/data/eventos.json — la lista de eventos que pinta assets/js/contenido.js,
 * armada desde el contenido editable (página «Eventos», bloque «lista»). Los
 * aprendizajes se escriben uno por línea y salen como lista, como en el archivo estático.
 */
import type { APIRoute } from 'astro';
import { contenido } from '16bc-plataforma/contenido';

export const prerender = false;

export const GET: APIRoute = async (ctx) => {
  const { items } = (await contenido(ctx as never, 'eventos' as never, 'lista' as never)) as any;
  const datos = items.map((e: any) => ({
    nombre: e.nombre, fecha: e.fecha, lugar: e.lugar, organiza: e.organiza, modalidad: e.modalidad, rol: e.rol,
    charla: e.charla, resena: e.resena,
    aprendizajes: String(e.aprendizajes ?? '').split('\n').map((l: string) => l.trim()).filter(Boolean),
    enlace: e.enlace.href ?? '',
  }));
  return new Response(JSON.stringify(datos, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
