// Orden de armado de la Beretta 93R, para el rompecabezas y la demostración del despiece.
// Sigue el desmontaje de limpieza de la Beretta 92, de la que deriva. El mecanismo de ráfaga no se separa ni se representa.
// p: piezas del paso; via: por dónde entra, hasta su sitio; t: título; x: texto al armar; d: texto al desarmar.
export const MONTAJE = {
  fuentes: [["Manual de la serie 90 de Beretta","https://www.beretta.com/content/dam/beretta-usa/user-manuals/90_Series_Manual.pdf"],["Beretta M9, American Rifleman","https://www.americanrifleman.org/content/u-s-pistol-m9-beretta-model-92fs"]],
  nota: "No encontramos el manual de la 93R: sigue el de la Beretta 92, con la que comparte la corredera, el cañón y la palanca de desmontaje.",
  aparte: { piezas: ["corredera","mira_trasera","mira_delantera","extractor","canon","muelle"], lugar: [3,6.5,0], camino: [[15,6.5,0],[15,0,0]] },
  pasos: [
    { t: "Armazón", p: ["armazon"], via: [[0,5,0]], x: "La base de todo, con los carriles de la corredera.", d: "Queda solo la base." },
    { t: "Mandos", p: ["gatillo","selector","reten","desmontaje","barra","boton","martillo","pasadores","nucleo","empunadura_del"], via: { "*": [[0,4,0]], selector: [[0,0,-4]], reten: [[0,0,-4]], desmontaje: [[0,0,-4]], barra: [[0,0,4]], boton: [[0,0,-4]], pasadores: [[0,0,5]], martillo: [[-3,2,0]], empunadura_del: [[3,-4,0]] }, x: "Vienen montados de fábrica. Aquí se colocan en cualquier orden.", d: "En la limpieza se dejan puestos; aquí se separan para verlos." },
    { t: "Cachas y anilla", p: ["cachas","tornillos","anilla"], via: { "*": [[0,0,5]], anilla: [[-4,-2,0]] }, x: "Las cachas se apoyan a los lados y se sujetan con sus tornillos.", d: "Para limpiar no hace falta quitarlas; aquí se separan para verlas." },
    { t: "Corredera", p: ["corredera","mira_trasera","mira_delantera","extractor"], via: { "*": [[0,4,0]], extractor: [[0,0,4]] }, x: "Se prepara aparte.", d: "Sus miras y el extractor no se quitan para limpiar." },
    { t: "Cañón", p: ["canon"], via: [[0,-4,0]], x: "Entra desde abajo en la corredera, con la boca por delante.", d: "Sale por debajo de la corredera." },
    { t: "Guía y muelle", p: ["muelle"], via: [[0,-4,0]], x: "Van bajo el cañón, entre él y el morro de la corredera.", d: "Salen por debajo: van comprimidos, así que se sujetan con la mano." },
    { t: "Corredera sobre el armazón", une: true, x: "La corredera, ya con el cañón y el muelle, se desliza hacia atrás por los carriles y se vuelve a subir la palanca de desmontaje.", d: "Con la palanca de desmontaje girada, la corredera sale hacia delante." },
    { t: "Cargador", p: ["base","cargador"], via: "cargador", x: "Al final, el cargador sube por la empuñadura hasta que hace clic.", d: "Siempre lo primero: fuera el cargador, y comprobar a la vista que la recámara está vacía." },
  ],
};
