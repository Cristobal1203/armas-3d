# Walther PPK

Maqueta visual, no funcional. La pistola de bolsillo de Walther con las marcas de Ulm: costados pavonados y brillantes, lomo mate, cachas negras de una pieza y martillo de anilla.

- Calibres: 7,65 mm, 9 mm corto, .22 LR y 6,35 mm. El rótulo de la corredera y el del cañón cambian con el cargador
- Modos de tiro: Seguro, Semi
- Doble acción: con el martillo abajo, el gatillo lo levanta y lo suelta. Al bajar el seguro, el martillo baja solo sin disparar

## Cargadores

- 7,65 mm, de 7, con apoyo para el dedo. Es el que lleva puesto
- 7,65 mm, de 7, con base plana
- 9 mm corto, de 6
- .22 LR, de 8, con ranura larga y botón en el elevador
- 6,35 mm, de 8. Capacidad sin confirmar: no encontré una fuente que la dé para la PPK

## Munición

Además de estas, lleva las variantes comunes de su calibre (`src/data/cargas.js`).

- 7,65 mm: encamisadas de 71 y 73 gr y punta hueca de 60 gr
- 9 mm corto: encamisada de 95 gr, punta hueca de 90 gr y 100 gr +P
- .22 LR: plomo de 40 gr y punta hueca de 36 gr
- 6,35 mm: encamisada de 50 gr y puntas huecas de 45 y 35 gr

## Accesorios

- Acabado: pavonado o inoxidable

## Datos y aproximaciones

- 155 mm de largo, cañón fijo de 83 mm y 590 g
- Las proporciones salen de una foto lateral escalada a los 155 mm. Las marcas, de tus fotos de la PP, su hermana mayor
- No tiene palanca para dejar la corredera atrás: la real tampoco. Se queda atrás sola con el cargador vacío
- No lleva número de serie, para no inventar inscripciones. El interior es macizo y simplificado
- Velocidades del .22 estimadas para un cañón tan corto
- Sonidos: 9 mm corto, .22 y 7,65 de pistolas reales de esos calibres. El 6,35 no tiene grabación libre: se obtiene del 7,65 y del .22. Ver `CREDITOS.md`

## Fuentes

- [Walther PP y PPK](https://www.wikiwand.com/en/articles/Walther_PP)
- [American Rifleman, PPK/S del .22](https://americanrifleman.org/content/walther-ppk-s-22)
- [Guns & Ammo, Walther PPK](https://www.gunsandammo.com/editorial/the-pre-eminent-pocket-pistol-the-walther-ppk/247593)
- [Manual de usuario de Walther](https://archive.org/download/gunmanual_Walther_Ppk_Ppks/Walther%20Ppk%20Ppks.pdf), para el orden de armado
- Cartuchos: [.32 ACP](https://en.wikipedia.org/wiki/.32_ACP), [.380 ACP](https://en.wikipedia.org/wiki/.380_ACP), [.25 ACP](https://en.wikipedia.org/wiki/.25_ACP)

## Archivos

- `datos`: piezas, cargadores, textos, cifras y orden de armado
- `modelado`: código que genera el modelo (`npm run recursos:ppk` desde la carpeta del proyecto)
- `recursos`: modelo 3D, sonidos y portada
- `pruebas`: doble acción y seguro (`martillo.js`, con `?arma=ppk`)
- `referencias`: tus fotos
