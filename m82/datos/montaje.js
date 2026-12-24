// Orden de armado de la Barrett M82A1, para el rompecabezas y la demostración del despiece.
// Sigue el desmontaje de limpieza del manual de usuario. Lo que el manual no separa se trata como un conjunto ya unido.
// p: piezas del paso (entre ellas da igual el orden); via: por dónde entra, en unidades de la escena, desde el primer punto hasta su sitio;
// t: título; x: texto al armar; d: texto al desarmar. 'cargador' sube por su hueco; aparte: el conjunto se arma separado y se une en el paso `une`.
export const MONTAJE = {
  fuentes: [["Manual oficial de la M107A1","https://barrett.net/wp-content/uploads/2023/10/M107A1_16693_OP-Manual_8.5X5.5_C-For-Website.pdf"]],
  nota: "El manual que publica Barrett es el de la M107A1, su versión posterior y casi igual por dentro.",
  aparte: {"piezas":["cajon","riel","canon","freno","muelle","mira_delantera","mira_trasera","visor","asa","anilla","bipode"],"lugar":[0,6.5,0],"camino":[[0,3,0]],"bisagra":[73.2,-2.4],"giro":-0.5},
  pasos: [
    {"t":"Parte inferior","p":["armazon","empunadura","culata","cantonera","monopie"],"via":{"*":[[0,-5,0]],"culata":[[-7,0,0]],"cantonera":[[-7,0,0]]},"x":"Se apoya primero: lleva la empuñadura y la culata.","d":"Queda la base."},
    {"t":"Mandos","p":["gatillo","selector","boton","reten","nucleo","placa"],"via":{"*":[[0,4,0]],"selector":[[0,0,-4]],"boton":[[0,0,-4]]},"x":"Vienen montados. Aquí se colocan en cualquier orden.","d":"El manual los deja puestos; aquí se separan para verlos."},
    {"t":"Cerrojo","p":["cerrojo","manivela"],"via":{"*":[[0,6,0]]},"x":"Descansa en la parte inferior, sujeto por el pasador central.","d":"Se levanta de la parte inferior."},
    {"t":"Parte superior","p":["cajon","riel","canon","freno"],"via":{"*":[[0,5,0]],"canon":[[12,0,0]],"freno":[[12,0,0]]},"x":"El cañón entra desde delante en el cajón hasta su tope.","d":"Queda la columna del arma."},
    {"t":"Muelles, miras y bípode","p":["muelle","mira_delantera","mira_trasera","visor","asa","anilla","bipode"],"via":{"*":[[0,5,0]],"muelle":[[0,-4,0]],"bipode":[[0,-5,0]]},"x":"Los muelles se enganchan al cañón; las miras, el asa y el bípode van por fuera.","d":"Se quitan los accesorios y los muelles."},
    {"t":"Cerrar la parte superior","une":true,"x":"La muesca delantera se engancha en la bisagra de abajo con el cajón inclinado, y después se baja hasta cerrar.","d":"Se levanta por detrás, girando sobre la bisagra delantera, hasta que se suelta."},
    {"t":"Pasadores","p":["pasadores"],"via":[[0,0,7]],"x":"Primero el central, delante del hueco del cargador, y luego el trasero.","d":"Se empujan hacia fuera para soltar las dos mitades."},
    {"t":"Cargador","p":["base","cargador"],"via":"cargador","x":"Al final, el cargador sube por su hueco hasta que hace clic.","d":"Siempre lo primero: fuera el cargador, y comprobar a la vista que la recámara está vacía."},
  ],
};
