// Misión de la FNX-45: cuatro campanas de fundición que piden golpes de .45.
export const MISION = {
  nombre: 'Carillón de Herstal', lema: 'Haz sonar las campanas de la nave con el peso del .45.', tiempo: 85, tope: [1470, 330, 640], ambiente: 'nave',
  principal: { metas: [
    { texto: 'Suma 50 puntos en la diana', cuenta: 'puntos', pide: 50, blancos: [{ forma: 'hoja', r: 42, p: [840, 160, 0], pie: 'poste' }] },
    { texto: 'Haz sonar ocho campanadas', repite: true, pide: 8, blancos: [-165, -95, 95, 165].map((z, i) => ({ forma: 'octogono', tono: '#c9a876', r: 22 - (i % 2) * 4, vale: 5, p: [1040, 190, z], pie: 'cadena', largo: 100, al: 'oscila' })) },
  ] },
  secundarios: [
    { id: 'melodia', texto: 'Tumba las cinco llaves en orden', bono: 100, orden: true, blancos: [-120, -60, 0, 60, 120].map((z, i) => ({ forma: 'placa', arte: i % 4, r: 15, p: [1300, 52 + i * 8, z], pie: 'poste' })) },
    { id: 'naves', texto: 'Alcanza las dos naves laterales', bono: 80, blancos: [-325, 325].map((z) => ({ forma: 'escudo', r: 24, p: [900, 110, z], pie: 'poste' })) },
    { id: 'gabarra', texto: 'Tres aciertos a la gabarra', bono: 90, repite: true, pide: 3, blancos: [{ forma: 'cuadro', tono: '#24282a', r: 17, vale: 5, p: [1420, 40, 0], al: 'queda', pie: 'poste', mueve: { s: 7, z: [-190, 190] } }] },
  ],
};
