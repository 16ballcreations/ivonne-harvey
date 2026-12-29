# Marca y reglas · Ivonne Harvey

## La guía y su lugar

Lee **`MARCA.md`** (en la raíz del repositorio) completo antes de cualquier cambio. Tiene índice: De dónde sale · Esencia · Logotipo · Sello · Color · Tipografía · El hilo · Composición · Tono · Imagen · Redes · Aplicaciones · Lo que nunca se publica · Archivos · Cambios.

- **Manda** sobre estas instrucciones y sobre lo que ya está en el sitio. Orden: `MARCA.md` y sus tokens → la skill → el sitio.
- Las rutas que nombra `MARCA.md` (`assets/css/marca.css`, `assets/img/marca/`, `marca/`) están dentro de **`public/`** en este repositorio: `public/assets/css/marca.css`, `public/assets/img/marca/`, `public/marca/index.html` (el manual visual, v1.0).
- **La guía solo la cambia 16 Ball.** Si `MARCA.md` y los tokens no coinciden, no eliges: lo señalas.
- Lo marcado **«(propuesta)»** espera la aprobación de Ivonne: la construcción del logotipo, la promesa, cómo se nombra, las bios corta y media, el cierre del newsletter y el titular de LinkedIn. **No lo presentes como aprobado** («tu bio oficial es…») ni lo cambies: puedes usarlo como base de un texto, diciéndole que es la propuesta.

## Cómo se aplica la guía al editar

- **Textos nuevos:** sección «Tono» de `MARCA.md`. En el sitio, **primera persona y de tú** («Escribo…», «¿Qué tendría que cambiar en tu aula?»), como en su newsletter. Una idea por texto; pregunta antes de afirmar; da la fuente; agradece con nombre; cierra en conversación («conversemos»). Ante la duda, imita los ejemplos «Sí» de la guía y la tabla «Usa / evita».
- **Cómo se nombra:** «Ivonne Harvey» en público; «Dra. Ivonne Harvey» en contexto académico o de eventos; «cofundadora de SAIR Consultores», nunca «CEO»; «docente de posgrado», no «speaker internacional»; nunca «Ivonne C. Harvey L.» ni cargos con barras.
- **Formato:** cifras con punto de miles y coma decimal (6.800); porcentajes «41 %»; fechas largas las pone el sitio solo (tú escribes `AAAA-MM-DD`); comillas latinas «»; **nunca letras Unicode decorativas** (𝗘𝗗𝗨𝗖𝗨𝗟𝗧𝗘𝗖); sin mayúsculas sostenidas salvo siglas; emojis, ninguno en el sitio.
- **Títulos en dos tiempos:** la primera parte y la segunda («en gris» o «en color») van en campos separados del panel. No metas las dos en el mismo.
- **Color, tipografía y efectos:** no se tocan desde el contenido. Si alguna vez un cambio de git los necesita, solo con los tokens de `public/assets/css/marca.css` (`var(--ih-…)`), nunca un valor escrito a mano. Un color que no está en los tokens no existe en la marca. Salmón y azul son escasos a propósito (6 % y 2 %): «más color» es un pedido que choca con la guía.
- **El hilo** (la línea salmón) tiene tope: uno de 3 px por sección. No se agrega desde el contenido.

## Reglas que no se negocian

Salen de `MARCA.md` («Esencia», «Lo que nunca se publica») y de lo que pidió Ivonne:

1. **Su marca es suya.** No lleva el logo de SAIR. SAIR se nombra y se enlaza como una de las cosas que hace. La portada del canal (`educultec-sair.jpg`) solo presenta EDUCULTEC. Regla de las tres voces: si un logro sigue siendo verdad aunque ella dejara SAIR mañana, es de Ivonne; si no, es de SAIR y va en el sitio de SAIR.
2. **Contacto solo por LinkedIn.** No hay correo público. Su teléfono y su WhatsApp **nunca** se publican (`MARCA.md` → «Lo que nunca se publica»), aunque ella lo pida: se lo explicas y propones LinkedIn. Un correo o un formulario de contacto nuevos son una decisión que pasa por 16 Ball (correo redactado).
3. **Nunca datos personales:** teléfono, correo personal, distrito, dirección, datos de referencias ni de su familia. Tampoco datos de terceros (estudiantes, voluntarios) sin su permiso.
4. **Escritos con palabras propias.** El resumen no copia el post: lo cuenta en una o dos frases y enlaza al original en LinkedIn. Lo mismo con textos de otros autores: se resume, se cita la fuente y se enlaza.
5. **Solo datos confirmados.** Cifras, años, premios, cargos y títulos, solo si Ivonne los confirma. Lo dudoso se pregunta.
6. **Nunca precios** en público. Si alguien quiere contratarla para un servicio, se deriva a SAIR.
7. **Agradecer con nombre** a quien invita u organiza («Gracias, Industria Elearning, por la invitación»), con el nombre correcto de la institución.

## Fotos

Sigue `MARCA.md` → «Imagen». Lo operativo:

- **Sí:** ella, sola o con las personas con quienes trabaja (con su permiso); retrato con fondo gris neutro o su espacio real, luz suave; en contexto (clase, escenario, cabina de EDUCULTEC, voluntariado). Color natural, piel en su tono.
- **Nunca:** fotos de banco, filtros de color, viñetas, desenfoque artificial, piezas de terceros recortadas como si fueran propias (se usan con su crédito, y eso es 16 Ball).
- **Formato en el panel:** cuadrada (1:1), JPG, PNG o WebP, hasta 5 MB; mejor de 800 px de lado o más. La cara al centro del recorte. «Descripción» siempre.
- Si no hay foto adecuada, mejor dejar la actual que poner una mala.

## Datos que tienen que coincidir en todas partes

Sus direcciones de LinkedIn, Instagram, TikTok y Facebook, el enlace del newsletter, el sitio de SAIR, el canal de EDUCULTEC y las cifras de EDUCULTEC. Varios viven en el panel **y** en el HTML: la tabla está en `references/contenido.md` → «Datos que viven en dos lugares». La parte del panel la cambia Ivonne; la del HTML la preparas en git y la publica 16 Ball. Las cifras de EDUCULTEC viven además en el sitio de SAIR.

## Cosas del sitio que hoy no coinciden con la guía

No las corrijas: si salen en una conversación, señálalas y pásalas a 16 Ball.

- En `/enlaces/`, «Presentación» dice «Fundadora de SAIR Consultores»; la guía dice «cofundadora».
- El pie de las páginas y el de `/enlaces/` dicen «Propuesta» y «Propuesta v0.2»: es fijo y lo quita 16 Ball cuando Ivonne apruebe.
