// Misión del AK-47: el polígono en invierno, con estrellas de chapa entre los abedules.
export const MISION = {
  nombre: 'Invierno en Izhevsk', lema: 'Nieve, abedules y chapa. Busca las estrellas rojas.', tiempo: 90, tope: [1640, 700, 700], cielo: true, ambiente: 'nieve',
  principal: { metas: [
    { texto: 'Suma 60 puntos en la diana', cuenta: 'puntos', pide: 60, blancos: [{ forma: 'hoja', r: 42, p: [880, 160, 0], pie: 'marco' }] },
    { texto: 'Derriba las cinco estrellas rojas', blancos: [[760, 120, -210], [760, 120, 210], [1120, 130, -170], [1120, 130, 170], [1420, 270, 0]].map(([x, y, z], i) => ({ forma: 'placa', arte: i % 4, r: 20 + i, p: [x, y, z], pie: 'poste' })) },
  ] },
  secundarios: [
    { id: 'trineos', texto: 'Alcanza los dos trineos', bono: 90, blancos: [[1000, 5, 0], [1300, 6.5, 2]].map(([x, s, fase]) => ({ forma: 'cuadro', tono: '#8a6a50', r: 20, p: [x, 95, 0], pie: 'poste', mueve: { s, fase, z: [-x * 0.25, x * 0.25] } })) },
    { id: 'hielo', texto: 'Rompe los cinco discos de hielo en 6 segundos', bono: 120, ventana: 6, blancos: [-280, -190, -100, 0, 100].map((z) => ({ forma: 'disco', tono: '#cfe6f4', r: 17, p: [1600, z ? 250 : 345, z], al: 'rompe', pie: null })) },
    { id: 'panel', texto: 'Tres aciertos seguidos a la campana', bono: 80, repite: true, seguidos: true, pide: 3, blancos: [{ forma: 'octogono', tono: '#e8c25a', r: 20, vale: 5, p: [1380, 330, 230], al: 'oscila' }] },
  ],
};
