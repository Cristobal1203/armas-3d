# Kimber 2K11

Maqueta visual, no funcional. La Target OI de 5 pulgadas: corredera coyote cepillada, dibujo en «S», gatillo con la «K» y embudo de recarga.

- Calibres: 9×19 mm (la real también existe en .45 ACP; aquí no está)
- Modos de tiro: Seguro, Semi
- Semiautomática: un tiro por pulsación.

## Cargadores

- De 20, con tope grande. Es el que lleva puesto
- De 17, a ras
- De 26, compatible con pistolas del tipo 2011; no viene con la Kimber

Los números del dorso siguen la foto de un cargador de Kimber, que marca 5, 10 y 13; aquí van cada cinco. El largo de los tubos es aproximado.

## Munición

Además de estas, lleva las variantes comunes de su calibre (`src/data/cargas.js`).

- 115 gr encamisada, ≈ 365 m/s
- 124 gr encamisada, ≈ 350 m/s
- 147 gr punta hueca, ≈ 300 m/s

## Colores

Medidos en tus fotos: corredera, fondo mate del dibujo, embudo, gatillo y tornillos tienen cada uno su tono de bronce. Son materiales propios (`bronce_*` y `negro_*` en `tools/build-arma.mjs`), igual que la textura cepillada, que se genera al construir el modelo.

## Datos en los que las fuentes no coinciden

- Peso: de 1,13 a 1,2 kg
- Peso del gatillo: de 3,1 a 3,8 libras

No lleva número de serie, para no inventar inscripciones. La trasera de la corredera y el interior son simplificados.

## Fuentes

- [Guns & Ammo](https://www.gunsandammo.com/editorial/kimber-2k11-target-review/529084)
- [Firearms News](https://www.firearmsnews.com/editorial/kimbers-new-2k11-target-pistol/536740), con las fotos usadas para medir
- [On Target Magazine](https://www.ontargetmagazine.com/2026/04/kimber-2k11-target/)
- [American Rifleman](https://www.americanrifleman.org/content/review-kimber-2k11/)

## Archivos

- `datos`: piezas, cargadores, textos y cifras
- `modelado`: código que genera el modelo (`npm run recursos:kimber` desde la carpeta del proyecto)
- `recursos`: modelo 3D, sonidos y portada
- `referencias`: tus fotos
- Prueba del martillo: `pitviper/pruebas/martillo.js` sirve también con `?arma=kimber`
