// Misión de la Pit Viper: un recorrido de cuatro estaciones, como en las tiradas de acción.
const par = (x, z) => [-26, 26].map((d) => ({ forma: 'placa', arte: d > 0 ? 1 : 0, r: 17, p: [x, 118, z + d], pie: 'poste' }));
export const MISION = {
  nombre: 'Cuatro estaciones', lema: 'Barre las estaciones de izquierda a derecha. El reloj manda.', tiempo: 45, tope: [1500, 700, 600], cielo: true, ambiente: 'viento', giro: [0.36, 0.17],
  principal: { metas: [
    { texto: 'Suma 40 puntos en la víbora', cuenta: 'puntos', pide: 40, blancos: [{ forma: 'hoja', r: 42, p: [900, 160, 0], pie: 'marco' }] },
    { texto: 'Estaciones 1 a 4, dos placas en cada una', orden: true, blancos: [...par(640, -196), ...par(1000, -120), ...par(1000, 120), ...par(640, 196)] },
  ] },
  secundarios: [
    { id: 'colmillos', texto: 'Los dos colmillos en 1 segundo', bono: 100, ventana: 1, blancos: [-62, 62].map((z) => ({ forma: 'triangulo', tono: '#b3161c', r: 17, p: [890, 230, z], pie: null })) },
    { id: 'parada', texto: 'Remata en la placa de parada', bono: 60, blancos: [{ forma: 'octogono', tono: '#f2efe8', r: 26, p: [1300, 230, 0], pie: 'poste' }] },
    { id: 'serpiente', texto: 'Alcanza la serpiente que cruza', bono: 90, blancos: [0, 1, 2].map((i) => ({ forma: 'disco', tono: '#b3161c', r: 13, p: [1200, 300, 0], mueve: { s: 6, fase: i * 0.35, z: [-300, 300], y: [280, 320] } })) },
  ],
};
