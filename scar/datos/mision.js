// Misión de la SCAR: tres bermas, tres distancias, un solo fusil.
export const MISION = {
  nombre: 'Tres bermas', lema: 'De la arcilla de 25 a la de 100: cada berma exige más pulso.', tiempo: 90, tope: [3100, 900, 900], cielo: true, ambiente: 'viento', giro: [0.3, 0.15],
  principal: { metas: [
    { texto: 'Suma 60 puntos en la diana', cuenta: 'puntos', pide: 60, blancos: [{ forma: 'hoja', r: 42, p: [900, 160, 0], pie: 'marco' }] },
    { texto: 'Tumba los cuatro blancos de la primera berma', blancos: [-260, -160, 160, 260].map((z, i) => ({ forma: 'placa', arte: i % 4, r: 20, p: [985, 95, z], pie: 'poste' })) },
    { texto: 'Tumba los cuatro de la segunda berma', blancos: [-420, -270, 270, 420].map((z, i) => ({ forma: 'escudo', r: 34, p: [1740, 160, z], pie: 'poste' })) },
  ] },
  secundarios: [
    { id: 'cima', texto: 'Toca las tres placas de la tercera berma', bono: 130, blancos: [-300, 0, 300].map((z) => ({ forma: 'disco', tono: '#f0eee8', r: 38, p: [2790, 400, z], pie: null })) },
    { id: 'trinchera', texto: 'Acierta a los tres que asoman de la berma', bono: 90, blancos: [[-90, 0], [90, 1.7], [0, 3.2]].map(([z, fase]) => ({ forma: 'octogono', tono: '#c87a4c', r: 21, p: [1052, 88, z * 2], asoma: { on: 2.1, off: 2.6, fase } })) },
    { id: 'trole', texto: 'Alcanza el trole del pinar', bono: 80, blancos: [{ forma: 'rombo', tono: '#123a7a', r: 27, p: [1500, 330, 0], mueve: { s: 8, z: [-430, 430], y: [300, 350] } }] },
  ],
};
