// Orden de armado de la CZ Scorpion EVO 3, para el rompecabezas y la demostración del despiece.
// Sigue el desmontaje de limpieza del manual de usuario. Lo que el manual no separa se trata como un conjunto ya unido.
// p: piezas del paso (entre ellas da igual el orden); via: por dónde entra, en unidades de la escena, desde el primer punto hasta su sitio;
// t: título; x: texto al armar; d: texto al desarmar. 'cargador' sube por su hueco; aparte: el conjunto se arma separado y se une en el paso `une`.
export const MONTAJE = {
  fuentes: [["Manual oficial de la CZ Scorpion EVO 3 S1","https://czubstrapiwebsitestorage.blob.core.windows.net/strapi-global/assets/735342111031_CZ_Scorpion_EVO_3_S1_22_LR_en_es_cs_de_fr_03_2024_220fe0f15f.pdf"]],
  nota: "El manual separa el cerrojo, el conjunto del gatillo y la culata.",
  aparte: {"piezas":["empunadura","guarda","gatillo","selector","nucleo"],"lugar":[-2,-5.5,0],"camino":[[-2,-2,0]]},
  pasos: [
    {"t":"Cajón y cañón","p":["cajon","guardamanos","riel","canon","bocacha"],"via":{"*":[[0,5,0]],"canon":[[8,0,0]],"bocacha":[[8,0,0]],"guardamanos":[[7,0,0]]},"x":"El cuerpo de polímero con el guardamanos y el cañón.","d":"Queda el cuerpo del arma."},
    {"t":"Mandos del cajón","p":["tirador","reten","boton","mira_delantera","mira_trasera"],"via":{"*":[[0,4,0]],"tirador":[[0,0,-4]],"reten":[[0,0,-4]],"boton":[[0,-3,0]]},"x":"Vienen montados. Aquí se colocan en cualquier orden.","d":"El manual los deja puestos; aquí se separan para verlos."},
    {"t":"Cerrojo y muelle","p":["cerrojo","muelle"],"via":[[-1.5,-6,0],[-1.5,0,0]],"x":"Entran juntos por debajo del cajón y avanzan un poco hasta su sitio.","d":"Se llevan un poco hacia atrás y bajan juntos."},
    {"t":"Conjunto del gatillo","p":["empunadura","guarda","gatillo","selector","nucleo"],"via":{"*":[[0,-4,0]],"selector":[[0,0,-4]],"gatillo":[[0,3,0]]},"x":"La empuñadura, con el gatillo dentro, se prepara aparte.","d":"Ya fuera, se separa para ver sus partes."},
    {"t":"Conjunto del gatillo en el cajón","une":true,"x":"Sube y avanza hasta encajar bajo el cajón.","d":"Sin el pasador, baja y sale hacia atrás."},
    {"t":"Pasador","p":["pasador"],"via":[[0,0,6]],"x":"Cruza el cajón de lado a lado y sujeta el conjunto del gatillo.","d":"Se empuja desde un lado y se saca por el otro."},
    {"t":"Culata","p":["bisagra","culata","cantonera"],"via":[[0,7,0]],"x":"Entra desde arriba, por la guía trasera, hasta que salta su botón.","d":"Se pulsa su botón y sale hacia arriba."},
    {"t":"Cargador","p":["base","cargador"],"via":"cargador","x":"Al final, el cargador sube por su hueco hasta que hace clic.","d":"Siempre lo primero: fuera el cargador, y comprobar a la vista que la recámara está vacía."},
  ],
};
