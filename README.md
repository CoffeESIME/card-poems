# Folio · Taller de palabras

Editor de poesía con un catálogo de marcos vectoriales, biblioteca local y sincronización opcional del historial de marcos.

## Iniciar

Requiere Node.js 22 o posterior y npm. La primera instalación descarga las dependencias y las fuentes de npm.

```powershell
npm install
npm run dev
```

Abre la dirección que imprime Vite, normalmente <http://127.0.0.1:5173/>. Mantén la terminal abierta mientras utilizas el editor. Usa siempre el mismo navegador y dirección para recuperar tus diseños.

```powershell
npm test          # Pruebas del motor y del texto
npm run build    # Comprobar TypeScript y generar dist/
npm run preview  # Servir la compilación de producción
```

`dist/` puede servirse desde cualquier servidor estático. No abras `index.html` directamente con `file://`: las fuentes y los módulos necesitan HTTP. Una vez instaladas las dependencias, el editor funciona sin conexión a servicios externos; todos los recursos se sirven localmente.

## Uso

En **Fondo de la lámina**, elige **Marco** para usar la biblioteca ornamental o **Imagen de fondo** para subir un JPG, PNG o WebP. La foto se procesa en tu dispositivo y se encuadra al centro según el formato. El editor detecta el color predominante, aplica una paleta para título, texto y autoría y ajusta la opacidad inicial. Puedes editar los tres colores, cambiar la opacidad o recuperar la sugerencia. La composición guarda una copia optimizada de la imagen.

1. Elige un estilo o tradición y uno de sus marcos. El poema se conserva al cambiar de marco.
2. Escribe el poema, título y autoría. Se conservan versos y estrofas; los versos demasiado anchos se dividen según el ancho real de la fuente.
3. Ajusta tipografía, alineación, interlineado, espacio entre letras y posición. La dirección se detecta automáticamente o puede fijarse en los ajustes avanzados.
4. En **Ornamento**, cambia los cuatro colores, grosor, márgenes, escala, densidad, opacidad, posición y visibilidad de las capas. **Restablecer** recupera los ajustes del marco y conserva el poema.
5. Selecciona cuadrado 1080 × 1080, historia 1080 × 1920 o retrato 1080 × 1350. Las guías del formato historia incluyen una zona segura orientativa para Reels y TikTok.
6. **Exportar** descarga PNG, SVG o JPEG. El nombre del archivo usa el título visible o, si no lo hay, las primeras palabras del contenido; después recurre al nombre de biblioteca. Incluye fecha y hora local, un código aleatorio por exportación y las dimensiones para distinguir descargas repetidas. Las series comparten ese identificador en el ZIP y sus láminas numeradas. Las guías nunca aparecen en la exportación. El SVG incluye las fuentes necesarias y conserva el texto como texto vectorial editable.
7. **Guardar composición** añade el diseño a **Mis composiciones**, donde puedes nombrarlo, duplicarlo y volver a editarlo. **Guardar marco y paleta** crea un preset personal.

El borrador se guarda automáticamente. Las composiciones, fotos y paletas se conservan en el navegador. En **Explorar marcos e historial** puedes elegir marcos de la misma colección, con temas compartidos o de otra temática. **Más usados** ordena los marcos exportados y **Menos usados** incluye los que tienen cero exportaciones. Cada descarga de un marco suma un uso, aunque sea un ZIP de varias láminas. El registro empieza al instalar esta versión.

### Historial personal entre dispositivos

El servidor opcional sirve la compilación y guarda los usos en SQLite. Requiere Node 22.13 o posterior. En PowerShell:

```powershell
npm run build
$env:FOLIO_SYNC_KEY = Read-Host 'Clave personal de al menos 16 caracteres'
npm run personal
```

El servidor escucha en `127.0.0.1:4174`. Para acceder desde otras redes, coloca el servidor detrás de un proxy HTTPS o un túnel HTTPS privado que reenvíe a ese puerto. Abre la misma URL en el móvil y en escritorio. En **Explorar marcos e historial → Sincronizar dispositivos** introduce la misma clave en ambos. Solo se envían el identificador del marco y un identificador único por exportación. La sincronización se reintenta al recuperar conexión, volver a la pestaña y cada minuto mientras el taller está visible.

Mantén el servidor encendido y conserva su directorio `data/` en almacenamiento persistente. Puedes cambiar la ruta de la base con `FOLIO_DB` y el puerto con `PORT`. En el alojamiento estático el historial funciona localmente.

Por defecto, los textos largos se reparten automáticamente en dos o más láminas al tamaño de letra elegido. El cálculo considera la fuente, el formato, los márgenes, el título, la autoría y los saltos de línea. Prefiere cortes de estrofa o de oración cuando caben, y conserva todas las líneas. Las flechas del lienzo permiten revisar cada lámina. Exportar una serie descarga un ZIP con imágenes numeradas en PNG, JPEG o SVG; también puedes descargar la lámina actual como PNG. La opción **Ajustar a una sola lámina** conserva el comportamiento de reducción de letra. Si aun así el texto no cabe, se bloquea la exportación para evitar recortes. Las guías sociales son orientativas: las interfaces de las plataformas pueden variar.

## Biblioteca ornamental

