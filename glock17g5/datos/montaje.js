// Orden de armado de la Glock 17 Gen5, para el rompecabezas y la demostración del despiece.
// Sigue el desmontaje de limpieza del manual de usuario. Lo que el manual no separa se trata como un conjunto ya unido.
// p: piezas del paso (entre ellas da igual el orden); via: por dónde entra, en unidades de la escena, desde el primer punto hasta su sitio;
// t: título; x: texto al armar; d: texto al desarmar. 'cargador' sube por su hueco; aparte: el conjunto se arma separado y se une en el paso `une`.
export const MONTAJE = {
  fuentes: [["Manual de usuario de Glock (Gen6)","https://eu-assets.contentstack.com/v3/assets/bltf7171cc1cfc1a31f/blt20f0aed102bfffd5/69f4e966d8e9145f380aab42/51959_Instructions-for-use_Relaunch_Standard_Gen6_14102025-EN-low.pdf"]],
  nota: "El manual de la marca solo separa cinco conjuntos: corredera, cañón, muelle recuperador, armazón y cargador. Los mandos vienen montados en el armazón y las miras, en la corredera. El selector es un accesorio del juego y acompaña a la corredera.",
  aparte: {"piezas":["corredera","placa_optica","tapa","selector","extractor","mira_delantera","mira_trasera","canon","muelle"],"lugar":[3,6.5,0],"camino":[[15,6.5,0],[15,0,0]]},
  pasos: [
    {"t":"Armazón","p":["armazon"],"via":[[0,-5,0]],"x":"Es la base de todo: los demás conjuntos se apoyan en él.","d":"Queda solo la base."},
    {"t":"Mandos del armazón","p":["gatillo","reten","palanca","boton","pasadores","nucleo"],"via":{"*":[[0,4,0]],"boton":[[0,0,-4]],"pasadores":[[0,0,5]],"reten":[[0,0,-4]],"gatillo":[[0,3.5,0]]},"x":"Vienen montados de fábrica y no se quitan para limpiar. Aquí se colocan en cualquier orden.","d":"El manual los deja puestos; aquí se separan para verlos."},
    {"t":"Corredera","p":["corredera","placa_optica","tapa","selector","extractor","mira_delantera","mira_trasera"],"via":{"*":[[0,4,0]],"corredera":[[0,5,0]],"tapa":[[-4,0,0]],"selector":[[-5,0,0]],"extractor":[[0,0,4]]},"x":"Se prepara aparte, con sus miras y su placa trasera.","d":"Sus miras y placas no se quitan para limpiar; aquí se separan para verlas."},
    {"t":"Cañón","p":["canon"],"via":[[2,-5,0],[1.2,-1.2,0]],"x":"Entra por debajo de la corredera: primero la boca, por el orificio delantero, y luego baja la recámara a su sitio.","d":"Se levanta por la recámara y sale hacia arriba y atrás."},
    {"t":"Muelle recuperador","p":["muelle"],"via":[[0,-4,0],[-0.8,-0.6,0]],"x":"La punta fina va en el orificio delantero y el extremo ancho se apoya bajo el cañón.","d":"Se empuja un poco hacia la boca y se levanta: está comprimido y puede saltar."},
    {"t":"Corredera sobre el armazón","une":true,"x":"La corredera, ya con el cañón y el muelle dentro, se pone delante del armazón y se desliza hacia atrás por los carriles hasta quedar enrasada.","d":"Con la corredera unos milímetros atrás se baja el retén a los dos lados, y después sale entera hacia delante."},
    {"t":"Cargador","p":["base","cargador"],"via":"cargador","x":"Al final, el cargador sube por la empuñadura hasta que hace clic.","d":"Siempre lo primero: fuera el cargador, y comprobar a la vista que la recámara está vacía."},
  ],
};
