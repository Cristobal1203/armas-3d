# Proyecto armas 3D

Catálogo de maquetas 3D interactivas: Glock 19X, Springfield Armory Kuna, CZ Scorpion EVO 3, FN Five-seveN, Barrett M82A1, TTI Pit Viper, Glock 18C, Glock 17 Gen6, Glock 19 Gen6, Glock 17 Gen5, Taurus TX22, Canik METE MC9, CZ Shadow 2 Carry, Glock 22 Gen5, Glock 20 Gen4, TTI Combat Master, PPSh-41, Kimber 2K11, Luger P08, Staccato HD, FN FNX-45 Tactical, SIG P211-GTO, Colt M4A1, FN SCAR, Beretta 93R, Colt 1911, Desert Eagle, MP40, Walther PPK, AK-47 y Draco, agrupadas por categorías. Cada arma tiene cinco modos: exhibición, primera persona, despiece, cargadores y reconstrucción (un rompecabezas).

| Carpeta | Contenido |
| --- | --- |
| `19x`, `kuna`, `scorpion`, `fiveseven`, `m82`, `pitviper`, `glock18`, `glock17g6`, `glock19g6`, `glock17g5`, `glock22`, `glock20`, `tti34`, `ppsh41`, `kimber`, `luger`, `staccato`, `tx22`, `mc9`, `shadow2`, `fnx45`, `p211`, `m4a1`, `scar`, `beretta93r`, `colt1911`, `deagle`, `mp40`, `ppk`, `ak47`, `draco` | Todo lo de cada arma: datos, modelo 3D, código que lo genera y fotos de referencia. Cada una tiene su `LEEME.md` |
| `src`, `server`, `tools`, `tests`, `public` | Lo que comparten todas |

Es una representación **visual y no funcional**. Las piezas internas son volúmenes macizos y decorativos, y los encajes son abstractos. El orden de armado y desarmado sigue el desmontaje de limpieza de los manuales de usuario; en el rompecabezas se puede desactivar y colocar las piezas en cualquier orden. Las marcas que aparecen pertenecen a sus propietarios; se reproducen solo como referencia visual para uso personal.

## Ejecutar con Docker

```powershell
docker compose up -d --build
```

Abre http://localhost:8080. Para usar otro puerto, define `PUERTO` antes de arrancar (`$env:PUERTO = 9000`). Para pausarlo sin borrar nada, y para volver a encenderlo:

```powershell
docker compose stop
```

```powershell
docker compose start
```

Tras construir la imagen no hace falta conexión a internet. Volúmenes:

- `datos`: guarda los récords. Sobrevive a reinicios y reconstrucciones; `docker compose down -v` lo borra.
- La carpeta `recursos` de cada arma y `./public/recursos`: modelos y texturas, servidos desde tus carpetas. Si los regeneras, basta con recargar la página.

## Ejecutar sin Docker

Requiere Node.js 22 o posterior.

```powershell
npm install
npm run build
npm start
```

`npm run dev` abre el modo de desarrollo; ahí los récords se guardan en el navegador.

## Controles

