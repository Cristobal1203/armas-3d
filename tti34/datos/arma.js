// TTI Combat Master sobre Glock 34, la de John Wick 2: parte de las piezas de la 18C, sin selector, y cambia lo que la distingue. Medidas de Glock y de tus fotos.
import { pieza, mag, subeCurvo, F } from '../../src/data/comun.js';
import { GLOCK18, LOGO, tamboresGlock, claro33 } from '../../glock18/datos/arma.js';
export { LOGO };
export { INCL, ORIGEN } from '../../glock18/datos/arma.js';
export const TTI = '<path fill="#fff" d="M0 0H100L89 22H70L73 14H84L88 7H12L16 14H33L50 72 57 50H66L50 100 25 22H11Z"/><path fill="#fff" d="M57 22H80L76 30H66L64 36H75L71 44H62L59 53H52Z"/>';
const G = F('eu.glock.com'), RA = F('rainierarms.com'), TF = F('thefirearmblog.com'), FO = F('Fotos de referencia'), PO = 'Polímero negro', AL = 'Aluminio negro anodizado', AC = 'Acero negro mate';
const debajo = [{ t: '', x: -0.1, y: 0, w: 1.7, h: 1.35, s: 1, m: 'pintura', cara: 'abajo', giro: Math.PI / 2, svg: TTI, vb: [0, 0, 100, 100] }], de = (id) => GLOCK18.CARGADORES.find((c) => c.id === id), G17 = de('g18_17'), G33 = de('g18_33'), { id: _, piezas: PZ17, ...M } = G17;
const { cuerpo } = PZ17, tope = { nombre: 'Tope de aluminio', acabado: AL, texto: 'Bloque alto de aluminio negro, con la marca de Taran Tactical debajo.', funcion: 'Cierra el cargador, deja sitio para cinco cartuchos más y da peso para que caiga solo.', datos: [['Nombre en inglés', 'Extended base pad'], ['Capacidad extra', '5 cartuchos'], RA] };
export const CARGADORES = [
  mag({ ...M, base: 'base_tti', masDos: true, extra: 1.5, alto: 3.55, pie: -2.5, matBase: 'aluminio_negro', debajo, id: 'tti_22', nombre: 'De 22 (17+5)', cap: 22, testigos: 17, L: 11.25, piezas: { cuerpo, base: tope }, texto: 'El de tus fotos: cuerpo de 17 con el tope alto de aluminio, que asoma bajo el embudo.', datos: [['Capacidad', '22'], ['Calibre', '9×19 mm'], ['Columnas', '2, alternas'], RA, FO] }),
  { ...G17, id: 'tti_17', texto: 'El normal de Glock, con base plana. Queda dentro del embudo.' }, { ...G33, id: 'tti_33', texto: 'El largo de Glock con base +2, para tiradas sin recargar.' }, claro33(M, { base: 'base_mas2', masDos: true, alto: 2.05, pie: -0.9 }, 'tti', G33.piezas),
  ...tamboresGlock(M, 'tti').map((s) => ({ ...s, hondo: 18, cuello: 5.4, L: 14.4 })),
];
const CAMBIOS = {
  armazon: { texto: 'De Glock 34, con la empuñadura sin surcos y punteada entera, y otro parche rugoso sobre el gatillo.', funcion: 'El punteado se hace a mano, con calor, para que no resbale.', datos: [['Nombre en inglés', 'Frame, full stipple'], ['Material', 'Polímero'], RA, FO] },
  corredera: { nombre: 'Corredera Combat Master', texto: 'De 207 mm, con paneles en ángulo, estrías quebradas delante y detrás y una ventana a cada lado que deja ver el cañón. Arrástrala hacia atrás en exhibición.', funcion: 'Va y vuelve con cada disparo. Los cortes le quitan peso y dan agarre para moverla.', datos: [['Nombre en inglés', 'Combat Master slide'], ['Largo', '207 mm'], ['Marcas', 'Taran Tactical y Combat Master'], G, FO] },
  canon: { nombre: 'Cañón cobrizo', acabado: 'Acabado bronce', texto: 'De 135 mm, en color cobre, con la boca rebajada. Se ve por la ventana de expulsión y por los costados.', funcion: 'Guía la bala y le da giro para estabilizarla.', datos: [['Nombre en inglés', 'Barrel'], ['Largo', '135 mm'], ['Calibre', '9×19 mm'], G, RA] },
  gatillo: { nombre: 'Gatillo plano', acabado: AL, texto: 'Hoja recta con la lengüeta del seguro en rojo. Púlsalo en exhibición para disparar.', datos: [['Nombre en inglés', 'Flat trigger'], RA, FO] },
  mira_delantera: { texto: 'Poste negro con una varilla de fibra verde que capta la luz.', datos: [['Nombre en inglés', 'Fiber optic front sight'], FO] }, mira_trasera: { texto: 'Negra y lisa, con la muesca en U y el dorso rayado.', datos: [['Nombre en inglés', 'Blacked-out rear sight'], FO] }, boton: { acabado: AL }, muelle: { texto: 'Hélice decorativa bajo el cañón, larga como la corredera de la 34.' },
};
const sin = (l) => l.filter((i) => i !== 'selector'), { gases, frenoArriba, rpmNota, ...BASE } = GLOCK18;       // no lleva ranuras ni selector
const MUEVE = [...sin(GLOCK18.moviles), 'visor'], ORDEN = GLOCK18.piezas.filter((p) => p.id !== 'selector').map((p) => ({ ...p, ...CAMBIOS[p.id] })), n = ORDEN.findIndex((p) => p.id === 'cargador');
ORDEN.splice(n, 0, pieza('brocal', 'Embudo de recarga', 'Exterior', AL, 'Collar de aluminio que abraza el final de la empuñadura y se abre hacia abajo.', 'Guía el cargador hacia su hueco para recargar deprisa.', [['Nombre en inglés', 'Magwell'], RA, FO], [-1, -4.6, 0]),
  pieza('visor', 'Punto rojo', 'Accesorios', 'Aluminio negro', 'Visor redondo abierto sobre la corredera, como el de una de tus fotos.', 'Proyecta un punto rojo que se ve sobre el blanco.', [['Modelo de referencia', 'Trijicon SRO'], FO], [-1, 8, 0], { opcional: true }));
export const TTI34 = {
  ...BASE, id: 'tti34', titulo: 'TTI Combat Master', marca: 'Taran Tactical', lema: 'La Glock 34 de John Wick 2: corredera con ventanas, cañón cobrizo, empuñadura punteada y embudo.', modeloGLB: '/tti34/recursos/tti34.glb',
  piezas: ORDEN, precolocadas: [...GLOCK18.precolocadas, 'brocal'], CARGADORES, primero: 'tti_22', pivote: [9.4, -5.2, 0], sube: subeCurvo(1, -0.95, -5.2), bajo: -18.4,
  MODOS: { semi: { nombre: 'Semi' } }, modo: 'semi', TIRO: { semi: { tiros: 1, cadencia: 0.065, ciclo: 0.05, golpe: 2.15 } }, rpm: 0, rpmNota: 'Solo semiautomática: un disparo por pulsación',
  moviles: MUEVE, tira: MUEVE, planas: [...sin(GLOCK18.planas), 'brocal'], boca: [20.95, 0, 0], bocaLarga: [20.95, 0, 0], miras: { y: 1.62, delante: 19.8, ojo: -24 }, brilloZ: -1,
  equipo: [{ id: 'visor', nombre: 'Visor', valor: '', opciones: [['', 'Miras de fibra'], ['visor', 'Punto rojo']] }],
};
