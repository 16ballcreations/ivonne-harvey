/**
 * semilla.mjs — junta src/contenido/semilla/*.json en src/contenido/semilla.json, que
 * es lo que lee el módulo de contenido de Vitrina. `<pagina>.json` y `<pagina>.<parte>.json`
 * se unen en la misma página; `*.externos.json` (notas de html-a-vitrina) no entra.
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const dir = 'src/contenido/semilla';
const todo = {};
for (const f of readdirSync(dir).filter((x) => x.endsWith('.json') && !x.endsWith('.externos.json')).sort()) {
  const pagina = f.split('.')[0];
  todo[pagina] = { ...(todo[pagina] ?? {}), ...JSON.parse(readFileSync(`${dir}/${f}`, 'utf8')) };
}
writeFileSync('src/contenido/semilla.json', JSON.stringify(todo, null, 2) + '\n');
console.log(`semilla: ${Object.keys(todo).join(', ')}`);
