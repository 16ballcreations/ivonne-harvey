# Instrucciones para agentes

Este repositorio es el sitio de **Ivonne Harvey** (hoy en https://ivonne-harvey.16ballcreations.workers.dev, provisional y sin indexar). Antes de hacer cualquier cosa:

1. Lee **`MARCA.md`**: la guía de identidad. Manda sobre todo lo demás.
2. Lee y sigue **`.claude/skills/ivonne-harvey-web/SKILL.md`** (y sus referencias en `.claude/skills/ivonne-harvey-web/references/`).

Lo esencial, por si tu herramienta solo lee este archivo:

- **Los textos, las fotos, los escritos, los eventos y los enlaces del sitio no están en estos archivos: están en la base de datos y se editan en el panel** (`/admin` → «Textos e imágenes»). Ahí entra Ivonne con su clave. Tú no entras ni tocas la base: le explicas paso a paso dónde está cada cosa y qué escribir.
- **Cambiar `src/contenido/semilla/` no cambia el sitio.** Es el texto de entrega; no lo edites para cambiar contenido.
- Unos pocos datos están escritos en el HTML (los enlaces del pie, los botones de LinkedIn y del newsletter, el enlace de YouTube de EDUCULTEC). Esos se preparan en git, **en una rama, nunca en `main`**, y los publica 16 Ball Creations. Lo que subes a git **no** se publica solo.
- **La guía manda.** Colores, tipografía y efectos solo con los tokens de `public/assets/css/marca.css`; los textos, con el tono de `MARCA.md` (primera persona, de tú).
- Su marca no lleva el logo de SAIR. Contacto solo por LinkedIn. **Nunca** teléfono, correo personal ni distrito. Los escritos se resumen con palabras propias y enlazan al original.
- **Nunca** corras `wrangler deploy`, `npm run deploy`, `wrangler d1 …`, `contenido-sembrar`, `poner-clave` ni nada con `--remote` o `--remoto`.
- Diseño, estructura, menú, esquema, manual de marca y configuración: los cambia 16 Ball. Explica y deja redactado el pedido.
- Soporte y cualquier problema: 16 Ball Creations, hola@16ballcreations.com. Todo se puede deshacer.
