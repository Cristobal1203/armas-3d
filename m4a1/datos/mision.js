// Misión de la M4A1: un ejercicio de instrucción, con blancos que se levantan a tres distancias.
export const MISION = {
  nombre: 'Día de instrucción', lema: 'Los blancos se levantan en la pradera. El M203 también cuenta.', tiempo: 90, tope: [2400, 900, 900], cielo: true, ambiente: 'viento', giro: [0.34, 0.16],
  principal: { metas: [
    { texto: 'Suma 70 puntos en la diana', cuenta: 'puntos', pide: 70, blancos: [{ forma: 'hoja', r: 42, p: [880, 160, 0], pie: 'marco' }] },
    { texto: 'Alcanza los ocho blancos que se levantan', blancos: [[700, -220, 0], [760, 230, 1.2], [1040, -120, 2.1], [1080, 170, 0.6], [1330, -240, 3], [1330, 90, 1.8], [1650, -160, 2.6], [1650, 260, 0.3]].map(([x, z, fase]) => ({ forma: 'escudo', tono: '#6c7a4a', r: 20 + x / 110, p: [x, 110 + x / 45, z], pie: 'poste', asoma: { on: 3.4, off: 2, fase } })) },
  ] },
  secundarios: [
    { id: 'municion', texto: 'Tumba las cuatro placas de los bidones', bono: 80, blancos: [[790, -330], [840, -285], [1080, 350], [1140, 300]].map(([x, z], i) => ({ forma: 'placa', arte: i % 4, r: 16, p: [x - 40, 125, z * 0.93], pie: 'poste' })) },
    { id: 'lejano', texto: 'Dos dieces en la diana del fondo', bono: 120, cuenta: 'dieces', pide: 2, blancos: [{ forma: 'hoja', r: 62, p: [2100, 330, 60], pie: 'marco' }] },
    { id: 'convoy', texto: 'Alcanza las dos carretas del camino', bono: 90, blancos: [[1200, 6, 0], [1500, 7.5, 3]].map(([x, s, fase]) => ({ forma: 'cuadro', tono: '#b08a3c', r: 24, p: [x, 190, 0], pie: 'poste', mueve: { s, fase, z: [-x * 0.25, x * 0.25] } })) },
  ],
};
