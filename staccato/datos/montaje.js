// Orden de armado de la Staccato HD P4.5, para el rompecabezas y la demostración del despiece.
// Sigue el desmontaje de limpieza del manual de usuario. Lo que el manual no separa se trata como un conjunto ya unido.
// p: piezas del paso (entre ellas da igual el orden); via: por dónde entra, en unidades de la escena, desde el primer punto hasta su sitio;
// t: título; x: texto al armar; d: texto al desarmar. 'cargador' sube por su hueco; aparte: el conjunto se arma separado y se une en el paso `une`.
export const MONTAJE = {
  fuentes: [["Desmontaje de la Staccato XC","https://staccato2011.com/blog/staccato-xc-disassembly"],["Desmontaje de la Staccato C","https://staccato2011.com/blog/staccato-c-disassembly"],["Guía de la HD P4","https://staccato2011.com/blog/staccato-hd-maintenance-101-how-to-field-strip-and-clean-your-staccato-hd-p4"]],
  nota: "Los pasos detallados de la HD no se podían leer en su guía: sigue los de la Staccato XC y la C, de la misma familia.",
  aparte: {"piezas":["corredera","mira_trasera","placa_optica","extractor","canon","muelle","mira_delantera"],"lugar":[3,6.5,0],"camino":[[15,6.5,0],[15,0,0]]},
  pasos: [
    {"t":"Armazón","p":["armazon"],"via":[[0,5,0]],"x":"El bloque de acero con los carriles y el carril de accesorios.","d":"Queda solo la base."},
    {"t":"Empuñadura","p":["empunadura","brocal","cola","tornillos"],"via":{"*":[[0,4,0]],"brocal":[[0,-4,0]],"tornillos":[[0,0,4]],"cola":[[-4,0,0]],"empunadura":[[0,-5,0]]},"x":"El módulo se atornilla al armazón desde abajo. En la limpieza normal no se separa.","d":"En la limpieza normal sigue atornillada; aquí se separa para verla."},
    {"t":"Mandos","p":["gatillo","selector","boton","martillo","pasadores","nucleo"],"via":{"*":[[0,4,0]],"boton":[[0,0,-4]],"pasadores":[[0,0,5]],"martillo":[[-3,2,0]],"selector":[[0,0,-4]],"gatillo":[[0,3.5,0]]},"x":"Vienen montados de fábrica. Aquí se colocan en cualquier orden.","d":"El manual los deja puestos; aquí se separan para verlos."},
    {"t":"Corredera","p":["corredera","mira_trasera","placa_optica","extractor"],"via":{"*":[[0,4,0]],"extractor":[[0,0,4]]},"x":"Se prepara aparte, boca abajo en la real.","d":"Sus miras y placas no se quitan para limpiar; aquí se separan para verlas."},
    {"t":"Cañón","p":["canon","mira_delantera"],"via":[[13,0,0]],"x":"El cañón, con el bloque de la mira, entra por la boca de la corredera hacia atrás.","d":"Sale por la boca, hacia delante."},
    {"t":"Guía y muelle","p":["muelle"],"via":[[-7,-3,0],[-7,0,0]],"x":"Entran por detrás de la corredera, bajo el cañón, hasta asomar por delante.","d":"Salen por detrás de la corredera."},
    {"t":"Corredera sobre el armazón","une":true,"x":"La corredera, ya con el cañón y el muelle dentro, se pone delante del armazón y se desliza hacia atrás por los carriles hasta quedar enrasada.","d":"Sin el retén, la corredera sale hacia delante por los carriles."},
    {"t":"Retén de la corredera","p":["reten"],"via":[[0,0,-5]],"x":"Su eje cruza el armazón y la pieza de unión del cañón desde la izquierda: es lo que mantiene todo junto.","d":"Con la muesca de la corredera alineada con él, su eje sale hacia la izquierda."},
    {"t":"Cargador","p":["base","cargador"],"via":"cargador","x":"Al final, el cargador sube por la empuñadura hasta que hace clic.","d":"Siempre lo primero: fuera el cargador, y comprobar a la vista que la recámara está vacía."},
  ],
};
