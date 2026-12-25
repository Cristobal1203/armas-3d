// Misión de la TX22: tirar latas en el merendero, el juego de toda la vida con una .22.
const latas = (x, h, l, tonos) => l.map((z, i) => ({ forma: 'lata', tono: tonos[i % tonos.length], r: 12, p: [x, h + 19, z], pie: null }));
const FRIO = ['#e05a18', '#1f4c8c', '#f4f1e8'], BR = ['#009739', '#fedd00', '#012169'];
export const MISION = {
  nombre: 'Tarde de latas', lema: 'Dieciséis cartuchos del .22, tres cercas y ninguna prisa… salvo con el FRT.', tiempo: 60, tope: [1500, 700, 450], cielo: true, ambiente: 'viento',
  principal: { metas: [
    { texto: 'Suma 50 puntos en la diana', cuenta: 'puntos', pide: 50, blancos: [{ forma: 'hoja', r: 38, p: [860, 160, 0], pie: 'marco' }] },
    { texto: 'Tumba las ocho latas de la primera cerca', blancos: latas(640, 84, [-168, -120, -72, -30, 30, 72, 120, 168], FRIO) },
  ] },
  secundarios: [
    { id: 'rafaga', texto: 'Seis latas de Brasil en 3 segundos', bono: 140, ventana: 3, blancos: latas(960, 100, [-250, -205, -160, 160, 205, 250], BR) },
    { id: 'torre', texto: 'La torre de seis latas, sin fallar', bono: 110, seguidos: true, blancos: [[-34, 0], [0, 0], [34, 0], [-17, 29], [17, 29], [0, 58]].map(([z, y]) => ({ forma: 'lata', tono: '#c8ccd0', r: 13, p: [1330, 137 + y, z + 210], pie: null })) },
    { id: 'columpio', texto: 'Alcanza las tres latas que cuelgan', bono: 90, blancos: [-150, 0, 150].map((z, i) => ({ forma: 'lata', tono: BR[i], r: 13, p: [1200, 300, z], al: 'oscila', mueve: { s: 4 + i * 0.7, fase: i, z: [z - 60, z + 60] } })) },
  ],
};
