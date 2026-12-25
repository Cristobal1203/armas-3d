// Misión de la Glock 19 Gen6: un panal que se abre celda a celda alrededor de la diana.
const celda = (q, r) => [Math.sqrt(3) * 24 * (q + r / 2), 36 * r];
export const MISION = {
  nombre: 'El panal', lema: 'Abre las celdas que rodean la diana y no pierdas de vista a las que van sueltas.', tiempo: 80, tope: [1390, 350, 510], ambiente: 'sala',
  principal: { metas: [
    { texto: 'Suma 50 puntos en la diana', cuenta: 'puntos', pide: 50, blancos: [{ forma: 'hoja', r: 38, p: [880, 160, 0] }] },
    { texto: 'Abre las ocho celdas', blancos: [[-3, 1], [-3, 0], [-2, -1], [-3, 2], [3, -1], [3, 0], [2, 1], [3, -2]].map(([q, r]) => { const [z, y] = celda(q, r); return { forma: 'hexagono', tono: '#4b9ea6', r: 21, p: [884, 160 + y, z], al: 'gira' }; }) },
  ] },
  secundarios: [
    { id: 'reina', texto: 'Sigue a la reina: tres aciertos', bono: 90, repite: true, pide: 3, blancos: [{ forma: 'hexagono', tono: '#d9a62e', r: 18, vale: 5, p: [1080, 160, 0], al: 'queda', luce: true, mueve: { s: 5.5, z: [-260, 260], y: [250, 290] } }] },
    { id: 'espiral', texto: 'Recorre la espiral en orden', bono: 120, orden: true, blancos: [[210, 230], [262, 200], [262, 130], [210, 100], [180, 160]].map(([z, y]) => ({ forma: 'hexagono', tono: '#1f4f55', r: 18, p: [900, y, z] })) },
    { id: 'obreras', texto: 'Acierta a las tres obreras que asoman', bono: 60, blancos: [[-270, 90, 0], [-230, 60, 1.4], [-300, 150, 2.6]].map(([z, y, fase]) => ({ forma: 'placa', arte: 1, r: 17, p: [960, y, z], asoma: { on: 2, off: 1.9, fase } })) },
  ],
};
