// Orden de armado de la Colt 1911, para el rompecabezas y la demostración del despiece.
// Sigue el desmontaje de limpieza del manual de usuario de Colt. Lo que el manual no separa se trata como un conjunto ya unido.
// p, via, t, x, d y aparte: como en las demás armas (ver `kimber/datos/montaje.js`).
export const MONTAJE = {
  fuentes: [['Manual de usuario de Colt para la M1911', 'https://archive.org/download/MManuals/WwiColtReproductionPistolModelM1911_text.pdf']],
  nota: 'A diferencia de la Kimber 2K11, lleva casquillo en la boca: es lo que retiene el tapón del muelle.',
  aparte: { piezas: ['corredera', 'mira_trasera', 'mira_delantera', 'canon', 'casquillo', 'muelle'], lugar: [3, 6.5, 0], camino: [[15, 6.5, 0], [15, 0, 0]] },
  pasos: [
    { t: 'Armazón', p: ['armazon'], via: [[0, 5, 0]], x: 'La base de todo: carriles, empuñadura y guardamonte en un solo bloque.', d: 'Queda solo la base.' },
    { t: 'Empuñadura y mandos', p: ['dorso', 'cola', 'cachas', 'tornillos', 'gatillo', 'selector', 'boton', 'martillo', 'pasadores', 'nucleo'], via: { '*': [[0, 4, 0]], dorso: [[-4, 0, 0]], cola: [[-4, 0, 0]], cachas: [[0, 0, 5]], tornillos: [[0, 0, 5]], boton: [[0, 0, -4]], pasadores: [[0, 0, 5]], martillo: [[-3, 2, 0]], selector: [[0, 0, -4]] }, x: 'Vienen montados de fábrica. Aquí se colocan en cualquier orden.', d: 'El manual pide no desmontar más allá de la limpieza; aquí se separan para verlos.' },
    { t: 'Corredera', p: ['corredera', 'mira_trasera', 'mira_delantera'], via: { '*': [[0, 4, 0]] }, x: 'Se prepara aparte, boca abajo en la real.', d: 'Sus miras no se quitan para limpiar; aquí se separan para verlas.' },
    { t: 'Cañón', p: ['canon'], via: [[13, 0, 0]], x: 'Entra por la boca de la corredera.', d: 'Sale por la boca, hacia delante.' },
    { t: 'Casquillo', p: ['casquillo'], via: [[6, 0, 0]], x: 'Se pasa por la boca del cañón hasta quedar a ras de la corredera y se gira.', d: 'Se gira hacia el otro lado y sale con el cañón hacia delante.' },
    { t: 'Guía y muelle', p: ['muelle'], via: [[-7, -3, 0], [-7, 0, 0]], x: 'Entran por detrás de la corredera, con la guía apoyada bajo el cañón.', d: 'Se levantan y salen por detrás de la corredera.' },
    { t: 'Corredera sobre el armazón', une: true, x: 'La corredera se desliza por los carriles del armazón, desde delante.', d: 'Sin el retén, la corredera sale hacia delante por los carriles.' },
    { t: 'Retén de la corredera', p: ['reten'], via: [[0, 0, -5]], x: 'Con la muesca de la corredera alineada, su eje cruza el armazón y la unión del cañón.', d: 'Con la muesca alineada, se empuja su eje desde la derecha y sale por la izquierda.' },
    { t: 'Tapón del muelle', p: ['tapon'], via: [[6, 0, 0]], x: 'Se empuja contra el muelle y se gira el casquillo, que lo deja sujeto.', d: 'Se aprieta con cuidado, porque el muelle tiene fuerza, y se gira el casquillo un cuarto de vuelta para soltarlo.' },
    { t: 'Cargador', p: ['base', 'cargador'], via: 'cargador', x: 'Al final, el cargador sube por la empuñadura hasta que hace clic.', d: 'Siempre lo primero: fuera el cargador, y comprobar a la vista que la recámara está vacía.' },
  ],
};
