# Draco

Maqueta visual, no funcional. Un AK rumano recortado y sin culata: cajón de chapa con remaches, guardamanos de madera clara y apagallamas.

- Calibre: 7,62×39 mm
- Modos de tiro: Seguro, Automático y Semi. El automático es del juego, con la cadencia del AK-47: el Draco real es semiautomático
- Al vaciarse, el cerrojo se cierra, como en el AK-47

## Cargadores

- De 30, cuadriculado, de polímero. Es el que lleva puesto, como en tus fotos
- De 30, de acero con nervios
- De 10, corto
- De 40, de la RPK
- Tambor de 75, de la RPK

## Munición

Los mismos siete cartuchos del AK-47. Las velocidades son menores y están estimadas para un cañón tan corto.

## Accesorios

- Guardamanos recto o curvo
- Madera clara, rojiza o negra
- Apagallamas o tuerca
- Carril superior

## Datos y aproximaciones

- Es el Mini Draco, con cañón de 7,75 pulgadas. El largo total, 445 mm, está medido sobre tus fotos
- El guardamanos curvo es el del Micro Draco
- El cerrojo llega hasta el fondo del cajón y su cabeza gira un poco al abrirse, solo como efecto visual. No encontré publicado cuánto recorre: 9,8 cm es lo que deja el modelo
- No lleva número de serie, para no inventar inscripciones. El interior es macizo y simplificado
- El orden de armado es el del manual del AK-47: no encontré uno del Draco
- Disparo: grabaciones de un AK-47 y de un SKS reales, del mismo calibre. Ver `CREDITOS.md`

## Fuentes

- [Draco](https://en.wikipedia.org/wiki/Draco_Pistol) y [7,62×39 mm](https://en.wikipedia.org/wiki/7.62%C3%9739mm)
- [Manual del Ejército de EE. UU. sobre el AK-47](https://archive.org/details/ak-47_us_army_operators_manual)

## Archivos

- `datos`: piezas, cargadores, textos, cifras y orden de armado. Los cargadores y cartuchos que comparte con el AK-47 están en `src/data/kalash.js`
- `modelado`: código que genera el modelo (`npm run recursos:draco` desde la carpeta del proyecto). La forma común con el AK-47 está en `tools/kalash.mjs`
- `recursos`: modelo 3D, sonidos y portada
- `referencias`: tus fotos
