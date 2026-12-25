// Misión de la Glock 17 Gen5: las trece estrellas de la bandera, encendidas una a una.
export const MISION = {
  nombre: 'Trece estrellas', lema: 'Apaga el aro de trece estrellas que rodea la diana.', tiempo: 90, tope: [1430, 350, 430], ambiente: 'sala',
  principal: { metas: [
    { texto: 'Suma 40 puntos en la diana', cuenta: 'puntos', pide: 40, blancos: [{ forma: 'hoja', r: 42, p: [900, 160, 0], pie: null }] },
    { texto: 'Apaga las trece estrellas', blancos: Array.from({ length: 13 }, (_, i) => { const a = Math.PI / 2 - (i * 2 * Math.PI) / 13; return { forma: 'estrella', tono: '#f4f2ec', r: 13, p: [905, 160 + Math.sin(a) * 92, Math.cos(a) * 92], al: 'gira', luce: true }; }) },
  ] },
  secundarios: [
    { id: 'carriles', texto: 'Alcanza los dos carros que cruzan', bono: 80, blancos: [[1150, 285, 7, 0], [1300, 120, 5, 2]].map(([x, y, s, fase]) => ({ forma: 'placa', arte: 1, r: 18, p: [x, y, 0], mueve: { s, fase, z: [-300, 300] }, pie: null })) },
    { id: 'esquinas', texto: 'Tumba las cuatro esquinas en 6 segundos', bono: 100, ventana: 6, blancos: [[-270, 250], [270, 250], [270, 80], [-270, 80]].map(([z, y]) => ({ forma: 'octogono', tono: '#c8102e', r: 16, p: [840, y, z] })) },
    { id: 'pleno', texto: 'Clava tres dieces en la diana pequeña', bono: 90, cuenta: 'dieces', pide: 3, blancos: [{ forma: 'hoja', r: 24, p: [1050, 235, 210] }] },
  ],
};
