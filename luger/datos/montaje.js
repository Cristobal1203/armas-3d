// Orden de armado de la Luger P08, para el rompecabezas y la demostración del despiece.
// Sigue el desmontaje de limpieza del manual de usuario. Lo que el manual no separa se trata como un conjunto ya unido.
// p: piezas del paso (entre ellas da igual el orden); via: por dónde entra, en unidades de la escena, desde el primer punto hasta su sitio;
// t: título; x: texto al armar; d: texto al desarmar. 'cargador' sube por su hueco; aparte: el conjunto se arma separado y se une en el paso `une`.
export const MONTAJE = {
  fuentes: [["Manual del ejército de EE. UU. sobre la Luger","https://lonesentry.com/manuals/german-infantry-weapons/luger-pistol.html"],["Legacy Collectibles: desmontaje y armado","https://legacy-collectibles.com/blog/post/p08-lugerdisassembly-and-reassembly-step-by-step-guide"]],
  nota: "El cañón y la recámara forman un solo conjunto que corre por el armazón, con el cierre articulado dentro.",
  aparte: {"piezas":["recamara","canon","mira_delantera","barra","expulsor","cierre","extractor","eslabon_del","eslabon_tra"],"lugar":[3,6.5,0],"camino":[[9,6.5,0],[9,0,0]]},
  pasos: [
    {"t":"Armazón","p":["armazon"],"via":[[0,-5,0]],"x":"La base de acero, con la empuñadura en una sola pieza.","d":"Queda solo la base."},
    {"t":"Mandos y cachas","p":["gatillo","selector","boton","pestillo","muelle","nucleo","cachas","tornillos","anilla"],"via":{"*":[[0,-4,0]],"cachas":[[0,0,5]],"tornillos":[[0,0,5]],"boton":[[0,0,-4]],"selector":[[0,0,-4]],"pestillo":[[0,0,-4]],"gatillo":[[0,-3,0]],"anilla":[[-3,0,0]]},"x":"En la limpieza normal no se separan. Aquí se colocan en cualquier orden.","d":"El manual los deja puestos; aquí se separan para verlos."},
    {"t":"Cañón y recámara","p":["recamara","canon","mira_delantera","barra","expulsor"],"via":{"*":[[0,4,0]],"canon":[[6,0,0]],"barra":[[0,0,-4]]},"x":"Se preparan aparte: el cañón va enroscado en la recámara.","d":"Quedan unidos en la limpieza normal; aquí se separan para verlos."},
    {"t":"Cierre articulado","p":["cierre","extractor","eslabon_del","eslabon_tra"],"via":{"*":[[-9,1,0],[-6,0,0]],"extractor":[[0,3,0]]},"x":"Entra en la recámara desde atrás y queda sujeto por el pasador trasero.","d":"Se saca el pasador trasero y el cierre sale de la recámara hacia atrás."},
    {"t":"Cañón sobre el armazón","une":true,"x":"El conjunto se desliza hacia atrás por los carriles hasta que el enganche del cierre alcanza el muelle de la empuñadura.","d":"El conjunto se desliza hacia delante hasta salir de los carriles."},
    {"t":"Chapa lateral","p":["cubierta"],"via":[[0,0,-5]],"x":"Se encaja en el lado izquierdo, y la palanca de desmontaje se gira hacia arriba para bloquearlo todo.","d":"Se retrae un poco el cañón, se gira la palanca de desmontaje y la chapa sale por el lado izquierdo."},
    {"t":"Cargador","p":["base","cargador"],"via":"cargador","x":"Al final, el cargador sube por la empuñadura hasta que hace clic.","d":"Siempre lo primero: fuera el cargador, y comprobar a la vista que la recámara está vacía."},
  ],
};
