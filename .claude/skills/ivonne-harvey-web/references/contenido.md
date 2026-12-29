# Recetas de contenido · Ivonne Harvey

Casi todo se hace en el **panel**: Ivonne edita y publica, tú redactas y la guías. Antes de cualquier receta, lee `MARCA.md` (sobre todo «Tono» y «Lo que nunca se publica») y `references/marca.md`.

## El panel, pantalla por pantalla

Así lo ve Ivonne (nombres reales del panel, versión `16bc-plataforma` v0.5.3):

1. **Entrar:** `https://ivonne-harvey.16ballcreations.workers.dev/admin` → escribe su clave. La clave es solo de ella: **nunca la pidas ni la escribas tú**. Si la olvidó, la pone de nuevo 16 Ball.
2. **Inicio del panel:** «Buenos días, Ivonne» y la lista «Lo que necesita atención»:
   - «Secciones con cambios sin publicar»: borradores que todavía no se ven en la página.
   - «Secciones que no cumplen el esquema»: si no es cero, la página muestra el texto de entrega. Se arregla publicando de nuevo esa sección; si sigue, a 16 Ball.
3. **Menú:** «Inicio» · **«Textos e imágenes»** (el editor) · «Imágenes» (la biblioteca de fotos subidas). Arriba a la derecha, «Ver el sitio» y «Salir».
4. **El editor** («Textos e imágenes»):
   - **Barra de arriba:** el **selector de página** (Datos generales, Inicio, Escritos, Eventos, Enlaces) · «Escritorio / Tablet / Móvil» para la vista previa · ↶ ↷ (deshacer y rehacer) · el estado («Todo guardado», «Guardando…») · la versión («Borrador v3» o «Publicado v3») · «Vista completa» · **«Publicar»**.
   - **Izquierda, «Secciones»:** las secciones de la página. Un **●** marca las que tienen cambios sin publicar.
   - **Centro:** la página real. **Clic en un texto** y se abre su campo a la derecha.
   - **Derecha:** la sección elegida, con pestañas **«Textos»**, **«Medios»** (fotos) e **«Ítems»** (listas). Cada campo muestra su contador (`45/110`); en rojo, se pasó. Al final, «Historial de esta sección» y «Descartar cambios».
   - **En el celular:** tres botones arriba, «Secciones», «Editar» y «Vista previa».
5. **Publicar:** «Publicar» → aparece la lista de secciones con cambios, marcadas → «Publicar todo» o «Publicar las marcadas». «Lo que se publique se verá en la página al momento»; afuera puede tardar hasta 5 minutos.

Lo que escribe se guarda solo, como borrador. Si cierra la pestaña sin conexión, al volver aparece «Hay cambios sin guardar de la última vez» → «Recuperar».

## Nombres → dónde está en el panel

Verificado contra `src/contenido/esquema.ts` y `src/contenido/paginas/`. **Si un pedido puede referirse a más de una cosa, pregunta antes.**

| Lo que dice Ivonne | Página del panel (identificador) | Sección del panel (identificador) | Se ve en |
|---|---|---|---|
| «el pie», «Pensemos juntos la educación», «la suscripción» | Datos generales (`sitio`) | Pie (todas las páginas) (`pie`) | Inicio, Escritos y Eventos (no en Enlaces) |
| «la portada», «el titular», «mi foto de arriba» | Inicio (`inicio`) | Portada (`portada`) | `/` |
| «quién soy», «la foto del retrato», «la cita» | Inicio | Quién soy (`quien`) | `/#quien` |
| «mis temas», «los tres temas» | Inicio | Temas (`temas`) | `/#temas` |
| «lo que hago», «los pasos», «docencia, charlas, EDUCULTEC, voluntariado» | Inicio | Lo que hago (`hago`) | `/#hago` |
| «la parte del podcast», «las cifras de EDUCULTEC» | Inicio | EDUCULTEC (`podcast`) | `/#podcast` |
| «el título de escritos en la portada» | Inicio | Escritos (`escritos`) | `/#escritos` |
| «el título de eventos en la portada» | Inicio | Eventos (`eventos`) | `/#eventos` |
| «la página de escritos», su encabezado | Escritos (`escritos`) | Cabecera (`cabecera`) · Newsletter (`newsletter`) | `/escritos/` |
| «un escrito», «un post», «un número del newsletter» | Escritos | Lista de escritos (`lista`), pestaña «Ítems» | `/escritos/` y las 3 más recientes en `/` |
| «la página de eventos», «¿Quieres que participe en tu evento?» | Eventos (`eventos`) | Cabecera (`cabecera`) · Invitación (`invitacion`) | `/eventos/` |
| «un evento», «una charla», «un congreso» | Eventos | Lista de eventos (`lista`), pestaña «Ítems» | `/eventos/` y los 3 más recientes en `/` |
| «mis enlaces», «el Linktree», «la foto redonda» | Enlaces (`enlaces`) | Perfil (`perfil`) · Mis espacios (`mios`) · SAIR Consultores (`sair`) | `/enlaces/` |
| «lo que sale en Google» | Cada página | SEO (Google y redes) (`seo`) | La pestaña del navegador y Google |

