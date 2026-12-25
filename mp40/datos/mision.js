// Misión de la MP40: el control de calidad del taller, con chapas que pasan por la cadena.
export const MISION = {
  nombre: 'Control de calidad', lema: 'Las chapas pasan por la cadena. Ráfagas cortas y ninguna sin marcar.', tiempo: 80, tope: [1500, 300, 425], ambiente: 'nave',
  principal: { metas: [
    { texto: 'Suma 60 puntos en la diana', cuenta: 'puntos', pide: 60, blancos: [{ forma: 'hoja', r: 42, p: [860, 160, 0], pie: 'poste' }] },
    { texto: 'Marca las seis chapas de la cadena', blancos: Array.from({ length: 6 }, (_, i) => ({ forma: 'placa', arte: i % 4, r: 15, p: [1100, 235, 0], mueve: { s: 14, fase: i * 2.33, z: [-330, 330] } })) },
  ] },
  secundarios: [
    { id: 'valvulas', texto: 'Cierra las tres válvulas en orden', bono: 90, orden: true, blancos: [[-250, 215], [-250, 160], [-250, 105]].map(([z, y]) => ({ forma: 'octogono', tono: '#a83a2c', r: 14, p: [820, y, z], al: 'gira' })) },
    { id: 'lamparas', texto: 'Acierta a los dos testigos en 2 segundos', bono: 80, ventana: 2, blancos: [130, 260].map((z) => ({ forma: 'disco', tono: '#ffdca0', r: 12, p: [900, 90, z], pie: 'poste', al: 'gira', luce: true })) },
    { id: 'arena', texto: 'Diez aciertos al yunque', bono: 100, repite: true, pide: 10, blancos: [{ forma: 'cuadro', tono: '#5c6064', r: 24, vale: 3, p: [1290, 85, 0], al: 'queda' }] },
  ],
};
