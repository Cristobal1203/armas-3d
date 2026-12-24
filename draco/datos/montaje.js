// Orden de armado del Draco, para el rompecabezas y la demostración del despiece.
// Sigue el desmontaje de limpieza del manual del AK-47, su modelo de origen. Lo que el manual no separa se trata como un conjunto ya unido.
// p, via, t, x, d y aparte: como en las demás armas (ver `kimber/datos/montaje.js`).
export const MONTAJE = {
  fuentes: [['Manual del Ejército de EE. UU. sobre el AK-47', 'https://archive.org/details/ak-47_us_army_operators_manual']],
  nota: 'No hay manual propio citado: comparte el desmontaje de limpieza con el AK-47.',
  aparte: { piezas: ['guardamanos_sup', 'tubo'], lugar: [0, 6, 0], camino: [[0, 2.4, 0]] },
  pasos: [
    { t: 'Cajón y cañón', p: ['cajon', 'canon', 'bloque', 'mira_trasera', 'mira_delantera', 'collar', 'bocacha', 'trasera'], via: { '*': [[0, 5, 0]], cajon: [[0, 5, 0]], canon: [[12, 0, 0]], mira_delantera: [[8, 0, 0]], collar: [[8, 0, 0]], bocacha: [[8, 0, 0]], trasera: [[-6, 0, 0]] }, x: 'Forman un solo conjunto de fábrica. Aquí se compone por partes.', d: 'Queda el conjunto base, que no se separa para limpiar.' },
    { t: 'Guardamanos y empuñadura', p: ['empunadura', 'guardamanos_inf'], via: { '*': [[0, -5, 0]] }, x: 'Vienen sujetos. Aquí se colocan en cualquier orden.', d: 'El manual los deja puestos; aquí se separan para verlos.' },
    { t: 'Mandos', p: ['gatillo', 'guardamonte', 'boton', 'selector', 'remaches', 'nucleo'], via: { '*': [[0, -4, 0]], selector: [[0, 0, 5]], remaches: [[0, 0, 5]], nucleo: [[0, 5, 0]] }, x: 'Vienen montados: no se tocan en la limpieza.', d: 'El manual los deja puestos; aquí se separan para verlos.' },
    { t: 'Tubo de gases con su tapa', p: ['tubo', 'guardamanos_sup'], via: { '*': [[0, 4, 0]] }, x: 'Se preparan juntos, aparte.', d: 'El tubo y su madera ya están fuera; aquí se separan.' },
    { t: 'Colocar el tubo de gases', une: true, x: 'Primero encaja delante, en el bloque de gases; luego baja por detrás y se cierra la palanca de la mira.', d: 'Se levanta la palanca a la derecha de la mira y el tubo sale hacia arriba.' },
    { t: 'Cerrojo y émbolo', p: ['cerrojo'], via: [[-7, 5, 0], [-7, 0, 0]], x: 'El émbolo entra primero en el tubo; después baja la parte trasera y avanza.', d: 'Se lleva atrás del todo, se levanta y sale.' },
    { t: 'Muelle con su guía', p: ['muelle', 'tope'], via: { '*': [[-9, 3, 0], [-9, 0, 0]] }, x: 'Entra en el hueco del cerrojo y se encaja en la trasera del cajón.', d: 'Se empuja hacia delante para soltarlo de su ranura y sale hacia atrás. Está comprimido.' },
    { t: 'Tapa', p: ['tapa'], via: [[-1.5, 5, 0], [-1.5, 0.8, 0]], x: 'Encaja delante y se baja por detrás hasta que asoma el botón.', d: 'Se hunde el botón trasero y la tapa se levanta.' },
    { t: 'Cargador', p: ['base', 'cargador'], via: 'cargador', x: 'Al final, el cargador engancha por delante y gira hacia atrás hasta que hace clic.', d: 'Siempre lo primero: fuera el cargador, y comprobar a la vista que la recámara está vacía.' },
  ],
};
