// Orden de armado de la SIG P211-GTO, para el rompecabezas y la demostración del despiece.
// Sigue el desmontaje de limpieza de pistolas de la misma familia. p: piezas del paso; via: por dónde entra, en unidades de la escena; t: título; x: al armar; d: al desarmar.
export const MONTAJE = {
  fuentes: [["Desmontaje de la Staccato XC","https://staccato2011.com/blog/staccato-xc-disassembly"],["Fotos del despiece de la P211","https://www.americanrifleman.org/content/new-for-2025-sig-sauer-p211-gto/"]],
  nota: "El manual de la P211 no se pudo leer. El orden sale de las fotos de su despiece y del desmontaje de limpieza de la Staccato XC, de la misma familia y también con compensador.",
  aparte: {"piezas":["corredera","visor","extractor","canon","muelle","mira_delantera"],"lugar":[3,7.5,0],"camino":[[16,7.5,0],[16,0,0]]},
  pasos: [
    {"t":"Armazón","p":["armazon"],"via":[[0,5,0]],"x":"El bloque de acero con los carriles, largo hasta la boca.","d":"Queda solo la base."},
    {"t":"Empuñadura","p":["empunadura","cachas","brocal","cola","tornillos"],"via":{"*":[[0,4,0]],"empunadura":[[0,-5,0]],"cachas":[[0,-5,0]],"brocal":[[0,-4,0]],"tornillos":[[0,0,4]],"cola":[[-4,0,0]]},"x":"El módulo, sus cachas y el embudo. En la limpieza normal no se separan.","d":"En la limpieza normal sigue puesta; aquí se separa para verla."},
    {"t":"Mandos","p":["gatillo","selector","boton","martillo","pasadores","nucleo"],"via":{"*":[[0,4,0]],"boton":[[0,0,-4]],"pasadores":[[0,0,5]],"martillo":[[-3,2,0]],"selector":[[0,0,-4]],"gatillo":[[0,3.5,0]]},"x":"Vienen montados de fábrica. Aquí se colocan en cualquier orden.","d":"No se tocan para limpiar; aquí se separan para verlos."},
    {"t":"Corredera","p":["corredera","mira_delantera","visor","extractor"],"via":{"*":[[0,4,0]],"extractor":[[0,0,4]]},"x":"Se prepara aparte, con su visor.","d":"El visor y la mira no se quitan para limpiar; aquí se separan para verlos."},
    {"t":"Cañón","p":["canon"],"via":[[14,0,0]],"x":"El cañón, con el compensador, entra por la boca de la corredera hacia atrás.","d":"Sale por la boca, hacia delante."},
    {"t":"Guía y muelle","p":["muelle"],"via":[[-7,-3,0],[-7,0,0]],"x":"Entran por detrás de la corredera, bajo el cañón.","d":"Salen por detrás de la corredera."},
    {"t":"Corredera sobre el armazón","une":true,"x":"La corredera, ya con el cañón y el muelle dentro, se pone delante del armazón y se desliza hacia atrás por los carriles hasta quedar enrasada.","d":"Sin el retén, la corredera sale hacia delante por los carriles."},
    {"t":"Retén de la corredera","p":["reten"],"via":[[0,0,-5]],"x":"Su eje cruza el armazón y la pieza de unión del cañón: es lo que mantiene todo junto.","d":"Con la muesca de la corredera alineada con él, su eje sale hacia la izquierda."},
    {"t":"Cargador","p":["base","cargador"],"via":"cargador","x":"Al final, el cargador sube por el embudo hasta que hace clic.","d":"Siempre lo primero: fuera el cargador, y comprobar a la vista que la recámara está vacía."},
  ],
};
