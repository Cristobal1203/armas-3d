// Misión de la Luger: la caseta de feria, con figuras de chapa que desfilan entre los bastidores.
const desfile = (x, y, n, s, forma, tono, r, z) => Array.from({ length: n }, (_, i) => ({ forma, tono, r, p: [x, y, 0], mueve: { s, fase: (i * s) / n, z } }));
export const MISION = {
  nombre: 'La caseta de 1908', lema: 'Pase y pruebe: las figuras desfilan, y la del oro da premio.', tiempo: 90, tope: [1384, 390, 515], ambiente: 'sala',
  principal: { metas: [
    { texto: 'Suma 50 puntos en la diana', cuenta: 'puntos', pide: 50, blancos: [{ forma: 'hoja', r: 38, p: [880, 160, 0], pie: 'poste' }] },
    { texto: 'Alcanza a los cinco peces del río', blancos: desfile(790, 74, 5, 11, 'rombo', '#3a5a7c', 15, [-270, 270]) },
  ] },
  secundarios: [
    { id: 'lunas', texto: 'Apaga las tres lunas', bono: 80, blancos: [-190, 0, 190].map((z, i) => ({ forma: 'disco', tono: '#f0dcb0', r: 15, p: [1100, 292 - Math.abs(z) * 0.12, z], al: 'gira', luce: true })) },
    { id: 'pipas', texto: 'Rompe las cinco pipas de barro, en orden', bono: 110, orden: true, blancos: [-120, -60, 0, 60, 120].map((z) => ({ forma: 'triangulo', tono: '#efe6d4', r: 11, p: [1030, 100, z], al: 'rompe' })) },
    { id: 'oro', texto: 'Caza la figura de oro', bono: 120, blancos: [{ forma: 'estrella', tono: '#d0a040', r: 14, vale: 20, p: [1200, 210, 0], al: 'gira', mueve: { s: 3.6, z: [-250, 250] } }] },
  ],
};
