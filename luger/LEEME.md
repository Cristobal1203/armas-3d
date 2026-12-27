# Luger P08

Maqueta visual, no funcional. Pavonada, con cachas de nogal y el cierre articulado que se dobla hacia arriba.

- Calibre: 9×19 mm
- Modos de tiro: Seguro, Semi
- Semiautomática: un tiro por pulsación. La vaina sale hacia arriba.

## Cargadores

- De 8, con base de aluminio. Es el que lleva puesto
- De 8, con base de madera
- Tambor de 32, el «caracol» de la Luger de artillería. Sus proporciones son aproximadas

## Munición

Además de estas, lleva las variantes comunes de su calibre (`src/data/cargas.js`).

- 115 gr encamisada, ≈ 350 m/s
- 124 gr encamisada, ≈ 340 m/s
- 147 gr punta hueca, ≈ 295 m/s. Es moderna: no existía cuando se fabricaba

## Cierre

Las medidas del cierre están en `RODILLA`, en `datos/arma.js`; el movimiento, en `#dobla` de `src/modes/disparo.js`. Al disparar, el cañón y el receptor retroceden un poco con él. No tiene retén a la vista: para soltar el cierre se tira de él o se usa la tecla B.

## Acabado

En «Accesorios» se cambian los mandos de pavonados a color paja, como en muchas anteriores a 1937. Los materiales son propios (`pavonado`, `mando_l`, `aluminio_l`, `nogal`…, en `tools/build-arma.mjs`).

## Datos en los que las fuentes no coinciden

- Largo: 220 o 222 mm
- Cañón: 100 o 102 mm

No lleva número de serie, para no inventar inscripciones. El interior es simplificado.

## Fuentes

- [Wikipedia en inglés](https://en.wikipedia.org/wiki/Luger_pistol)
- [Wikipedia en alemán](https://de.wikipedia.org/wiki/Pistole_08)

Las formas y los colores salen de tus fotos.

## Archivos

- `datos`: piezas, cargadores, textos y cifras
- `modelado`: código que genera el modelo (`npm run recursos:luger` desde la carpeta del proyecto)
- `recursos`: modelo 3D, sonidos y portada
- `referencias`: tus fotos
