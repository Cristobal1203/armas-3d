// Orden de armado de la MP40, para el rompecabezas y la demostración del despiece.
// Sigue el desmontaje de limpieza del manual que publicó el Departamento de Guerra de EE. UU. en 1943. Lo que no separa se trata como un conjunto ya unido.
// p, via, t, x, d y aparte: como en las demás armas (ver `kimber/datos/montaje.js`).
export const MONTAJE = {
  fuentes: [['Manual de armas de infantería alemanas (1943): la M. P. 40', 'https://lonesentry.com/manuals/german-infantry-weapons/mp40-machine-pistol.html']],
  nota: 'Se separa en dos mitades: el cañón con el alojamiento del cargador, y el tubo con la empuñadura y la culata.',
  aparte: { piezas: ['cajon', 'bastidor', 'cuna', 'empunadura', 'tornillos', 'gatillo', 'nucleo', 'mira_trasera', 'culata', 'cantonera', 'cerrojo', 'muelle', 'selector'], lugar: [-8, 0, 0], camino: [[-3, 0, 0]] },
  pasos: [
    { t: 'Cañón y alojamiento', p: ['canon', 'brocal', 'boton', 'barra', 'mira_delantera', 'tuerca'], via: { '*': [[6, 0, 0]], brocal: [[0, -5, 0]], boton: [[0, 0, -4]], barra: [[0, -4, 0]], mira_delantera: [[0, 4, 0]] }, x: 'La mitad delantera viene unida. Aquí se colocan sus partes en cualquier orden.', d: 'El manual no la desmonta más; aquí se separa para verla.' },
    { t: 'Tubo y empuñadura', p: ['cajon', 'bastidor', 'cuna', 'empunadura', 'tornillos', 'gatillo', 'nucleo', 'mira_trasera'], via: { '*': [[0, -4, 0]], cajon: [[0, 4, 0]], mira_trasera: [[0, 4, 0]], tornillos: [[0, 0, 5]] }, x: 'La mitad trasera también viene unida.', d: 'El manual deja unidos el tubo y la empuñadura; aquí se separan para verlos.' },
    { t: 'Culata', p: ['culata', 'cantonera'], via: [[-6, 0, 0]], x: 'Sus brazos van a los lados de la tapa trasera.', d: 'No se quita para limpiar; aquí se separa para verla.' },
    { t: 'Cerrojo y muelle', p: ['muelle', 'cerrojo', 'selector'], via: [[9, 0, 0]], x: 'Entran juntos por delante del tubo, primero el muelle con su funda.', d: 'Se tira de la palanca y salen por delante: primero el cerrojo y luego el muelle.' },
    { t: 'Unir las dos mitades', une: true, x: 'Las dos mitades se encajan y se giran una sobre otra hasta que el pasador de bloqueo salta a su sitio.', d: 'Con el arma descargada y sin montar, se suelta el pasador de delante, se aprieta el gatillo y se gira el tubo hasta que las mitades se separan.' },
    { t: 'Cargador', p: ['base', 'cargador'], via: 'cargador', x: 'Al final, el cargador sube por su alojamiento hasta que hace clic.', d: 'Siempre lo primero: fuera el cargador, y comprobar a la vista que no queda ningún cartucho.' },
  ],
};
