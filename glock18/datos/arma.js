// Glock 18C, tercera generación: piezas, cargadores, munición y modos. Cifras publicadas por Glock y fuentes de referencia.
import { pieza, mag, piezasCurvo, subeCurvo, fondo, F } from '../../src/data/comun.js';
export const LOGO = '<path d="M99 31V17Q99 4 86 4H17Q4 4 4 17V69Q4 82 17 82H99V62H29Q21 62 21 54V27" fill="none" stroke="#fff" stroke-width="5"/><text x="33" y="53" font-family="Bahnschrift, Arial, sans-serif" font-weight="500" font-size="31" textLength="55" fill="#fff">OCK</text>';
const G = F('eu.glock.com'), WK = F('en.wikipedia.org/wiki/Glock'), FO = F('Fotos de referencia'), AC = 'Acero negro mate', PO = 'Polímero negro', E = 1;
/** Inclinación de la empuñadura y punto donde empiezan los labios del cargador. */
export const INCL = 0.37, ORIGEN = [5.48, -0.95];
const debajo = [{ t: '', x: -0.1, y: 0, w: 1.25, h: 1.05, s: 1, m: 'grabado', cara: 'abajo', giro: Math.PI / 2, svg: LOGO, vb: [0, 0, 104, 86] }];
const M = { cal: '9mm', R: 4000, e: 'glock', sesgo: 0.388, mat: 'polimero_negro', acabado: PO, claro: false, elevador: 'elevador_g', placa: 'placa_9mm', debajo, logo: LOGO }, MAS = { base: 'base_mas2', masDos: true, alto: 2.05, pie: -0.9 }, PL = { base: 'base_g' };
const plana = { base: { texto: 'Base plana de serie, con el logotipo por debajo.', datos: [['Nombre en inglés', 'Floor plate'], ['Material', 'Polímero']] } }, mas = { base: { nombre: 'Base +2', texto: 'Base alta e inclinada, con el frente saliente.', funcion: 'Cierra el cargador, deja sitio para dos cartuchos más y sirve para tirar de él.', datos: [['Nombre en inglés', '+2 floor plate'], ['Capacidad extra', '2 cartuchos'], G] } };
const cuerpo = { texto: 'Tubo de acero recubierto de polímero, con labios metálicos, muescas del retén y testigos numerados en el dorso.', funcion: 'Aloja los cartuchos en dos columnas alternas. Por los agujeros del dorso se ve cuántos quedan.' }, dato = (n, o = []) => [['Capacidad', String(n)], ['Calibre', '9×19 mm'], ['Columnas', '2, alternas'], ...o];
const CLARO = 'Polímero transparente ahumado';
/** Tambores de 50 y 100, negros y transparentes, para las Glock de empuñadura larga. `p`: prefijo de los identificadores. */
export const tamboresGlock = (M, p) => [false, true].flatMap((t) => [[50, [0]], [100, [-5.6, 5.6]]].map(([n, zs]) => {
  const dos = n > 50, s = mag({ ...M, id: `${p}_${t ? 't' : 'd'}${n}`, nombre: `${dos ? 'Doble tambor' : 'Tambor'} ${t ? 'transparente ' : ''}de ${n}`, cap: n, testigos: 3, L: 14, zs, hondo: 17.4, cuello: 6.1, cuerpo: 'g_torre', placa: `tapa_${n}`, base: `tambor_${n}`, claro: t, tinte: t, espiral: true, acabado: t ? CLARO : PO,
    texto: `${dos ? 'Dos tambores, uno a cada lado de la torre: las «orejas de Mickey Mouse».' : 'Un solo tambor redondo bajo la empuñadura.'} ${t ? 'Transparente: se ven los cartuchos en círculos y la cinta del muelle.' : 'Todo en negro.'}`,
    datos: [['Tipo', 'Accesorio de otros fabricantes'], ['Capacidad', String(n)], ['Calibre', '9×19 mm'], ['Marcas que lo venden', dos ? 'Beta C-Mag y RWB' : 'KCI, ProMag, SGM Tactical y Magpul'], ...(t ? [['Construcción', 'Versión transparente del juego']] : []), F('Tiendas especializadas')] });
  if (t) for (const k of ['cuerpo', 'placa', 'base']) s.piezas[k].acabado = CLARO; return s;
}));
/** Transparente de 33: las piezas del largo de la marca, en polímero claro. */
export const claro33 = (M, MAS, p, piezas) => { const s = mag({ ...M, ...MAS, id: `${p}_t33`, nombre: 'Transparente de 33', cap: 33, testigos: 31, L: 18.3, cuerpo: 'g_cuerpo_31', claro: true, tinte: true, acabado: CLARO, piezas, texto: 'La forma del largo de la marca, en transparente: se ven los cartuchos, el elevador y el muelle.', datos: [['Capacidad', '33'], ['Calibre', '9×19 mm'], ['Columnas', '2, alternas'], ['Construcción', 'Versión transparente del juego']] }); for (const k of ['cuerpo', 'placa', 'base']) s.piezas[k] = { ...s.piezas[k], acabado: CLARO }; return s; };
/** Versión transparente de un cargador recto: las mismas piezas, en polímero claro. */
export const transparente = (s, id) => ({ ...s, id, nombre: `Transparente de ${s.cap}`, claro: true, tinte: true, acabado: CLARO, texto: 'La forma del cargador negro, en transparente: se ven los cartuchos, el elevador y el muelle.', datos: [...s.datos.slice(0, 3), ['Construcción', 'Versión transparente del juego']], piezas: { ...s.piezas, ...Object.fromEntries(['cuerpo', 'placa', 'base'].map((k) => [k, { ...s.piezas?.[k], acabado: CLARO }])) } });
export const CARGADORES = [
  mag({ ...M, ...MAS, id: 'g18_19', nombre: 'De 19 (17+2)', cap: 19, testigos: 17, L: 11.25, cuerpo: 'g_cuerpo_17', piezas: { cuerpo, ...mas }, texto: 'El que Glock entrega con la 18C: cuerpo de 17 con la base +2. Es el de tu foto.', datos: dato(19, [G]) }),
  mag({ ...M, ...PL, id: 'g18_17', nombre: 'De 17', cap: 17, testigos: 17, L: 11.25, cuerpo: 'g_cuerpo_17', piezas: { cuerpo, ...plana }, texto: 'El normal de la Glock 17. Queda a ras de la empuñadura.', datos: dato(17, [WK]) }),
  mag({ ...M, ...PL, id: 'g18_24', nombre: 'De 24', cap: 24, testigos: 24, L: 14.8, cuerpo: 'g_cuerpo_24', piezas: { cuerpo, ...plana }, texto: 'Largo intermedio, con base plana.', datos: dato(24, [WK]) }),
  mag({ ...M, ...PL, id: 'g18_31', nombre: 'De 31', cap: 31, testigos: 31, L: 18.3, cuerpo: 'g_cuerpo_31', piezas: { cuerpo, ...plana }, texto: 'El cuerpo largo de la 18 con base plana.', datos: dato(31, [WK]) }),
  mag({ ...M, ...MAS, id: 'g18_33', nombre: 'De 33 (31+2)', cap: 33, testigos: 31, L: 18.3, cuerpo: 'g_cuerpo_31', piezas: { cuerpo, ...mas }, texto: 'El más asociado a la 18: en automático se vacía en menos de dos segundos.', datos: dato(33, [G, WK]) }),
  claro33(M, MAS, 'g18', { cuerpo, ...mas }),
  ...tamboresGlock(M, 'g18'),
];
const PIEZAS = [
  pieza('armazon', 'Armazón', 'Exterior', PO, 'De tercera generación: surcos para los dedos, paneles rugosos, apoyo para el pulgar y carril delantero.', 'Guía la corredera, aloja el cargador y sujeta los mandos.', [['Nombre en inglés', 'Frame'], ['Material', 'Polímero'], ['Largo de la corredera', '186 mm'], WK, FO], [0, -2.6, 0]),
  pieza('corredera', 'Corredera ventilada', 'Exterior', AC, 'Lleva una ventana larga sobre el cañón y un vaciado rectangular entre la ventana de expulsión y la mira. Arrástrala hacia atrás en exhibición.', 'Va y vuelve con cada disparo. La ventana superior deja salir los gases de las ranuras del cañón y lo expone al aire.', [['Nombre en inglés', 'Slide'], ['Ventana superior', 'Solo en la 18C'], ['Vaciado trasero', 'Rectangular'], WK], [0, 4.8, 0]),
  pieza('canon', 'Cañón con ranuras', 'Interior simplificado', AC, 'Cuatro ranuras en la parte de arriba: las dos traseras, más estrechas que las delanteras.', 'Guía la bala. Los gases que escapan hacia arriba por las ranuras empujan la boca hacia abajo y la sujetan en automático.', [['Largo', '114 mm'], ['Perfil interior', 'Poligonal'], ['Ranuras', '4'], WK, G], [7, 2, 0], { sym: 'ejeX' }),
  pieza('muelle', 'Guía con muelle', 'Interior simplificado', 'Acero claro', 'Hélice decorativa bajo el cañón.', 'Devuelve la corredera a su posición delantera.', [['Nombre en inglés', 'Recoil spring']], [8, -0.4, 0], { sym: 'ejeX' }),
  pieza('nucleo', 'Núcleo visual', 'Interior simplificado', PO, 'Bloque abstracto que rellena el interior.', 'Relleno del juego: ocupa un lugar sin reproducir ningún mecanismo.', [['En el arma real', 'No existe como pieza']], [-4, 1.4, 0], { sym: ['y'] }),
  pieza('gatillo', 'Gatillo con seguro', 'Controles', PO, 'Hoja curva con una lengüeta central. Púlsalo en exhibición para disparar.', 'La lengüeta impide que el gatillo avance si no se aprieta por el centro.', [['Nombre en inglés', 'Safe action trigger'], G], [1.8, -2.6, 4.2]),
  pieza('selector', 'Selector de tiro', 'Controles', AC, 'Disco con palanca en el lado izquierdo de la corredera. Púlsalo para cambiar: arriba, un punto; abajo, dos.', 'Elige entre un tiro por pulsación (arriba) y fuego automático (abajo). Es el rasgo que distingue a la 18 de la 17.', [['Nombre en inglés', 'Fire selector'], ['Un punto', 'Semiautomático'], ['Dos puntos', 'Automático'], WK, FO], [-1.6, 1.4, -5]),
  pieza('tapa', 'Placa trasera', 'Exterior', AC, 'Tapa la parte de atrás de la corredera, con filete, resalte y marcas de molde.', 'Cierra la corredera por detrás.', [['Nombre en inglés', 'Slide cover plate']], [-4.2, 1.2, 0]),
  pieza('extractor', 'Extractor', 'Exterior', AC, 'Lámina alargada junto a la ventana, en el lado derecho.', 'En el arma real sujeta la vaina por la base para sacarla de la recámara.', [['Nombre en inglés', 'Extractor']], [0, 1.4, 4.8]),
  pieza('reten', 'Retén de la corredera', 'Controles', AC, 'Lengüeta estriada en el lado izquierdo, con un apoyo debajo.', 'Mantiene atrás la corredera al vaciarse el cargador y la suelta después.', [['Nombre en inglés', 'Slide stop'], FO], [-2.4, 0.4, -4.8]),
  pieza('palanca', 'Palanca de despiece', 'Controles', AC, 'Lengüeta dentada que asoma por los dos lados.', 'En el arma real permite separar la corredera. Aquí es decorativa.', [['Nombre en inglés', 'Slide lock'], FO], [3, 0.2, -4.8]),
  pieza('boton', 'Botón del cargador', 'Controles', PO, 'Pulsador rectangular con estrías, tras el guardamonte.', 'Suelta el cargador.', [['Nombre en inglés', 'Magazine catch'], ['Lado', 'Izquierdo'], FO], [2.4, -4, -4.6]),
  pieza('pasadores', 'Pasadores', 'Exterior', AC, 'Tres ejes que atraviesan el armazón.', 'Mantienen las piezas interiores en su sitio.', [['Nombre en inglés', 'Pins'], ['Cantidad', '3'], FO], [0, 0.4, 6]),
  pieza('mira_delantera', 'Mira delantera', 'Miras', AC, 'Rampa con un punto blanco.', 'Se alinea con la muesca trasera para apuntar.', [['Nombre en inglés', 'Front sight']], [2, 7.4, 0]),
  pieza('mira_trasera', 'Mira trasera', 'Miras', AC, 'Bloque con la muesca perfilada en blanco.', 'El ojo centra en su muesca la mira delantera.', [['Nombre en inglés', 'Rear sight']], [-2, 7.4, 0]),
  pieza('cargador', 'Cargador', 'Exterior', PO, 'Cuerpo de polímero sobre acero.', 'Guarda los cartuchos y los presenta de uno en uno.', [], [-2, -7, 0]),
  pieza('base', 'Base del cargador', 'Exterior', PO, 'Remate inferior.', 'Cierra el cargador por abajo.', [], [-2.8, -9.4, 0]),
];
const mueve = ['corredera', 'selector', 'tapa', 'extractor', 'mira_delantera', 'mira_trasera'];
export const GLOCK18 = {
  id: 'glock18', titulo: 'Glock 18C', marca: 'Glock', lema: 'La Glock automática: selector en la corredera, cañón ranurado y corredera ventilada.', modeloGLB: '/glock18/recursos/glock18.glb', E, incl: INCL, corre: 'corredera', gases: [[13.75, 0.75], [14.45, 0.75], [15.3, 0.75], [16.1, 0.75]], dentro: 10.4, 
  piezas: PIEZAS, precolocadas: ['nucleo', 'pasadores', 'reten', 'palanca', 'boton', 'gatillo', 'extractor', 'mira_delantera', 'mira_trasera', 'muelle'],
  CARGADORES, piezasDe: piezasCurvo, fondo, primero: 'g18_19', bajo: -17.8, pulsa: { boton: [0, 0, 0.14, 0] }, pivote: [8.8, -5.2, 0], origenMag: ORIGEN, lejos: 1.3, sube: subeCurvo(E, -0.95, -5.2), paso: 7.2,
  calibres: { '9mm': '9×19 mm' },
  municion: { '9mm': [
    { id: 'fmj', nombre: '115 gr encamisada', tipo: 'fmj', golpe: 1, tono: 1, vol: 1, gr: 115, vel: 360, texto: 'La habitual para practicar.' },
    { id: 'nato', nombre: '124 gr NATO', tipo: 'fmj', golpe: 1.08, tono: 0.98, vol: 1.03, gr: 124, vel: 370, texto: 'La reglamentaria de muchos ejércitos.' },
    { id: 'hp', nombre: '147 gr punta hueca', tipo: 'hp', golpe: 0.92, tono: 0.94, vol: 0.92, gr: 147, vel: 300, texto: 'Pesada y lenta: no llega a la velocidad del sonido.' },
  ] },
  MODOS: { semi: { nombre: 'Semi', giro: 0 }, auto: { nombre: 'Automático', giro: -1.53 } }, modo: 'semi',
  // Glock publica 20 disparos por segundo
  TIRO: { semi: { tiros: 1, cadencia: 0.065, ciclo: 0.05, golpe: 2.5 }, auto: { tiros: Infinity, cadencia: 60 / 1200, ciclo: 0.047, golpe: 1.35 } }, rpm: 1200, rpmNota: 'Los 20 disparos por segundo que publica Glock',
  moviles: mueve, tira: mueve, recorrido: 3.7, boca: [18.8, 0, 0], bocaLarga: [18.8, 0, 0], ventana: [9, 0.6, 1.1], frenoArriba: [13.75, 14.45, 15.3, 16.1],
  equipo: [], hojas: {}, ejeSeguro: [7.55, -3.55], miras: { y: 1.4, delante: 17.8, ojo: -24 }, agarre: [2.6, -7, 0], planas: ['base', 'nucleo', 'mira_delantera', 'mira_trasera', 'selector', 'tapa', 'extractor', 'reten', 'palanca', 'boton', 'gatillo', 'pasadores'],
};
