# Técnico · Ivonne Harvey

## Cómo está hecho

- **Generador:** Astro 7 con el adaptador de Cloudflare; las páginas son `.astro` en `src/pages/` con HTML y CSS propios.
- **Panel y contenido:** **Modularity · Vitrina**, el paquete `16bc-plataforma` v0.5.3 de 16 Ball (en `node_modules/16bc-plataforma`). Módulo `contenido`: el panel `/admin` y el editor visual.
- **Dónde vive el contenido:** en la base **D1** (`DB`, base `ivonne-harvey`). Las fotos subidas desde el panel, en el almacén **R2** (`MEDIOS`, `ivonne-harvey-medios`), servidas en `/medios/…`.
- **El esquema** (qué campos hay y su máximo): `src/contenido/esquema.ts` y `src/contenido/paginas/*.ts`.
- **La semilla** (el texto de entrega): `src/contenido/semilla/*.json`; `npm run semilla` la junta en `src/contenido/semilla.json`. El sitio la muestra solo si la base falla o si una sección no cumple el esquema. **Editarla no cambia lo publicado.** Los `*.externos.json` son notas y no se usan.
- **Escritos y eventos:** dos listas del panel. `/assets/data/escritos.json` y `eventos.json` se arman desde la base (`src/pages/assets/data/`) y `public/assets/js/contenido.js` pinta las tarjetas (ordena por fecha, pone «Próximo», arma los filtros).
- **Estático, fuera del panel:** el manual `/marca/` (`public/marca/`), sus descargas (`public/marca/descargas/`, generadas con las herramientas de 16 Ball en `Docs/Marketing/herramientas/marca-descargas/`), la fuente del PDF para terceros (`marca-pdf/guia-terceros.html`), los estilos, los scripts y las fotos de `public/assets/`.
- **Caché:** las páginas se guardan 5 minutos; al publicar en el panel se borra la copia de respaldo y la página se pone al día en 5 minutos como mucho.
- **Formularios:** no hay. **Captcha:** no hay.
- **Alojamiento:** cuenta de Cloudflare de 16 Ball (provisional; el sitio y el repositorio pasarán a las cuentas de Ivonne; si cambian las direcciones, manda la tabla de `SKILL.md`), Worker `ivonne-harvey` en `*.16ballcreations.workers.dev`, con `noindex`. No hay publicación automática desde git.

## Comandos

| Comando | Para qué | ¿Se puede? |
|---|---|---|
| `git pull`, `git switch -c cambios/<tema>`, `git status`, `git diff`, `git add`, `git commit`, `git restore`, `git revert` | Preparar un cambio de git en una rama | Sí |
| `git push -u origin cambios/<tema>` | Subir **la rama** para que 16 Ball la revise | Sí, si tienes permiso |
| `git push` a `main`, `git merge` a `main`, `git push --force` | — | **NUNCA** |
| `npm install` | Instalar dependencias (necesita acceso al paquete privado de 16 Ball) | Sí, si hace falta para construir |
| `npm run build` | Construir y verificar (junta la semilla, valida el esquema, construye y corre `verificar-puerta`) | Sí, antes de cada commit |
| `npm run dev` | Ver el sitio en local | Sí, pero sin base local muestra la semilla, no lo publicado |
| `npx wrangler deploy`, `npm run deploy` | Publicar el código | **NUNCA** (lo hace 16 Ball) |
| `npx wrangler d1 …` (cualquiera), `npm run d1:migrar` | Tocar la base | **NUNCA** |
| `npx 16bc-plataforma contenido-sembrar` (con o sin `--forzar`), `npm run contenido:sembrar`, `contenido-migrar` | Cargar o pisar contenido | **NUNCA**. `--forzar pagina.bloque` borra lo que Ivonne editó |
| `npx 16bc-plataforma poner-clave`, `hash-clave`, `npm run poner-clave` | La clave del panel | **NUNCA** |
| Cualquier comando con `--remote` o `--remoto` | — | **NUNCA** |
| Los scripts de `tmp/` y de `Docs/Marketing/herramientas/` | Herramientas de 16 Ball | **NUNCA** |

## No se toca

- **Configuración:** `astro.config.mjs`, `wrangler.jsonc`, `package.json`, `package-lock.json`, `.node-version`, `migrations/`.
- **El esquema y la semilla:** `src/contenido/` entero. Cambiar un campo o un máximo es una migración de 16 Ball.
- **Plantillas y lógica:** `src/pages/**` salvo los enlaces de la lista de abajo; `src/datos/`; `public/assets/js/`; `public/assets/css/` (incluidos los tokens).
- **Marca:** `MARCA.md`, `public/marca/` (manual y descargas), `marca-pdf/`, `public/assets/img/marca/`.
- **Direcciones** (`/escritos/`, `/eventos/`, `/enlaces/`, `/marca/`), las etiquetas `og:*` y `noindex`, el menú, las migas y la firma «Sitio por 16 Ball Creations».
- **Generados:** `dist/`, `.astro/`, `.wrangler/`, `tmp/` y `src/contenido/semilla.json` (este sí está en git, pero lo rehace `npm run build`: si el build lo cambia, **no** lo incluyas en tu commit; `git restore src/contenido/semilla.json`).
- **Secretos:** `.dev.vars` y cualquier clave.

