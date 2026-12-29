# Ivonne Harvey: identidad

Propuesta de 16 Ball Creations, noviembre de 2026. Versión 1.0. Base para el sitio y para todo lo que salga
después (charlas, LinkedIn, newsletter, redes, papelería). Manual visual: `public/marca/index.html`.
Tokens: `public/assets/css/marca.css`. Lo marcado **(propuesta)** espera la aprobación de Ivonne.

Índice: De dónde sale · Esencia · Logotipo · Sello · Color · Tipografía · El hilo · Composición · Tono ·
Imagen · Redes · Aplicaciones · Lo que nunca se publica · Archivos · Cambios

## De dónde sale

- **No había marca personal cerrada**: sus perfiles mezclan cargos («CEO», «Fundadora y Gerente General»,
  «Experta en…»), su portada de LinkedIn usa el logo de SAIR y su Instagram es casi todo piezas de terceros.
  La MIRA pide lo primero: **que su marca se sienta como una sola**.
- **Lo que ya repite y se conserva**: escribe en primera persona y tutea (newsletter «Educar con sentido»);
  pregunta antes de afirmar; cierra invitando a conversar; LinkedIn es su espacio principal.
- **Lo que la identidad toma de ahí**: el nombre del newsletter como frase de marca, el gris de sus fotos
  (el fondo de su retrato de estudio es #8B8B8B, casi el Grafito) y el hilo: conectar personas e ideas,
  como los collares de cuentas enhebradas que lleva en sus fotos.
- La paleta de cinco colores la definió Renne (16 Ball) el 6 de noviembre de 2026: prioridad a grises y
  salmón; el azul solo resalta.

## Esencia

- **Propósito** (de la MIRA): conectar conocimiento, innovación y personas para transformar realidades a
  través de la educación.
- **Promesa (propuesta)**: pensar la educación en comunidad, con criterio y con sentido humano.
- **Personalidad**, tres palabras que deciden cualquier duda:
  - **Cercana**: habla de tú, cuenta lo que vivió, escucha y responde. Nunca desde un pedestal.
  - **Con criterio**: pregunta antes de afirmar, cita la fuente, separa lo que sabe de lo que opina.
  - **Generosa**: comparte lo que aprende y da crédito a los demás. «No busco que me reconozcan solamente
    por lo que sé o por lo que he logrado, sino también por lo que puedo aportar.» (MIRA)
- **Audiencia** (MIRA): educadores, investigadores, profesionales, líderes y jóvenes que quieren aprender y
  reinventarse; instituciones que creen en la educación y la innovación; mujeres, comunidades migrantes y
  personas comprometidas con la inclusión. Quiere que la sientan **auténtica**, que les dé **confianza** y
  que **se sientan parte de algo**. Por eso todo termina en el mismo lugar: **conversemos**.
- **Lo que hace**: escribe (newsletter «Educar con sentido» en LinkedIn) · enseña investigación en
  posgrado · da conferencias y charlas · co-conduce EDUCULTEC · lidera voluntariado · cofundó SAIR
  Consultores con Saúl Lugo.
- **Es / no es**: cercana, no confianzuda · académica que explica, no que se escucha · optimista con datos,
  no vendedora de milagros · orgullosa de migrar, no víctima de su historia · una sola voz, no una lista de
  cargos.
- **Palabras propias**: sentido · comunidad · conversar · puentes · aportar · reinventarse · criterio ·
  aprender · transformar.
- **Frase de marca**: «Educar con sentido. Pensar en comunidad.»
- **Una marca, tres voces**: Ivonne Harvey (la persona: trayectoria, títulos, docencia, charlas, escritos),
  SAIR Consultores (la empresa: servicios, clientes, equipo) y EDUCULTEC (el podcast, producido por SAIR).
  Regla: si un logro sigue siendo verdad aunque ella dejara SAIR mañana, es de Ivonne; si sigue siendo verdad
  aunque cambiara la dirección de la empresa, es de SAIR. Su marca no lleva el logo de SAIR; SAIR se nombra
  y se enlaza como una de las cosas que hace.

## Logotipo

- **Construcción (propuesta)**: el sello en línea (cuadrado con «IH» en Newsreader 300) + «Ivonne Harvey» en
  TASA Orbiter 500. Unidad **X = lado del sello**. Nombre a 0,6 X de cuerpo, interletrado −0,01 em,
  separado del sello por 0,33 X, alineado al centro óptico del sello. «IH» a 0,47 X. Trazo del cuadrado:
  X / 32 (2 px a 64 px; 1 px en pantalla a 30 px). Proporción del conjunto ≈ 5,6 : 1 (360 × 64).
- **Versiones**: tinta sobre papel o niebla (principal) · papel sobre tinta · sobre foto, solo en zona
  limpia o con velo de tinta al 60 % · reducida = el sello solo.
- **Área de reserva**: 0,5 X por lado. Mínimo 4 mm en impresos.
- **Tamaños mínimos**: logotipo completo 120 px / 30 mm de ancho; sello 16 px / 6 mm.
- **Usos incorrectos**: estirarlo · escribir el nombre en la serif o en mayúsculas · rellenar el sello de
  salmón o azul · sombras o contornos · rotarlo · ponerlo sobre una foto cargada sin velo · usar el logo de
  SAIR en su lugar.
- Archivos: `public/assets/img/marca/logotipo-tinta.svg`, `logotipo-papel.svg`. En imprenta, texto en curvas.

## Sello

- «IH» en Newsreader 300, papel sobre un cuadrado de tinta de esquinas de 4/64, con el hilo salmón debajo
  (24 × 3 en la retícula de 64, centrado, a 11 del borde inferior). Es el único lugar donde el hilo va fijo.
- Versión en línea (`sello-linea.svg`, hereda el color del texto) para la barra del sitio y el logotipo.
- Usos: favicon (SVG, y PNG 16, 32, 48 y 180) · avatar de respaldo cuando no hay foto · marca de agua en
  diapositivas (esquina inferior derecha, 6 % del lado corto, opacidad 100 %, sobre zona limpia).
- Mínimo 16 px en pantalla, 6 mm impreso. Archivo: `public/assets/img/marca/sello.svg`.

## Color

| Token | Hex | Nombre | Uso | Proporción |
|---|---|---|---|---|
| `--ih-papel` / `--ih-niebla` | #F7F5F6 / #EDEAEB | Papel / Niebla | Fondo de página / bandas y tarjetas | 55 % |
| `--ih-tinta` | #1C1A26 | Tinta | Texto principal, portada, pie, secciones oscuras | 25 % |
| `--ih-gris` | #8C8A94 | Grafito | Texto secundario sobre tinta, líneas, segunda línea de títulos | 12 % |
| `--ih-salmon` | #D9413C | Salmón | El acento: el hilo, láminas, titular sobre tinta, botón principal | 6 % |
| `--ih-azul` | #3D81CE | Azul | Resaltar: «Próximo», el tema Tecnología. Nunca de fondo grande | 2 % |

Derivados para texto (cumplen contraste; no son colores nuevos): `--ih-salmon-osc` #BF3A34 (botón con texto
blanco, enlaces sobre claro), `--ih-salmon-claro` #E8655F (salmón chico sobre tinta), `--ih-azul-osc`
#2F6DB5, `--ih-texto-2` #5E5C66 (secundario sobre claro), `--ih-cuerpo` #3A3844 (párrafos),
`--ih-gris-banda` #78767F (segunda línea de títulos sobre niebla), `--ih-tinta-2` #121019, líneas #DCD8DB y
#34313F. CMYK y Pantone se definen con la imprenta en la prueba de color.

