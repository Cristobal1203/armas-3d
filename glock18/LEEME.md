# Glock 18C

Maqueta visual, no funcional. La versión automática y compensada: corredera ventilada, cañón ranurado y selector de fábrica en el lado izquierdo de la corredera.

- Calibre: 9×19 mm
- Modos de tiro: Semi y Automático, a 1200 disparos por minuto (los 20 por segundo que publica Glock)

## Cargadores

- De 19 (17+2), el que trae puesto
- De 17
- De 24
- De 31
- De 33 (31+2)
- Transparente de 33, versión del juego
- Tambor de 50, negro y transparente
- Doble tambor de 100, negro y transparente

Los tambores son de otros fabricantes: Glock no los hace, y sus proporciones son aproximadas.

## Munición

Además de estas, lleva las variantes comunes de su calibre (`src/data/cargas.js`).

- 115 gr encamisada, ≈ 360 m/s
- 124 gr NATO, ≈ 370 m/s
- 147 gr punta hueca, ≈ 300 m/s

## Fuentes

- [Glock: G18](https://eu.glock.com/en/products/pistols/g18)
- [Glock: cargadores](https://eu.glock.com/en/Technology/Magazines)
- [Wikipedia: Glock](https://en.wikipedia.org/wiki/Glock)

## Archivos

- `datos`: piezas, cargadores, textos y cifras
- `modelado`: código que genera el modelo (`npm run recursos:glock18` desde la carpeta del proyecto)
- `recursos`: modelo 3D, sonidos y portada
- `referencias`: tus fotos
- `pruebas`: comprobación del selector