**Los temas de los escritos** (campo «Tema»): `Tecnología`, `Investigación` o `Comunidad`, escritos exactamente así, con tilde. Son el filtro de la página y el color de la lámina: otro valor crea un botón de filtro nuevo y la lámina sale con el color por defecto. Un tema nuevo es pedido para 16 Ball.

**Los enlaces de `/enlaces/`, por posición** (el ícono está fijo en el diseño, por eso cada posición es de una red):

| Sección | Posición | Ícono fijo | Hoy |
|---|---|---|---|
| Mis espacios | Enlace 1 | LinkedIn | Su perfil |
| Mis espacios | Enlace 2 | Periódico | Newsletter «Educar con sentido» |
| Mis espacios | Enlace 3 y 4 | Lápiz y calendario | Escritos y Eventos del sitio: solo nombre y detalle; la dirección es fija |
| Mis espacios | Enlace 5 · 6 · 7 | Instagram · TikTok · Facebook | Sus perfiles |
| SAIR Consultores | Enlace 1 · 2 · 3 · 4 · 5 | YouTube · Web · LinkedIn · Instagram · Facebook | EDUCULTEC y redes de SAIR |

Poner otra red en una posición deja el ícono equivocado: eso es pedido para 16 Ball.

## Un escrito nuevo

**Dónde:** «Textos e imágenes» → página **Escritos** → sección **Lista de escritos** → pestaña **«Ítems»** → **«Agregar escrito»** (al final de la lista). Se abre «Escrito N» con sus campos vacíos.

**Campos** (todos obligatorios):

| Campo en el panel | Qué va | Máximo |
|---|---|---|
| Título | El título o la primera idea del post, con sus palabras | 110 |
| Fecha | `AAAA-MM-DD` (la del post); `AAAA-MM` si solo se sabe el mes | 7 a 10 |
| Tipo | `Publicación`, `Newsletter` o `Artículo` | 24 |
| Tema | `Tecnología`, `Investigación` o `Comunidad` (ver arriba) | 24 |
| Sello | Una o dos palabras cortas que van grandes en la lámina (`IA`, `TEDx`, `Moot`) | 16 |
| Resumen | Una o dos frases **con palabras propias**, en primera persona; no se copia el post | 240 |
| Enlace | Tipo «Web» y la dirección del post en LinkedIn (en el post: menú «…» → «Copiar enlace a la publicación») | — |

Ejemplo real (el primero de la lista):

```
Título: Innovar no es sumar contenidos
Fecha: 2026-10-21
Tipo: Publicación
Tema: Tecnología
Sello: Moot
Resumen: Lo que dejó mi charla sobre microlearning en el Moot Perú 2026: diseñar recursos más breves y significativos, con el estudiante en el centro.
Enlace: Web · https://www.linkedin.com/feed/update/urn:li:ugcPost:7518719665045536768/
```

- **El orden de la lista no importa:** el sitio ordena por fecha, lo más nuevo primero. La portada muestra los tres más recientes.
- La tarjeta dice siempre «Leer en LinkedIn». Si el original no está en LinkedIn, avísale y pásalo a 16 Ball.
- **Tu parte:** leer el post, proponer Título, Sello, Tema y Resumen, y mostrárselos completos antes de que los escriba. LinkedIn casi nunca se deja leer sin sesión: si el enlace no abre, pídele que te pegue el texto del post y, mientras, propón con lo que te contó, marcado como propuesta.
- **Revisar después:** `/escritos/` (filtro por tema) y la sección Escritos de `/`.

