# Springfield Armory Kuna

Maqueta visual, no funcional. Apoyo plegable, dos visores, silenciador y accesorios M-LOK.

- Calibres: 9×19 mm y .40 S&W
- Modos de tiro: Seguro, Semi, Automático
- Cadencia en el juego: 750 disparos por minuto. HS Produkt publica 750 ± 100.

## Cargadores

- 9 mm de 30
- 9 mm de 10
- .40 S&W de 30
- .40 S&W de 10
- 9 mm: tambor de 50 (ProMag DRM-A125) y doble tambor de 100
- .40 S&W: tambor de 50 y doble tambor de 100

Solo el tambor de 50 en 9 mm existe a la venta. Los otros tres son propios del juego.

Detalle, de fotos del real: escalones en el dorso, bajo los labios, y costillas en el cuerpo translúcido.

## Accesorios

- Visor: Aimpoint ACRO, Holosun AEMS, Sin visor
- Boca: Freno de boca, Silenciador
- Bajo el guardamanos: Nada, Linterna, Tope de mano
- Costados: Ranuras a la vista, Tapas M-LOK
- Apoyo: Abierto, Plegado
- Miras: Plegadas, Levantadas

## Archivos

- `datos`: piezas, cargadores, textos y cifras
- `modelado`: código que genera el modelo (`npm run recursos:kuna` desde la carpeta del proyecto)
- `recursos`: modelos GLB y portada
- `referencias`: fotos usadas como guía

## Fuentes

- https://hs-produkt.hr/military-led/kuna
- https://store.springfield-armory.com/magazines/kuna-magazines/
- https://www.thearmorylife.com/review-springfield-armory-kuna-40/
- https://en.wikipedia.org/wiki/HS_Produkt_Kuna

## Munición

Las cargas propias están en `datos/arma.js`; las variantes comunes de cada calibre, en `src/data/cargas.js`.
