/* Página «Escritos» (/escritos/). Generado por html-a-vitrina; se puede ajustar a mano. */
import { bloque, texto, textoRico, imagen, enlace, seo } from '16bc-plataforma/contenido/esquema';

export default {
  etiqueta: "Escritos",
  ruta: "/escritos/",
  bloques: {
    seo: seo(),
    cabecera: bloque("Cabecera", {
      titulo: texto({ etiqueta: "Título", max: 16 }),
      tituloTenue: texto({ etiqueta: "Título, final (en gris)", max: 21 }),
      texto: texto({ etiqueta: "Texto", max: 224 }),
    }),
    newsletter: bloque("Newsletter", {
      titulo: texto({ etiqueta: "Título", max: 42 }),
      texto: texto({ etiqueta: "Texto", max: 83 }),
    }),
  },
};
void texto; void textoRico; void imagen; void enlace; void seo;
