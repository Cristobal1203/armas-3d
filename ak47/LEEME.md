# AK-47

Maqueta visual, no funcional. El fusil soviético de cajón fresado: acero pavonado, maderas rojizas laminadas y cargador curvo de 30.

- Calibre: 7,62×39 mm
- Modos de tiro: Seguro, Automático (600 disparos por minuto) y Semi. La hoja del selector, a la derecha, se mueve de verdad
- Al vaciarse, el cerrojo se cierra: el AK no lleva retén. Tampoco hay botón para dejarlo atrás a mano

## Cargadores

- De 30, de acero con nervios. Es el que lleva puesto
- De 30, de acero liso, como los primeros
- De 30, de plástico naranja
- De 40, de la RPK
- Tambor de 75, de la RPK

## Munición

Siete cartuchos: la reglamentaria 57-N-231, la trazadora T-45 y la incendiaria BZ, con vaina lacada en verde; encamisada de 123 gr con vaina de acero gris o de latón, punta hueca de 122 gr y punta blanda de 154 gr.

## Accesorios

- Madera rojiza, clara o negra
- Tuerca de la boca o freno inclinado
- Correa de lona

## Datos y aproximaciones

- 880 mm de largo, cañón de 415 mm, 3,47 kg y 378 mm entre miras
- Las proporciones salen de una de tus fotos, escalada a los 880 mm
- El cerrojo llega hasta el fondo del cajón y su cabeza gira un poco al abrirse, solo como efecto visual. No encontré publicado cuánto recorre: 9,8 cm es lo que deja el modelo
- No lleva número de serie, para no inventar inscripciones. El interior es macizo y simplificado
- El largo de los cargadores de 40 y del tambor es aproximado
- Disparo: grabaciones de un AK-47 real. El manejo es de otras armas largas. Ver `CREDITOS.md`

## Fuentes

- [AK-47](https://en.wikipedia.org/wiki/AK-47) y [7,62×39 mm](https://en.wikipedia.org/wiki/7.62%C3%9739mm)
- [Manual del Ejército de EE. UU. sobre el AK-47](https://archive.org/details/ak-47_us_army_operators_manual), para el orden de armado

## Archivos

- `datos`: piezas, cargadores, textos, cifras y orden de armado. Los cargadores y cartuchos que comparte con el Draco están en `src/data/kalash.js`
- `modelado`: código que genera el modelo (`npm run recursos:ak47` desde la carpeta del proyecto). La forma común con el Draco está en `tools/kalash.mjs`
- `recursos`: modelo 3D, sonidos y portada
- `referencias`: tus fotos
