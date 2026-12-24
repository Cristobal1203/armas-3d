# SIG Sauer P211-GTO

Maqueta visual, no funcional. La 1911 de doble columna de SIG: acero hasta la boca, compensador Mach3D, embudo ancho y visor cerrado ROMEO-X Pro.

- Calibre: 9×19 mm
- Modos de tiro: Seguro, Semi
- Semiautomática: un tiro por pulsación. El martillo queda atrás al mover la corredera y se puede bajar a mano con el seguro puesto
- El compensador va unido al cañón: al moverse la corredera, se queda delante

## Cargadores

Del patrón de la SIG P320, de acero negro y con elevador naranja.

- De 21, el que lleva puesto. La pistola trae dos
- De 23. Trae uno
- De 17 y de 10, con base plana
- De 30, extendido

## Munición

Además de estas, lleva las variantes comunes de su calibre (`src/data/cargas.js`).

- 115 gr encamisada, ≈ 361 m/s
- 124 gr encamisada, ≈ 351 m/s
- 147 gr punta hueca, ≈ 300 m/s

## Accesorios

- Miras: ROMEO-X Pro, con su punto, o miras de hierro con fibra verde y tapa
- Embudo acampanado, que se puede quitar
- Siete acabados: gris grafito, negro, detalles plateados, arena, detalles dorados, compensador azul y plateado. Están inspirados en las versiones de la marca; los tonos son aproximados
- Linterna

## Datos y aproximaciones

- 216 mm de largo, cañón de 112 mm y 1,3 kg
- Las proporciones salen de dos fotos laterales, escaladas al largo publicado
- El tubo de los cargadores mide lo mismo en los de 10, 17, 21 y 23; el largo del de 30 es estimado
- «SIG SAUER» y «P211» van en letra normal: no hay un logotipo con licencia libre. El medallón del visor es liso y el número de serie, inventado
- El recorrido de la corredera (4,1 cm) es el que permite el modelo
- No se pudo leer su manual: el armado sigue las fotos del despiece y el desmontaje de limpieza de la Staccato XC, de la misma familia
- Sonidos: no hay grabación libre de la P211. El disparo mezcla tres pistolas reales y el manejo es de una 1911 real. Ver `CREDITOS.md`

## Fuentes

- [SIG Sauer: P211-GTO](https://www.sigsauer.com/p211-gto.html)
- [American Rifleman](https://www.americanrifleman.org/content/new-for-2025-sig-sauer-p211-gto/)
- [SSUSA](https://www.ssusa.org/content/review-sig-sauer-p211-gto/)
- [Athlon Outdoors](https://athlonoutdoors.com/article/sig-sauer-p211-gto-ds-9mm-1911/)
- [Recoil](https://www.recoilweb.com/sig-sauer-p211-gto-review-190149.html)
- [Safariland: versiones](https://inside.safariland.com/blog/sig-sauer-p211-gto-equinox-combat-cadre-news/)

## Archivos

- `datos`: piezas, cargadores, textos, cifras y orden de armado
- `modelado`: código que genera el modelo (`npm run recursos:p211` desde la carpeta del proyecto)
- `recursos`: modelo 3D, sonidos y portada
- `referencias`: tus fotos
