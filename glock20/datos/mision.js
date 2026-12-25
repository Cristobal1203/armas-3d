// Misión de la Glock 20: placas de hielo y acero en la ladera, para la fuerza del 10 mm.
export const MISION = {
  nombre: 'Rompehielos', lema: 'Rompe el hielo de la ladera antes de que caiga la tarde.', tiempo: 85, tope: [1900, 700, 900], cielo: true, ambiente: 'nieve',
  principal: { metas: [
    { texto: 'Suma 50 puntos en el cristal', cuenta: 'puntos', pide: 50, blancos: [{ forma: 'hoja', r: 42, p: [840, 160, 0], pie: 'marco' }] },
    { texto: 'Rompe los seis bloques de hielo', blancos: [[-150, 112], [-90, 112], [-30, 112], [30, 112], [90, 112], [150, 112]].map(([z, y]) => ({ forma: 'hexagono', tono: '#7fb2d4', r: 17, p: [1206, y, z], al: 'rompe' })) },
  ] },
  secundarios: [
    { id: 'carambanos', texto: 'Parte los carámbanos en orden', bono: 90, orden: true, blancos: [-260, -215, 215, 260].map((z, i) => ({ forma: 'triangulo', tono: '#e6f1f8', r: 18, p: [900, 260 - (i % 2) * 34, z], al: 'rompe' })) },
    { id: 'oso', texto: 'Haz sonar cuatro veces el gong del oso', bono: 80, repite: true, pide: 4, blancos: [{ forma: 'octogono', tono: '#c4622a', r: 26, vale: 5, p: [1080, 130, -300], pie: 'marco', al: 'oscila' }] },
    { id: 'liebres', texto: 'Alcanza las dos placas que corren', bono: 90, blancos: [[760, 45, 4.4, 0], [1000, 75, 5.6, 2]].map(([x, y, s, fase]) => ({ forma: 'placa', arte: 0, r: 16, p: [x, y, 0], mueve: { s, fase, z: [-250, 250] }, pie: 'poste' })) },
  ],
};