## Lo único que se cambia en git

Los datos escritos en el HTML (las direcciones, no los textos de los botones):

| Dato | Archivos |
|---|---|
| LinkedIn (`https://www.linkedin.com/in/ivonneharvey/`) | `src/pages/index.astro`, `src/pages/escritos/index.astro`, `src/pages/eventos/index.astro` (pie y botones «Escríbeme en LinkedIn»; en Eventos, también «Invitarme») |
| Newsletter (`https://www.linkedin.com/pulse/…`) | `index.astro` (chip de la portada y pie), `escritos/index.astro` («Suscribirme» y pie), `eventos/index.astro` (pie) |
| Instagram, TikTok | El pie («En otros espacios») de las tres páginas |
| Sitio de SAIR | El pie de las tres páginas |
| YouTube de EDUCULTEC | `index.astro`, sección EDUCULTEC |

Cambia **todas** las apariciones de la misma dirección (búscala con `git grep "<dirección vieja>"`), no solo una.

## Cómo se publica

- **El contenido** se publica desde el panel, con «Publicar». No hay paso de git.
- **El código** se publica a mano: 16 Ball junta la rama a `main` y corre `npm run build` y `npx wrangler deploy`. **Subir a git no publica nada**: no hay Cloudflare conectado al repositorio.
- Publicar código **no pisa** lo que Ivonne editó en el panel: la base es aparte.
- Si `npm run build` falla, no hay nada que publicar: no se sube el cambio.
- No hay vista previa pública del código; la vista previa del panel es solo para el contenido.

## Antes de subir algo a git

1. `git status` en `main`. Si hay archivos cambiados que no son tuyos, **detente** y avisa: no los mezcles en tu rama.
   Luego `git pull` (si la copia no tiene remoto, sáltalo y dilo) y `git switch -c cambios/<tema-corto>`.
   Si git no tiene nombre ni correo configurados, pregúntale a Ivonne cuáles usar y pásalos solo a ese commit
   (`git -c user.name="…" -c user.email="…" commit …`); no cambies la configuración global.
2. El cambio, completo (todas las apariciones).
3. `npm run build`. Si no puedes correr comandos, revisa dos veces que solo cambiaste la dirección dentro de `href="…"` y que las comillas siguen cerradas.
4. Muéstrale a Ivonne qué cambia y dónde se verá. Espera su «sí».
5. `git add <archivo> <archivo>…` de esos archivos solamente (nunca `git add -A`, `git add .` ni `commit -a`) → `git commit -m "Enlaces: <qué cambió>"` (en español).
6. `git push -u origin cambios/<tema-corto>` si tienes permiso; si no, deja el commit en local.
7. Déjale redactado el correo a 16 Ball (plantilla en `references/contenido.md`) con el nombre de la rama. Dile que el cambio se verá cuando 16 Ball lo publique.

`git show --stat` tiene que mostrar solo los archivos esperados.

## Deshacer

- **En el panel, antes de publicar:** ↶ (Ctrl+Z) o «Descartar cambios» (vuelve a lo publicado).
- **En el panel, ya publicado:** la sección → «Historial de esta sección» → «Restaurar al borrador» en la versión buena → «Publicar».
- **En git, sin subir:** `git restore <archivo>`, o volver a `main` y borrar la rama (`git switch main`, `git branch -D cambios/<tema>`).
- **En git, ya publicado por 16 Ball:** `git revert <commit>` en una rama nueva y correo a 16 Ball.
- **Emergencias:** 16 Ball vuelve a la versión anterior del Worker desde Cloudflare y tiene el historial de la base.

Nada es irreparable.

## Cuándo llamar a 16 Ball

- Cualquier cambio de la columna «Solo 16 Ball» (`SKILL.md` → «Tu trabajo»).
- El panel no abre, pide una clave que Ivonne no tiene o dice «No se pudo conectar con la base de datos del sitio».
- «Secciones que no cumplen el esquema» no baja a cero después de publicar.
- Un texto publicado no aparece después de 10 minutos.
- `npm run build` falla sin que tú hayas cambiado nada.
- Para publicar cualquier rama de git.

Correo: hola@16ballcreations.com (plantilla en `references/contenido.md`). En el panel, el enlace «soporte de 16 Ball» del pie abre su WhatsApp.
