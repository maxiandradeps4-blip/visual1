# Formatos

| Formato | Medida base | Composición |
|---|---|---|
| Infografía vertical larga | 1240 px de ancho, alto libre | Secciones con anchos de módulo variables; cifras protagonistas grandes |
| Historia / pantalla móvil 9:16 | 1080 × 1920 | Cabecera título + imagen lado a lado; secciones en 2 columnas; mínimos estrictos |
| Post / carrusel 4:5 | 1080 × 1350 | Una idea por lámina; portada + una por sección + cierre (dividir requiere permiso) |
| Presentación 16:9 | 1920 × 1080 / PPTX | Una idea por lámina; títulos legibles a distancia |
| Impresión A4 / carta | proporción 1:1,414 | Márgenes ≥ 12 mm; texto ≥ 9 pt |

- **9:16 con mucho contenido** cabe si se compacta (escala 64/36/24 px, cuerpo 14, notas 12, secciones a 28 px),
  pero es para leer con zoom; para historias que se ven segundos, sugerir serie o carrusel.
- Exportar PNG con `device_scale_factor=2` (p. ej. 2160 × 3840 para 9:16).
- Medir el final del contenido contra el alto del lienzo antes de entregar.

## Presentaciones
- Mantener contenido, orden y número de láminas. Portadillas: título breve, aire y flecha geométrica gigante.

### Portada PPT obligatoria
- Fondo negro pleno `#000000` en toda portada de presentación Feedback.
- Logo Feedback en negativo, arriba a la izquierda, con proporciones originales y acentos coral/cian intactos: [SVG](../assets/design-system/feedback/logo-feedback-negativo.svg).
- Una única pieza de marca a la derecha, pudiendo recortarse al borde: [planos diagonales](../assets/design-system/feedback/elemento_feedback.svg), [flechas superpuestas](../assets/design-system/feedback/flechas-colores-feedback.svg) o [flecha cromática](../assets/design-system/feedback/flecha-feedback.svg). No deformar ni cubrir información.
- Título blanco en Baskerville MT Std Regular, alineado a la izquierda. Fecha y subtítulo, si existen, en Akzidenz-Grotesk Pro, blancos. No añadir texto ficticio a una entrega real.
- Retícula 16:9 por defecto, márgenes amplios (6–7 %), título en centro-izquierda y fecha abajo a la izquierda. Sin fotos ni adornos adicionales.
- En PPTX: fondo, título y fecha nativos/editables; logo y flecha como SVG independientes. Insertar el archivo SVG oficial de Feedback directamente; no redibujarlo, sustituirlo por texto ni rasterizarlo. Láminas interiores blancas por defecto.

### Láminas interiores
- Collages sin fondo propio: usar capas sueltas, recortes con alfa real o máscaras SVG. La flecha debe continuar visible en los espacios negativos; ningún rectángulo blanco debe cortar elementos inferiores. El fondo blanco pertenece exclusivamente a la lámina.
- Integrar los SVG de flechas con degradado en varias láminas interiores seleccionadas, además de la portada. No repetir una misma posición o tamaño como plantilla rígida.
- **Editorial / contextual:** flecha recortada en el borde de una foto B/N o integrada en el collage; reservar un módulo despejado para texto.
- **Concepto / estrategia:** flecha mediana como plano lateral, que dirige la lectura sin implicar relaciones de datos inexistentes.
- **Separador / transición:** flecha protagonista, con título exacto y amplio aire; fondo blanco por defecto.
- **Tablas y gráficos:** solo un detalle marginal fuera del área de datos si existe espacio; omitirlo cuando compita con la información. No aplicar degradados a series ni ejes.
- No superponer flechas a textos, cifras o logos; conservar escala proporcional y degradado original. Insertarlas como SVG independientes y editables como objetos de PowerPoint.
- Tablas: todas las celdas; encabezados claros; líneas finas. Diagramas: solo conexiones reales.
- **PPTX editable** = texto, formas, tablas y gráficos nativos. Láminas-imagen solo si se piden, sin llamarlas editables.

## Revisión final
Cifras y textos cotejados · número de láminas · desbordes y saltos de línea · fuentes sustituidas avisadas · resolución.
