// Orden de armado de la FN FNX-45 Tactical, para el rompecabezas y la demostración del despiece.
// Sigue el desmontaje de limpieza publicado. p: piezas del paso; via: por dónde entra, en unidades de la escena; t: título; x: al armar; d: al desarmar.
export const MONTAJE = {
  fuentes: [['Desmontaje de limpieza de la FNX-45 Tactical, en The Firearm Blog', 'https://www.thefirearmblog.com/blog/?p=1121186'], ['FN FNX, en Wikipedia', 'https://en.wikipedia.org/wiki/FN_FNX']],
  nota: 'Hay que quitar el protector de rosca antes que la corredera: si no, el cañón no pasa por ella.',
  aparte: { piezas: ['corredera', 'mira_trasera', 'mira_delantera', 'extractor', 'placa_optica', 'canon', 'muelle'], lugar: [3, 7.5, 0], camino: [[16, 7.5, 0], [16, 0, 0]] },
  pasos: [
    { t: 'Armazón', p: ['armazon'], via: [[0, 5, 0]], x: 'La base de polímero, con el carril y la empuñadura.', d: 'Queda solo la base.' },
    { t: 'Empuñadura y mandos', p: ['dorso', 'gatillo', 'selector', 'reten', 'boton', 'martillo', 'pasadores', 'nucleo', 'desmontaje'], via: { '*': [[0, 4, 0]], dorso: [[-4, 0, 0]], selector: [[0, 0, -4]], reten: [[0, 0, -5]], boton: [[0, 0, -4]], pasadores: [[0, 0, 5]], martillo: [[-3, 2, 0]], desmontaje: [[0, 0, -5]] }, x: 'Vienen montados de fábrica. Aquí se colocan en cualquier orden.', d: 'Para limpiar no se desmontan; aquí se separan para verlos.' },
    { t: 'Corredera', p: ['corredera', 'mira_trasera', 'mira_delantera', 'extractor', 'placa_optica'], via: { '*': [[0, 4, 0]], extractor: [[0, 0, 4]] }, x: 'Se prepara aparte, con sus miras y la tapa del visor.', d: 'Las miras y la tapa no se quitan para limpiar; aquí se separan para verlas.' },
    { t: 'Cañón', p: ['canon'], via: [[-3, -4, 0], [-3, 0, 0]], x: 'Entra por debajo de la corredera y asoma por delante.', d: 'Se levanta por detrás y sale hacia abajo.' },
    { t: 'Guía y muelle', p: ['muelle'], via: [[0, -4, 0]], x: 'Van tumbados bajo el cañón, un poco comprimidos.', d: 'Se empujan un poco hacia delante y salen por debajo.' },
    { t: 'Corredera sobre el armazón', une: true, x: 'Entra por delante en los carriles, se lleva atrás hasta el retén y la palanca de desmontaje vuelve a su sitio.', d: 'Con la corredera atrás se gira la palanca un cuarto de vuelta; después se suelta y sale hacia delante.' },
    { t: 'Protector de rosca', p: ['protector'], via: [[6, 0, 0]], x: 'Se enrosca en la punta del cañón.', d: 'Se desenrosca antes de sacar la corredera.' },
    { t: 'Cargador', p: ['base', 'cargador'], via: 'cargador', x: 'Al final, el cargador sube por la empuñadura hasta que hace clic.', d: 'Siempre lo primero: fuera el cargador, y comprobar a la vista que la recámara está vacía.' },
  ],
};
