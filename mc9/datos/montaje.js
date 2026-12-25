// Orden de armado de la Canik METE MC9, para el rompecabezas y la demostración del despiece.
// Sigue la limpieza del manual de Canik: cargador, corredera hacia delante, muelle y cañón. Lo que no se separa se trata como un conjunto ya unido.
export const MONTAJE = {
  fuentes: [["Manual de la METE MC9L, Canik (2025)", "https://gallowayprecision.com/images/manuals/mete-mc9l-manual.pdf"]],
  nota: "El manual es el de la MC9L, que se desmonta igual. La tapa del visor, el extractor, los mandos y las miras no se quitan para limpiar.",
  aparte: { piezas: ["corredera", "tapa", "extractor", "mira_delantera", "mira_trasera", "placa", "canon", "muelle"], lugar: [3, 6.5, 0], camino: [[14, 6.5, 0], [14, 0, 0]] },
  pasos: [
    { t: "Armazón", p: ["armazon"], via: [[0, -5, 0]], x: "La base de polímero.", d: "Queda solo la base." },
    { t: "Mandos y dorso", p: ["gatillo", "reten", "desmontaje", "boton", "pasadores", "nucleo", "dorso"], via: { "*": [[0, 4, 0]], boton: [[0, 0, 4]], pasadores: [[0, 0, 5]], reten: [[0, 0, -4]], gatillo: [[0, 3.5, 0]], desmontaje: [[0, 0, 4]], dorso: [[-4, -0.6, 0]] }, x: "Vienen montados de fábrica. Aquí se colocan en cualquier orden.", d: "En la limpieza se dejan puestos; aquí se separan para verlos." },
    { t: "Corredera", p: ["corredera", "tapa", "extractor", "mira_delantera", "mira_trasera", "placa"], via: { "*": [[0, 4, 0]], tapa: [[-3, 0, 0]], extractor: [[0, 0, 4]] }, x: "Se prepara aparte, con sus miras.", d: "Sus miras no se quitan para limpiar; aquí se separan para verlas." },
    { t: "Cañón", p: ["canon"], via: [[-2, -4, 0], [-1, -2, 0]], x: "Entra en la corredera desde abajo.", d: "Se levanta un poco y sale hacia atrás." },
    { t: "Muelle", p: ["muelle"], via: [[0, -4, 0]], x: "Va bajo el cañón, con la parte plana hacia la recámara.", d: "Se empuja hacia la boca y se levanta." },
    { t: "Corredera sobre el armazón", une: true, x: "La corredera, ya completa, entra por los carriles y va hacia atrás.", d: "Con la pestaña de despiece, la corredera sale hacia delante." },
    { t: "Cargador", p: ["base", "cargador"], via: "cargador", x: "Al final, el cargador sube por la empuñadura hasta que hace clic.", d: "Siempre lo primero: fuera el cargador, y comprobar a la vista que la recámara está vacía." },
  ],
};
