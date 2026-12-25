// Misión de la Staccato HD: la estrella de Texas, un blanco giratorio clásico de las tiradas de acero.
const estrella = Array.from({ length: 5 }, (_, i) => ({ forma: 'disco', r: 15, vale: 10, p: [900, 190, 250], rueda: { R: 74, s: 11, fase: Math.PI / 2 + (i * 2 * Math.PI) / 5 } }));
export const MISION = {
  nombre: 'La estrella solitaria', lema: 'Marca la diana del rancho y tumba las placas; la estrella giratoria es el premio.', tiempo: 90, tope: [1500, 420, 560], ambiente: 'viento', giro: [0.36, 0.17],
  principal: { metas: [
    { texto: 'Suma 50 puntos en la diana', cuenta: 'puntos', pide: 50, blancos: [{ forma: 'hoja', r: 46, p: [820, 160, 0], pie: 'marco' }] },
    { texto: 'Tumba las seis placas', blancos: [-190, -154, -118, -82, 82, 118].map((z, i) => ({ forma: 'placa', arte: i % 4, r: 14, p: [760, 128, z], pie: 'poste' })) },
  ] },
  secundarios: [
    { id: 'estrella', texto: 'Vacía la estrella de Texas', bono: 100, blancos: estrella },
    { id: 'popper', texto: 'Tumba los dos poppers sin fallar', bono: 60, seguidos: true, blancos: [-300, -256].map((z) => ({ forma: 'escudo', r: 26, p: [980, 110, z], pie: 'poste' })) },
    { id: 'gong', texto: 'Haz sonar el gong tres veces', bono: 50, pide: 3, blancos: [{ forma: 'octogono', r: 22, vale: 5, p: [1350, 235, -90], pie: 'cadena', largo: 110, al: 'oscila' }], repite: true },
  ],
};
