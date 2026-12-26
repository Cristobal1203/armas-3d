# FN SCAR

Maqueta visual, no funcional. Fusil modular en arena y coyote, medido sobre la primera foto de referencia: la versión pesada con guardamanos M-LOK.

- Origen: Bélgica y Estados Unidos. FN, desde 2004
- Calibres: 7,62×51 mm; 6,5 Creedmoor; 5,56×45 mm; .300 Blackout
- Modos de tiro: Seguro, Semi, Automático
- Cadencia del automático: 600 disparos por minuto. La de la SCAR-H; la SCAR-L, 625

## Cargadores

- 7,62 de 20: El de serie de la SCAR-H: ancho, recto y con la base inclinada.
- 7,62 de 10: Corto: apenas sobresale. Es el de la versión de precisión 20S.
- 7,62 de 30: De otra marca y más largo, en polímero negro.
- 6,5 Creedmoor de 10: Para la 20S en 6,5 Creedmoor. Por fuera es igual que el de 7,62.
- 5,56 de 30: El de la SCAR-L: curvo, con la norma STANAG, en tono arena.
- .300 Blackout de 30: El mismo cuerpo que el de 5,56, con cartuchos .300 Blackout.

Detalle, de fotos del real: canales a todo lo largo y cuello negro sobre el cuerpo arena, que queda oculto en el brocal.

## Munición

Además de estas, lleva las variantes comunes de su calibre (`src/data/cargas.js`).

- 5,56×45 mm, M855 de 62 gr, ≈ 905 m/s
- 5,56×45 mm, 77 gr de punta abierta, ≈ 810 m/s
- 7,62×51 mm, M80 de 147 gr, ≈ 790 m/s
- 7,62×51 mm, 168 gr de competición, ≈ 750 m/s
- 6,5 Creedmoor, 140 gr de competición, ≈ 800 m/s
- 6,5 Creedmoor, 120 gr encamisada, ≈ 870 m/s
- .300 Blackout, 125 gr supersónica, ≈ 660 m/s
- .300 Blackout, 220 gr subsónica, ≈ 310 m/s

## Calibres

Al poner un cargador de otro calibre cambian el brocal, la marca del cajón, la munición y el sonido. En la realidad son versiones distintas del arma: SCAR-H (7,62×51), 20S (6,5 Creedmoor), SCAR-L (5,56×45) y SCAR-SC (.300 Blackout). Aquí comparten el mismo cuerpo, así que el largo no cambia con el calibre. En 6,5 Creedmoor no hay automático, como en la 20S.

No se incluye el 6,8 mm: solo existió como prototipo para un concurso.

## Accesorios

Punto rojo, visor holográfico o ELCAN con dos aumentos (1× y 4×), miras de hierro, silenciador, empuñadura delantera corta o con bípode, linterna, módulo láser y culata plegable. El láser se enciende en el juego.

## Montaje

Sigue el orden del manual de FN: cargador, módulo del gatillo, culata, tirador, muelle y piezas móviles.

## Aproximado

- Cada calibre tiene su disparo: 7,62×51 de una SCAR-H real, .300 Blackout de un rifle Savage real y 5,56×45 de una AR-15 real. Del 6,5 Creedmoor no hay grabación libre: suena con un .30-06 real.
- El recorrido del cerrojo y el largo de los cargadores se estimaron con las fotos.
- Las velocidades de la munición son aproximadas.

El interior es simplificado.

## Fuentes

- <https://en.wikipedia.org/wiki/FN_SCAR>
- <https://fnherstal.com/app/uploads/technical-data-fn-scar-sc-2.pdf>
- <https://s3.amazonaws.com/files.ammunitiondepot.com/fn-firearms/carbines-discontinued/fn-scar-16s-17s-owners-manual-2016.pdf>

Las formas y los colores salen de tus fotos.

## Archivos

- `datos`: piezas, cargadores, textos, cifras y orden de armado (`montaje.js`)
- `modelado`: código que genera el modelo (`npm run recursos:scar` desde la carpeta del proyecto)
- `recursos`: modelo 3D, sonidos y portada
- `referencias`: tus fotos

## Cartuchos

Vaina con las medidas publicadas (planos C.I.P.): reborde, ranura, cuerpo, hombro, cuello y largo. Están en `FINAS`, en `src/data/curvo.js`. Cada carga tiene en `datos/arma.js` su `bala`: largo total, largo de la ojiva y diámetro de la punta, en milímetros. El dibujo (marcas del culote, fulminante, moleteado y recocido) está en `src/core/cartucho.js`.

La .300 de 125 gr mide 53,3 mm según la hoja de datos del fabricante. Aproximado, a partir de fotos: los demás largos por carga, la forma de cada ojiva y las marcas del culote.
