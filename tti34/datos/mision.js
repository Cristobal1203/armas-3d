// Misión de la Combat Master: tres oleadas de blancos que se levantan bajo los focos.
const ola = (x, l, fase) => l.map(([z, y], i) => ({ forma: i % 2 ? 'escudo' : 'placa', arte: i % 4, r: 19, p: [x, y, z], pie: 'poste', asoma: { on: 3.6, off: 1.2, fase: fase + i * 0.4 } }));
export const MISION = {
  nombre: 'Función de noche', lema: 'Se encienden los focos y los blancos se levantan. Tres filas, un cargador.', tiempo: 60, tope: [1380, 700, 470], cielo: true, ambiente: 'viento',
  principal: { metas: [
    { texto: 'Suma 50 puntos en la diana', cuenta: 'puntos', pide: 50, blancos: [{ forma: 'hoja', r: 42, p: [880, 160, 0], pie: 'marco' }] },
    { texto: 'Despeja las tres filas', blancos: [...ola(560, [[-150, 80], [150, 80]], 0), ...ola(850, [[-210, 105], [-110, 105], [110, 105], [210, 105]], 1.4), ...ola(1180, [[-150, 130], [0, 40], [150, 130]], 2.6)] },
  ] },
  secundarios: [
    { id: 'neones', texto: 'Apaga los cuatro neones en orden', bono: 100, orden: true, blancos: [[-310, 270], [-200, 300], [200, 300], [310, 270]].map(([z, y]) => ({ forma: 'cuadro', tono: '#ff2e2a', r: 13, p: [1000, y, z], al: 'gira' })) },
    { id: 'limpio', texto: 'Ocho aciertos seguidos al gong', bono: 120, repite: true, seguidos: true, pide: 8, blancos: [{ forma: 'octogono', tono: '#e8e8ec', r: 28, vale: 3, p: [1330, 235, 0], pie: null, al: 'oscila' }] },
    { id: 'plato', texto: 'Rompe los dos platos que saltan', bono: 90, blancos: [[-1, 0], [1, 2.2]].map(([s, fase]) => ({ forma: 'disco', tono: '#ff7a2e', r: 13, p: [1100, 100, s * 260], al: 'rompe', mueve: { s: 3.8, fase, y: [30, 370] } })) },
  ],
};
