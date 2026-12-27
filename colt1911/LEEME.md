# Colt 1911

Maqueta visual, no funcional. La Government de 5 pulgadas del .45 ACP, con las marcas de la serie M1991A1: corredera inoxidable cepillada, cachas de palisandro cuadriculadas y miras negras de tres puntos.

- Calibre: .45 ACP
- Modos de tiro: Seguro, Semi
- Semiautomática: un tiro por pulsación. El martillo queda atrás al mover la corredera y se puede bajar a mano con el seguro puesto

## Cargadores

- De 7, inoxidable. Es el que lleva puesto
- De 7, pavonado
- De 8, con tope de goma
- De 10, largo: asoma unos tres centímetros

Todos son de una columna, con agujeros para ver los cartuchos. El largo de los de 8 y 10 es aproximado.

## Munición

Además de estas, lleva las variantes comunes de su calibre (`src/data/cargas.js`).

- 230 gr encamisada, ≈ 255 m/s
- 185 gr punta hueca +P, ≈ 366 m/s
- 165 gr encamisada, ≈ 323 m/s

## Accesorios

- Acabado: inoxidable, negro mate o arena y verde
- Cachas: palisandro o goma negra con el logotipo

## Datos y aproximaciones

- 216 mm de largo, cañón de 127 mm y unos 1,1 kg
- Las proporciones salen de una foto lateral escalada a los 216 mm
- No lleva número de serie, para no inventar inscripciones. El interior es macizo y simplificado
- Sonidos: el disparo es de una 1911 del .45 real; el manejo, de otras 1911 reales. Ver `CREDITOS.md`

## Fuentes

- [M1911, Wikipedia](https://en.wikipedia.org/wiki/M1911_pistol)
- [.45 ACP, Wikipedia](https://en.wikipedia.org/wiki/.45_ACP)
- [Manual de usuario de Colt para la M1911](https://archive.org/download/MManuals/WwiColtReproductionPistolModelM1911_text.pdf), para el orden de armado

## Archivos

- `datos`: piezas, cargadores, textos, cifras y orden de armado
- `modelado`: código que genera el modelo (`npm run recursos:colt1911` desde la carpeta del proyecto)
- `recursos`: modelo 3D, sonidos y portada
- `referencias`: tus fotos
- Prueba del martillo: `tests/martillo-mano.js` con `?arma=colt1911`
