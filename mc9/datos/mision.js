// Misión de la METE MC9: guiar a los barcos hasta el puerto de Samsun desde la escollera.
const BOYA = ['#c81824', '#f2f2ee'];
export const MISION = {
  nombre: 'Faro de Samsun', lema: 'Enciende las balizas de la escollera y guía a las barcas hasta el puerto.', tiempo: 65, tope: [2000, 620, 560], cielo: true, ambiente: 'viento',
  principal: { metas: [
    { texto: 'Suma 50 puntos en el azulejo', cuenta: 'puntos', pide: 50, blancos: [{ forma: 'hoja', r: 42, p: [900, 160, 0], pie: 'marco' }] },
    { texto: 'Enciende las seis balizas, de la más cercana a la más lejana', orden: true, blancos: [[620, -165], [760, 175], [940, -190], [1080, 195], [1240, -170], [1420, 160]].map(([x, z], i) => ({ forma: 'octogono', tono: BOYA[i % 2], r: 17 + i * 0.8, p: [x, 118 + (i % 3) * 12, z], pie: 'poste', luce: true })) },
  ] },
  secundarios: [
    { id: 'barcas', texto: 'Señala a las dos barcas que entran', bono: 110, blancos: [[4, 0, -1], [5, 2, 1]].map(([s, fase, k], i) => ({ forma: 'rombo', tono: i ? '#149098' : '#1c5c8c', r: 19, p: [1620, 96 + i * 60, k * 300], pie: null, mueve: { s, fase, z: k < 0 ? [-480, -190] : [215, 480] } })) },
    { id: 'estrellas', texto: 'Las cinco estrellas del pórtico, sin fallar', bono: 130, seguidos: true, blancos: [-180, -90, 0, 90, 180].map((z, i) => ({ forma: 'estrella', tono: i === 2 ? '#c81824' : '#f2f2ee', r: 17, p: [1318, 292, z], pie: null, al: 'oscila' })) },
    { id: 'olas', texto: 'Atrapa las tres boyas que asoman con las olas', bono: 90, blancos: [-440, -150, 440].map((z, i) => ({ forma: 'disco', tono: i % 2 ? '#c81824' : '#ff9d2e', r: 18, p: [1760, 210, z], pie: null, asoma: { on: 2.8, off: 2, fase: i * 1.6 } })) },
  ],
};
