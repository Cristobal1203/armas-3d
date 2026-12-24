// Walther PPK: piezas, cargadores, munición y modos. Datos del manual de usuario y enciclopedias; formas y colores, de las fotos de referencia.
import { pieza, mag, piezasCurvo, subeCurvo, fondo, F } from '../../src/data/comun.js';
const W = F('Wikipedia'), MW = F('Manual de Walther'), FO = F('Fotos de referencia'), AZ = 'Acero pavonado', E = 1;
/** Inclinación de la empuñadura y punto donde empiezan los labios del cargador. */
export const INCL = 0.27, ORIGEN = [5.55, -0.95];
const dato = (n, c, ...m) => [['Capacidad', String(n)], ['Calibre', c], ['Columnas', '1'], ...m];
const M = { R: 4000, e: 'ppk', L: 8.4, sesgo: 0.277, mat: 'pavon_wm', matLabios: 'pavon_wm', acabado: AZ, claro: false, matBase: 'baquelita_w', base: 'w_base_dedo', debajo: undefined,
  piezas: { cuerpo: { texto: 'Tubo estrecho de chapa pavonada con agujeros a los lados.', funcion: 'Aloja los cartuchos en una sola columna. Por los agujeros se ve cuántos quedan.' }, elevador: { texto: 'Chapa curvada que sostiene el último cartucho.', datos: [['Nombre en inglés', 'Follower'], ['Material', 'Acero']] }, base: { acabado: 'Plástico negro', texto: 'Apoyo inclinado para el dedo meñique, con un labio delante.', funcion: 'Cierra el tubo y alarga una empuñadura muy corta.', datos: [['Nombre en inglés', 'Finger rest'], ['Material', 'Plástico; baquelita en las antiguas'], FO] } } };
