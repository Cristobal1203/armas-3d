// Misión de la Kuna: el turno de carga, con un tiovivo de placas y cajas que suben con la grúa.
export const MISION = {
  nombre: 'Turno de carga', lema: 'Despeja el pasillo de contenedores y no dejes que la grúa se lleve la carga.', tiempo: 80, tope: [1690, 480, 380], ambiente: 'nave',
  principal: { metas: [
    { texto: 'Suma 70 puntos en la diana', cuenta: 'puntos', pide: 70, blancos: [{ forma: 'hoja', r: 44, p: [880, 160, 0], pie: 'marco' }] },
    { texto: 'Para las seis placas del tiovivo', blancos: Array.from({ length: 6 }, (_, i) => ({ forma: 'placa', arte: i % 4, r: 17, p: [1250, 165, -190], rueda: { R: 86, s: 9, fase: (i * Math.PI) / 3 } })) },
  ] },
  secundarios: [
    { id: 'grua', texto: 'Alcanza las tres cargas de la grúa', bono: 100, blancos: [[60, 0], [160, 3], [260, 6]].map(([z, fase]) => ({ forma: 'cuadro', tono: '#a83a2c', r: 20, p: [1450, 200, z], mueve: { s: 8, fase, y: [90, 310] } })) },
    { id: 'pasillo', texto: 'Limpia el pasillo de cerca a lejos', bono: 90, orden: true, blancos: [[520, -165], [760, 190], [1010, -90], [1260, 120]].map(([x, z]) => ({ forma: 'escudo', r: 19 + x / 200, p: [x, 80, z], pie: 'poste' })) },
    { id: 'rafaga', texto: 'Cinco aciertos seguidos en el gong', bono: 80, repite: true, seguidos: true, pide: 5, blancos: [{ forma: 'octogono', tono: '#d8a226', r: 26, vale: 5, p: [1100, 300, 200], pie: 'cadena', largo: 120, al: 'oscila' }] },
  ],
};
