/* Datos generales: lo que se repite en todas las páginas (el pie). */
import { bloque, texto } from '16bc-plataforma/contenido/esquema';

export default {
  etiqueta: 'Datos generales',
  bloques: {
    pie: bloque('Pie (todas las páginas)', {
      titulo: texto({ etiqueta: 'Cierre: título', max: 40 }),
      suscribete: texto({ etiqueta: 'Suscripción: título', max: 44 }),
      suscribeteNota: texto({ etiqueta: 'Suscripción: nota', max: 65 }),
    }),
  },
};
