# FN FNX-45 Tactical

Maqueta visual, no funcional. La .45 de FN en color tierra: corredera arena, armazón algo más oscuro, cañón roscado, miras altas y corredera preparada para visor.

- Calibre: .45 ACP
- Modos de tiro: Seguro, Semi
- Doble y simple acción: con el martillo bajado, el gatillo primero lo levanta
- La palanca es seguro y desamartillador. Subida, bloquea el disparo; empujada hacia abajo, baja el martillo sin disparar. No hace falta poner antes el seguro

## Cargadores

De acero, en dos columnas.

- De 15, el que lleva puesto
- De 15, plateado
- De 10, para los lugares con límite
- De 15 con base larga. La base es de otra marca y no encontré su capacidad real

## Munición

Además de estas, lleva las variantes comunes de su calibre (`src/data/cargas.js`).

- 230 gr encamisada, ≈ 255 m/s
- 230 gr punta hueca, ≈ 271 m/s
- 185 gr punta hueca +P, ≈ 347 m/s

## Accesorios

- Boca: protector de rosca, silenciador Osprey 45 o rosca al aire
- Visor: tapa de serie o punto rojo Viper
- Linterna TLR-1 HL del color de la pistola
- Tres acabados: arena, corredera negra y negro

## Marcas

- Izquierda: «FNX-45», «TACTICAL», «.45 ACP» y el óvalo de FN, que se repite en la empuñadura
- Derecha: «STAINLESS STEEL», «FNH USA, Fredericksburg, VA» y «MADE IN USA»
- El óvalo sale del logotipo de FN con licencia libre que ya tenía el proyecto. No lleva número de serie, para no inventar inscripciones

## Datos y aproximaciones

- 218 mm de largo, cañón de 135 mm y 944 g
- Las proporciones salen de dos fotos laterales
- El recorrido de la corredera (4,5 cm) es el que permite el modelo
- Medidas aproximadas del silenciador, el visor y la linterna
- No se leyó el manual completo: el armado sigue el desmontaje de limpieza publicado por The Firearm Blog
- Sonidos: los disparos son de una FNX del .45 real, y con silenciador, de una FNX-45 Tactical real. El manejo es de una 1911. Ver `CREDITOS.md`

## Fuentes

- [FN America: FNX-45 Tactical](https://fnamerica.com/products/discontinued-products/fnx-45-tactical-fdeblk/)
- [Ficha comercial de FN](https://specialops.org/wp-content/uploads/2018/11/1607_FNX_45_Tactical_sellsheet_R2.pdf)
- [Shooting Illustrated](https://www.shootingillustrated.com/content/fnx-45-tactical-review/)
- [American Rifleman](https://www.americanrifleman.org/articles/2013/10/21/fnh-usa-fnx-45)
- [Guns.com](https://www.guns.com/news/reviews/fn-fnx-45-tactical-review)
- [Pew Pew Tactical](https://pewpewtactical.com/fnx-45-tactical-review/)
- [The Firearm Blog: desmontaje](https://www.thefirearmblog.com/blog/?p=1121186)
- [Wikipedia: FN FNX](https://en.wikipedia.org/wiki/FN_FNX)

## Archivos

- `datos`: piezas, cargadores, textos, cifras y orden de armado
- `modelado`: código que genera el modelo (`npm run recursos:fnx45` desde la carpeta del proyecto)
- `recursos`: modelo 3D, sonidos y portada
- `referencias`: tus fotos
