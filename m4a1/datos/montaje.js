// Orden de armado de la M4A1, para el rompecabezas y la demostración del despiece.
// Sigue el desmontaje de limpieza del manual del Ejército. Lo que el manual no separa se trata como un conjunto ya unido.
// p: piezas del paso (entre ellas da igual el orden); via: por dónde entra, en unidades de la escena, desde el primer punto hasta su sitio;
// t: título; x: texto al armar; d: texto al desarmar. 'cargador' sube por su hueco; aparte: el conjunto se arma separado y se une en el paso `une`.
export const MONTAJE = {
  fuentes: [["Manual del Ejército de EE. UU. para M16A2, M4 y M4A1","https://archive.org/download/a2-m4-m4a1-technical/Army%20M16A2%20and%20M4%20manual.pdf"]],
  nota: "El manual separa cerrojo, tirador, los dos cajones, el amortiguador con su muelle y las dos mitades del guardamanos.",
  aparte: {"piezas":["superior","guardapolvo","anillo","canon","torre","bocacha","mira_trasera","guardamanos_sup","guardamanos_inf","tirador","cerrojo"],"lugar":[0,6,0],"camino":[[0,2.5,0]],"bisagra":[19.25,-1.95],"giro":-0.5},
  pasos: [
    {"t":"Cajón inferior","p":["inferior","empunadura","guarda","tubo"],"via":{"*":[[0,-5,0]],"tubo":[[-8,0,0]]},"x":"Es la base: lleva la empuñadura y el tubo de la culata.","d":"Queda la base."},
    {"t":"Mandos","p":["gatillo","nucleo","selector","reten","boton"],"via":{"*":[[0,4,0]],"selector":[[0,0,-4]],"reten":[[0,0,-4]],"boton":[[0,0,4]]},"x":"Vienen montados: el manual no los toca en la limpieza. Aquí se colocan en cualquier orden.","d":"El manual los deja puestos; aquí se separan para verlos."},
    {"t":"Amortiguador y muelle","p":["muelle"],"via":[[14,4,0],[14,0,0]],"x":"Entran juntos por la boca del tubo de la culata, desde delante.","d":"Con el arma abierta, salen hacia delante por la boca del tubo. Están comprimidos."},
    {"t":"Culata","p":["culata","cantonera"],"via":[[-9,0,0]],"x":"Se desliza por el tubo desde atrás hasta la posición elegida.","d":"Sale hacia atrás por el tubo."},
    {"t":"Cajón superior y cañón","p":["superior","guardapolvo","anillo","canon","torre","bocacha","mira_trasera"],"via":{"*":[[0,5,0]],"canon":[[10,0,0]],"torre":[[12,0,0]],"bocacha":[[10,0,0]],"guardapolvo":[[0,0,4]],"anillo":[[8,0,0]]},"x":"El manual lo trata como un solo conjunto. Aquí se compone por partes.","d":"Queda como un solo conjunto; aquí se separa para verlo."},
    {"t":"Guardamanos","p":["guardamanos_sup","guardamanos_inf"],"via":{"guardamanos_sup":[[0,5,0]],"guardamanos_inf":[[0,-5,0]]},"x":"Cada mitad se apoya delante y luego se baja sobre el anillo delta, que la sujeta por detrás.","d":"Se empuja el anillo delta hacia atrás y se saca primero la mitad de arriba y después la de abajo."},
    {"t":"Tirador","p":["tirador"],"via":[[-8,0,0]],"x":"Entra desde atrás por la ranura de arriba.","d":"Se tira de él hacia atrás y sale por la ranura."},
    {"t":"Cerrojo","p":["cerrojo"],"via":[[-10,0,0]],"x":"Entra desde atrás, bajo el tirador, y los dos avanzan juntos.","d":"Con el tirador un poco atrás, el cerrojo sale por la parte trasera del cajón."},
    {"t":"Cerrar los dos cajones","une":true,"x":"Primero se une la parte delantera y después se baja la trasera, como una bisagra.","d":"Con el pasador trasero fuera, el cajón superior gira sobre el delantero y el arma se abre."},
    {"t":"Pasadores","p":["pasadores"],"via":[[0,0,6]],"x":"El delantero hace de bisagra y el trasero cierra el arma.","d":"Se empujan con la mano desde la izquierda: primero el trasero."},
    {"t":"Cargador","p":["base","cargador"],"via":"cargador","x":"Al final, el cargador sube por su hueco hasta que hace clic.","d":"Siempre lo primero: fuera el cargador, y comprobar a la vista que la recámara está vacía."},
  ],
};
