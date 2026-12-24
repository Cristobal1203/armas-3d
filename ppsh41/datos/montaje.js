// Orden de armado de la PPSh-41, para el rompecabezas y la demostración del despiece.
// Sigue el desmontaje de limpieza: la mitad de arriba gira sobre la bisagra delantera y deja a la vista el cerrojo. Lo que no se separa se trata como un conjunto ya unido.
// p, via, t, x, d y aparte: como en las demás armas (ver `kimber/datos/montaje.js`).
export const MONTAJE = {
  fuentes: [['PPSh-41: cajón con bisagra para limpiarla', 'https://en.wikipedia.org/wiki/PPSh-41'], ['Lámina con todas las piezas (C&Rsenal)', 'https://www.candrsenal.com/']],
  nota: 'Se abre como un libro sobre la bisagra delantera. No encontramos su manual original en línea: el orden sale de láminas y fotos de despiece.',
  aparte: { piezas: ['camisa', 'canon', 'mira_delantera', 'mira_trasera', 'tapon', 'anilla'], lugar: [0, 7, 0], camino: [[0, 3, 0]] },
  pasos: [
    { t: 'Madera y caja inferior', p: ['cajon', 'culata', 'pasadores', 'escudo', 'cantonera', 'guardamonte', 'gatillo', 'selector', 'boton', 'nucleo'], via: { '*': [[0, -4, 0]], culata: [[-6, 0, 0]], cantonera: [[-4, 0, 0]], pasadores: [[0, 0, 5]], escudo: [[0, 0, -4]] }, x: 'La mitad de abajo viene unida. Aquí se colocan sus partes en cualquier orden.', d: 'No hace falta separarla para limpiar; aquí se separa para verla.' },
    { t: 'Camisa y cañón', p: ['canon', 'camisa', 'mira_delantera', 'mira_trasera', 'tapon', 'anilla'], via: { '*': [[0, 4, 0]], canon: [[8, 0, 0]], anilla: [[0, -4, 0]], tapon: [[-4, 0, 0]] }, x: 'La mitad de arriba también viene unida.', d: 'El cañón y las miras se quedan en su sitio al limpiar; aquí se separan para verlos.' },
    { t: 'Cerrojo, muelle y amortiguador', p: ['tope', 'muelle', 'cerrojo', 'manija'], via: [[0, 5, 0]], x: 'El amortiguador va al fondo; delante, el muelle con su guía, y luego el cerrojo.', d: 'Con el arma abierta, el cerrojo sale hacia arriba con su muelle y su amortiguador.' },
    { t: 'Cerrar el arma', une: true, x: 'La mitad de arriba baja girando sobre la bisagra hasta que el pestillo trasero la sujeta.', d: 'Con el arma descargada y sin montar, se suelta el pestillo de la tapa trasera y la mitad de arriba gira hacia delante.' },
    { t: 'Cargador', p: ['base', 'cargador'], via: 'cargador', x: 'Al final, el cargador sube por su hueco hasta que hace clic.', d: 'Siempre lo primero: fuera el cargador, y comprobar a la vista que no queda ningún cartucho.' },
  ],
};
