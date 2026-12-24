// Orden de armado de la Springfield Kuna, para el rompecabezas y la demostración del despiece.
// Sigue el desmontaje de limpieza del manual de usuario. Lo que el manual no separa se trata como un conjunto ya unido.
// p: piezas del paso (entre ellas da igual el orden); via: por dónde entra, en unidades de la escena, desde el primer punto hasta su sitio;
// t: título; x: texto al armar; d: texto al desarmar. 'cargador' sube por su hueco; aparte: el conjunto se arma separado y se une en el paso `une`.
export const MONTAJE = {
  fuentes: [["Manual oficial de la Kuna: desmontaje y limpieza","https://support.springfield-armory.com/manuals/kuna-manual?section=2lYfar6dB2YOAbG28OfsTx&topic=4wN0YB2L2RxCSjjBhqbtnN"]],
  nota: "Según el manual, solo se separan la parte de arriba y la de abajo, unidas por dos pasadores. No indica desmontar nada más.",
  aparte: {"piezas":["armazon","empunadura","gatillo","selector","reten","boton"],"lugar":[0,-5.5,0],"camino":[[0,-3,0]],"bisagra":[23.95,-2.62],"giro":0.55},
  pasos: [
    {"t":"Parte superior","p":["cajon","canon","freno"],"via":{"*":[[0,5,0]],"canon":[[8,0,0]],"freno":[[8,0,0]]},"x":"El cajón de aluminio, de una pieza, con el cañón.","d":"Queda la columna del arma."},
    {"t":"Interior y mandos superiores","p":["cerrojo","muelle","tirador","placa","mira_delantera","mira_trasera","nucleo"],"via":{"*":[[0,4,0]],"cerrojo":[[-9,0,0]],"muelle":[[-9,0,0]],"nucleo":[[0,-4,0]],"placa":[[-5,0,0]]},"x":"El manual no los separa: se limpian en su sitio. Aquí se colocan en cualquier orden.","d":"El manual no los separa; aquí se separan para verlos."},
    {"t":"Parte inferior","p":["armazon","empunadura","gatillo","selector","reten","boton"],"via":{"*":[[0,-4,0]],"reten":[[0,0,-4]],"boton":[[0,0,4]],"selector":[[0,0,-4]],"gatillo":[[0,3,0]]},"x":"El armazón de polímero, con la empuñadura y el gatillo.","d":"Queda la base."},
    {"t":"Unir las dos mitades","une":true,"x":"El frente de la parte inferior se engancha primero y luego se gira hacia arriba hasta cerrar, como una bisagra.","d":"Sin el pasador trasero, la parte inferior gira hacia abajo; sin el delantero, se separa."},
    {"t":"Pasadores","p":["pasadores"],"via":[[0,0,-6]],"x":"En la real, el delantero se pone antes de girar y el trasero, al cerrar. Juntos dejan unidas las dos mitades.","d":"Se empujan hacia fuera para soltar las dos mitades."},
    {"t":"Apoyo plegable","p":["bisagra","brazo","apoyo"],"via":[[-7,0,0]],"x":"Va en la parte trasera y se pliega a un lado.","d":"Se separa de la placa trasera."},
    {"t":"Visor","p":["visor"],"via":[[0,5,0]],"x":"Se fija al carril superior. Es un accesorio: no viene en el manual.","d":"Se suelta del carril y sale hacia arriba."},
    {"t":"Cargador","p":["base","cargador"],"via":"cargador","x":"Al final, el cargador sube por su hueco hasta que hace clic.","d":"Siempre lo primero: fuera el cargador, y comprobar a la vista que la recámara está vacía."},
  ],
};