## Un evento nuevo

**Dónde:** página **Eventos** → sección **Lista de eventos** → pestaña **«Ítems»** → **«Agregar evento»**.

| Campo en el panel | Qué va | Máximo | ¿Obligatorio? |
|---|---|---|---|
| Nombre | Nombre oficial del evento | 90 | Sí |
| Fecha | `AAAA-MM-DD` | 7 a 10 | Sí |
| Lugar | Ciudad, institución o plataforma. **Nunca** una dirección personal | 90 | Sí |
| Organiza | Quién lo organiza, con su nombre | 110 | No |
| Modalidad | `Presencial` o `En línea` | 24 | No |
| Rol | `Ponente`, `Invitada`, `Panelista`, `Líder del equipo de voluntarios`… | 60 | Sí |
| Charla | Título de su charla, sin comillas (el sitio las pone) | 140 | No |
| Reseña | Qué pasó, en dos o tres frases, primera persona | 600 | No |
| Aprendizajes | **Uno por línea** (Enter entre uno y otro), hasta tres | 600 | No |
| Enlace | Tipo «Web» y el post de LinkedIn sobre el evento | — | No, pero **ponlo siempre**: el botón «Ver en LinkedIn» sale igual |

- **Si la fecha es futura**, sale con la insignia «Próximo» y arriba; mientras no tenga aprendizajes, la página dice «Lo que me lleve de este encuentro lo cuento aquí después del evento.» Para un evento futuro, deja Reseña y Aprendizajes vacíos.
- **Sin post todavía:** usa su actividad, `https://www.linkedin.com/in/ivonneharvey/recent-activity/all/`, y anótale que hay que cambiarlo cuando publique (así están hoy varios).
- **Revisar después:** `/eventos/` y la sección Eventos de `/`.

## Completar un evento que ya pasó

Página **Eventos** → **Lista de eventos** → «Ítems» → abre el «Evento N» que corresponde (el resumen al lado del número muestra su nombre) → completa **Reseña**, **Aprendizajes** (uno por línea) y cambia **Enlace** por el post real → «Publicar». Los aprendizajes salen bajo «Lo que me llevo».

## Cambiar un texto

1. Página del panel según la tabla de nombres → clic en el texto en la vista previa (o en la sección de la izquierda).
2. Redacta el texto nuevo **dentro del máximo** del campo y con el tono de `MARCA.md`. Los títulos van en dos tiempos: hay un campo para la primera parte y otro para la parte en gris o en color (por ejemplo «Título» y «Título, final (en gris)»). Respeta esa división.
3. Muéstraselo a Ivonne, ella lo pega, revisa la vista previa en «Móvil» y en «Escritorio», y pulsa «Publicar».

Si el texto no cabe en el máximo, el panel no deja publicar: acórtalo, no pidas subir el máximo (eso es 16 Ball).

## Cambiar una foto

Fotos editables: **Inicio → Portada → Foto**, **Inicio → Quién soy → Foto** y **Enlaces → Perfil → Foto**. Las tres son cuadradas (1:1).

1. En la sección, pestaña **«Medios»** → **«Cambiar imagen»** → elige el archivo (JPG, PNG o WebP, hasta 5 MB).
2. **«Recorte (arrastra el recuadro)»**: que la cara quede en el centro del cuadrado.
3. **«Descripción»**: qué se ve, en una frase («Ivonne Harvey sonriente, con blusa gris y collar artesanal, en su oficina»). Obligatoria: la leen los lectores de pantalla.
4. «Publicar».

Antes, revisa la foto contra `MARCA.md` → «Imagen» (ver `references/marca.md`). Las fotos de EDUCULTEC, la imagen al compartir en redes y el favicon **no** se cambian desde el panel: son de 16 Ball.

## SEO (lo que sale en Google)

Cada página tiene la sección **«SEO (Google y redes)»**: «Título en Google» (máximo 60) y «Descripción en Google» (máximo 155). Primera persona o descriptivo, sin palabras de relleno. El sitio hoy **no se indexa** (`noindex`) hasta que Ivonne apruebe la propuesta: el cambio se ve en la pestaña del navegador, no en Google todavía.

