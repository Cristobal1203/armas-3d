// Glock 17 Gen5: piezas, cargadores, munición y modos. Cifras publicadas por Glock y fuentes de referencia.
import { pieza, mag, piezasCurvo, subeCurvo, fondo, F } from '../../src/data/comun.js';
import { LOGO, INCL, ORIGEN, tamboresGlock } from '../../glock18/datos/arma.js';
import { MODOS } from '../../19x/datos/piezas.js';
export { LOGO, INCL, ORIGEN };
const G = F('eu.glock.com'), WK = F('en.wikipedia.org/wiki/Glock'), FO = F('Fotos de referencia'), AC = 'Acero negro mate', PO = 'Polímero negro', E = 1;
const debajo = [{ t: '', x: -0.1, y: 0, w: 1.25, h: 1.05, s: 1, m: 'grabado', cara: 'abajo', giro: Math.PI / 2, svg: LOGO, vb: [0, 0, 104, 86] }];
const M = { cal: '9mm', R: 4000, e: 'glock', sesgo: 0.388, mat: 'polimero_negro', acabado: PO, claro: false, colorElevador: 'naranja', elevador: 'elevador_g', placa: 'placa_9mm', debajo, logo: LOGO }, MAS = { base: 'base_mas2', masDos: true, alto: 2.05, pie: -0.9 }, PL = { base: 'base_g5', labio: true, alto: 1.15 };
const elevador = { texto: 'Naranja, para ver de un vistazo que el cargador está vacío.', datos: [['Nombre en inglés', 'Follower'], ['Color', 'Naranja, desde la quinta generación']] };
const plana = { elevador, base: { texto: 'Base con el frente saliente, para tirar de ella si se atasca.', datos: [['Nombre en inglés', 'Floor plate'], ['Material', 'Polímero'], FO] } }, mas = { elevador, base: { nombre: 'Base +2', texto: 'Base alta e inclinada, con el frente saliente.', funcion: 'Cierra el cargador, deja sitio para dos cartuchos más y sirve para tirar de él.', datos: [['Nombre en inglés', '+2 floor plate'], ['Capacidad extra', '2 cartuchos'], G] } };
const cuerpo = { texto: 'Tubo de acero recubierto de polímero, con labios metálicos, muescas del retén y testigos en el dorso.', funcion: 'Aloja los cartuchos en dos columnas alternas. Por los agujeros del dorso se ve cuántos quedan.' }, dato = (n, o = []) => [['Capacidad', String(n)], ['Calibre', '9×19 mm'], ['Columnas', '2, alternas'], ...o];
export const CARGADORES = [
  mag({ ...M, ...PL, id: 'g5_17', nombre: 'De 17', cap: 17, testigos: 17, L: 11.25, cuerpo: 'g_cuerpo_17', piezas: { cuerpo, ...plana }, texto: 'El de serie de la Glock 17 Gen5, con elevador naranja y base de frente saliente. Es el de tus fotos.', datos: dato(17, [G]) }),
  mag({ ...M, ...MAS, id: 'g5_19', nombre: 'De 19 (17+2)', cap: 19, testigos: 17, L: 11.25, cuerpo: 'g_cuerpo_17', piezas: { cuerpo, ...mas }, texto: 'El cuerpo de serie con la base +2.', datos: dato(19, [G]) }),
  mag({ ...M, ...PL, id: 'g5_24', nombre: 'De 24', cap: 24, testigos: 24, L: 14.8, cuerpo: 'g_cuerpo_24', piezas: { cuerpo, ...plana }, texto: 'Largo intermedio de la marca.', datos: dato(24, [G]) }),
  mag({ ...M, ...PL, id: 'g5_31', nombre: 'De 31', cap: 31, testigos: 31, L: 18.3, cuerpo: 'g_cuerpo_31', piezas: { cuerpo, ...plana }, texto: 'El cuerpo largo con la base normal.', datos: dato(31, [WK]) }),
  mag({ ...M, ...MAS, id: 'g5_33', nombre: 'De 33 (31+2)', cap: 33, testigos: 31, L: 18.3, cuerpo: 'g_cuerpo_31', piezas: { cuerpo, ...mas }, texto: 'El más largo de la marca, con la base +2.', datos: dato(33, [G]) }),
  ...tamboresGlock(M, 'g5'),
];
const PIEZAS = [
  pieza('armazon', 'Armazón', 'Exterior', PO, 'De quinta generación: frente recto, sin surcos para los dedos, textura RTF4 de cuadritos, apoyo del pulgar y boca del cargador ensanchada.', 'Guía la corredera, aloja el cargador y sujeta los mandos.', [['Nombre en inglés', 'Frame'], ['Textura', 'RTF4'], ['Cambio respecto a la Gen4', 'Sin surcos para los dedos'], ['Material', 'Polímero'], G], [0, -2.6, 0]),
  pieza('corredera', 'Corredera', 'Exterior', AC, 'Estrías verticales delante y detrás, morro biselado y preparada para visor. Arrástrala hacia atrás en exhibición.', 'Va y vuelve con cada disparo: expulsa la vaina y mete el siguiente cartucho.', [['Nombre en inglés', 'Slide'], ['Largo', '186 mm'], ['Acabado', 'nDLC'], G, FO], [0, 4.8, 0]),
  pieza('placa_optica', 'Tapa del visor', 'Exterior', AC, 'Placa con dos tornillos, delante de la mira trasera.', 'Cubre el hueco donde se atornilla un visor de punto rojo.', [['Nombre en inglés', 'Optic cover plate'], ['Sistema', 'MOS (Modular Optic System)'], G, FO], [-1.2, 6.6, 0]),
  pieza('canon', 'Cañón', 'Interior simplificado', AC, 'Cañón de 114 mm con la boca rebajada.', 'Guía la bala y le da giro.', [['Nombre en inglés', 'Glock Marksman Barrel'], ['Largo', '114 mm'], G], [7, 2, 0], { sym: 'ejeX' }),
  pieza('muelle', 'Guía con muelle', 'Interior simplificado', 'Acero claro', 'Hélice decorativa bajo el cañón, con el tope negro que asoma por delante.', 'Devuelve la corredera a su posición delantera.', [['Nombre en inglés', 'Recoil spring assembly']], [8, -0.4, 0], { sym: 'ejeX' }),
  pieza('nucleo', 'Núcleo visual', 'Interior simplificado', PO, 'Bloque abstracto que rellena el interior.', 'Relleno del juego: ocupa un lugar sin reproducir ningún mecanismo.', [['En el arma real', 'No existe como pieza']], [-4, 1.4, 0], { sym: ['y'] }),
  pieza('gatillo', 'Gatillo', 'Controles', PO, 'Curvo, con la lengüeta del seguro en el centro. Púlsalo en exhibición para disparar.', 'La lengüeta impide que avance si no se aprieta por el centro.', [['Nombre en inglés', 'Trigger, Safe Action'], G], [1.8, -2.6, 4.2]),
  pieza('tapa', 'Placa trasera', 'Exterior', AC, 'De techo redondeado, con la cara en dos planos y los recortes de abajo. Se ve al quitar el selector.', 'Cierra la corredera por detrás.', [['Nombre en inglés', 'Slide cover plate'], FO], [-4.2, 1.2, 0]),
  pieza('selector', 'Selector de modo', 'Accesorios', AC, 'Bloque negro tras la corredera, con «GLOCK» en blanco. Su botón asoma a la izquierda en automático y a la derecha en ráfaga de 3. Es macizo, solo visual.', 'Elige cómo dispara el juego. Si lo quitas, dispara un tiro por pulsación.', [['Tipo', 'Accesorio del juego, solo con el aspecto exterior'], ['La 17 real', 'Es semiautomática y no lleva selector'], ['Interior', 'Macizo, sin mecanismo']], [-7.4, 5.2, 0]),
  pieza('extractor', 'Extractor', 'Exterior', AC, 'Lámina alargada junto a la ventana, en el lado derecho.', 'En el arma real sujeta la vaina por la base para sacarla de la recámara.', [['Nombre en inglés', 'Extractor']], [0, 1.4, 4.8]),
  pieza('reten', 'Retén a los dos lados', 'Controles', AC, 'Lengüeta estriada en cada lado del armazón.', 'Mantiene atrás la corredera al vaciarse el cargador. Se puede soltar con cualquier mano.', [['Nombre en inglés', 'Ambidextrous slide stop'], G], [-2.4, 0.4, -4.8]),
  pieza('palanca', 'Palanca de despiece', 'Controles', AC, 'Lengüeta dentada que asoma por los dos lados.', 'En el arma real permite separar la corredera. Aquí es decorativa.', [['Nombre en inglés', 'Slide lock'], FO], [3, 0.2, -4.8]),
  pieza('boton', 'Botón del cargador', 'Controles', PO, 'Pulsador grande e inclinado, con estrías.', 'Suelta el cargador.', [['Nombre en inglés', 'Magazine catch, reversible'], G], [2.4, -4, -4.6]),
  pieza('pasadores', 'Pasadores', 'Exterior', AC, 'Dos ejes que atraviesan el armazón.', 'Mantienen las piezas interiores en su sitio.', [['Nombre en inglés', 'Pins'], ['A la vista', '2'], FO], [0, 0.4, 6]),
  pieza('mira_delantera', 'Mira delantera', 'Miras', AC, 'Rampa con un punto blanco.', 'Se alinea con la muesca trasera para apuntar.', [['Nombre en inglés', 'Front sight']], [2, 7.4, 0]),
  pieza('mira_trasera', 'Mira trasera', 'Miras', AC, 'Bloque ancho con la muesca perfilada en blanco.', 'El ojo centra en su muesca la mira delantera.', [['Nombre en inglés', 'Rear sight'], FO], [-2, 7.4, 0]),
  pieza('cargador', 'Cargador', 'Exterior', PO, 'Cuerpo de polímero sobre acero.', 'Guarda los cartuchos y los presenta de uno en uno.', [], [-2, -7, 0]),
  pieza('base', 'Base del cargador', 'Exterior', PO, 'Remate inferior.', 'Cierra el cargador por abajo.', [], [-2.8, -9.4, 0]),
];
const mueve = ['corredera', 'placa_optica', 'tapa', 'selector', 'extractor', 'mira_delantera', 'mira_trasera'];
export const GLOCK17G5 = {
  id: 'glock17g5', titulo: 'Glock 17 Gen5', marca: 'Glock', lema: 'La quinta generación: frente recto, sin surcos para los dedos, y un selector negro que se quita y se pone.', modeloGLB: '/glock17g5/recursos/glock17g5.glb', E, incl: INCL, corre: 'corredera', dentro: 10.4, vainaReal: true, quitaSelector: true,
  piezas: PIEZAS, precolocadas: ['selector', 'nucleo', 'pasadores', 'reten', 'palanca', 'boton', 'gatillo', 'extractor', 'mira_delantera', 'mira_trasera', 'muelle'],
  CARGADORES, piezasDe: piezasCurvo, fondo, primero: 'g5_17', bajo: -17.8, pulsa: { boton: [0, 0, 0.14, 0] }, pivote: [8.6, -4.9, 0], origenMag: ORIGEN, lejos: 1.3, sube: subeCurvo(E, -0.95, -4.9), paso: 7.2,
  calibres: { '9mm': '9×19 mm' },
  municion: { '9mm': [
    { id: 'fmj', nombre: '115 gr encamisada', tipo: 'fmj', golpe: 1, tono: 1, vol: 1, gr: 115, vel: 360, texto: 'La habitual para practicar.' },
    { id: 'nato', nombre: '124 gr NATO', tipo: 'fmj', golpe: 1.08, tono: 0.98, vol: 1.03, gr: 124, vel: 370, texto: 'La reglamentaria de muchos ejércitos.' },
    { id: 'hp', nombre: '147 gr punta hueca', tipo: 'hp', golpe: 0.92, tono: 0.94, vol: 0.92, gr: 147, vel: 300, texto: 'Pesada y lenta: no llega a la velocidad del sonido.' },
  ] },
  MODOS, modo: 'rafaga', TIRO: { semi: { tiros: 1, cadencia: 0.065, ciclo: 0.05, golpe: 2.4 }, rafaga: { tiros: 3, cadencia: 60 / 1200, ciclo: 0.047, golpe: 2 }, auto: { tiros: Infinity, cadencia: 60 / 1200, ciclo: 0.047, golpe: 1.6 } }, rpm: 1200, rpmNota: 'La de la Glock 18, la versión automática de fábrica',
  moviles: mueve, tira: mueve, recorrido: 3.7, boca: [18.85, 0, 0], bocaLarga: [18.85, 0, 0], ventana: [9, 0.6, 1.1],
  equipo: [], hojas: {}, ejeSeguro: [7.55, -3.55], miras: { y: 1.4, delante: 17.8, ojo: -24 }, agarre: [2.6, -7, 0], planas: ['base', 'nucleo', 'placa_optica', 'mira_delantera', 'mira_trasera', 'tapa', 'selector', 'extractor', 'reten', 'palanca', 'boton', 'gatillo', 'pasadores'],
};
