/**
 * menu-asistente.mjs — agrega «Asistente» al menú del panel.
 *
 * El paquete 16bc-plataforma v0.5.3 arma el menú solo con sus módulos y no deja
 * sumar secciones del sitio. Este plugin de Vite añade una a la lista que genera
 * (`virtual:16bc/modulos`). Si el paquete cambia esa lista, el build falla aquí
 * en vez de publicar un panel sin el enlace.
 */
const ID = '\0virtual:16bc/modulos';
const MARCA = /export const secciones = (\[.*\]);/;

export function menuAsistente() {
  let aplicado = false;
  return {
    name: 'menu-asistente',
    transform(codigo, id) {
      if (id !== ID) return undefined;
      const lista = MARCA.exec(codigo);
      if (!lista) this.error('16bc-plataforma cambió su menú: revisa scripts/menu-asistente.mjs.');
      const secciones = JSON.parse(lista[1]);
      secciones.push({ clave: 'asistente', etiqueta: 'Asistente', href: '/admin/asistente', orden: 950, modulo: 'sitio' });
      aplicado = true;
      return { code: codigo.replace(MARCA, () => `export const secciones = ${JSON.stringify(secciones)};`), map: null };
    },
    buildEnd(fallo) {
      if (!fallo && this.meta.watchMode === false && this.environment?.name === 'ssr' && !aplicado) {
        this.error('El menú del panel quedó sin «Asistente»: revisa scripts/menu-asistente.mjs.');
      }
    },
  };
}