**Aprobadas** (texto sobre fondo): tinta/papel 15,8 · tinta/niebla 14,3 · cuerpo/papel 10,6 ·
texto-2/papel 6,0 · texto-2/niebla 5,5 · blanco/salmón-osc 5,4 · blanco/azul-osc 5,3 · salmón-claro/tinta
5,3 · salmón-osc/papel 5,0 · grafito/tinta 5,0 · azul-osc/papel 4,9 · salmón-osc/niebla 4,5.
**Solo 24 px o más (AA grande)**: salmón/tinta 3,9 · grafito/papel 3,1 · gris-banda/niebla 3,7 ·
salmón/papel 4,1.
**Prohibidas**: blanco sobre salmón puro en texto chico (4,4) · blanco sobre azul puro (4,0) · grafito sobre
niebla (2,8) · texto-2 sobre tinta (2,6) · salmón con azul juntos (1,1, vibran) · bloques grandes de salmón
o azul (el acento escaso, escaso a propósito).

## Tipografía

- **Dos familias, dos voces** (Google Fonts, libres): **Newsreader 300** es la voz que escribe (titulares,
  citas, cifras, el «IH»); **TASA Orbiter 400 y 500** es la voz que explica (párrafos, botones, etiquetas,
  el nombre en el logotipo). Tres pesos en total.