| Acción | Control |
| --- | --- |
| Rotar, acercar, desplazar la cámara | Clic izquierdo, rueda, clic derecho |
| Centrar en una pieza | Doble clic, o `F` |
| Mover una pieza | Arrastrarla desde la mesa o desde la lista |
| Girar una pieza | Rueda al arrastrar (con Mayús la inclina), `Q E`, `W S`, `A D` |
| Enderezarla | Espacio |
| Pista | `H` |
| Acercar o alejar | Rueda sobre el punto que quieras ver, `+` y `-`, o los botones «Acercar» y «Alejar» |
| Mover la corredera o el cerrojo | Arrastrarlos con el ratón, o `B` |
| Cambiar el cargador a mano | Tirar de él hacia abajo, coger otro de la mesa y subirlo hasta que encaje |
| Primera persona | `G`. Clic izquierdo dispara, clic derecho apunta o baja el arma, `Esc` sale |
| Recargar | `C`, o el botón «Recargar» |
| Bajar el martillo sin disparar | Con el seguro puesto, arrastrarlo hacia delante, `K` o «Bajar martillo» (Pit Viper, Kimber, Staccato, Beretta 93R y Colt 1911). En la FNX-45 y la Shadow 2 Carry no hace falta poner el seguro |
| Soltar la corredera o el cerrojo cuando queda atrás | Clic en el retén del arma, `B`, o tirar con el ratón |
| Dejarla atrás a mano, con munición o sin ella | Clic en el retén, `J` o «Dejar atrás». También con el botón derecho mientras se tira con el ratón. No en la Luger, la MP40, la PPK, el AK-47 ni el Draco, que no tienen ese mando |
| Soltar el cargador | Clic en el botón de extracción del arma, o `V` |
| Visor: abrir o cerrar las tapas (Kuna y M82) | `M`, el botón, o clic en cada tapa |
| Visor: encender el punto, bajar y subir el brillo | `N`, `,` y `.`, o clic en los botones del visor |
| Misión de primera persona | `P` pausa. Desde ahí se sigue, se reinicia, se quita el cronómetro o se vuelve al menú |
| TX22: ver el gatillo FRT despacio | Botón «Cámara lenta» y mantener pulsado el gatillo. El FRT se quita en «Accesorios» |
| MC9: cambiar de versión y de color | «Accesorios», «Versión» y «Color». Si el cargador puesto no entra en esa versión, se cambia por el suyo |
| M82: cambiar el aumento de la mira en primera persona | `,` y `.`, o los botones «−» y «+» |
| Ficha de la munición | `U`, o el botón «Munición» |
| Despejar un fallo | `B`, o tirar de la corredera o del cerrojo |
| 19X: probar el seguro del gatillo | Elegir «Gatillo» en la lista y pulsar «Probar el seguro» |
| Ocultar o mostrar todo el texto | `O`, o los botones «Ocultar texto» y «Mostrar texto» |
| Etiquetas con los nombres | `T`, o el botón «Etiquetas» |
| Mirar dentro del cañón y ver el cartucho de la recámara | Botón «Por el cañón» |
| Vista original, linterna | `R`, `L` |
| Láser (M4A1 y SCAR) | `Y` |
| M203 (M4A1): disparar y recargar | `I` y `Mayús` + `I` |
| Modo de tiro | `X`, o clic en el selector |
| Quitar o poner el cargador; sin él solo dispara el cartucho que quede en la recámara, y la corredera queda atrás (en el AK-47 y el Draco, el cerrojo se cierra) | `V`, o el botón «Quitar cargador» |
| 19X, 17 Gen5 y 22 Gen5: quitar o poner el selector fijo (con él, automático; sin él, semiautomático) | `Z`, o el botón «Quitar selector» |
| Disparar (exhibición) | Espacio, el botón «Disparar» o pulsar el gatillo; en automático, mantener |

El sonido usa grabaciones reales (ver [CREDITOS.md](CREDITOS.md)); lo que no tiene grabación se genera por código en `src/core/foley.js`. El disparo es un efecto del juego: sigue el modo y la cadencia publicada de cada arma y gasta los cartuchos del cargador puesto. Con el último, queda abierta hasta recargar.

El tiro de la recámara se queda en el arma al cambiar de cargador: con el de 17 puesto y uno dentro, tienes 18. Con la recámara vacía el arma no se carga sola: tras poner el cargador, suelta la corredera (retén, `B` o tirando hacia atrás) o, si está cerrada, tira de ella. El primer cartucho sale del cargador y quedan 17. El destello se puede desactivar en Ajustes. «Accesorios» cambia lo que admite cada arma: visor, boca, linterna, apoyo, bípode, acabado y cartucho. El calibre depende del cargador.

### Munición

«Munición» abre la ficha del cartucho: dibujo con medidas, origen, peso de la bala, velocidad, energía y comparación a escala con los demás calibres. Las cifras están en `src/data/municiones.js` y en los datos de cada arma; las variantes comunes de cada calibre, en `src/data/cargas.js`, con la velocidad ajustada a cada cañón. La energía se calcula con el peso y la velocidad, que son aproximados.

### Objetivos

En primera persona cada arma tiene su propio campo de tiro y su misión: un objetivo principal, tres extras con premio, puntos, cronómetro opcional, pausa (`P`), resultado y medalla. Los campos y cómo cambiarlos están en [src/campos/LEEME.md](src/campos/LEEME.md); para rehacer uno: `npm run campos -- <arma>`. Tus mejores marcas se guardan en el navegador.

El blanco central también es propio de cada arma, con un diseño de su marca: logotipo, bandera de su origen y dibujos propios. Los platos laterales van a juego. Están en `src/data/objetivos.js`; el centro vale siempre 10.

