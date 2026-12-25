// Misión de la Kimber 2K11: tiro de precisión, sin prisa y sin fallos.
export const MISION = {
  nombre: 'Pulso de campeonato', lema: 'Aquí cuentan los dieces. Respira, apunta y no malgastes un tiro.', tiempo: 120, tope: [1476, 480, 420], ambiente: 'viento',
  principal: { metas: [
    { texto: 'Clava seis dieces en la diana', cuenta: 'dieces', pide: 6, blancos: [{ forma: 'hoja', r: 38, p: [960, 160, 0], pie: 'marco' }] },
    { texto: 'Toca las cuatro copas del muro', blancos: [-300, -180, 180, 300].map((z, i) => ({ forma: 'placa', arte: i % 4, r: 15, p: [1470, 255, z] })) },
  ] },
  secundarios: [
    { id: 'match', texto: 'Tres dieces seguidos en la diana de match', bono: 130, seguidos: true, cuenta: 'dieces', pide: 3, blancos: [{ forma: 'hoja', r: 23, p: [1100, 130, 190], pie: 'poste' }] },
    { id: 'bolos', texto: 'Tumba los cinco bolos sin fallar', bono: 100, seguidos: true, blancos: [-220, -200, -180, -160, -140].map((z, i) => ({ forma: 'escudo', tono: '#9c7a50', r: 11 + (i % 2), p: [820, 72, z], pie: 'poste' })) },
    { id: 'hoja', texto: 'Alcanza la hoja que cae', bono: 80, blancos: [{ forma: 'rombo', tono: '#d08a44', r: 14, p: [1200, 250, 260], al: 'gira', mueve: { s: 7, z: [-280, 280], y: [360, 170] } }] },
  ],
};