| Tradición  | Marcos                                                          |
| ---------- | --------------------------------------------------------------- |
| Guerra y testimonio | La carta en el forro · Lo que quedó en la cañada · El cuenco de hojalata · El nombre bajo la tachadura |
| Revuelta y derechos | Que circule la palabra · La plaza toma la voz · Al pie de la demanda · Hoja de corrido · Donde estaba la mojonera · La fila del pan · Cuaderno de agravios |
| Obreros y máquinas | El relevo · Canta la lanzadera |
| Descanso y gozo | La tarde sin silbato · Que alcance la mesa |
| Francesa | Ensayo renacentista · El salón de las máximas · El gabinete ilustrado |
| Caminantes | Cuaderno del caminante · Notas del naturalista · La voz del bosque |
| Persa      | Jardín de estrellas · Manuscrito persa · Geometría infinita     |
| Japonesa   | Silencio · Olas eternas · Papel y tinta                         |
| Mexicana   | Cempasúchil · Papel picado · Grabado de la memoria              |
| Zen        | Círculo del instante · Jardín de grava · Loto al alba           |
| Naturaleza | Herbario · Sauce junto al agua · Pradera de luz                 |
| Taoísta    | El curso del agua · La quietud de los opuestos · Nubes errantes |
| Montaña    | Cordillera · Valle de niebla · Senderos de altura               |

Los diseños usan estrellas de 8, 10 y 12 puntas, repeticiones seigaiha, tramas asanoha y shippo, curvas vegetales, flores radiales, recortes, rayados y ruido vectorial de papel. La ampliación añade círculos de tinta, surcos de grava, lotos, helechos con nervaduras, hojas de sauce, flores silvestres, cauces, taijitu, nubes, cumbres, capas de niebla y curvas de nivel generadas matemáticamente. Las dimensiones del lienzo recomponen las repeticiones y posiciones; no se estiran los ornamentos.

## Estructura

- `src/model.ts`: tipos, catálogo de plantillas, diez paletas generales, formatos y poemas originales de demostración.
- `src/Composition.tsx`: motor SVG, geometría, capas y disposición del texto. Es el mismo componente en vista previa, miniaturas, biblioteca y exportación.
- `src/LandscapeFrames.tsx`: las doce composiciones nuevas y sus motivos botánicos, paisajes y geometría contemplativa, organizados en las mismas tres capas decorativas.
- `src/LiteraryFrames.tsx`: seis marcos para máximas francesas y textos de caminantes y naturalistas.
- `src/darkTemplates.ts` y `src/DarkFrames.tsx`: seis diseños de cuerpo, decadencia y apocalipsis; galería en `/.qa/index.html?dark`.
- `src/SatiricalFrames.tsx`: siete marcos para epitafios, humor negro, sátira burocrática, pequeñas farsas y desobediencia. **Fuera del renglón** permite cargar el fragmento de «El amigo ido» de Salvador Novo desde la descripción del marco.
- `src/PoeticFrames.tsx`: seis composiciones de romanticismo, misticismo y espera y vacío.
- `src/variants.ts` y `src/VariantFrames.tsx`: 24 variantes adicionales, dos por colección, con metadatos, paletas y motivos vectoriales propios.
- `src/layout.ts`: medición tipográfica y cálculo común de páginas para vista previa y exportación.
- `src/zip.ts`: descarga conjunta de láminas con nombres numerados.
- `src/text.ts`: división de versos con conservación de estrofas y caracteres Unicode.
- `src/fonts.ts`: fuentes locales y selección de subconjuntos Unicode para incrustación.
- `src/export.ts`: serialización SVG, fuentes incrustadas y rasterización a resolución nativa.
- `src/exportNames.ts`: nombres descriptivos y seguros para archivos, con identidad propia por exportación.
- `src/storage.ts`: persistencia y recuperación del borrador.
- `src/App.tsx`: interacción del editor y biblioteca local.
- `src/style.css`: diseño editorial, estados accesibles y adaptación a móvil.
- `src/engine.test.tsx`: pruebas de geometría, referencias SVG, formatos, Unicode y conservación del poema.
- `src/qa-gallery.tsx`: entrada de revisión visual; no se incluye en el build de producción. Durante desarrollo, `/.qa/index.html` muestra todos los marcos en cuadrado y vertical; `/.qa/index.html?landscapes` muestra únicamente los doce paisajes. `/.qa/index.html?variants` muestra las 24 variantes nuevas. `/.qa/index.html?satire` muestra la colección Ironía y sátira.
- `docs/`: capturas de revisión y notas de validación.

Para incorporar otro marco, añade su identificador y metadatos en `model.ts`, su espacio de lectura en `readingInset` y su composición en `LandscapeFrames.tsx` (o en el motor original, `Composition.tsx`). Cada caso entrega tres capas: `pattern`, `frame` y `ornaments`. El resto del editor y los exportadores lo admiten sin modificaciones. Los motivos usan coordenadas locales y las dimensiones del formato para mantener sus proporciones. Los contadores y la numeración de la galería se calculan desde los metadatos.

## Tipografías y licencias

Cormorant Garamond, DM Sans, Noto Serif JP y Noto Naskh Arabic se distribuyen localmente mediante Fontsource, bajo sus licencias SIL Open Font License. Los paquetes originales incluyen sus archivos `LICENSE`; consulta `THIRD_PARTY_NOTICES.md`. Los iconos son de Lucide (ISC). Los marcos son geometría creada para este proyecto; no utilizan imágenes externas.

Las capturas de la versión anterior se realizaron con Chromium integrado. La ampliación de máximas y láminas tiene comprobaciones automatizadas; su revisión visual en el navegador integrado quedó pendiente por un fallo de conexión al servidor local. La representación de fuentes y filtros en lectores SVG distintos puede variar; el PNG conserva el resultado rasterizado del navegador.

