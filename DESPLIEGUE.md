# Despliegue en Cloudflare (cuando haya cuenta y dominio)

El sitio ya está montado sobre **Modularity · Vitrina** (`16bc-plataforma` v0.5.3), en la rama `main`. Se probó en local y **todavía no está publicado**: falta la cuenta de Cloudflare de Ivonne y su dominio. Mientras tanto, GitHub Pages sigue publicando la propuesta estática desde la rama `propuesta`, que está congelada.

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

## Pasos, con la cuenta de Ivonne

1. `npx wrangler login` con la cuenta de Ivonne.
2. Crear la base y el bucket:

   ```powershell
   npx wrangler d1 create ivonne-harvey
   ```

   ```powershell
   npx wrangler r2 bucket create ivonne-harvey-medios
   ```

   Poner el `database_id` en `wrangler.jsonc`.
3. En `astro.config.mjs`, poner el dominio en `site` y en `marca.dominio`.
4. Aplicar las migraciones y cargar los textos:

   ```powershell
   npx wrangler d1 migrations apply ivonne-harvey --remote
   ```

   ```powershell
   npx 16bc-plataforma contenido-sembrar --remoto
   ```

5. La clave del panel: `npx 16bc-plataforma poner-clave ivonne-harvey --produccion`. La escribe quien administre; no se comparte por chat.
6. Publicar: `npm run build` y luego `npx wrangler deploy`.
7. **Dominio:** en Cloudflare, Workers → `ivonne-harvey` → Settings → Domains & Routes → agregar el dominio.
8. **Indexación:** cuando Ivonne apruebe la propuesta, quitar `noindex` de las páginas y del `robots`.
9. **GitHub Pages:** dejar en `propuesta` una página que redirija al dominio nuevo, para que los enlaces que ya se compartieron no se rompan.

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