En exhibición, al pulsar una pieza esta se asoma del modelo. En despiece puedes tirar de cualquiera y vuelve sola a su sitio.

### Fallos al disparar

De vez en cuando un tiro falla. En Ajustes eliges si pasa nunca, pocas veces o a menudo, y puedes provocar uno.

| Fallo | Qué se ve | Cómo se resuelve en el juego |
| --- | --- | --- |
| Cartucho fallido | Suena el golpe, pero no dispara | Tirar hacia atrás (`B`) |
| Vaina atravesada | Un casquillo asoma por la ventana | Tirar hacia atrás (`B`) |
| Mala alimentación | Un cartucho a medio entrar | Tirar hacia atrás (`B`) |
| Doble alimentación | Dos cartuchos a la vez | Sacar o cambiar el cargador (`V` o `C`) y tirar hacia atrás (`B`) |

Recargar (`C`) cambia el cargador, pero no despeja el fallo: después hay que tirar hacia atrás.

## Estudio fotográfico

Fotografía el arma tal como la tengas puesta en Exhibición: cargador, acabado y accesorios incluidos.

- **Ambientes:** Studio Dark, Premium Metallic, Industrial, Cinematic, Minimalist y High Contrast. Cada uno es un punto de partida; fondo, superficie, colores y luces se cambian después por separado.
- **Colocación:** suspendida, de pie o tumbada sobre cualquiera de sus lados.
- **Cámara:** las mismas vistas que en los demás modos, lente de 24 a 135 mm y perspectivas favoritas, que valen para todas las armas.
- **Foto:** el recuadro enseña justo lo que saldrá. PNG de HD a 8K, en varios formatos y con fondo transparente si quieres. La calidad Alta y la Máxima promedian varias pasadas para dar bordes limpios y sombras suaves.
- **Mis configuraciones:** guardan fondo, luces, cámara y formato con un nombre. Se quedan en tu navegador.

| Acción | Control |
| --- | --- |
| Hacer la foto y guardarla | `Espacio` |
| Vista previa, con nombre de archivo | `Intro` |
| Ocultar o mostrar la interfaz | `O` |
| Restablecer la cámara | `R` |
| Volver al modo anterior | `Escape` |

## Accesorios y munición

Los accesorios actúan en el juego: el láser marca un punto, las miras y la lupa aumentan, los bípodes, empuñaduras y culatas cambian el retroceso y la puntería, el silenciador quita ruido y destello, y los embudos aceleran la recarga. El panel «Accesorios» resume el efecto. Los colores son solo de aspecto.

Cada munición se ve distinta al disparar y al dar: trazadoras, incendiarias, perforantes, frangibles, de plomo, de punta hueca y subsónicas. Los tamaños y la duración son del juego.

## Cargadores

La 19X tiene nueve, la Kuna ocho, la TX22 seis, la MC9 siete, la Scorpion ocho, la Five-seveN tres, la M82 dos, la Pit Viper, la Kimber, la Luger, la Beretta 93R y la Shadow 2 Carry tres cada una, la M4A1, la Colt 1911, la Desert Eagle y la FNX-45 cuatro, la Staccato y la P211 cinco cada una, la MP40 dos, la SCAR seis, la PPK, el AK-47 y el Draco cinco cada uno, la Glock 22 Gen5 once, la Glock 19 Gen6 siete, la Glock 20 nueve, la Combat Master ocho, la PPSh-41 dos y las Glock 18C, 17 Gen6 y 17 Gen5 diez cada una, con el transparente de 33 y los tambores de 50 y 100, negros y transparentes; están descritos en el `LEEME.md` de cada una. Pulsa uno para abrirlo. «Desarmar» lo separa en seis piezas: cuerpo, cartuchos, elevador, muelle, placa interior y base. Arrastra cada pieza hasta su sitio para armarlo a mano, o usa «Armar». Armado, la pieza que eliges sale para verla, y «Rotación automática» lo hace girar. «Reto de armado» reparte las piezas al azar y cronometra cuánto tardas; guarda tu mejor tiempo por modelo. Desde el arma, «Abrir cargador» te lleva al que está puesto. «Cartuchos» lo llena o lo vacía y «Poner en el arma» lo monta en la maqueta. En los transparentes se ven el resorte, los cartuchos y, en los tambores, el muelle espiral con su empujador. En Reconstrucción siempre se usa el de serie.

