# Beretta 93R

Maqueta visual, no funcional. Pistola de ráfaga de los años setenta, con empuñadura delantera plegable y compensador.

- Origen: Italia. Beretta, en Gardone Val Trompia
- Calibres: 9×19 mm
- Modos de tiro: Seguro, Semi, Ráfaga de 3 (no tiene automático)
- Selector: la palanca de delante elige tiro (un punto) o ráfaga (tres puntos); la de atrás es el seguro
- Accesorios: empuñadura delantera plegada o bajada, y cachas marrones, negras o de nogal

## Cargadores

- De 20, de serie
- De 15, a ras: el de la Beretta 92
- De 30, largo: compartido con la 92 y la carabina CX4

Detalle, de fotos del real: cuello en cuña, acanaladura corta junto al pie, testigos en el dorso y, en el de 20, la funda de chapa que asoma bajo la empuñadura.

## Munición

Además de estas, lleva las variantes comunes de su calibre (`src/data/cargas.js`).

- 9×19 mm, 115 gr encamisada, 380 m/s
- 9×19 mm, 124 gr NATO, ≈ 370 m/s
- 9×19 mm, 147 gr punta hueca, ≈ 300 m/s

## Aproximado

- Cadencia: 1100 disparos por minuto. Firearms News da esa cifra como la real, aunque la publicada es 700.
- Las medidas salen de un dibujo lateral escalado al largo total de 240 mm; el largo de los cargadores se estimó con las fotos.
- El disparo es de una pistola de 9 mm mezclada con una Walther PPQ; el cargador, la corredera y el martillo suenan con una Beretta M9. No hay grabación libre de una 93R.
- La culata desmontable existe en la real, pero no está en el modelo.

El interior es simplificado y no reproduce el mecanismo de ráfaga.

## Fuentes

- Firearms News, modernfirearms.net, Wikipedia y el folleto de Beretta de la 93R
- Orden de armado: manual de Beretta de la serie 90, solo el desmontaje de limpieza

Las formas y los colores salen de tus fotos.

## Archivos

- `datos`: piezas, cargadores, textos, cifras y orden de armado (`montaje.js`)
- `modelado`: código que genera el modelo (`npm run recursos:beretta93r` desde la carpeta del proyecto)
- `recursos`: modelo 3D, sonidos y portada
- `referencias`: tus fotos
