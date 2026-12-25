// Misión del Draco: el dragón de las ruinas, con sus escamas, sus huevos y su vuelo.
export const MISION = {
  nombre: 'El dragón de las ruinas', lema: 'Tres arcos, un tesoro y algo que da vueltas sobre el muro.', tiempo: 80, tope: [1440, 640, 560], cielo: true, ambiente: 'viento',
  principal: { metas: [
    { texto: 'Suma 60 puntos en el ojo del dragón', cuenta: 'puntos', pide: 60, blancos: [{ forma: 'hoja', r: 42, p: [820, 160, 0], pie: 'poste' }] },
    { texto: 'Arranca las seis escamas de los arcos', blancos: [[-340, 110], [-260, 110], [-50, 90], [50, 90], [260, 110], [340, 110]].map(([z, y], i) => ({ forma: 'placa', arte: i % 4, r: 20, p: [1390, y, z], pie: 'poste' })) },
  ] },
  secundarios: [
    { id: 'huevos', texto: 'Rompe los tres huevos sin fallar', bono: 100, seguidos: true, blancos: [[-0.0, '#002b7f'], [1, '#fcd116'], [2, '#ce1126']].map(([i, tono]) => ({ forma: 'disco', tono, r: 14, p: [900, 70, -200 + i * 40], pie: 'poste', al: 'rompe' })) },
    { id: 'vuelo', texto: 'Alcanza al dragón en vuelo', bono: 110, blancos: [0, 1, 2].map((i) => ({ forma: 'rombo', tono: '#ce1126', r: 18 - i * 3, p: [1330, 330, 0], al: 'gira', mueve: { s: 8, fase: i * 0.35, z: [-330, 330], y: [325, 385] } })) },
    { id: 'llamas', texto: 'Apaga los cuatro braseros en 5 segundos', bono: 120, ventana: 5, blancos: [[560, -235], [560, 235], [1040, -260], [1040, 260]].map(([x, z]) => ({ forma: 'escudo', tono: '#ffa040', r: 15, p: [x - 90, x > 700 ? 85 : 62, z * (x - 90) / x], pie: 'poste', luce: true })) },
  ],
};
