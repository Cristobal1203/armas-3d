// Misión de la M82A1: del cartel de 300 al de 1000, con la mira telescópica.
export const MISION = {
  nombre: 'La línea del kilómetro', lema: 'Sube de berma en berma hasta el gong de mil. Usa los aumentos de la mira.', tiempo: 120, tope: [9500, 2600, 3200], cielo: true, ambiente: 'viento', giro: [0.2, 0.1],
  principal: { metas: [
    { texto: 'Suma 40 puntos en la diana de 300', cuenta: 'puntos', pide: 40, blancos: [{ forma: 'hoja', r: 62, p: [2420, 160, 0], pie: 'marco' }] },
    { texto: 'Tumba las cuatro placas de 500', blancos: [-350, -200, 200, 350].map((z, i) => ({ forma: 'placa', arte: i % 4, r: 48, p: [4080, 60, z], pie: 'poste' })) },
  ] },
  secundarios: [
    { id: 'setecientos', texto: 'Toca los tres discos de 750', bono: 110, blancos: [-560, -320, 320].map((z) => ({ forma: 'disco', tono: '#b01e24', r: 62, p: [5960, 200, z] })) },
    { id: 'kilometro', texto: 'Haz sonar dos veces el gong de 1000', bono: 160, repite: true, pide: 2, blancos: [{ forma: 'octogono', tono: '#f2f0ea', r: 84, vale: 15, p: [8130, 520, -620], pie: 'marco', al: 'oscila' }] },
    { id: 'convoy', texto: 'Alcanza las dos vagonetas del valle', bono: 90, blancos: [[3300, 9, 0, 40], [5200, 12, 5, 96]].map(([x, s, fase, y]) => ({ forma: 'cuadro', tono: '#d8a226', r: x / 78, p: [x, y, 0], mueve: { s, fase, z: [-x * 0.11, x * 0.11] } })) },
  ],
};
