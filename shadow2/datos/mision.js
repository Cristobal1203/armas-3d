// Misión de la Shadow 2 Carry: un ejercicio de tiro deportivo entre las lomas de los Cárpatos Blancos.
export const MISION = {
  nombre: 'Ejercicio en los Cárpatos Blancos', lema: 'Tiro deportivo en Moravia: puntería en papel y ritmo en el acero.', tiempo: 75, tope: [1480, 360, 620], ambiente: 'viento',
  principal: { metas: [
    { texto: 'Suma 60 puntos en la diana', cuenta: 'puntos', pide: 60, blancos: [{ forma: 'hoja', r: 42, p: [860, 160, 0], pie: 'poste' }] },
    { texto: 'Tumba las seis placas del bastidor', blancos: Array.from({ length: 6 }, (_, i) => ({ forma: 'placa', arte: i % 4, r: 15, p: [1040, 62, (i < 3 ? -290 : 130) + i % 3 * 72], pie: 'poste' })) },
  ] },
  secundarios: [
    { id: 'colores', texto: 'Blanco, rojo y azul, en ese orden', bono: 100, orden: true, blancos: [['#f4f6f8', -110], ['#d7141a', 0], ['#11457e', 110]].map(([tono, z]) => ({ forma: 'octogono', tono, r: 19, p: [1260, 262, z], pie: 'cadena', largo: 60, al: 'oscila' })) },
    { id: 'doble', texto: 'Los cuatro platos en 4 segundos', bono: 110, ventana: 4, blancos: [-400, -340, 340, 400].map((z) => ({ forma: 'disco', tono: '#e8b21c', r: 17, p: [1180, 90, z], pie: 'poste' })) },
    { id: 'pasa', texto: 'Tres aciertos al blanco que cruza', bono: 80, repite: true, pide: 3, blancos: [{ forma: 'escudo', tono: '#11457e', r: 18, vale: 5, p: [1400, 52, 0], al: 'queda', pie: 'poste', mueve: { s: 6.5, z: [-210, 210] } }] },
  ],
};
