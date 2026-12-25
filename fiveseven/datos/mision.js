// Misión de la Five-seveN: calibrar el laboratorio encendiendo nodos de luz.
export const MISION = {
  nombre: 'Calibración', lema: 'Activa los nodos en el orden en que se encienden.', tiempo: 70, tope: [1560, 385, 425], ambiente: 'sala',
  principal: { metas: [
    { texto: 'Suma 60 puntos en la retícula', cuenta: 'puntos', pide: 60, blancos: [{ forma: 'hoja', r: 40, p: [880, 160, 0] }] },
    { texto: 'Activa los siete nodos en orden', orden: true, blancos: [[-240, 110], [-170, 190], [-110, 250], [0, 285], [110, 250], [170, 190], [240, 110]].map(([z, y]) => ({ forma: 'hexagono', tono: '#3f8cff', r: 17, p: [900, y, z], al: 'gira' })) },
  ] },
  secundarios: [
    { id: 'pulso', texto: 'Caza cuatro pulsos fugaces', bono: 110, blancos: [[-290, 220, 0], [290, 240, 1], [-150, 80, 2], [150, 70, 3]].map(([z, y, fase]) => ({ forma: 'disco', tono: '#eef2f8', r: 14, p: [1080, y, z], al: 'gira', luce: true, asoma: { on: 1.3, off: 2.7, fase } })) },
    { id: 'orbital', texto: 'Desconecta los tres satélites', bono: 90, blancos: [0, 1, 2].map((i) => ({ forma: 'placa', arte: i, r: 13, p: [1300, 160, 0], rueda: { R: 150, s: 10, fase: (i * 2 * Math.PI) / 3 } })) },
    { id: 'nucleo', texto: 'Tres dieces seguidos en el núcleo', bono: 100, seguidos: true, cuenta: 'dieces', pide: 3, blancos: [{ forma: 'hoja', r: 25, p: [1000, 60, 0], pie: 'poste' }] },
  ],
};
