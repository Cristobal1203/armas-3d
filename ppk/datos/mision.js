// Misión de la PPK: una velada discreta, con copas, naipes y un reloj.
export const MISION = {
  nombre: 'Velada en Ulm', lema: 'Traje oscuro, pulso firme y siete cartuchos. Que no se note.', tiempo: 90, tope: [1420, 390, 385], ambiente: 'sala',
  principal: { metas: [
    { texto: 'Suma 50 puntos en la diana', cuenta: 'puntos', pide: 50, blancos: [{ forma: 'hoja', r: 36, p: [820, 160, 0], pie: 'poste' }] },
    { texto: 'Los cuatro naipes, de izquierda a derecha', orden: true, blancos: [-220, -140, 140, 220].map((z, i) => ({ forma: 'cuadro', tono: i % 2 ? '#a8242c' : '#24473a', r: 15, p: [900, 130, z], pie: 'poste', al: 'gira' })) },
  ] },
  secundarios: [
    { id: 'copas', texto: 'Rompe la torre de seis copas', bono: 90, blancos: [[-36, 88], [0, 88], [36, 88], [-18, 116], [18, 116], [0, 144]].map(([z, y]) => ({ forma: 'triangulo', tono: '#e8f0ec', r: 12, p: [1180, y - 20, z + 250], al: 'rompe' })) },
    { id: 'reloj', texto: 'Tres dieces en la diana pequeña', bono: 120, cuenta: 'dieces', pide: 3, blancos: [{ forma: 'hoja', r: 22, p: [1050, 215, -190], pie: null }] },
    { id: 'pendulo', texto: 'Alcanza dos veces el péndulo', bono: 80, repite: true, pide: 2, blancos: [{ forma: 'disco', tono: '#d3a84a', r: 15, vale: 5, p: [1300, 260, 0], al: 'oscila', mueve: { s: 3, z: [-130, 130] } }] },
  ],
};