Al elegir una pieza, la ficha explica su función y sus datos. Los textos están en la carpeta `datos` de cada arma.

## Puntuación

Hasta 4000 puntos por colocar las piezas, 4000 por precisión y 2000 por tiempo; 75 menos por fallo; todo multiplicado por el nivel (×1, ×1,5 o ×2,2). Las pistas son gratis. «Enderezar» limita la precisión de esa pieza a la mitad y «Colócala por mí» la deja en cero.

## Estructura

- `<arma>/datos`: piezas, cargadores, munición, accesorios, cadencias y textos
- `<arma>/modelado`: código que genera su modelo 3D
- `<arma>/recursos`: modelos GLB, texturas propias y portada del catálogo
- `<arma>/referencias`: fotos usadas como guía
- `src/core`: escena, luces, cámara, físicas (Rapier), sonido y récords
- `src/modes`: disparo, manejo a mano, primera persona, cargadores, accesorios y rompecabezas
- `src/campos`: el campo de tiro de cada arma en primera persona ([detalles](src/campos/LEEME.md))
- `src/escenarios`: el sitio de cada arma en exhibición, inspirado en uno real de su marca ([detalles](src/escenarios/LEEME.md)). Si cambias uno: `npm run escenarios -- <arma>`
- `src/ui`: catálogo e interfaz
- `tools`: herramientas de modelado comunes
- `public/recursos`: texturas comunes de 2048 px y materiales de los escenarios
- `server`: servidor web y API de récords
- `tests`: pruebas automáticas (`npm test`) y guiones de navegador; `node tools/foto.mjs` los ejecuta en un Edge sin ventana

Los modelos se generan por código. `npm run recursos` lo rehace todo; `npm run recursos:19x`, `recursos:kuna`, `recursos:tx22`, `recursos:mc9`, `recursos:shadow2`, `recursos:scorpion`, `recursos:fiveseven`, `recursos:m82`, `recursos:pitviper`, `recursos:glock18`, `recursos:glock17g6`, `recursos:glock19g6`, `recursos:glock17g5`, `recursos:glock22`, `recursos:glock20`, `recursos:tti34`, `recursos:ppsh41`, `recursos:kimber`, `recursos:luger`, `recursos:staccato`, `recursos:fnx45`, `recursos:p211`, `recursos:m4a1`, `recursos:scar`, `recursos:beretta93r`, `recursos:colt1911`, `recursos:deagle`, `recursos:mp40`, `recursos:ppk`, `recursos:ak47`, `recursos:draco`, solo una.

Cada `modelado/arma.mjs` puede exportar lo que da a su modelo un aspecto propio: `FUENTE` (letra de sus grabados), `GRANO` (granulado de la empuñadura: tamaño de grano y hondura) y `MATERIALES` (color, metal, rugosidad y textura, solo para esa arma). Los rótulos se ven hundidos salvo los pintados. No se inventan números de serie ni marcas: solo va lo que se ve en una foto o está documentado.

## Rendimiento

En Ajustes puedes quitar «Escenario en exhibición» y volver al fondo liso. Si va lento, la aplicación baja sola la resolución y, si no basta, la calidad. Con el arma quieta deja de redibujar. También puedes elegirla en Ajustes. Necesita un navegador con WebGL 2.

## Web pública (GitHub Pages)

https://cristobal1203.github.io/armas-3d/

Para publicar un cambio, súbelo a la rama `main`; la web se actualiza sola en unos minutos:

```powershell
git add -A
```

```powershell
git commit -m "Describe el cambio"
```

```powershell
git push
```

`npm run build:web` crea en `dist-web/` la versión pública, con los modelos comprimidos. El archivo `.github/workflows/pages.yml` la prueba y la publica cada vez que se sube un cambio a la rama `main`.

- Quien visita la web solo puede jugar. Los cambios los sube únicamente quien tiene permiso de escritura en el repositorio.
- La web pública no tiene servidor: los récords de cada jugador se guardan en su propio navegador.
- Las carpetas `referencias/` no se suben, porque contienen fotos de otros autores.
- La página solo acepta contenido propio (política CSP en `vite.config.js`), no usa cookies ni recoge datos.
- Las acciones de GitHub están fijadas a versiones exactas y con los permisos mínimos.
