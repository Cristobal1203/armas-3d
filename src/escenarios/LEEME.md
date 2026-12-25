# Escenarios del modo exhibición

Cada arma tiene su propio sitio, en un archivo independiente que solo se descarga al abrir esa arma. Ninguno importa a otro.

| Archivo | Lugar |
| --- | --- |
| `19x.js` | Glock 19X: búnker abovedado en grafito, con costillas y luz cálida |
| `glock17g5.js` | Glock 17 Gen5: galería de cinco calles, con mamparas de vidrio |
| `glock22.js` | Glock 22 Gen5: academia de policía, con módulos de madera, gradas y ventanas altas |
| `glock20.js` | Glock 20 Gen4: puesto ártico entre icebergs |
| `tti34.js` | TTI Combat Master: galería de espejos, con un eje rojo |
| `ppsh41.js` | PPSh-41: estación de metro |
| `glock17g6.js` | Glock 17 Gen6: sala técnica con techo de retícula luminosa y lamas |
| `glock19g6.js` | Glock 19 Gen6: azotea de Viena al anochecer |
| `glock18.js` | Glock 18C: túnel octogonal con anillos ámbar y un gran ventilador |
| `kuna.js` | Springfield Kuna: nave de ladrillo con cerchas y campanas |
| `scorpion.js` | CZ Scorpion: galería facetada, inspirada en el cubismo checo |
| `fiveseven.js` | FN Five-seveN: pórticos curvos, vidrio y luz azulada |
| `m82.js` | Barrett M82A1: campo exterior entre montañas, con torre |
| `pitviper.js` | TTI Pit Viper: escenario de competición, negro y bronce |
| `kimber.js` | Kimber 2K11: pabellón de madera y piedra ante un valle |
| `luger.js` | Luger P08: galería alemana de 1900, con azulejo verde |
| `fnx45.js` | FN FNX-45 Tactical: cantera de piedra azul junto al Mosa, con bancales, laguna y grúa |
| `p211.js` | SIG P211-GTO: boxes de un circuito de montaña en otoño, con pianos rojos y blancos. Sin logotipo: no hay uno libre |
| `staccato.js` | Staccato HD: campo tejano al atardecer |
| `m4a1.js` | Colt M4A1: polígono militar de noche |
| `scar.js` | FN SCAR: hangar abierto al desierto |
| `beretta93r.js` | Beretta 93R: arcos italianos con mármol y terracota |
| `colt1911.js` | Colt 1911: fábrica de ladrillo con ventanales, tornos y poleas |
| `mp40.js` | MP40: taller de estampación con prensas y puente grúa. Sin logotipo: no hay uno libre |
| `deagle.js` | Desert Eagle: cañón de arenisca al atardecer, con arco de roca, saguaros y sombrajo de madera |
| `ppk.js` | Walther PPK: galería de los años sesenta, con listones de nogal y techo de casetones luminosos |
| `ak47.js` | AK-47: polígono nevado entre abedules, con un cobertizo de troncos |
| `draco.js` | Draco: galería de piedra en una fortaleza de Transilvania, con bóveda apuntada y faroles |

## Cómo funciona

- `index.js` asigna un escenario a cada arma. `escenario.js` lo carga en segundo plano, lo funde con el fondo al entrar y salir, limita la cámara y lo libera al desactivarlo en Ajustes o tras dos minutos fuera de exhibición.
- `obra.js` es el constructor común: junta las piezas por material y calcula la luz una sola vez, con sombras. **Las lámparas no son luces de la escena**, así que no cambian el aspecto del arma.
- `texturas.js` calcula las texturas (hormigón, ladrillo, madera…). No hay imágenes que descargar.
- `logos/`: un archivo por marca, en vectores. `o.letrero()` los pone en relieve.

## Añadir uno

Crea `<id>.js` con `export default function (o) { … return { fondo, niebla, lejos, limites }; }`, anótalo en `index.js` y ejecuta `npm test` y `tests/escenarios.js`. Unidades: centímetros. El suelo está en `SUELO` (-100) y el arma, en el centro.

## Logotipos

Son marcas registradas de sus dueños; aquí solo identifican al fabricante. Origen y licencia, en `CREDITOS.md`.
