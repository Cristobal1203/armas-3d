// Misión de la Glock 19X: una travesía por los Karawanken, de las placas del valle a las cumbres.
export const MISION = {
  nombre: 'Travesía de los Karawanken', lema: 'Sube desde las placas del valle hasta las cinco cumbres.', tiempo: 80, tope: [1430, 420, 420], cielo: true, ambiente: 'viento',
  principal: { metas: [
    { texto: 'Suma 60 puntos en la diana', cuenta: 'puntos', pide: 60, blancos: [{ forma: 'hoja', r: 44, p: [860, 160, 0], pie: 'poste' }] },
    { texto: 'Tumba las cuatro placas del valle', blancos: [-230, -150, 150, 230].map((z, i) => ({ forma: 'placa', arte: i % 4, r: 17, p: [720, 100, z], pie: 'poste' })) },
  ] },
  secundarios: [
    { id: 'cumbres', texto: 'Corona las cinco cumbres, de izquierda a derecha', bono: 120, orden: true, blancos: [[-240, 270], [-120, 330], [0, 385], [120, 315], [240, 275]].map(([z, y]) => ({ forma: 'triangulo', tono: '#c8102e', r: 20, p: [1400, y, z] })) },
    { id: 'marmotas', texto: 'Acierta a las tres dianas que asoman', bono: 70, blancos: [[-300, 0], [90, 1.6], [300, 3.1]].map(([z, fase]) => ({ forma: 'disco', r: 15, p: [1010, 60, z], pie: 'poste', asoma: { on: 2.4, off: 2.2, fase } })) },
    { id: 'teleferico', texto: 'Alcanza la cabina del teleférico', bono: 60, blancos: [{ forma: 'cuadro', tono: '#c8102e', r: 17, p: [1150, 300, 0], mueve: { s: 9, z: [-330, 330], y: [250, 350] } }] },
  ],
};
