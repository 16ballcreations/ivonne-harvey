# Guía de marca para terceros (PDF)

`guia-terceros.html` es la fuente de `public/marca/descargas/ivonne-harvey-guia-de-marca.pdf`: la versión del manual
para uso externo (quien nombra la marca o usa el logotipo). Sale de `MARCA.md`; si la guía cambia, se cambia
aquí y se vuelve a generar el PDF.

Los archivos de `public/marca/descargas/` (logotipo, sello, favicon, ZIP y este PDF) se generan con las
herramientas de 16 Ball Creations, en `Docs/Marketing/herramientas/marca-descargas/`:

```powershell
node descargas.mjs config/ivonne-harvey-pdf.json
```
