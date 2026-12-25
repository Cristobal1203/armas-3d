// Misión de la Colt 1911: el concurso de la feria, con siete tiros por tanda como su cargador.
export const MISION = {
  nombre: 'Siete tiros en Hartford', lema: 'Siete blancos para los siete cartuchos del cargador original.', tiempo: 90, tope: [1390, 700, 470], cielo: true, ambiente: 'viento',
  principal: { metas: [
    { texto: 'Suma 40 puntos en la diana', cuenta: 'puntos', pide: 40, blancos: [{ forma: 'hoja', r: 42, p: [860, 160, 0], pie: 'poste' }] },
    { texto: 'Derriba las siete placas', blancos: [-210, -160, -110, 110, 160, 210, 0].map((z, i) => ({ forma: 'placa', arte: i % 4, r: 16, p: [i === 6 ? 1080 : 760, i === 6 ? 74 : 100, z], pie: 'poste' })) },
  ] },
  secundarios: [
    { id: 'bolas', texto: 'Rompe las cuatro bolas de vidrio lanzadas', bono: 120, blancos: [[-240, 0], [-150, 1.3], [150, 2.4], [240, 3.3]].map(([z, fase], i) => ({ forma: 'disco', tono: i % 2 ? '#b0282c' : '#24407a', r: 13, p: [1100, 100, z], al: 'rompe', mueve: { s: 4.4, fase, y: [50, 340] } })) },
    { id: 'noria', texto: 'Las seis plumas de la noria', bono: 110, blancos: Array.from({ length: 6 }, (_, i) => ({ forma: 'triangulo', tono: '#e0b040', r: 12, p: [1240, 190, 230], rueda: { R: 58, s: 6, fase: (i * Math.PI) / 3 } })) },
    { id: 'campana', texto: 'Toca la campana de la feria', bono: 50, blancos: [{ forma: 'octogono', tono: '#e0b040', r: 17, p: [1180, 285, 0], pie: null, al: 'gira' }] },
  ],
};
