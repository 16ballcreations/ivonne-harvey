/** zip.ts — un ZIP sin compresión con archivos de texto. Basta para unas pocas páginas de Markdown. */

const TABLA = Uint32Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let i = 0; i < 8; i++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});

function crc32(datos: Uint8Array): number {
  let c = 0xffffffff;
  for (const b of datos) c = TABLA[(c ^ b) & 0xff]! ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

/** 1 de enero de 2026: fecha fija, para que los mismos archivos den el mismo ZIP. */
const FECHA = ((2026 - 1980) << 9) | (1 << 5) | 1;

export function crearZip(archivos: { ruta: string; texto: string }[]): Uint8Array<ArrayBuffer> {
  const codificador = new TextEncoder();
  const partes: Uint8Array[] = [];
  const indice: Uint8Array[] = [];
  let posicion = 0;

  for (const { ruta, texto } of archivos) {
    const nombre = codificador.encode(ruta);
    const datos = codificador.encode(texto);
    /* Los campos que comparten la cabecera local y la entrada del índice. */
    const comun = new DataView(new ArrayBuffer(26));
    comun.setUint16(0, 20, true); // versión 2.0
    comun.setUint16(2, 0x0800, true); // nombres en UTF-8
    comun.setUint16(4, 0, true); // sin compresión
    comun.setUint16(6, 0, true);
    comun.setUint16(8, FECHA, true);
    comun.setUint32(10, crc32(datos), true);
    comun.setUint32(14, datos.length, true);
    comun.setUint32(18, datos.length, true);
    comun.setUint16(22, nombre.length, true);
    const campos = new Uint8Array(comun.buffer);

    const local = new Uint8Array(30);
    local.set([0x50, 0x4b, 0x03, 0x04]);
    local.set(campos, 4);

    const entrada = new Uint8Array(46);
    entrada.set([0x50, 0x4b, 0x01, 0x02, 20, 0]);
    entrada.set(campos, 6);
    new DataView(entrada.buffer).setUint32(42, posicion, true);

    partes.push(local, nombre, datos);
    indice.push(entrada, nombre);
    posicion += local.length + nombre.length + datos.length;
  }

  const tamanoIndice = indice.reduce((n, p) => n + p.length, 0);
  const cierre = new DataView(new ArrayBuffer(22));
  cierre.setUint32(0, 0x06054b50, true);
  cierre.setUint16(8, archivos.length, true);
  cierre.setUint16(10, archivos.length, true);
  cierre.setUint32(12, tamanoIndice, true);
  cierre.setUint32(16, posicion, true);

  const zip = new Uint8Array(posicion + tamanoIndice + 22);
  let i = 0;
  for (const p of [...partes, ...indice, new Uint8Array(cierre.buffer)]) {
    zip.set(p, i);
    i += p.length;
  }
  return zip;
}
