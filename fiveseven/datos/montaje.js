// Orden de armado de la FN Five-seveN, para el rompecabezas y la demostración del despiece.
// Sigue el desmontaje de limpieza del manual de usuario. Lo que el manual no separa se trata como un conjunto ya unido.
// p: piezas del paso (entre ellas da igual el orden); via: por dónde entra, en unidades de la escena, desde el primer punto hasta su sitio;
// t: título; x: texto al armar; d: texto al desarmar. 'cargador' sube por su hueco; aparte: el conjunto se arma separado y se une en el paso `une`.
export const MONTAJE = {
  fuentes: [["Manual de la Five-seveN MK2","https://archive.org/stream/fn-five-seven-mk2-manual/fn-five-seven-manual_djvu.txt"],["Manual de la Five-seveN MK3","https://archive.org/stream/fn-five-seven-mk3-manual/fn-five-seven-mk3-manual_djvu.txt"]],
  nota: "El cañón y su muelle entran por detrás de la corredera. La palanca de desmontaje se queda en el armazón.",
  aparte: {"piezas":["corredera","mira_delantera","mira_trasera","placa","canon","muelle"],"lugar":[3,6.5,0],"camino":[[15,6.5,0],[15,0,0]]},
  pasos: [
    {"t":"Armazón","p":["armazon"],"via":[[0,-5,0]],"x":"La base de polímero, con los carriles por dentro.","d":"Queda solo la base."},
    {"t":"Mandos del armazón","p":["gatillo","selector","reten","desmontaje","boton","pasadores","chapa","lomo","nucleo"],"via":{"*":[[0,4,0]],"boton":[[0,0,-4]],"pasadores":[[0,0,5]],"lomo":[[-4,0,0]],"selector":[[0,0,-4]],"reten":[[0,0,-4]],"gatillo":[[0,3.5,0]],"desmontaje":[[0,0,-4]],"chapa":[[0,0,4]]},"x":"Vienen montados de fábrica. Aquí se colocan en cualquier orden.","d":"El manual los deja puestos; aquí se separan para verlos."},
    {"t":"Corredera","p":["corredera","mira_delantera","mira_trasera","placa"],"via":{"*":[[0,4,0]]},"x":"Se prepara aparte, con sus miras.","d":"Sus miras y placas no se quitan para limpiar; aquí se separan para verlas."},
    {"t":"Muelle","p":["muelle"],"via":[[-9,-1.5,0],[-6,0,0]],"x":"Rodea el cañón y entra con él desde atrás.","d":"Acompaña al cañón."},
    {"t":"Cañón","p":["canon"],"via":[[-12,-1.5,0],[-7,0,0]],"x":"Entra por la parte trasera de la corredera, empujando contra su muelle.","d":"Sale por la parte trasera de la corredera, tirando contra su muelle."},
    {"t":"Corredera sobre el armazón","une":true,"x":"La corredera, ya con el cañón y el muelle dentro, se pone delante del armazón y se desliza hacia atrás por los carriles hasta quedar enrasada. La palanca de desmontaje vuelve sola a su posición.","d":"Con la corredera un poco atrás se tira de la palanca de desmontaje, y después sale hacia delante."},
    {"t":"Visor","p":["visor"],"via":[[0,5,0]],"x":"Se atornilla sobre la corredera. Es un accesorio: el manual no lo quita para limpiar.","d":"Es un accesorio: en la limpieza se queda puesto; aquí se separa para verlo."},
    {"t":"Cargador","p":["base","cargador"],"via":"cargador","x":"Al final, el cargador sube por la empuñadura hasta que hace clic.","d":"Siempre lo primero: fuera el cargador, y comprobar a la vista que la recámara está vacía."},
  ],
};
