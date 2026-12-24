// Orden de armado de la Walther PPK, para el rompecabezas y la demostración del despiece.
// Sigue el desmontaje de limpieza del manual de usuario. Lo que el manual no separa se trata como un conjunto ya unido.
// p, via, t, x, d y aparte: como en las demás armas (ver `kimber/datos/montaje.js`).
export const MONTAJE = {
  fuentes: [['Manual de usuario de Walther para la PPK y la PPK/S', 'https://archive.org/download/gunmanual_Walther_Ppk_Ppks/Walther%20Ppk%20Ppks.pdf']],
  nota: 'El cañón no se quita: va fijo al armazón, y el muelle lo rodea.',
  aparte: { piezas: ['corredera', 'mira_trasera', 'mira_delantera', 'selector'], lugar: [2, 5.4, 0], camino: [[9, 5.4, 0], [9, 1.4, 0]] },
  pasos: [
    { t: 'Armazón y cañón', p: ['armazon', 'canon'], via: { armazon: [[0, 4, 0]], canon: [[9, 0, 0]] }, x: 'Forman un solo bloque: el cañón viene fijo de fábrica.', d: 'Queda solo la base. Aquí el cañón se separa para verlo; en la real no se saca.' },
    { t: 'Empuñadura y mandos', p: ['cachas', 'tornillo', 'gatillo', 'boton', 'martillo', 'pasadores', 'nucleo'], via: { '*': [[0, 4, 0]], cachas: [[-4, 0, 0]], tornillo: [[0, 0, 4]], boton: [[0, 0, -3]], pasadores: [[0, 0, 4]], martillo: [[-3, 1.5, 0]], gatillo: [[0, 0, 4]] }, x: 'Vienen montados de fábrica. Aquí se colocan en cualquier orden.', d: 'El manual no los desmonta para limpiar. Aquí se separan para verlos.' },
    { t: 'Corredera', p: ['corredera', 'mira_trasera', 'mira_delantera', 'selector'], via: { '*': [[0, 3, 0]], selector: [[0, 0, -4]] }, x: 'Se prepara aparte, con sus miras y el seguro.', d: 'Sus piezas no se quitan para limpiar; aquí se separan para verlas.' },
    { t: 'Muelle', p: ['muelle'], via: [[8, 0, 0]], x: 'Se pasa por el cañón desde la boca.', d: 'Sale del cañón hacia delante.' },
    { t: 'Corredera sobre el armazón', une: true, x: 'Entra por la boca del cañón, retrocede del todo, baja por detrás y vuelve adelante.', d: 'Atrás del todo, se levanta por detrás y sale despacio hacia delante.' },
    { t: 'Guardamonte', p: ['guardamonte'], via: [[0, -2.5, 0]], x: 'Vuelve a su sitio y hace de tope de la corredera.', d: 'Se tira de él hacia abajo y se apoya a un lado del armazón: así la corredera puede salir.' },
    { t: 'Cargador', p: ['base', 'cargador'], via: 'cargador', x: 'Al final, el cargador sube por la empuñadura hasta que hace clic.', d: 'Siempre lo primero: fuera el cargador, y comprobar a la vista que la recámara está vacía.' },
  ],
};
