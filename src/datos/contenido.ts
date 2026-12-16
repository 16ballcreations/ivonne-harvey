/**
 * enLinea(html): un `textoRico` del módulo de contenido llega como HTML saneado
 * envuelto en <p>. Los títulos y párrafos del sitio YA son un <h2> o un <p> con sus
 * clases, así que se pinta solo lo de dentro (`set:html`) y el HTML queda igual que
 * en la página estática. Dos párrafos donde cabe uno se unen con un salto.
 */
export function enLinea(html: string): string {
  return html.trim().replace(/^<p>/, '').replace(/<\/p>$/, '').replace(/<\/p>\s*<p>/g, '<br>');
}
