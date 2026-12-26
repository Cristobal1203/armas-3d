// Orden de armado de la CZ Shadow 2 Carry, para el rompecabezas y la demostración del despiece.
// Sigue el desmontaje de limpieza publicado. p: piezas del paso; via: por dónde entra, en unidades de la escena; t: título; x: al armar; d: al desarmar.
export const MONTAJE = {
  fuentes: [['Prueba de la Shadow 2 Carry, en The Firearm Blog', 'https://www.thefirearmblog.com/blog/tfb-review-the-new-cz-shadow-2-carry-44821771'], ['Prueba de la Shadow 2 Carry, en Handguns', 'https://www.handgunsmag.com/editorial/cz-shadow-2-carry-review/530815']],
  nota: 'La corredera va por dentro del armazón. Una marca en cada una enseña dónde deben coincidir para sacar el retén.',
  aparte: { piezas: ['corredera', 'mira_trasera', 'mira_delantera', 'extractor', 'placa_optica', 'canon', 'muelle'], lugar: [3, 7.5, 0], camino: [[16, 7.5, 0], [16, 0, 0]] },
  pasos: [
    { t: 'Armazón', p: ['armazon'], via: [[0, 5, 0]], x: 'La base de aluminio, con el carril y la empuñadura.', d: 'Queda solo la base.' },
    { t: 'Cachas y mandos', p: ['cachas', 'gatillo', 'selector', 'boton', 'martillo', 'pasadores', 'nucleo'], via: { '*': [[0, 4, 0]], cachas: [[0, 0, 4]], selector: [[0, 0, -4]], boton: [[0, 0, -4]], pasadores: [[0, 0, 5]], martillo: [[-3, 2, 0]] }, x: 'Vienen montados de fábrica. Aquí se colocan en cualquier orden.', d: 'Para limpiar no se desmontan; aquí se separan para verlos.' },
    { t: 'Corredera', p: ['corredera', 'mira_trasera', 'mira_delantera', 'extractor', 'placa_optica'], via: { '*': [[0, 4, 0]], extractor: [[0, 0, 4]] }, x: 'Se prepara aparte, con sus miras y la tapa del visor.', d: 'Las miras y la tapa no se quitan para limpiar; aquí se separan para verlas.' },
    { t: 'Cañón', p: ['canon'], via: [[-3, -4, 0], [-3, 0, 0]], x: 'Entra por debajo de la corredera y asoma por delante.', d: 'Se levanta por detrás y sale hacia abajo.' },
    { t: 'Guía y muelle', p: ['muelle'], via: [[0, -4, 0]], x: 'Van tumbados bajo el cañón, un poco comprimidos.', d: 'Se empujan un poco hacia delante y salen por debajo.' },
    { t: 'Corredera sobre el armazón', une: true, x: 'Entra por delante, dentro de los carriles del armazón.', d: 'Sin el retén, sale hacia delante.' },
    { t: 'Retén', p: ['reten'], via: [[0, 0, -5]], x: 'Entra por la izquierda con las dos marcas alineadas.', d: 'Se alinean las dos marcas y se empuja desde la derecha.' },
    { t: 'Cargador', p: ['base', 'cargador'], via: 'cargador', x: 'Al final, el cargador sube por la empuñadura hasta que hace clic.', d: 'Siempre lo primero: fuera el cargador, y comprobar a la vista que la recámara está vacía.' },
  ],
};
