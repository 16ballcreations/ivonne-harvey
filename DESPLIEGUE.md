# Despliegue en Cloudflare

Publicado el 28 dic 2026 sobre **Modularity · Vitrina** (`16bc-plataforma` v0.5.3), desde la rama `main`, en la **cuenta de 16 Ball**:

- Sitio: https://ivonne-harvey.16ballcreations.workers.dev (provisional, con `noindex`)
- Panel: `/admin` (no abre hasta poner la clave)
- Base `ivonne-harvey` (D1) y almacén `ivonne-harvey-medios` (R2)

GitHub Pages sigue mostrando la propuesta anterior desde la rama `propuesta`, que está congelada.

## Publicar cambios

```powershell
npm run build
```

```powershell
npx wrangler deploy
```

Los cambios de textos en `src/contenido/semilla/` **no** pisan lo que ya está en la base: `contenido-sembrar --remoto` solo agrega los bloques que falten. Un texto ya cargado se cambia en el panel, o con `--forzar pagina.bloque` (esto sí borra lo editado en ese bloque).

La clave del panel la escribe quien administre; no se comparte por chat:

```powershell
npx 16bc-plataforma poner-clave ivonne-harvey --produccion
```

## Qué cambió respecto a la versión estática

- Las páginas (`/`, `/escritos/`, `/eventos/`, `/enlaces/`) son `.astro` en `src/pages/`, con el **mismo HTML**. Se comprobó contra GitHub Pages: el mismo texto, las mismas etiquetas, enlaces e imágenes, y los JSON idénticos.
- **Los textos e imágenes** salen del módulo de contenido:
  - el esquema está en `src/contenido/esquema.ts` y `src/contenido/paginas/`;
  - la semilla con los textos de hoy, en `src/contenido/semilla/`, y `npm run semilla` la junta.
- **Escritos y eventos** ya no son archivos estáticos: Ivonne los edita en el panel, y `/assets/data/escritos.json` y `eventos.json` se arman desde el contenido (`src/pages/assets/data/`) con la misma forma, así que `assets/js/contenido.js` no cambió.
- **El pie** (cierre y suscripción) es la página «Datos generales»: se edita una vez y cambia en todas.
- **El manual de marca** (`/marca/`) y los archivos de `public/` son estáticos y no se editan desde el panel.
- **No editables, por diseño:**
  - los botones con ícono;
  - el menú;
  - el chip del newsletter;
  - la miga de pan;
  - la firma «Sitio por 16 Ball Creations».

## Pasar el sitio a la cuenta de Ivonne

El repositorio también pasa a su cuenta de GitHub (transferirlo desde 16ballcreations, o crearlo en su cuenta y
subir `main` y `propuesta`). Después, actualizar la tabla «Dónde vive cada cosa» de la skill
(`.claude/skills/ivonne-harvey-web/SKILL.md`) y `AGENTS.md` con las direcciones nuevas.

El dominio tiene que estar en la **misma cuenta** de Cloudflare que el sitio.

1. Pedir que nadie edite en el panel mientras se hace el cambio.
2. Exportar los textos de la cuenta de 16 Ball:

   ```powershell
   npx wrangler d1 export ivonne-harvey --remote --output tmp/ivonne-harvey.sql
   ```

3. Entrar con la cuenta de destino (`npx wrangler login`) y crear la base y el almacén:

   ```powershell
   npx wrangler d1 create ivonne-harvey
   ```

   ```powershell
   npx wrangler r2 bucket create ivonne-harvey-medios
   ```

   Poner el `database_id` nuevo en `wrangler.jsonc`.
4. Cargar los textos exportados (traen también las tablas: no hay que aplicar migraciones ni sembrar):

   ```powershell
   npx wrangler d1 execute ivonne-harvey --remote --file tmp/ivonne-harvey.sql
   ```

5. Copiar las imágenes subidas desde el panel, si las hay, de un almacén al otro.
6. Agregar el dominio a la cuenta y ponerlo en `astro.config.mjs` (`site` y `marca.dominio`). Cambiar también:
   - `og:url` y `og:image`, en `src/pages/**/index.astro` y `public/marca/index.html`: hoy apuntan a GitHub Pages.
   - El enlace al sitio de SAIR en `/enlaces/` (se edita en el panel) y en el pie de las páginas: hoy va a la propuesta en GitHub Pages.
7. Publicar y volver a poner la clave del panel (ver «Publicar cambios»).
8. **Dominio:** en Cloudflare, Workers → `ivonne-harvey` → Settings → Domains & Routes → agregar el dominio.
9. **Indexación:** cuando Ivonne apruebe la propuesta, quitar `noindex` de las páginas y del `robots`.
10. **GitHub Pages:** dejar en `propuesta` una página que redirija al dominio nuevo, para que los enlaces que ya se compartieron no se rompan.

## Probar en local

```powershell
npm run build
```

```powershell
npx wrangler d1 migrations apply ivonne-harvey --local
```

```powershell
npx 16bc-plataforma contenido-sembrar --local
```

Después, `npx wrangler dev --config dist/server/wrangler.json`, con `ADMIN_CLAVE_HASH` en `.dev.vars` (entre comillas simples).
