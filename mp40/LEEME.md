# MP40

Maqueta visual, no funcional. Subfusil de 1940 con tubo de acero pavonado, guardamanos y empuñadura de baquelita jaspeada, culata que se pliega por debajo y barra de apoyo bajo el cañón.

- Calibre: 9×19 mm
- Modos de tiro: Seguro, Automático. No tiene tiro a tiro: con un toque corto sale uno
- Cadencia: 500 disparos por minuto (la publicada va de 500 a 550)

## Cerrojo abierto

Es la única del catálogo que espera con el cerrojo atrás. En el juego:

- Al apretar el gatillo, el cerrojo avanza, mete un cartucho y dispara
- No guarda cartucho en la recámara: el contador marca 32, sin «+1»
- Al vaciarse, el cerrojo se queda delante. Hay que recargar y volver a montarla (tecla `B` o arrastrando la palanca)
- El seguro es la propia palanca, girada hacia su muesca «S»

Todo sale de `abierto: true` en sus datos.

## Cargadores

- De 32, con nervios. Es el que lleva puesto
- De 32, liso, como los primeros

Detalle, de fotos del real: cuello soldado más grueso, dos nervios hasta el pie y un testigo en el dorso.

## Munición

Además de estas, lleva las variantes comunes de su calibre (`src/data/cargas.js`).

- 124 gr encamisada, ≈ 400 m/s
- 115 gr encamisada, ≈ 410 m/s
- 147 gr subsónica, ≈ 310 m/s

## Accesorios

- Culata abierta o plegada
- Baquelita marrón o negra
- Correa de cuero

## Datos y aproximaciones

- 833 mm con la culata abierta y 630 mm plegada; cañón de 251 mm; unos 4 kg
- Las proporciones salen de un dibujo lateral escalado a los 630 mm
- No lleva emblemas de la época. Los números grabados son decorativos
- No encontré grabaciones libres de una MP40: dispara con un Carl Gustav M45, otro subfusil de 9 mm a cerrojo abierto. Ver `CREDITOS.md`

## Fuentes

- [MP 40, Wikipedia](https://en.wikipedia.org/wiki/MP_40)
- [Manual del Departamento de Guerra de EE. UU., 1943](https://lonesentry.com/manuals/german-infantry-weapons/mp40-machine-pistol.html), para el funcionamiento y el orden de armado

## Archivos

- `datos`: piezas, cargadores, textos, cifras y orden de armado
- `modelado`: código que genera el modelo (`npm run recursos:mp40` desde la carpeta del proyecto)
- `recursos`: modelo 3D, sonidos y portada
- `referencias`: tus fotos
- `pruebas/cerrojo.js`: funcionamiento a cerrojo abierto
