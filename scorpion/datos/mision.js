// Misión de la Scorpion: geometría cubista en movimiento, en series de tres.
export const MISION = {
  nombre: 'Cubismo en movimiento', lema: 'Cada figura tiene su recorrido. Usa la ráfaga corta para no perderlas.', tiempo: 80, tope: [1480, 390, 560], ambiente: 'sala',
  principal: { metas: [
    { texto: 'Suma 70 puntos en la diana', cuenta: 'puntos', pide: 70, blancos: [{ forma: 'hoja', r: 42, p: [860, 160, 0], pie: 'poste' }] },
    { texto: 'Tumba los tres rombos y los tres cuadros', blancos: [['rombo', -240], ['cuadro', -175], ['rombo', -110], ['cuadro', 110], ['rombo', 175], ['cuadro', 240]].map(([forma, z], i) => ({ forma, tono: i % 2 ? '#c4202c' : '#1d4e89', r: 19, p: [820, 90 + (i % 3) * 22, z], pie: 'poste' })) },
  ] },
  secundarios: [
    { id: 'orbita', texto: 'Rompe la órbita del escorpión', bono: 110, blancos: Array.from({ length: 5 }, (_, i) => ({ forma: 'placa', arte: i % 4, r: 15, p: [1180, 250, 0], rueda: { R: 105, s: 7, fase: (i * 2 * Math.PI) / 5 } })) },
    { id: 'terna', texto: 'La terna del fondo en 2 segundos', bono: 100, ventana: 2, blancos: [-46, 0, 46].map((z) => ({ forma: 'triangulo', tono: '#f2f1ee', r: 20, p: [1300, 60, z + 250], pie: 'poste' })) },
    { id: 'pendulo', texto: 'Acierta tres veces al péndulo', bono: 70, repite: true, pide: 3, blancos: [{ forma: 'hexagono', tono: '#c4202c', r: 19, vale: 5, p: [1050, 200, 0], al: 'queda', mueve: { s: 3.4, z: [-330, -180], y: [225, 235] } }] },
  ],
};
