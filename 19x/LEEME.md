# Glock 19X

Maqueta visual, no funcional. Coyote, con visor, linterna y selector fijo de quitar y poner: con él dispara en automático y sin él, en semi.

- Calibres: 9×19 mm
- Modos de tiro: Automático con el selector fijo; Semi al quitarlo
- Cadencia en el juego: 1200 disparos por minuto. La de la Glock 18, la versión automática de fábrica.

## Cargadores

- G19X de 17
- G19X+2 de 19
- Coyote de 24
- Largo de 33
- Transparente de 33
- Tambor de 50
- Doble tambor de 100
- Tambor transparente de 50
- Doble tambor transparente de 100

## Archivos

- `datos`: piezas, cargadores, textos y cifras
- `modelado`: código que genera el modelo (`npm run recursos:19x` desde la carpeta del proyecto)
- `recursos`: modelos GLB y portada, más sus texturas
- `referencias`: fotos usadas como guía
- `pruebas`: comprobaciones de disparo y selector

## Fuentes

- https://eu.glock.com/en/products/pistols/g19x-gns
- https://eu.glock.com/en/Technology/Magazines
- https://eu.glock.com/en/products/pistols/g18
- https://en.wikipedia.org/wiki/Glock

## Munición

Las cargas propias están en `datos/arma.js`; las variantes comunes de cada calibre, en `src/data/cargas.js`.