const PLANA = { base: 'w_base_plana', matBase: 'pavon_wm', plana: true, piezas: { ...M.piezas, base: { acabado: AZ, texto: 'Chapa lisa a ras de la empuñadura, con un labio pequeño delante.', datos: [['Nombre en inglés', 'Flat floor plate'], ['Material', 'Acero']] } } };
const V = (cal, k) => ({ cal, cuerpo: `w_cuerpo_${k}`, elevador: `w_elevador_${k}`, placa: 'w_placa' });
export const CARGADORES = [
  mag({ ...M, ...V('32acp', '32'), id: 'c7', nombre: '7,65 mm, de 7', cap: 7, testigos: 6, texto: 'El de la versión más conocida, con apoyo para el dedo.', datos: [...dato(7, '7,65 mm Browning (.32 ACP)'), W], marcas: [['7,65', 7.3, 0.62, 0.26]] }),
  mag({ ...M, ...PLANA, ...V('32acp', '32'), id: 'c7p', nombre: '7,65 mm, de 7, base plana', cap: 7, testigos: 6, texto: 'El mismo tubo con la base a ras: abulta menos en el bolsillo.', datos: [...dato(7, '7,65 mm Browning (.32 ACP)'), W], marcas: [['7,65', 7.3, 0.62, 0.26]] }),
  mag({ ...M, ...V('380', '380'), id: 'c6', nombre: '9 mm corto, de 6', cap: 6, testigos: 5, texto: 'Un cartucho menos, porque el 9 mm corto es más grueso.', datos: [...dato(6, '9 mm corto (.380 ACP)'), W], marcas: [['9 mm k', 7.3, 0.95, 0.26]] }),
  mag({ ...M, ...V('22lr', '22'), id: 'c8', nombre: '.22 LR, de 8', cap: 8, tubo: '22_uno', ranura: true, texto: 'Más estrecho por dentro, con una ranura larga y un botón para bajar el elevador al cargar.', datos: [...dato(8, '.22 Long Rifle'), W], marcas: [['.22 l.r.', 7.5, 0.85, 0.24]] }),
  mag({ ...M, ...V('25acp', '25'), id: 'c825', nombre: '6,35 mm, de 8', cap: 8, testigos: 7, texto: 'El de la versión más rara: se hicieron muy pocas en este calibre.', datos: [...dato(8, '6,35 mm Browning (.25 ACP)', ['Capacidad', 'Sin confirmar en una fuente']), W], marcas: [['6,35', 7.3, 0.62, 0.26]] }),
];
const PIEZAS = [
  pieza('armazon', 'Armazón', 'Exterior', AZ, 'Bloque de acero con la cola en punta sobre la mano.', 'Sujeta el cañón fijo, los mandos y el cargador.', [['Nombre en inglés', 'Frame'], ['Largo total', '155 mm'], ['Peso', '590 g sin cartuchos'], W], [1, -2, 0]),
  pieza('guardamonte', 'Guardamonte', 'Exterior', AZ, 'Aro fino alrededor del gatillo.', 'Protege el gatillo. En la real se baja para desmontarla: hace de tope de la corredera.', [['Nombre en inglés', 'Trigger guard'], MW], [4.4, -4.2, 0]),
  pieza('corredera', 'Corredera', 'Exterior', 'Pavonado brillante y lomo mate', 'Costados pulidos, lomo redondo y estrías verticales detrás. Arrástrala hacia atrás en exhibición.', 'Va y vuelve con cada disparo: deja salir la vaina y recoge el siguiente cartucho.', [['Nombre en inglés', 'Slide'], ['Marcas', 'Cinta de Walther y «Carl Walther Waffenfabrik Ulm/Do.»'], FO], [-0.4, 3.8, 0]),
  pieza('canon', 'Cañón', 'Interior simplificado', 'Acero satinado', 'Fijo al armazón. El calibre se lee por la ventana.', 'Guía la bala y le da giro para estabilizarla.', [['Largo', '83 mm'], ['Montaje', 'Fijo: no se mueve al disparar'], W], [4.6, 1.8, 0], { sym: 'ejeX' }),
  pieza('muelle', 'Muelle de la corredera', 'Interior simplificado', 'Acero claro', 'Hélice decorativa que rodea el cañón.', 'Devuelve la corredera a su posición delantera.', [['Nombre en inglés', 'Recoil spring'], MW], [7.4, 1.8, 0], { sym: 'ejeX' }),
  pieza('nucleo', 'Núcleo visual', 'Interior simplificado', 'Polímero negro', 'Bloque abstracto que rellena el interior.', 'Relleno del juego: ocupa un lugar sin reproducir ningún mecanismo.', [['En el arma real', 'No existe como pieza']], [-3, 1, 0], { sym: ['y'] }),
  pieza('cachas', 'Cachas envolventes', 'Exterior', 'Plástico negro', 'Una sola pieza picada en rombos que cubre los lados y el dorso, con la cinta de Walther.', 'Forman la empuñadura: detrás no hay metal.', [['Nombre en inglés', 'Wraparound grip'], FO], [-4.6, -4, 0]),
  pieza('tornillo', 'Tornillo de las cachas', 'Exterior', AZ, 'Cabeza redonda con ranura a cada lado.', 'Fija las cachas al armazón.', [['Nombre en inglés', 'Grip screw'], FO], [-4.6, -4, 5]),
  pieza('gatillo', 'Gatillo', 'Controles', AZ, 'Curvo y muy fino, acabado en punta. Púlsalo en exhibición para disparar.', 'Con el martillo abajo lo levanta y lo suelta; con el martillo atrás solo lo suelta.', [['Tipo', 'Doble y simple acción'], MW], [2, -3.2, 3.4]),
  pieza('selector', 'Seguro', 'Controles', AZ, 'Aleta estriada del lado izquierdo de la corredera. Púlsala para cambiar de posición.', 'Bajada, bloquea el disparo y baja el martillo sin disparar. Subida, deja ver un punto rojo.', [['Nombre en inglés', 'Safety and decocking lever'], ['Lado', 'Izquierdo'], MW], [-3, 2.2, -4]),
  pieza('boton', 'Botón del cargador', 'Controles', AZ, 'Pulsador redondo bajo la corredera, a la izquierda.', 'Suelta el cargador.', [['Nombre en inglés', 'Magazine catch'], MW], [2.4, -0.6, -4.4]),
  pieza('martillo', 'Martillo de anilla', 'Controles', AZ, 'Redondo y con un agujero en el centro. Al tirar de la corredera queda atrás.', 'En la pistola real golpea la aguja percutora.', [['Nombre en inglés', 'Ring hammer'], MW], [-4.6, 2.2, 0]),
  pieza('mira_trasera', 'Mira trasera', 'Miras', AZ, 'Bloque pequeño con una muesca.', 'El ojo centra en su muesca la mira delantera.', [['Tipo', 'Fija'], FO], [-1.8, 5.8, 0]),
  pieza('mira_delantera', 'Mira delantera', 'Miras', AZ, 'Lámina baja en rampa.', 'Se alinea con la trasera para apuntar.', [['Tipo', 'Fija'], FO], [4.6, 5.4, 0]),
  pieza('pasadores', 'Pasadores', 'Exterior', AZ, 'Puntas redondas a ras del metal.', 'En la real sujetan las piezas interiores. Aquí son decorativos.', [FO], [1.4, -1.4, 4.6]),
  pieza('cargador', 'Cargador', 'Exterior', AZ, 'Tubo de una columna con testigos.', 'Guarda los cartuchos y los presenta de uno en uno.', [], [-1.2, -8, 0]),
  pieza('base', 'Base del cargador', 'Exterior', 'Plástico negro', 'Remate del cargador.', 'Cierra el cargador por abajo.', [], [-1.6, -9.8, 0]),
];
const I = [0xb9bbbd, 0.85, 0.32], IM = [0x9d9fa1, 0.8, 0.45], MJ = ['corredera', 'mira_trasera', 'mira_delantera', 'selector'];
export const PPK = {
  id: 'ppk', titulo: 'PPK', marca: 'Walther', lema: 'La pistola de bolsillo de 1931, en sus cuatro calibres.', modeloGLB: '/ppk/recursos/ppk.glb', E, incl: INCL, corre: 'corredera', dentro: 9.85,
  piezas: PIEZAS, precolocadas: ['nucleo', 'pasadores', 'boton', 'gatillo', 'selector', 'martillo', 'mira_delantera', 'mira_trasera', 'tornillo'],
  CARGADORES, piezasDe: piezasCurvo, fondo, primero: 'c7', bajo: -11.2, pulsa: { boton: [0, 0, 0.12, 0] }, pivote: [6.6, -3.8, 0], origenMag: ORIGEN, lejos: 1.1, sube: subeCurvo(E, -0.95, -3.8), paso: 6.4,
  calibres: { '32acp': '7,65 mm', 380: '9 mm corto', '22lr': '.22 LR', '25acp': '6,35 mm' },
  municion: {
    '32acp': [
      { id: 'fmj', nombre: '71 gr encamisada', tipo: 'fmj', golpe: 0.72, tono: 1, vol: 1, gr: 71, vel: 276, culote: ['GECO', '7,65'], texto: 'La clásica del 7,65: suave y precisa.' },
      { id: 'fmj73', nombre: '73 gr encamisada', tipo: 'fmj', golpe: 0.8, tono: 0.98, vol: 1.03, gr: 73, vel: 318, culote: ['S&B', '7,65 BR'], texto: 'Carga europea, con más velocidad.' },
      { id: 'hp', nombre: '60 gr punta hueca', tipo: 'hp', golpe: 0.76, tono: 1.05, vol: 1, gr: 60, vel: 335, fulminante: 'niquel', culote: ['32', 'AUTO'], texto: 'Más ligera y rápida; la bala se abre al impactar.' },
    ],
    380: [
      { id: 'fmj', nombre: '95 gr encamisada', tipo: 'fmj', golpe: 1, tono: 1, vol: 1, gr: 95, vel: 299, culote: ['380', 'AUTO'], texto: 'La habitual. En una pistola tan ligera, el retroceso se nota.' },
      { id: 'hp', nombre: '90 gr punta hueca', tipo: 'hp', golpe: 1.02, tono: 1.03, vol: 1, gr: 90, vel: 312, vaina: 'niquel', fulminante: 'niquel', culote: ['380', 'AUTO'], texto: 'La de defensa, con vaina niquelada.' },
      { id: 'p', nombre: '100 gr +P', plomo: true, tipo: 'fmj', golpe: 1.25, tono: 0.96, vol: 1.06, gr: 100, vel: 354, culote: ['380 AUTO', '+P'], texto: 'Más presión y bala de plomo endurecido: la más fuerte de las tres.' },
    ],
    '22lr': [
      { id: 'lrn', nombre: '40 gr plomo', plomo: true, tipo: 'fmj', golpe: 0.3, tono: 1, vol: 0.85, gr: 40, vel: 290, texto: 'Barata y casi sin retroceso.' },
      { id: 'hp', nombre: '36 gr punta hueca', tipo: 'hp', golpe: 0.33, tono: 1.04, vol: 0.88, gr: 36, vel: 310, texto: 'Bala cobreada, más ligera y rápida.' },
    ],
    '25acp': [
      { id: 'fmj', nombre: '50 gr encamisada', tipo: 'fmj', golpe: 0.42, tono: 1, vol: 0.92, gr: 50, vel: 232, culote: ['25', 'AUTO'], texto: 'El calibre más pequeño de percusión central de la PPK.' },
      { id: 'hp', nombre: '45 gr punta hueca', tipo: 'hp', golpe: 0.44, tono: 1.03, vol: 0.93, gr: 45, vel: 248, fulminante: 'niquel', culote: ['25', 'AUTO'], texto: 'Bala más ligera con la punta abierta.' },
      { id: 'lig', nombre: '35 gr punta hueca', tipo: 'hp', golpe: 0.43, tono: 1.06, vol: 0.94, gr: 35, vel: 274, fulminante: 'niquel', culote: ['25', 'AUTO'], texto: 'La más rápida de las tres.' },
    ],
  },
  MODOS: { seguro: { nombre: 'Seguro', giro: -1.05 }, semi: { nombre: 'Semi', giro: 0 } }, modo: 'semi', dobleAccion: true, desamartilla: true,
  TIRO: { semi: { tiros: 1, cadencia: 0.08, ciclo: 0.062, golpe: 2.1 } }, rpm: null, rpmNota: 'Semiautomática: un tiro por pulsación',
  moviles: MJ, tira: MJ, recorrido: 3.1, comprime: { pieza: 'muelle', atras: 9.4, delante: 14.6 }, boca: [15.52, 0, 0], bocaLarga: [15.52, 0, 0], ventana: [8.8, 0.45, 0.85],
  acabados: { pavon: null, inox: { pavon_w: I, pavon_wp: I, pavon_wm: IM } },
  equipo: [{ id: 'acabado', nombre: 'Acabado', valor: 'pavon', opciones: [['pavon', 'Pavonado'], ['inox', 'Inoxidable']] }],
  hojas: {}, martillo: 0.78, miras: { y: 1.42, delante: 14.4, ojo: -24 }, agarre: [2.6, -5, 0], planas: ['base', 'nucleo', 'mira_delantera', 'mira_trasera', 'selector', 'boton', 'gatillo', 'pasadores', 'tornillo', 'martillo', 'guardamonte'],
};