- **Escala**: display 48–92 px, 300, −0,03 em, 1,08 · titular H2 36–64 px, 300, −0,03 em, 1,1 · subtítulo H3
  24–32 px, 300, −0,02 em · entrada 24–36 px, 300, −0,035 em, 1,3 · texto 17 px, 400, 1,45, máx. 64
  caracteres · etiqueta 14 px, 500 · botón 14 px, 500.
- **Reglas**: titulares en dos tiempos (primera parte en tinta, segunda en grafito o salmón); sin cursivas;
  sin negritas en la serif; nada en mayúsculas sostenidas salvo siglas; comillas latinas «»; sin subrayado
  salvo enlaces dentro de párrafos.
- **Reemplazos**: Word y PowerPoint, Georgia (titulares) y Arial (texto) · correo, Arial · imprenta, curvas o
  fuentes incrustadas.

## El hilo

- **De dónde sale**: su sello es «construir puentes» y conectar personas (MIRA); en sus fotos lleva collares de
  cuentas enhebradas. El hilo es la línea que une: una conversación, una idea con la siguiente.
- **Construcción**: línea salmón (#D9413C) de 3 px cuando firma (bajo la etiqueta de sección, 56 px; en la base
  de la foto de portada, a todo el ancho) y de 1 px cuando acompaña una acción (barra de tiempo de los pasos,
  línea que se dibuja al pasar el mouse por una tarjeta). Sobre tinta usa el mismo salmón.
- **Movimiento**: se dibuja de izquierda a derecha, una sola vez, en 0,9 s con
  `cubic-bezier(.2,.7,.2,1)`; en hover, 0,6 s; la barra de los pasos dura lo que el paso (5 s, lineal). Sin JS
  o con movimiento reducido, aparece dibujado.
  ```css
  .hilo{height:var(--hilo-grosor);background:var(--hilo);transform-origin:left;transform:scaleX(0);
        transition:transform var(--hilo-tiempo) var(--hilo-curva)}
  .hilo.encendida{transform:scaleX(1)}
  ```
- **Sí**: bajo la etiqueta de cada sección · base de una foto protagonista · sello · barra de tiempo ·
  hover de tarjetas · portada de diapositiva y de newsletter.
- **No**: subrayar texto · como separador entre párrafos · en diagonal o curvo · dos hilos de 3 px en la misma
  pantalla o pieza · en azul o grafito.
- **El tope**: un hilo de 3 px por sección o por pieza. Los de 1 px aparecen solo por una acción y no cuentan.

## Composición

- Retícula de 12 columnas, ancho máximo 1360 px, margen `clamp(20px, 3vw, 40px)`.
- Bandas que se alternan: papel → niebla → tinta. Mucho aire: 96 px entre secciones (72 en móvil).
- Cada sección abre con una etiqueta (14 px) sobre una línea de 1 px y el hilo encima.
- Cifras grandes en Newsreader 300 con su explicación debajo en 14 px. Nada de cifras sin fuente.

## Tono

- **De tú, en primera persona**, como en su newsletter. Con instituciones, en propuestas formales o correos a
  autoridades, de usted.
