/**
 * Esquema del contenido editable del sitio de Ivonne Harvey (Modularity · Vitrina).
 * Cada página vive en src/contenido/paginas/; las de inicio, escritos, eventos y
 * enlaces las generó html-a-vitrina desde las páginas estáticas.
 * Solo TypeScript «borrable» (sin enum): lo cargan con Node los comandos del paquete.
 */
import { definirContenido } from '16bc-plataforma/contenido/esquema';
import sitio from './paginas/sitio.ts';
import inicio from './paginas/inicio.ts';
import escritos from './paginas/escritos.ts';
import eventos from './paginas/eventos.ts';
import enlaces from './paginas/enlaces.ts';
import { listaEscritos, listaEventos } from './paginas/listas.ts';

export default definirContenido({
  version: 1,
  paginas: {
    sitio,
    inicio,
    escritos: { ...escritos, bloques: { ...escritos.bloques, lista: listaEscritos } },
    eventos: { ...eventos, bloques: { ...eventos.bloques, lista: listaEventos } },
    enlaces,
  },
});
