// Misión de la PPSh-41: hileras de discos de madera, hechas para un tambor de 71.
const hilera = (x, y, n, z0) => Array.from({ length: n }, (_, i) => ({ forma: 'disco', tono: i % 2 ? '#c09870' : '#a5161b', r: 14, p: [x, y, z0 + i * 38], pie: 'poste' }));
export const MISION = {
  nombre: 'Setenta y uno', lema: 'Un tambor entero, dos hileras de discos y mucha nieve.', tiempo: 70, tope: [1460, 380, 470], ambiente: 'nieve',
  principal: { metas: [
    { texto: 'Suma 80 puntos en la diana', cuenta: 'puntos', pide: 80, blancos: [{ forma: 'hoja', r: 42, p: [900, 160, 0], pie: 'marco' }] },
    { texto: 'Barre las dos hileras de discos', blancos: [...hilera(760, 85, 5, -230), ...hilera(760, 85, 5, 78)] },
  ] },
  secundarios: [
    { id: 'estrellas', texto: 'Las tres estrellas de la pancarta', bono: 90, blancos: [-230, 0, 230].map((z, i) => ({ forma: 'placa', arte: i, r: 22, p: [1400, 310, z], pie: null })) },
    { id: 'vagon', texto: 'Cinco aciertos a la chapa del vagón', bono: 90, repite: true, pide: 5, blancos: [{ forma: 'cuadro', tono: '#8c3c2c', r: 24, vale: 4, p: [980, 170, -270], pie: 'poste', al: 'queda' }] },
    { id: 'rafaga', texto: 'Seis discos del fondo en 3 segundos', bono: 140, ventana: 3, blancos: Array.from({ length: 6 }, (_, i) => ({ forma: 'disco', tono: '#e8c25a', r: 15, p: [1260, 70, -90 + i * 36], pie: 'poste' })) },
  ],
};