- **Principios** (sí / no):
  1. Pregunta antes de afirmar. Sí: «¿La IA en nuestras universidades va más rápido que su regulación?» No:
     «La IA está destruyendo la universidad.»
  2. Cuenta lo vivido. Sí: «Hoy cerré el curso de Bases Epistemológicas de la Investigación Cualitativa…» No:
     «Como experta internacional en investigación…»
  3. Da la fuente. Sí: «Según UNESCO IESALC, el 41 % de las 200 instituciones no tiene estrategia de IA.» No:
     «Casi la mitad de las universidades no sabe qué hacer.»
  4. Agradece con nombre. Sí: «Gracias, Industria Elearning, por la invitación.» No: «Gracias a todos los
     que lo hicieron posible.»
  5. Cierra en conversación. Sí: «¿Qué tendría que cambiar en tu aula?» No: «Comparte y dale like.»
  6. Una idea por publicación. Sí: «Innovar no es sumar contenidos.» No: tres temas y doce etiquetas.
- **Usa / evita**: Educar con sentido / «educación de calidad» genérico · conversemos / «contáctame para más
  información» · comunidad / «mis seguidores» · aprendí, me llevo / «lecciones de liderazgo» · investigación
  cualitativa / «metodologías disruptivas» · cofundadora de SAIR Consultores / CEO · docente de posgrado /
  «speaker internacional» · Dra. Ivonne Harvey (en contexto académico) / Ivonne C. Harvey L.
- **Formato**: cifras con punto de miles (6.800) y coma decimal; porcentajes pegados (41 %, con espacio fino si
  la plataforma lo permite); fechas «7 de noviembre de 2026»; horarios con país («9:00 a. m., Perú»). Emojis:
  hasta tres por publicación, funcionales (📅 🕘 🎙️), nunca uno por línea. **Nunca letras Unicode
  decorativas** (𝗘𝗗𝗨𝗖𝗨𝗟𝗧𝗘𝗖): los lectores de pantalla no las leen. Etiquetas: de 3 a 5, al final.
- **Cómo se nombra (propuesta)**: Ivonne Harvey (siempre así en público) · Dra. Ivonne Harvey (académico,
  podcast, programas de eventos) · Doctora en Educación por la Universidad de Sevilla · Cofundadora y gerente
  general de SAIR Consultores · Co-conductora de EDUCULTEC. Así no: «CEO», «Ivonne C. Harvey L.»,
  «Experta en… | Speaker | …» con barras.
- **Bio corta (propuesta)**: «Educadora e investigadora venezolana en Perú. Escribo sobre educación,
  tecnología, investigación y comunidad.»
- **Bio media (propuesta)**: «Doctora en Educación por la Universidad de Sevilla. Enseño investigación en
  posgrado, co-conduzco el podcast EDUCULTEC y cofundé SAIR Consultores. Escribo "Educar con sentido" para
  pensar la educación en comunidad.»
- **Firma y cierre**: las publicaciones cierran con una pregunta a la comunidad; los correos con
  «Conversemos. / Ivonne». El newsletter con «Nos leemos en el próximo número.» (propuesta).
- **Texto para LinkedIn** (su canal principal), en este orden: 1) una pregunta o una frase que abre (una
  línea) · 2) de dónde sale (lo vivido, el documento, el evento) · 3) la idea central, o hasta tres
  aprendizajes · 4) agradecimiento con nombre, si hay a quién · 5) una pregunta a la comunidad · 6) 3–5
  etiquetas. Instagram y TikTok: lo mismo en la mitad de palabras.
- **Comentarios y mensajes**: responder en 48 h, con nombre. Elogio → «Gracias, [nombre]. ¿Qué parte te
  resonó más?» · Invitación a una charla → «Gracias por pensar en mí. Cuéntame del público y la fecha y lo
  conversamos por mensaje.» · Desacuerdo → reconoce el punto, da tu fuente, sin ironía; si escala, a privado.
  · Primer mensaje de alguien que quiere investigar → orientar con un recurso y, si es un servicio, derivar a
  SAIR. Nunca precios en público.

## Imagen

- **Quién aparece**: ella, sola o con las personas con quienes trabaja (estudiantes, invitados, voluntarios,
  con su permiso). Nada de fotos de banco ni de personas que no tienen que ver con ella.
