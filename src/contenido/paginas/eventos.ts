/* Página «Eventos» (/eventos/). Generado por html-a-vitrina; se puede ajustar a mano. */
import { bloque, texto, textoRico, imagen, enlace, seo } from '16bc-plataforma/contenido/esquema';

export default {
  etiqueta: "Eventos",
  ruta: "/eventos/",
  bloques: {
    seo: seo(),
    cabecera: bloque("Cabecera", {
      titulo: texto({ etiqueta: "Título", max: 22 }),
      tituloTenue: texto({ etiqueta: "Título, final (en gris)", max: 26 }),
      texto: texto({ etiqueta: "Texto", max: 187 }),
    }),
    invitacion: bloque("Invitación", {
      titulo: texto({ etiqueta: "Título", max: 51 }),
      texto: texto({ etiqueta: "Texto", max: 131 }),
    }),
  },
};
void texto; void textoRico; void imagen; void enlace; void seo;
