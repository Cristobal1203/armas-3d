// Misión de la Glock 18C: un panel de doce luces pensado para barrerlo en ráfaga.
export const MISION = {
  nombre: 'Barrido en ráfaga', lema: 'Pon el selector en automático y barre el panel de luces antes de que se rearme.', tiempo: 60, tope: [1640, 350, 325], ambiente: 'nave', giro: [0.3, 0.17],
  principal: { metas: [
    { texto: 'Suma 80 puntos en la chapa', cuenta: 'puntos', pide: 80, blancos: [{ forma: 'hoja', r: 44, p: [900, 160, 0], pie: 'marco' }] },
    { texto: 'Apaga las doce luces del panel', blancos: Array.from({ length: 12 }, (_, i) => ({ forma: 'cuadro', tono: '#c8102e', r: 15, p: [900, 85 + (i % 4) * 46, i < 4 ? -170 : i < 8 ? -125 : 128], al: 'gira', luce: true })) },
  ] },
  secundarios: [
    { id: 'columna', texto: 'Barre la columna de seis en 3 segundos', bono: 130, ventana: 3, blancos: Array.from({ length: 6 }, (_, i) => ({ forma: 'cuadro', tono: '#dcdddd', r: 14, p: [880, 60 + i * 40, 190] })) },
    { id: 'ventilador', texto: 'Para las cuatro aspas del ventilador', bono: 80, blancos: Array.from({ length: 4 }, (_, i) => ({ forma: 'rombo', tono: '#4c5157', r: 17, p: [1300, 160, -215], rueda: { R: 46, s: 3.2, fase: (i * Math.PI) / 2 } })) },
    { id: 'fondo', texto: 'Tumba las tres placas del final del túnel', bono: 70, blancos: [-60, 0, 60].map((z, i) => ({ forma: 'placa', arte: i, r: 18, p: [1460, 290, z] })) },
  ],
};
