// Misión de la Beretta 93R: tríos de blancos, uno por cada ráfaga de tres.
const trio = (x, y, z, k) => [-1, 0, 1].map((d, i) => ({ forma: 'placa', arte: (i + k) % 4, r: 15, p: [x, y, z + d * 33], pie: 'poste' }));
export const MISION = {
  nombre: 'De tres en tres', lema: 'Pon el selector en ráfaga: cada trío está hecho a su medida.', tiempo: 70, tope: [1470, 640, 560], cielo: true, ambiente: 'viento',
  principal: { metas: [
    { texto: 'Suma 60 puntos en la diana', cuenta: 'puntos', pide: 60, blancos: [{ forma: 'hoja', r: 42, p: [880, 160, 0], pie: 'poste' }] },
    { texto: 'Tumba los tres tríos', blancos: [...trio(760, 95, -190, 0), ...trio(760, 95, 190, 1), ...trio(1180, 75, 0, 2)] },
  ] },
  secundarios: [
    { id: 'tricolor', texto: 'La tricolor en 2 segundos', bono: 120, ventana: 2, blancos: ['#2e8b57', '#f6f2ea', '#c4262e'].map((tono, i) => ({ forma: 'cuadro', tono, r: 19, p: [1460, 285, -46 + i * 46] })) },
    { id: 'grua', texto: 'Tres aciertos al bloque de la grúa', bono: 80, repite: true, pide: 3, blancos: [{ forma: 'cuadro', tono: '#d8d0c4', r: 24, vale: 5, p: [1165, 280, -145], al: 'oscila' }] },
    { id: 'halcon', texto: 'Alcanza el halcón de la cantera', bono: 90, blancos: [{ forma: 'rombo', tono: '#1c3f7a', r: 17, p: [1300, 400, 0], al: 'gira', mueve: { s: 6.5, z: [-330, 330], y: [340, 420] } }] },
  ],
};
