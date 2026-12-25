// Misión de la Glock 22: el examen de la academia, con blancos que giran y se esconden.
export const MISION = {
  nombre: 'Examen de academia', lema: 'Los blancos azules se giran y desaparecen. Elige bien el momento.', tiempo: 75, tope: [1380, 360, 455], ambiente: 'sala',
  principal: { metas: [
    { texto: 'Suma 70 puntos en la placa', cuenta: 'puntos', pide: 70, blancos: [{ forma: 'hoja', r: 42, p: [830, 160, 0], pie: null }] },
    { texto: 'Acierta a los seis blancos giratorios', blancos: Array.from({ length: 6 }, (_, i) => ({ forma: 'escudo', tono: '#2c62a3', r: 23, p: [1130, 190, -300 + i * 120], al: 'gira', asoma: { on: 2.6, off: 1.6, fase: i * 1.3 } })) },
  ] },
  secundarios: [
    { id: 'numeros', texto: 'Tumba las calles 1, 2, 3 y 4 en orden', bono: 90, orden: true, blancos: [-270, -190, 190, 270].map((z, i) => ({ forma: 'placa', arte: i % 2, r: 17, p: [820, 90, z], pie: 'poste' })) },
    { id: 'notable', texto: 'Cinco dieces en la placa pequeña', bono: 110, cuenta: 'dieces', pide: 5, blancos: [{ forma: 'hoja', r: 26, p: [980, 255, 235] }] },
    { id: 'sirena', texto: 'Apaga las dos sirenas en 4 segundos', bono: 70, ventana: 4, blancos: [-310, 310].map((z) => ({ forma: 'disco', tono: '#c8102e', r: 14, p: [1000, 310, z], al: 'gira', luce: true })) },
  ],
};
