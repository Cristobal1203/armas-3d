// Orden de armado de la FN SCAR, para el rompecabezas y la demostración del despiece.
// Sigue el desmontaje de limpieza del manual de usuario. Lo que el manual no separa se trata como un conjunto ya unido.
// p: piezas del paso (entre ellas da igual el orden); via: por dónde entra, en unidades de la escena, desde el primer punto hasta su sitio;
// t: título; x: texto al armar; d: texto al desarmar. 'cargador' sube por su hueco; aparte: el conjunto se arma separado y se une en el paso `une`.
export const MONTAJE = {
  fuentes: [["Manual de usuario de FN para la SCAR 16S y 17S","https://s3.amazonaws.com/files.ammunitiondepot.com/fn-firearms/carbines-discontinued/fn-scar-16s-17s-owners-manual-2016.pdf"]],
  nota: "El manual separa, en este orden, el módulo del gatillo, la culata, el tirador, el muelle y las piezas móviles.",
  aparte: {"piezas":["inferior","empunadura","gatillo","nucleo","selector","reten","boton"],"lugar":[0,-6,0],"camino":[[0.8,-2.5,0]],"bisagra":[0.3,-2.8],"giro":-0.28},
  pasos: [
    {"t":"Cajón y cañón","p":["superior","placa","canon","gases","boca","guardamanos","mira_trasera","mira_delantera"],"via":{"*":[[0,5,0]],"placa":[[-6,0,0]],"canon":[[12,0,0]],"gases":[[12,0,0]],"boca":[[10,0,0]],"guardamanos":[[0,-5,0]]},"x":"El manual lo trata como un solo conjunto. Aquí se compone por partes.","d":"Queda como un solo conjunto; aquí se separa para verlo."},
    {"t":"Cerrojo y muelle","p":["cerrojo","muelle"],"via":[[-12,0,0]],"x":"El muelle se mete en el cerrojo y los dos entran por la parte trasera del cajón.","d":"Sin el tirador, el muelle sale hacia atrás y después el cerrojo se desliza fuera."},
    {"t":"Tirador","p":["tirador"],"via":[[0,0,-6]],"x":"Entra por el lado, a través de la ranura, hasta el cerrojo. Se puede poner a la izquierda o a la derecha.","d":"Con el cerrojo atrás, se tira de él hacia fuera y sale por el lado."},
    {"t":"Culata","p":["bisagra","culata","cantonera"],"via":[[0,-7,0]],"x":"Se desliza hacia arriba por la placa trasera hasta su tope, y retiene el muelle.","d":"Se empuja hacia abajo y sale de la placa trasera."},
    {"t":"Módulo del gatillo","p":["inferior","empunadura","gatillo","nucleo","selector","reten","boton"],"via":{"*":[[0,-4,0]],"selector":[[0,0,-4]],"reten":[[0,0,-4]],"boton":[[0,0,4]],"gatillo":[[0,3,0]]},"x":"Viene montado de fábrica. Aquí se prepara aparte.","d":"El manual lo deja entero; aquí se separa para verlo."},
    {"t":"Módulo del gatillo en el cajón","une":true,"x":"Se engancha primero por detrás, un poco inclinado, y luego se sube la parte delantera.","d":"Sin el pasador, se empuja hacia delante para soltarlo de la placa trasera y se baja."},
    {"t":"Pasador","p":["pasador"],"via":[[0,0,6]],"x":"Se empuja de derecha a izquierda y sujeta el módulo.","d":"Se empuja desde la izquierda y se saca por la derecha hasta su tope."},
    {"t":"Empuñadura delantera","p":["vertical"],"via":[[0,-5,0]],"x":"Es un accesorio: se fija a las ranuras de abajo.","d":"Es un accesorio: se suelta de las ranuras."},
    {"t":"Cargador","p":["base","cargador"],"via":"cargador","x":"Al final, el cargador sube por su hueco hasta que hace clic.","d":"Siempre lo primero: fuera el cargador, y comprobar a la vista que la recámara está vacía."},
  ],
};
