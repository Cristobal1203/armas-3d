// Misión de la Desert Eagle: tres pistas de bolos en el desierto.
const bolos = (z, x) => [[0, 0], [34, -19], [34, 19], [68, -38], [68, 0], [68, 38]].map(([dx, dz]) => ({ forma: 'escudo', tono: '#f4efe4', r: 13, p: [x + dx, 30, z + dz], pie: null }));
export const MISION = {
  nombre: 'Pleno en el desierto', lema: 'La pista central es la obligada. Las de los lados, para lucirse.', tiempo: 90, tope: [1470, 900, 900], cielo: true, ambiente: 'viento',
  principal: { metas: [
    { texto: 'Suma 40 puntos en la diana', cuenta: 'puntos', pide: 40, blancos: [{ forma: 'hoja', r: 42, p: [900, 185, 0], pie: 'marco' }].map((b) => ({ ...b, p: [900, 160, 0] })) },
    { texto: 'Tumba los seis bolos de la pista central', blancos: bolos(0, 1130) },
  ] },
  secundarios: [
    { id: 'izquierda', texto: 'Pleno en la pista izquierda sin fallar', bono: 130, seguidos: true, blancos: bolos(-200, 1000) },
    { id: 'derecha', texto: 'Pleno en la derecha en 7 segundos', bono: 130, ventana: 7, blancos: bolos(200, 1000) },
    { id: 'aguila', texto: 'Alcanza el águila que planea', bono: 90, blancos: [{ forma: 'rombo', tono: '#d0a040', r: 18, p: [1400, 380, 0], al: 'gira', mueve: { s: 7, z: [-360, 360], y: [330, 420] } }] },
  ],
};
