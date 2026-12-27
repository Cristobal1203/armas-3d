# Colt M4A1

Maqueta visual, no funcional. Carabina con guardamanos de carriles, culata deslizante, empuñadura A2 y M203.

- Origen: Estados Unidos. Colt; el Ejército adoptó la M4 en 1994
- Calibres: 5,56×45 mm
- Modos de tiro: Seguro, Semi, Automático
- Cadencia del automático: 800 disparos por minuto. Dentro de los 700–950 publicados

## Cargadores

- STANAG de 30: El de dotación: chapa de aluminio con nervios verticales y elevador tostado.
- STANAG de 20: Corto y recto, como los primeros del M16. Sobresale muy poco.
- PMAG de 30 con ventana: De polímero, con una ventana a cada lado para ver cuántos cartuchos quedan.
- PMAG de 40: El mismo cuerpo, más largo: diez cartuchos más.

Detalle de los de Magpul, de fotos del real: marcos en relieve, panel de puntos abajo y franjas en frente y dorso.

## Munición

Además de estas, lleva las variantes comunes de su calibre (`src/data/cargas.js`).

- 5,56×45 mm, M855 de 62 gr, ≈ 905 m/s
- 5,56×45 mm, M193 de 55 gr, ≈ 945 m/s
- 5,56×45 mm, 77 gr de punta abierta, ≈ 810 m/s

## Accesorios

- Miras: de hierro, punto rojo, holográfica y de 4 aumentos (tipo ACOG). La lupa amplía ×3 al apuntar.
- Boca: bocacha o silenciador.
- Bajo el cañón: empuñadura vertical, corta, bípode o M203. Las tres primeras reducen el retroceso.
- Láser: marca un punto donde apunta el arma (tecla `Y`). Linterna: tecla `L`.
- Guardamanos de carriles o clásico. El clásico no admite accesorios de carril; el M203, sí.
- Culata de carabina, ancha o triangular. Color negro o arena.

## M203

Se dispara aparte del fusil con `I` y se recarga con `Mayús` + `I`: el tubo corre hacia delante, cae la vaina y entra otra granada. Cuatro tipos: de práctica (polvo naranja), explosiva, de humo rojo y bengala. Es una animación con efectos: por dentro es macizo. El sonido es sintético, porque no hay una grabación libre.

## Montaje

Sigue el desmontaje de limpieza del manual del Ejército de EE. UU. No separa el cerrojo por dentro.

## Aproximado

- El disparo es de una AR-15 real. El manejo usa grabaciones de otras armas.
- No lleva número de serie, para no inventar inscripciones.

El interior es simplificado.

## Fuentes

- <https://en.wikipedia.org/wiki/M4_carbine>
- <https://archive.org/details/a2-m4-m4a1-technical>

Las formas y los colores salen de tus fotos.

## Archivos

- `datos`: piezas, cargadores, textos, cifras y orden de armado (`montaje.js`)
- `modelado`: código que genera el modelo (`npm run recursos:m4a1` desde la carpeta del proyecto)
- `recursos`: modelo 3D, sonidos y portada
- `referencias`: tus fotos

## Cartuchos

Vaina con las medidas publicadas (planos C.I.P.): reborde, ranura, cuerpo, hombro, cuello y largo. Están en `FINAS`, en `src/data/curvo.js`. Cada carga tiene en `datos/arma.js` su `bala`: largo total, largo de la ojiva y diámetro de la punta, en milímetros. El dibujo (marcas del culote, fulminante, moleteado y recocido) está en `src/core/cartucho.js`.

Aproximado, a partir de fotos: el largo total de la M193, la forma de cada ojiva y las marcas del culote.
