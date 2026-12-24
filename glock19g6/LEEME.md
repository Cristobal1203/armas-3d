# Glock 19 Gen6

Maqueta visual, no funcional. La compacta de la sexta generación. Sin selector y solo con cargadores de la marca, por encargo.

- Calibre: 9×19 mm
- Modos de tiro: Semi

## Cargadores

- De 15, el de serie
- De 17 (15+2)
- De 17, de la Glock 17
- De 19 (17+2)
- De 24
- De 31
- De 33 (31+2)

## Munición

Además de estas, lleva las variantes comunes de su calibre (`src/data/cargas.js`).

- 115 gr encamisada, ≈ 360 m/s
- 124 gr NATO, ≈ 370 m/s
- 147 gr punta hueca, ≈ 300 m/s

## Datos y aproximaciones

- 185 mm de largo, corredera de 174 mm, 128 mm de alto con el cargador y cañón de 102 mm, según Glock
- Parte de la geometría de la 17 Gen6: la corredera es 12 mm más corta y la empuñadura, 11 mm más baja. El frente, la ventana y los rótulos se ajustaron con el visor 3D de Glock
- El número de serie es el que enseña ese visor. El interior es macizo y simplificado
- Sonidos: disparo de Glock 17 reales con algo de una Walther PPQ, y manejo de una Glock 17 real. Ver `CREDITOS.md`

## Fuentes

- [Glock: G19 Gen6](https://us.glock.com/en/products/commercial-firearms/pistols/g19-gen6), con sus medidas y su visor 3D
- [The Mag Shack: análisis](https://themagshack.com/glock-19-gen6-review-the-best-glock-to-date/)
- [Gun Digest: sexta generación](https://gundigest.com/handguns/glock-gen-6)
- [Wikipedia: Glock](https://en.wikipedia.org/wiki/Glock), para los cargadores

## Archivos

- `datos`: piezas, cargadores, textos y cifras
- `modelado`: código que genera el modelo (`npm run recursos:glock19g6` desde la carpeta del proyecto)
- `recursos`: modelo 3D, sonidos y portada
- `referencias`: tus fotos
