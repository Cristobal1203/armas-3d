// Misión de la Glock 17 Gen6: los blancos cruzan el canal como barcazas por el Danubio.
export const MISION = {
  nombre: 'Corriente del Danubio', lema: 'Las barcazas cruzan el canal a distinta velocidad. No esperan.', tiempo: 85, tope: [1485, 350, 460], ambiente: 'sala',
  principal: { metas: [
    { texto: 'Suma 50 puntos en la diana', cuenta: 'puntos', pide: 50, blancos: [{ forma: 'hoja', r: 42, p: [950, 160, 0], pie: 'poste' }] },
    { texto: 'Alcanza las cinco barcazas', blancos: [[640, 9, 0], [760, 7, 2], [1080, 8, 5], [1200, 6, 1], [1320, 5, 3]].map(([x, s, fase], i) => ({ forma: 'placa', arte: i % 4, r: 17, p: [x, 40, 0], mueve: { s, fase, z: [-150, 150] }, pie: 'poste' })) },
  ] },
  secundarios: [
    { id: 'esclusas', texto: 'Abre las esclusas en orden', bono: 110, orden: true, blancos: [-280, -230, 230, 280].map((z, i) => ({ forma: 'rombo', tono: '#c8102e', r: 19, p: [700 + (i % 2) * 260, 130, z], pie: 'poste' })) },
    { id: 'puentes', texto: 'Acierta a los tres faros del puente', bono: 70, blancos: [-200, 0, 200].map((z, i) => ({ forma: 'disco', tono: '#25282c', r: 14, p: [1400, 300, z], al: 'gira', luce: true })) },
    { id: 'limpio', texto: 'Tres dieces seguidos, sin fallos', bono: 90, seguidos: true, cuenta: 'dieces', pide: 3, blancos: [{ forma: 'hoja', r: 28, p: [820, 240, 150], pie: 'poste' }] },
  ],
};