«Imagen al compartir» existe en el panel pero **el sitio no la usa todavía** (la imagen para redes es fija). Si Ivonne quiere cambiar cómo se ve el enlace en WhatsApp o LinkedIn, es pedido para 16 Ball.

## Los enlaces de /enlaces/

Página **Enlaces** → sección **Mis espacios** o **SAIR Consultores** → cada enlace tiene tres campos: «Enlace N: dirección» (tipo «Web»), «Enlace N: nombre» y «Enlace N: detalle». Respeta la red de cada posición (tabla de arriba). La sección «Perfil» tiene la foto, «Nombre», «Presentación» (dos líneas: Enter entre una y otra), «Lema» y «Lema, final (en color)».

Ojo: varios de estos enlaces también están en el HTML del pie. Ver la receta siguiente.

## Datos que viven en dos lugares

Cambiar estos datos es **panel + git**: Ivonne cambia la parte del panel y tú preparas la parte de git en una rama (receta en `references/tecnico.md`); hasta que 16 Ball publique, el sitio queda **a medias**, así que avísale.

| Dato | En el panel (Ivonne) | En el HTML (git, lo publica 16 Ball) | Fuera del sitio |
|---|---|---|---|
| Su perfil de LinkedIn | Enlaces → Mis espacios → Enlace 1: dirección | `src/pages/index.astro`, `escritos/index.astro`, `eventos/index.astro`: pie («En otros espacios» y «Escríbeme en LinkedIn»); en Eventos, también el botón «Invitarme» | Manual `/marca/` y guía PDF: 16 Ball |
| El newsletter | Enlaces → Mis espacios → Enlace 2: dirección | `index.astro` (chip «Newsletter · Educar con sentido» de la portada), `escritos/index.astro` (botón «Suscribirme») y el pie de las tres páginas («El newsletter vive en LinkedIn») | — |
| Instagram · TikTok | Enlaces → Mis espacios → Enlace 5 · Enlace 6 | Pie de las tres páginas | — |
| Facebook | Enlaces → Mis espacios → Enlace 7 | (No está en el pie) | — |
| El sitio de SAIR | Enlaces → SAIR Consultores → Enlace 2 | Pie de las tres páginas («SAIR Consultores») | Hoy apunta a la propuesta en GitHub Pages; cuando SAIR tenga dominio lo cambia 16 Ball |
| EDUCULTEC en YouTube | Enlaces → SAIR Consultores → Enlace 1 | `index.astro`: la imagen «Ver en YouTube» de la sección EDUCULTEC | — |
| **Cifras de EDUCULTEC** (temporadas, episodios) | Inicio → EDUCULTEC («Temporada», «Cifra 1», «Cifra 2»…) **y** Inicio → Lo que hago («Panel 3: dato», «Panel 3: detalle») | — | **El sitio de SAIR** las muestra también, en su propio panel. Que digan lo mismo: avísale a Ivonne que las cambie en los dos |
| El pie | Datos generales → Pie: **una sola vez** y cambia en Inicio, Escritos y Eventos | El pie de `/enlaces/` es fijo («Propuesta v0.2»): 16 Ball | — |

- **El usuario también está escrito como texto:** en `/enlaces/`, «Enlace N: detalle» muestra el usuario («@ivonneharvey») y «Mis espacios → Enlace 1: detalle» dice «Donde más escribo · ivonneharvey». Si cambia un usuario, se cambian la dirección **y** el detalle.
- **Un usuario o una red que todavía no existe no se pone:** primero lo crea Ivonne y confirma la dirección abriéndola.

Las cifras se escriben con el formato de `MARCA.md` («70+», «8») y solo si están confirmadas (por ejemplo, contadas en la lista de EDUCULTEC del sitio de SAIR).

## Contenido con permiso: personas, citas y fotos de otros

El sitio **no tiene una sección de testimonios** ni fotos en los eventos. Si Ivonne quiere publicar lo que otra persona dijo de ella, o fotos y nombres de estudiantes, voluntarios o invitados:

- **Nombres de terceros:** solo de quien organiza o invita (para agradecer con nombre, como pide la guía) o de quien dio permiso para aparecer. Estudiantes y voluntarios, en plural y sin nombres, salvo permiso.
- **Lo que otra persona dijo** (un elogio, una recomendación): solo con su permiso explícito, con su nombre y cargo como esa persona lo autorice. Aun con permiso, no hay dónde ponerlo sin que parezca un aviso: la reseña de un evento cuenta lo que pasó y lo que Ivonne aprendió, en su voz, no lo que dicen de ella. Si quiere testimonios, es una sección nueva: pedido para 16 Ball. Un elogio con superlativos («la mejor líder que hemos tenido») choca además con la guía («cercana… nunca desde un pedestal»).
- **Fotos con otras personas:** solo con su permiso (`MARCA.md` → «Imagen»), y hoy solo caben en las tres fotos del panel. Fotos de eventos: pedido para 16 Ball.
- Si Ivonne no tiene el permiso todavía, publica el resto y deja esa parte pendiente, dicho así.

## El manual de marca y las descargas

`/marca/` es el manual (estático). Desde ahí se descargan el logotipo (SVG y PNG, en ZIP), el favicon (ZIP), el sello en 1080 px y la **guía para terceros en PDF**, todo en `public/marca/descargas/`. Si alguien le pide a Ivonne su logo o su guía de marca, dale el enlace: `https://ivonne-harvey.16ballcreations.workers.dev/marca/`. Cambiar el manual, la guía o las descargas es trabajo de 16 Ball (se generan con sus herramientas): no los edites a mano.

## Valores por defecto

Para lo que Ivonne no dice:

- **Fecha de un escrito:** la del post en LinkedIn. Si dice «ayer» o «el lunes», calcula la fecha, escríbela completa y confírmala. Si no la sabe, pregunta; no pongas la de hoy sin decírselo.
- **Tipo:** `Publicación` (un post); `Newsletter` si es un número de «Educar con sentido».
- **Tema:** el más cercano de los tres, propuesto y confirmado con ella.
- **Sello:** la sigla o palabra que más se repite en el post (`IA`, `UNESCO`), en mayúsculas solo si es sigla.
- **Modalidad de un evento:** pregunta. **Rol:** `Ponente` si da una charla; `Invitada` si asiste como invitada.
- **Enlace de un evento sin post:** su actividad de LinkedIn (ver «Un evento nuevo»), marcado como pendiente.
- **Publicar:** «Publicar las marcadas» solo con lo que Ivonne aprobó; si hay borradores viejos que no reconoce, no los publiques: pregúntale.

## Cuando un pedido choca con las reglas

**Una frase o un dato que rompe una regla del negocio** (su teléfono o correo personal, su distrito, un post copiado entero, una cifra o un premio sin confirmar, «CEO», un precio, el logo de SAIR en su marca):
1. Esa parte no se publica.
2. Explícale por qué en una frase, citando `MARCA.md` («Lo que nunca se publica» o «Tono»).
3. Propón una alternativa en su voz, marcada como propuesta («Propuesta: …»).
4. Lo demás del pedido sigue adelante.

**Un cambio fuera de las recetas** (una sección, un botón o una página nueva, cambiar el orden, otro color o tipografía, un tema nuevo de escritos, otra red en `/enlaces/`, el dominio, quitar el `noindex`, la imagen al compartir): explica qué implica y déjale redactado el correo:

```
Asunto: Pedido para el sitio de Ivonne Harvey: <qué quiere, en pocas palabras>

Hola, equipo de 16 Ball:
Quiero <el cambio, con sus palabras>, porque <para qué lo quiere>.
Dónde: <página o sección>.
<Si hay rama en git: «Dejé el cambio preparado en la rama cambios/<tema>».>
¿Me ayudan a evaluarlo?
Ivonne
```

Se envía a hola@16ballcreations.com. Tú no lo envías: se lo dejas listo.

## Datos que todavía no existen

**No los inventes.** Si un pedido los necesita, dilo y deja el espacio pendiente:

- Un **correo público** de contacto: no hay. El contacto es por LinkedIn.
- **Su dominio** propio: no hay; el sitio está en la dirección provisional de 16 Ball.
- **Fotos en alta y en contexto** (clase, escenario, EDUCULTEC, voluntariado): faltan; las actuales son de Linktree y LinkedIn.
- **Enlaces directos** de algunos posts (IA y UNESCO, curso BEIC, Global Business Experience): hoy apuntan a su actividad.
- **La aprobación** de lo marcado «(propuesta)» en `MARCA.md` (logotipo, promesa, bios, cómo se nombra, titular de LinkedIn).