- **Retrato**: fondo neutro gris (cerca de #8B8B8B) o su espacio de trabajo real, luz suave de ventana o de
  estudio, mirada a cámara o conversando. Ropa en grises y neutros; el detalle personal (collares, pulseras)
  se deja ver: es parte de quién es.
- **En contexto**: dando clase, en escenario, en la cabina de EDUCULTEC, con voluntarios. Planos medios, sin
  posar de brazos cruzados en todas.
- **Tratamiento**: natural y cálido. Piel en su tono (sin blanquear), sombras hacia la tinta, sin filtros de
  color, sin viñetas, sin desenfoque de fondo artificial. Contraste suave, saturación −5 a −10.
- **Real o ilustrativa**: las piezas de terceros (Globaltech, Universidad Continental) se usan solo con su
  crédito y nunca recortadas como si fueran propias. Una lámina de color o un recuadro vacío antes que una
  foto de banco.
- **Fotos que hay hoy**: retrato de estudio (Linktree, 772 px) en «Quién soy» y foto de oficina (LinkedIn,
  800 px) en la portada. Faltan originales en alta y fotos en contexto.

## Redes

- **LinkedIn es la casa**: foto = la de su oficina; portada propia (no la de SAIR) con la frase de marca;
  titular (propuesta): «Doctora en Educación · Docente de posgrado · Escribo "Educar con sentido" ·
  Cofundadora de SAIR Consultores».
- **Plantillas 4:5 (1080 × 1350)**, solo tres: cita (papel, Newsreader, hilo), evento o charla (tinta, fecha
  grande, hilo bajo la etiqueta), «Lo que me llevo» (niebla, hasta tres aprendizajes). Las invitaciones de
  EDUCULTEC usan las plantillas de SAIR, no estas.
- **Ritmo**: escrito → evento → persona, sin dos piezas iguales seguidas.
- **Reels y portadas 9:16**: texto dentro de la zona segura 4:5; título en Newsreader; sin letras Unicode.

## Aplicaciones

- **Portada de charla 16:9**: tinta, título en dos tiempos, «Dra. Ivonne Harvey», evento y fecha, hilo bajo
  la etiqueta, sello abajo a la derecha.
- **Firma de correo**: Arial; «Ivonne Harvey» en negrita, «Doctora en Educación · Educar con sentido», enlace
  a LinkedIn y al sitio; sello PNG de 96 px mostrado a 48. Sin teléfono personal.
- **Tarjeta 85 × 55 mm**: frente tinta con el logotipo en papel y el hilo; dorso papel con nombre, cómo se
  nombra y un QR a `/enlaces/`.
- **Portada de LinkedIn 1584 × 396**: niebla, frase de marca en Newsreader, hilo; libre la zona del avatar.
- **Portada del newsletter**: tinta, «Educar con sentido» + número y título del número.

## Lo que nunca se publica

- Teléfono, correo personal, distrito ni datos de referencias (la hoja de vida en Drive del Linktree los
  muestra: retirarla o reemplazarla).
- Cifras, años, premios o cargos sin confirmar. Lo dudoso se pregunta antes.
- Precios en público.
- Textos de otros copiados: se resume con palabras propias y se enlaza al original.

## Archivos

- `public/assets/css/marca.css`: tokens (color, tipografía, medidas, hilo) y clases base.
- `public/assets/img/marca/logotipo-tinta.svg` y `logotipo-papel.svg`: logotipo por fondo.
- `public/assets/img/marca/sello.svg`: sello con fondo (favicon, avatar de respaldo, marca de agua).
- `public/assets/img/marca/sello-linea.svg`: sello en línea (barra del sitio).
- `public/assets/img/ivonne-oficina.jpg`, `ivonne-retrato.jpg`: fotos actuales (pendientes en alta).
- `public/marca/`: manual visual.
- `public/marca/descargas/`: logotipo, sello y favicon para descargar, y la guía para terceros en PDF
  (su fuente está en `marca-pdf/`).

## Cambios

- v1.0 · noviembre de 2026 · Primera versión (16 Ball Creations).
