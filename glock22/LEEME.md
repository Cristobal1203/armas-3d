# Glock 22 Gen5

Maqueta visual, no funcional. La 17 en calibre .40, con la corredera más ancha y un selector negro fijo de quitar y poner.

- Calibre: .40 S&W
- Modos de tiro: Automático con el selector puesto; Semi sin él. La 22 real es semiautomática y no lleva selector: es un accesorio del juego, macizo y solo con el aspecto exterior

## Cargadores

- De 15, el de serie, negro y transparente
- De 16 (15+1)
- De 10
- De 22, negro y transparente
- De 23 (22+1)
- Tambor de 50, negro y transparente, versión del juego
- Doble tambor de 100, negro y transparente, versión del juego

## Munición

- 180 gr encamisada, ≈ 300 m/s
- 165 gr punta hueca, ≈ 350 m/s
- Las variantes comunes del .40 S&W, en `src/data/cargas.js`

## Qué comparte

Reutiliza las piezas de `glock17g5` y cambia la corredera (1 mm más ancha por lado), el ánima del cañón, las marcas y los cargadores. Si cambia la 17 Gen5, cambia esta al volver a generarla.

## Fuentes

- [Glock: G22 Gen5](https://us.glock.com/en/pistols/g22-gen5)
- [Wikipedia: Glock](https://en.wikipedia.org/wiki/Glock)
- [Shooting Illustrated: análisis de la Gen5](https://shootingillustrated.com/content/review-glock-22-gen-5)
- Tus fotos. Varias son de generaciones anteriores: solo se usó lo que coincide con la quinta

## Archivos

- `datos`: piezas, cargadores, textos y cifras
- `modelado`: código que genera el modelo (`npm run recursos:glock22` desde la carpeta del proyecto)
- `recursos`: modelo 3D, sonidos y portada
- `referencias`: tus fotos
- `pruebas`: comprobación del selector
