# CZ Shadow 2 Carry

Maqueta visual, no funcional. La versión de porte de la Shadow 2: armazón de aluminio, corredera negra, desamartillador y hueco para visor. No es la Shadow 2 estándar ni la Compact.

- Calibre: 9×19 mm
- Modo de tiro: Semi. No tiene seguro manual
- Doble y simple acción: con el martillo bajado, el gatillo primero lo levanta
- El desamartillador está a los dos lados y baja el martillo sin disparar
- El gatillo acompaña al martillo: al echarlo atrás retrocede, y al bajarlo vuelve adelante. Las dos posiciones salen de las fotos

## Cargadores

De acero pavonado, en dos columnas, con agujeros numerados en el dorso.

- De 15, los dos que trae la pistola
- De 14, con base de chapa
- De 10, para los lugares con límite

## Munición

Además de estas, lleva las variantes comunes del 9 mm (`src/data/cargas.js`).

- 115 gr encamisada, ≈ 340 m/s
- 124 gr punta hueca +P con vaina niquelada, ≈ 355 m/s
- 147 gr subsónica, ≈ 300 m/s

## Accesorios

- Visor: tapa de serie, Burris FastFire C (el de tus fotos) u Holosun 507K
- Carril: linterna TLR-7

## Marcas

- Izquierda: emblema de CZ y «CZ SHADOW 2 CARRY» en la corredera; emblema y «MADE IN CZECH REPUBLIC, CZ» en el armazón
- Derecha: «9x19» en la corredera y en el cañón, y «CZ-USA, HARTFORD CT» en el armazón, como las que se venden en EE. UU.
- Cachas: «CZ SHADOW» y el «2», en relieve
- No lleva número de serie ni marcas de banco de pruebas: serían inventados

Las letras están dibujadas a partir de las fotos en `modelado/letras.mjs`, no con una tipografía.

## Datos y aproximaciones

- 190,5 mm de largo, cañón de 101,6 mm y unos 865 g
- Los contornos salen de la foto oficial del lado derecho; los mandos del izquierdo, de otra foto corregida de perspectiva
- Aproximados: el recorrido de la corredera (4,2 cm), las medidas de los visores y de la linterna, y las velocidades
- Los cargadores de 17 y 19 de otras CZ no están: no encontré confirmación de que entren
- Sonidos: no hay grabación libre de esta pistola. El disparo mezcla tres pistolas reales de 9 mm y .45, y el manejo es de una 1911. Ver `CREDITOS.md`
- La sala de exhibición y el campo de tiro son imaginados

## Fuentes

- [American Rifleman](https://www.americanrifleman.org/content/new-for-2025-cz-shadow-2-carry/)
- [Shooting Illustrated](https://www.shootingillustrated.com/content/review-cz-shadow-2-carry/)
- [Handguns](https://www.handgunsmag.com/editorial/cz-shadow-2-carry-review/530815)
- [The Firearm Blog](https://www.thefirearmblog.com/blog/tfb-review-the-new-cz-shadow-2-carry-44821771)
- [Outdoor Life](https://www.outdoorlife.com/guns/cz-shadow-2-carry-review-test/)
- [CZ-Parts: cargadores](https://cz-parts.com/blogs/tutorials/cz-magazines-compatibility-guide)
- [Midwest Gun Works: cargador de 10](https://www.midwestgunworks.com/page/mgwi/prod/cz-11125)

## Archivos

- `datos`: piezas, cargadores, textos, cifras, misión y orden de armado
- `modelado`: código que genera el modelo (`npm run recursos:shadow2` desde la carpeta del proyecto)
- `recursos`: modelo 3D, escenario, campo, sonidos y portada
- `referencias`: tus fotos y las de consulta. No se suben
