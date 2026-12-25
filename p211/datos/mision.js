// Misión de la P211-GTO: una carrera por marchas, de la primera a la quinta.
export const MISION = {
  nombre: 'Vuelta rápida', lema: 'Cinco marchas, de la primera a la quinta, y una recta final a contrarreloj.', tiempo: 55, tope: [1530, 390, 600], ambiente: 'sala', giro: [0.35, 0.17],
  principal: { metas: [
    { texto: 'Suma 50 puntos en la diana', cuenta: 'puntos', pide: 50, blancos: [{ forma: 'hoja', r: 42, p: [900, 160, 0], pie: 'poste' }] },
    { texto: 'Mete las cinco marchas en orden', orden: true, blancos: [[-250, 120, 780], [-180, 200, 900], [180, 200, 900], [250, 120, 780], [0, 290, 1050]].map(([z, y, x], i) => ({ forma: 'placa', arte: i % 4, r: 19, p: [x, y, z], pie: i < 4 ? 'poste' : null })) },
  ] },
  secundarios: [
    { id: 'parrilla', texto: 'Los seis de la parrilla en 5 segundos', bono: 130, ventana: 5, blancos: Array.from({ length: 6 }, (_, i) => ({ forma: 'cuadro', tono: '#ffb14a', r: 13, p: [1280 + (i % 2) * 90, 130, (i < 3 ? -240 : -10) + i * 50], pie: 'poste' })) },
    { id: 'adelanta', texto: 'Adelanta a los dos rivales', bono: 90, blancos: [[4.2, 0], [5, 2.4]].map(([s, fase], i) => ({ forma: 'hexagono', tono: i ? '#eceae4' : '#8a5a38', r: 17, p: [1150, 250 + i * 50, 0], mueve: { s, fase, z: [-330, 330] } })) },
    { id: 'boxes', texto: 'Acierta a los dos semáforos de boxes', bono: 60, blancos: [-300, 300].map((z, i) => ({ forma: 'disco', tono: '#c8102e', r: 15, p: [900, 260, z], al: 'gira', luce: true })) },
  ],
};
