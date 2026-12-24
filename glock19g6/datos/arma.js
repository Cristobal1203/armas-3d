// Glock 19 Gen6: piezas, cargadores, munición y modos. Sin selector y solo con cargadores de la marca, por encargo. Cifras publicadas por Glock y fuentes de referencia.
import { pieza, mag, piezasCurvo, subeCurvo, fondo, F } from '../../src/data/comun.js';
import { LOGO, INCL } from '../../glock18/datos/arma.js';
export { LOGO, INCL };
/** El mismo que en la 17 Gen6. */
export const ORIGEN = [5.66, -0.95];
const G = F('eu.glock.com'), WK = F('en.wikipedia.org/wiki/Glock'), FO = F('Fotos de referencia'), AC = 'Acero negro mate', PO = 'Polímero negro', E = 1;
const debajo = [{ t: '', x: -0.1, y: 0, w: 1.25, h: 1.05, s: 1, m: 'grabado', cara: 'abajo', giro: Math.PI / 2, svg: LOGO, vb: [0, 0, 104, 86] }];
const M = { cal: '9mm', R: 4000, e: 'glock', sesgo: 0.388, mat: 'polimero_negro', acabado: PO, claro: false, colorElevador: 'naranja', elevador: 'elevador_g', placa: 'placa_9mm', debajo, logo: LOGO }, MAS = { base: 'base_mas2', masDos: true, alto: 2.05, pie: -0.9 }, PL = { base: 'base_g6', labio: true, alto: 1.15 };
const elevador = { texto: 'Naranja, para ver de un vistazo que el cargador está vacío.', datos: [['Nombre en inglés', 'Follower'], ['Color', 'Naranja, desde la quinta generación']] };
const plana = { elevador, base: { texto: 'Base con el frente saliente, para tirar de ella si se atasca.', datos: [['Nombre en inglés', 'Floor plate'], ['Material', 'Polímero'], FO] } }, mas = { elevador, base: { nombre: 'Base +2', texto: 'Base alta e inclinada, con el frente saliente.', funcion: 'Cierra el cargador, deja sitio para dos cartuchos más y sirve para tirar de él.', datos: [['Nombre en inglés', '+2 floor plate'], ['Capacidad extra', '2 cartuchos'], G] } };
const cuerpo = { texto: 'Tubo de acero recubierto de polímero, con labios metálicos, muescas del retén y testigos en el dorso.', funcion: 'Aloja los cartuchos en dos columnas alternas. Por los agujeros del dorso se ve cuántos quedan.' }, dato = (n, o = []) => [['Capacidad', String(n)], ['Calibre', '9×19 mm'], ['Columnas', '2, alternas'], ...o];
export const CARGADORES = [
  mag({ ...M, ...PL, id: 'g19_15', nombre: 'De 15, de serie', cap: 15, testigos: 15, L: 10.15, cuerpo: 'g_cuerpo_15', piezas: { cuerpo, ...plana }, texto: 'El de serie de la Glock 19 Gen6, a ras de la empuñadura.', datos: dato(15, [G]) }),
  mag({ ...M, ...MAS, id: 'g19_15m', nombre: 'De 17 (15+2)', cap: 17, testigos: 15, L: 10.15, cuerpo: 'g_cuerpo_15', piezas: { cuerpo, ...mas }, texto: 'El cuerpo corto con la base +2 de la marca.', datos: dato(17, [WK]) }),
  mag({ ...M, ...PL, id: 'g19_17', nombre: 'De 17, de la 17', cap: 17, testigos: 17, L: 11.25, cuerpo: 'g_cuerpo_17', piezas: { cuerpo, ...plana }, texto: 'El de la Glock 17. En la 19 asoma un poco por debajo.', datos: dato(17, [WK]) }),
  mag({ ...M, ...MAS, id: 'g19_19', nombre: 'De 19 (17+2)', cap: 19, testigos: 17, L: 11.25, cuerpo: 'g_cuerpo_17', piezas: { cuerpo, ...mas }, texto: 'El de la Glock 17 con la base +2.', datos: dato(19, [WK]) }),
  mag({ ...M, ...PL, id: 'g19_24', nombre: 'De 24', cap: 24, testigos: 24, L: 14.8, cuerpo: 'g_cuerpo_24', piezas: { cuerpo, ...plana }, texto: 'Largo intermedio de la marca.', datos: dato(24, [WK]) }),
  mag({ ...M, ...PL, id: 'g19_31', nombre: 'De 31', cap: 31, testigos: 31, L: 18.3, cuerpo: 'g_cuerpo_31', piezas: { cuerpo, ...plana }, texto: 'El cuerpo largo con la base normal.', datos: dato(31, [WK]) }),
  mag({ ...M, ...MAS, id: 'g19_33', nombre: 'De 33 (31+2)', cap: 33, testigos: 31, L: 18.3, cuerpo: 'g_cuerpo_31', piezas: { cuerpo, ...mas }, texto: 'El más largo de la marca, con la base +2.', datos: dato(33, [WK]) }),
];
const PIEZAS = [
  pieza('armazon', 'Armazón con cola de castor', 'Exterior', PO, 'De sexta generación: cola de castor larga e integrada, palma abultada, textura RTF6 por los cuatro lados y apoyo para el pulgar.', 'Guía la corredera, aloja el cargador y sujeta los mandos. La cola de castor deja subir la mano y la aparta de la corredera.', [['Nombre en inglés', 'Frame, beavertail'], ['Textura', 'RTF6, también en el apoyo del pulgar'], ['Material', 'Polímero'], WK, G], [0, -2.6, 0]),
  pieza('corredera', 'Corredera', 'Exterior', AC, 'Estrías profundas e inclinadas delante y detrás, y preparada para visor. Arrástrala hacia atrás en exhibición.', 'Va y vuelve con cada disparo: expulsa la vaina y mete el siguiente cartucho.', [['Nombre en inglés', 'Slide'], ['Largo', '174 mm'], WK, FO], [0, 4.8, 0]),
  pieza('placa_optica', 'Tapa del visor', 'Exterior', AC, 'Placa con dos tornillos, delante de la mira trasera.', 'Cubre el hueco donde se atornilla un visor de punto rojo.', [['Nombre en inglés', 'Optic cover plate'], ['Sistema', 'Optic Ready System'], G, FO], [-1.2, 6.6, 0]),
  pieza('canon', 'Cañón', 'Interior simplificado', AC, 'Cañón de 102 mm con la boca rebajada.', 'Guía la bala y le da giro.', [['Nombre en inglés', 'Barrel'], ['Largo', '102 mm (4,02 pulgadas)'], G], [7, 2, 0], { sym: 'ejeX' }),
  pieza('muelle', 'Guía con muelle', 'Interior simplificado', 'Acero claro', 'Hélice decorativa bajo el cañón.', 'Devuelve la corredera a su posición delantera.', [['Nombre en inglés', 'Recoil spring']], [8, -0.4, 0], { sym: 'ejeX' }),
  pieza('nucleo', 'Núcleo visual', 'Interior simplificado', PO, 'Bloque abstracto que rellena el interior.', 'Relleno del juego: ocupa un lugar sin reproducir ningún mecanismo.', [['En el arma real', 'No existe como pieza']], [-4, 1.4, 0], { sym: ['y'] }),
  pieza('gatillo', 'Gatillo de cara plana', 'Controles', PO, 'Bloque de cara plana con un codo a media altura. Bajo él sale el seguro: una cuña de punta partida, con su cola asomando por detrás. Púlsalo en exhibición para disparar.', 'La cara plana coloca el dedo siempre en el mismo sitio. La cuña del centro es el seguro: se hunde hasta quedar a ras al poner el dedo y, si no se aprieta, el gatillo no avanza.', [['Nombre en inglés', 'Flat-faced trigger'], G], [1.8, -2.6, 4.2]),
  pieza('tapa', 'Placa trasera', 'Exterior', AC, 'De techo redondeado, con la cara en dos planos y los recortes de abajo.', 'Cierra la corredera por detrás.', [['Nombre en inglés', 'Slide cover plate'], FO], [-4.2, 1.2, 0]),
  pieza('extractor', 'Extractor', 'Exterior', AC, 'Lámina alargada junto a la ventana, en el lado derecho.', 'En el arma real sujeta la vaina por la base para sacarla de la recámara.', [['Nombre en inglés', 'Extractor']], [0, 1.4, 4.8]),
  pieza('reten', 'Retén a los dos lados', 'Controles', AC, 'Lengüeta estriada en cada lado, protegida por un reborde del armazón.', 'Mantiene atrás la corredera al vaciarse el cargador. Se puede soltar con cualquier mano.', [['Nombre en inglés', 'Ambidextrous slide stop'], FO], [-2.4, 0.4, -4.8]),
  pieza('palanca', 'Palanca de despiece', 'Controles', AC, 'Lengüeta dentada que asoma por los dos lados.', 'En el arma real permite separar la corredera. Aquí es decorativa.', [['Nombre en inglés', 'Slide lock'], FO], [3, 0.2, -4.8]),
  pieza('boton', 'Botón del cargador', 'Controles', PO, 'Pulsador grande e inclinado, con estrías.', 'Suelta el cargador.', [['Nombre en inglés', 'Magazine catch'], FO], [2.4, -4, -4.6]),
  pieza('pasadores', 'Pasadores', 'Exterior', AC, 'Dos ejes que atraviesan el armazón.', 'Mantienen las piezas interiores en su sitio.', [['Nombre en inglés', 'Pins'], ['A la vista', '2'], FO], [0, 0.4, 6]),
  pieza('mira_delantera', 'Mira delantera', 'Miras', AC, 'Rampa con un punto blanco.', 'Se alinea con la muesca trasera para apuntar.', [['Nombre en inglés', 'Front sight']], [2, 7.4, 0]),
  pieza('mira_trasera', 'Mira trasera', 'Miras', AC, 'Bloque ancho con la muesca perfilada en blanco.', 'El ojo centra en su muesca la mira delantera.', [['Nombre en inglés', 'Rear sight'], FO], [-2, 7.4, 0]),
  pieza('cargador', 'Cargador', 'Exterior', PO, 'Cuerpo de polímero sobre acero.', 'Guarda los cartuchos y los presenta de uno en uno.', [], [-2, -7, 0]),
  pieza('base', 'Base del cargador', 'Exterior', PO, 'Remate inferior.', 'Cierra el cargador por abajo.', [], [-2.8, -9.4, 0]),
];
const mueve = ['corredera', 'placa_optica', 'tapa', 'extractor', 'mira_delantera', 'mira_trasera'];
export const GLOCK19G6 = {
  id: 'glock19g6', titulo: 'Glock 19 Gen6', marca: 'Glock', lema: 'La compacta de la sexta generación: corredera y empuñadura más cortas, cola de castor y gatillo de cara plana.', modeloGLB: '/glock19g6/recursos/glock19g6.glb', E, incl: INCL, corre: 'corredera', dentro: 10.4, 
  piezas: PIEZAS, precolocadas: ['nucleo', 'pasadores', 'reten', 'palanca', 'boton', 'gatillo', 'extractor', 'mira_delantera', 'mira_trasera', 'muelle'],
  CARGADORES, piezasDe: piezasCurvo, fondo, primero: 'g19_15', bajo: -16.7, pulsa: { boton: [0, 0, 0.14, 0] }, pivote: [8.1, -4.5, 0], origenMag: ORIGEN, lejos: 1.24, sube: subeCurvo(E, -0.95, -4.5), paso: 7.2,
  calibres: { '9mm': '9×19 mm' },
  municion: { '9mm': [
    { id: 'fmj', nombre: '115 gr encamisada', tipo: 'fmj', golpe: 1, tono: 1, vol: 1, gr: 115, vel: 360, texto: 'La habitual para practicar.' },
    { id: 'nato', nombre: '124 gr NATO', tipo: 'fmj', golpe: 1.08, tono: 0.98, vol: 1.03, gr: 124, vel: 370, texto: 'La reglamentaria de muchos ejércitos.' },
    { id: 'hp', nombre: '147 gr punta hueca', tipo: 'hp', golpe: 0.92, tono: 0.94, vol: 0.92, gr: 147, vel: 300, texto: 'Pesada y lenta: no llega a la velocidad del sonido.' },
  ] },
  MODOS: { semi: { nombre: 'Semi' } }, modo: 'semi', TIRO: { semi: { tiros: 1, cadencia: 0.065, ciclo: 0.05, golpe: 2.55 } }, rpm: 0,
  moviles: mueve, tira: mueve, recorrido: 3.7, boca: [17.65, 0, 0], bocaLarga: [17.65, 0, 0], ventana: [9, 0.6, 1.1],
  equipo: [], hojas: {}, ejeSeguro: [7.92, -3.26], giroSeguro: 0.21, miras: { y: 1.4, delante: 16.6, ojo: -24 }, agarre: [2.8, -6.6, 0], planas: ['base', 'nucleo', 'placa_optica', 'mira_delantera', 'mira_trasera', 'tapa', 'extractor', 'reten', 'palanca', 'boton', 'gatillo', 'pasadores'],
};
