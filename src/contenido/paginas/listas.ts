/*
 * Las dos listas que antes eran public/assets/data/escritos.json y eventos.json.
 * Ivonne las edita en «Escritos» y «Eventos»; /assets/data/*.json se arma desde
 * aquí (src/pages/assets/data/) con la MISMA forma, así que contenido.js no cambia.
 */
import { bloque, texto, enlace, lista } from '16bc-plataforma/contenido/esquema';

const FECHA = 'AAAA-MM-DD, o AAAA-MM si no hay día. Ordena la lista (lo más nuevo primero).';

export const listaEscritos = bloque('Lista de escritos', {
  items: lista({ min: 1, max: 120, etiquetaItem: 'Escrito', prefijo: 'es' }, {
    titulo: texto({ etiqueta: 'Título', max: 110 }),
    fecha: texto({ etiqueta: 'Fecha', min: 7, max: 10, ayuda: FECHA }),
    tipo: texto({ etiqueta: 'Tipo', max: 24, ayuda: 'Publicación, Artículo, Newsletter…' }),
    tema: texto({ etiqueta: 'Tema', max: 24, ayuda: 'Tecnología, Investigación o Comunidad: es el filtro de la página.' }),
    sello: texto({ etiqueta: 'Sello', max: 16, ayuda: 'Una o dos palabras en la tarjeta.' }),
    resumen: texto({ etiqueta: 'Resumen', max: 240, lineas: 3 }),
    enlace: enlace({ etiqueta: 'Enlace', tipo: 'url' }),
  }),
});

export const listaEventos = bloque('Lista de eventos', {
  items: lista({ min: 1, max: 120, etiquetaItem: 'Evento', prefijo: 'ev' }, {
    nombre: texto({ etiqueta: 'Nombre', max: 90 }),
    fecha: texto({ etiqueta: 'Fecha', min: 7, max: 10, ayuda: FECHA }),
    lugar: texto({ etiqueta: 'Lugar', max: 90 }),
    organiza: texto({ etiqueta: 'Organiza', max: 110, opcional: true }),
    modalidad: texto({ etiqueta: 'Modalidad', max: 24, opcional: true, ayuda: 'Presencial o En línea.' }),
    rol: texto({ etiqueta: 'Rol', max: 60, ayuda: 'Ponente, Invitada, Voluntaria…' }),
    charla: texto({ etiqueta: 'Charla', max: 140, opcional: true }),
    resena: texto({ etiqueta: 'Reseña', max: 600, lineas: 6, opcional: true }),
    aprendizajes: texto({ etiqueta: 'Aprendizajes', max: 600, lineas: 6, opcional: true, ayuda: 'Uno por línea.' }),
    enlace: enlace({ etiqueta: 'Enlace', tipo: 'url', opcional: true }),
  }),
});
