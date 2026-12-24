// Orden de armado de la Desert Eagle, para el rompecabezas y la demostración del despiece.
// Sigue el desmontaje de limpieza que enseña el fabricante. Lo que no se separa para limpiar se trata como un conjunto ya unido.
// p, via, t, x, d: como en las demás armas (ver `kimber/datos/montaje.js`).
export const MONTAJE = {
  fuentes: [['Vídeo de Magnum Research: desmontaje de limpieza', 'https://www.youtube.com/watch?v=3EtCTyDh5pU'], ['Vista de piezas del fabricante', 'https://shopkahrfirearmsgroup.com/desert-eagle-exploded-view/']],
  nota: 'A diferencia de otras pistolas, primero sale el cañón, hacia arriba, y después la corredera, hacia delante.',
  aparte: { piezas: ['corredera', 'cerrojo', 'selector', 'mira_trasera', 'muelle'], lugar: [4, 7.5, 0], camino: [[17, 7.5, 0], [17, 0, 0]] },
  pasos: [
    { t: 'Armazón', p: ['armazon'], via: [[0, 5, 0]], x: 'La base de todo: carriles, empuñadura y guardamonte en un solo bloque.', d: 'Queda solo la base.' },
    { t: 'Empuñadura y mandos', p: ['cachas', 'pasadores', 'gatillo', 'reten', 'boton', 'martillo', 'nucleo'], via: { '*': [[0, 4, 0]], cachas: [[0, 0, 5]], pasadores: [[0, 0, 5]], reten: [[0, 0, -5]], boton: [[0, 0, -4]], martillo: [[-3, 2, 0]] }, x: 'Vienen montados de fábrica. Aquí se colocan en cualquier orden.', d: 'Para limpiar no se desmontan; aquí se separan para verlos.' },
    { t: 'Corredera', p: ['corredera', 'mira_trasera', 'selector'], via: { '*': [[0, 4, 0]] }, x: 'Se prepara aparte, con el alza y el seguro ya puestos.', d: 'El alza y el seguro no se quitan para limpiar; aquí se separan para verlos.' },
    { t: 'Cerrojo', p: ['cerrojo'], via: [[8, 0, 0]], x: 'Entra por delante de la corredera.', d: 'Sale hacia delante.' },
    { t: 'Muelles', p: ['muelle'], via: [[0, -4, 0]], x: 'Los dos van tumbados entre los brazos de la corredera, con sus guías.', d: 'Salen juntos, con sus guías.' },
    { t: 'Corredera sobre el armazón', une: true, x: 'Entra desde delante por los carriles, con los muelles debajo.', d: 'Sin el cañón, corre hacia delante hasta salir de los carriles.' },
    { t: 'Cañón', p: ['canon', 'mira_delantera'], via: { '*': [[0, 6, 0]] }, x: 'Baja sobre el armazón, entre la corredera y la boca.', d: 'Con el cierre girado, se desliza y sale hacia arriba.' },
    { t: 'Cierre del cañón', p: ['cierre'], via: [[0, 0, 5]], x: 'Se gira la palanca y el cañón queda sujeto.', d: 'Se aprieta el botón y se gira la palanca. En la real no se saca; aquí se separa para verla.' },
    { t: 'Cargador', p: ['base', 'cargador'], via: 'cargador', x: 'Al final, el cargador sube por la empuñadura hasta que hace clic.', d: 'Siempre lo primero: fuera el cargador, y comprobar a la vista que la recámara está vacía.' },
  ],
};
