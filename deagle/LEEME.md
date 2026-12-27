# Desert Eagle

Maqueta visual, no funcional. La Mark XIX de Magnum Research, con cañón de 6 pulgadas y sus cuatro calibres.

- Calibres: .50 AE, .44 Magnum, .429 DE y .357 Magnum. El cargador que pongas decide el calibre: cambian la marca del cañón, el diámetro de la boca y los rebajes de los costados (el .50 no los lleva)
- Modos de tiro: Seguro, Semi
- Semiautomática: un tiro por pulsación. El martillo queda atrás al mover la corredera y se puede bajar a mano con el seguro puesto
- El cañón queda fijo: solo se mueven la corredera, con sus dos brazos largos, y el cerrojo redondo

## Cargadores

- .50 AE, de 7. Es el que lleva puesto
- .44 Magnum, de 8
- .429 DE, de 7. Es el mismo del .50 AE
- .357 Magnum, de 9

Todos son de chapa negra y de una columna, con agujeros numerados a los lados.

## Munición

Además de estas, lleva las variantes comunes de `src/data/cargas.js`: 6 en total del .50, 6 del .44 y 5 del .357.

- .50 AE: 300 gr punta hueca (≈ 450 m/s) y 350 gr punta blanda (≈ 396 m/s, aproximada)
- .44 Magnum: 240 gr punta hueca (≈ 450 m/s) y 240 gr punta blanda (≈ 360 m/s)
- .429 DE: 240 gr (≈ 495 m/s) y 210 gr (≈ 533 m/s), las dos de fábrica. No encontré más
- .357 Magnum: 158 gr (≈ 378 m/s) y 125 gr (≈ 442 m/s)

## Accesorios

- Acabado: inoxidable cepillado, negro mate, oro de titanio o bronce
- Cachas: goma granulada o nogal
- Boca lisa o con freno de cuatro ranuras por lado
- Punto rojo sobre el carril del cañón, carril inferior y linterna

## Datos y aproximaciones

- 273 mm de largo, 159 mm de alto, 32 mm de ancho y cañón de 152 mm
- Las proporciones salen de la foto lateral negra, escalada al largo publicado
- El recorrido de la corredera (6,2 cm) es el que permite el modelo: no encontré la cifra
- La altura del hombro del .429 DE es aproximada
- El medallón de las cachas es liso: no hay un logotipo de Magnum Research con licencia libre
- No lleva número de serie, para no inventar inscripciones. El interior es macizo y simplificado
- Sonidos: el .50 es de dos Desert Eagle reales; el .44 y el .357, de revólveres reales; el .429, sin grabación libre, mezcla el .50 y el .44. El manejo es de una 1911 real. Ver `CREDITOS.md`

## Fuentes

- [Desert Eagle, Wikipedia](https://en.wikipedia.org/wiki/Desert_Eagle)
- [Magnum Research](https://www.magnumresearch.com/desert-eagle/)
- [.50 AE](https://en.wikipedia.org/wiki/.50_Action_Express), [.44 Magnum](https://en.wikipedia.org/wiki/.44_Magnum), [.357 Magnum](https://en.wikipedia.org/wiki/.357_Magnum) y [.429 DE](https://en.wikipedia.org/wiki/.429_DE), Wikipedia
- [Vista de piezas del fabricante](https://shopkahrfirearmsgroup.com/desert-eagle-exploded-view/) y [vídeo de desmontaje de limpieza](https://www.youtube.com/watch?v=3EtCTyDh5pU), para el orden de armado

## Archivos

- `datos`: piezas, cargadores, textos, cifras y orden de armado
- `modelado`: código que genera el modelo (`npm run recursos:deagle` desde la carpeta del proyecto)
- `recursos`: modelo 3D, sonidos y portada
- `referencias`: tus fotos
- Prueba del martillo: `tests/martillo-mano.js` con `?arma=deagle`
