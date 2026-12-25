// Orden de armado de la Taurus TX22, para el rompecabezas y la demostración del despiece.
// Sigue el desmontaje de limpieza que describe la prensa: cargador, palanca y corredera hacia delante. Lo que no se separa se trata como un conjunto ya unido.
export const MONTAJE = {
  fuentes: [["Prueba de la TX22, Handguns (2019)", "https://www.handgunsmag.com/editorial/taurus-tx22-review/369241"]],
  nota: "La fuente describe cómo sale la corredera. El orden del muelle y del cañón es el habitual en pistolas parecidas. El gatillo FRT no forma parte de esta secuencia.",
  aparte: { piezas: ["corredera", "mira_delantera", "mira_trasera", "canon", "muelle"], lugar: [3, 6.5, 0], camino: [[15, 6.5, 0], [15, 0, 0]] },
  pasos: [
    { t: "Armazón", p: ["armazon"], via: [[0, -5, 0]], x: "La base de polímero, con los mandos a los dos lados.", d: "Queda solo la base." },
    { t: "Mandos del armazón", p: ["gatillo", "selector", "reten", "desmontaje", "boton", "pasadores", "nucleo"], via: { "*": [[0, 4, 0]], boton: [[0, 0, 4]], pasadores: [[0, 0, 5]], selector: [[0, 0, 4]], reten: [[0, 0, -4]], gatillo: [[0, 3.5, 0]], desmontaje: [[0, 0, 4]] }, x: "Vienen montados de fábrica. Aquí se colocan en cualquier orden.", d: "En la limpieza se dejan puestos; aquí se separan para verlos." },
    { t: "Corredera", p: ["corredera", "mira_delantera", "mira_trasera"], via: { "*": [[0, 4, 0]] }, x: "Se prepara aparte, con sus miras.", d: "Sus miras no se quitan para limpiar; aquí se separan para verlas." },
    { t: "Cañón", p: ["canon"], via: [[-2, -4, 0], [-1, -2, 0]], x: "Entra en la corredera desde abajo.", d: "Sale por debajo de la corredera." },
    { t: "Muelle", p: ["muelle"], via: [[0, -4, 0]], x: "Va bajo el cañón, con su guía.", d: "Se retira antes que el cañón." },
    { t: "Corredera sobre el armazón", une: true, x: "La corredera, ya completa, entra por delante y se desliza hacia atrás por los carriles.", d: "Se baja la palanca de despiece y la corredera sale hacia delante." },
    { t: "Cargador", p: ["base", "cargador"], via: "cargador", x: "Al final, el cargador sube por la empuñadura hasta que hace clic.", d: "Siempre lo primero: fuera el cargador, y comprobar a la vista que la recámara está vacía." },
  ],
};
