// Glock 22 Gen5, en .40 S&W: parte de la 17 Gen5 y cambia lo que la distingue. Cifras publicadas por Glock y fuentes de referencia.
import { mag, F } from '../../src/data/comun.js';
import { LOGO, INCL, ORIGEN, tamboresGlock, transparente } from '../../glock18/datos/arma.js';
import { GLOCK17G5 } from '../../glock17g5/datos/arma.js';
export { LOGO, INCL, ORIGEN };
const G = F('us.glock.com'), WK = F('en.wikipedia.org/wiki/Glock'), FO = F('Fotos de referencia'), PO = 'Polímero negro';
const debajo = [{ t: '', x: -0.1, y: 0, w: 1.25, h: 1.05, s: 1, m: 'grabado', cara: 'abajo', giro: Math.PI / 2, svg: LOGO, vb: [0, 0, 104, 86] }];
const M = { cal: '40sw', R: 4000, e: 'glock', sesgo: 0.388, salto: 0.552, sello: '.40', mat: 'polimero_negro', acabado: PO, claro: false, colorElevador: 'naranja', elevador: 'elevador_g', placa: 'placa_40sw', debajo, logo: LOGO }, MAS = { base: 'base_mas2', masDos: true, alto: 2.05, pie: -0.9 }, PL = { base: 'base_g5', labio: true, alto: 1.15 };
const de = (id) => GLOCK17G5.CARGADORES.find((c) => c.id === id).piezas, plana = de('g5_17'), mas0 = de('g5_19'), mas = { ...mas0, base: { ...mas0.base, nombre: 'Base alta', funcion: 'Cierra el cargador, deja sitio para un cartucho más de .40 y sirve para tirar de él.', datos: [['Nombre en inglés', '+2 floor plate'], ['Capacidad extra', '1 cartucho en .40'], WK] } };
const dato = (n, o = []) => [['Capacidad', String(n)], ['Calibre', '.40 S&W'], ['Columnas', '2, alternas'], ...o];
const RECTOS = [
  mag({ ...M, ...PL, id: 'g22_15', nombre: 'De 15', cap: 15, testigos: 15, L: 11.25, cuerpo: 'g40_cuerpo_15', piezas: plana, texto: 'El de serie de la Glock 22: mide como el de 17 de 9 mm, pero el .40 es más grueso y caben dos menos.', datos: dato(15, [G]) }),
  mag({ ...M, ...MAS, id: 'g22_16', nombre: 'De 16 (15+1)', cap: 16, testigos: 15, L: 11.25, cuerpo: 'g40_cuerpo_15', piezas: mas, texto: 'El cuerpo de serie con la base alta.', datos: dato(16, [WK]) }),
  mag({ ...M, ...PL, id: 'g22_10', nombre: 'De 10', cap: 10, testigos: 10, L: 11.25, cuerpo: 'g40_cuerpo_10', piezas: plana, texto: 'Por fuera mide lo mismo que el de 15, pero admite 10.', datos: dato(10, [['Uso', 'Lugares que limitan la capacidad'], WK]) }),
  mag({ ...M, ...PL, id: 'g22_22', nombre: 'De 22', cap: 22, testigos: 22, L: 14.8, cuerpo: 'g40_cuerpo_22', piezas: plana, texto: 'El largo de la marca en .40.', datos: dato(22, [WK]) }),
  mag({ ...M, ...MAS, id: 'g22_23', nombre: 'De 23 (22+1)', cap: 23, testigos: 22, L: 14.8, cuerpo: 'g40_cuerpo_22', piezas: mas, texto: 'El más largo de la marca en .40, con la base alta.', datos: dato(23, [WK]) }),
];
const claro = (n) => transparente(RECTOS.find((c) => c.cap === n), `g22_t${n}`);
export const CARGADORES = [
  ...RECTOS, claro(15), claro(22),
  // En .40 caben menos en cada vuelta del tambor: la torre lleva 18 para llegar a 50 y 100
  ...tamboresGlock(M, 'g22').map((s) => ({ ...s, torre: 18, datos: [['Tipo', 'Accesorio del juego'], ['Capacidad', String(s.cap)], ['Calibre', '.40 S&W'], ['Basado en', 'Los tambores de 9 mm de otros fabricantes']] })),
];
const CAMBIOS = {
  armazon: { datos: [['Nombre en inglés', 'Frame'], ['Textura', 'RTF4'], ['Material', 'Polímero'], ['Peso del arma sin cargador', '732 g'], G] },
  corredera: { texto: 'Como la de la 17 Gen5, pero 2 mm más ancha para aguantar el .40. Arrástrala hacia atrás en exhibición.', datos: [['Nombre en inglés', 'Slide'], ['Ancho', '27,5 mm'], ['Largo', '186 mm'], ['Acabado', 'nDLC'], G, FO] },
  canon: { texto: 'Cañón de 114 mm con el ánima de 10 mm del .40 S&W.', datos: [['Nombre en inglés', 'Glock Marksman Barrel'], ['Largo', '114 mm'], ['Calibre', '.40 S&W'], G] },
  selector: { datos: [['Tipo', 'Accesorio del juego, solo con el aspecto exterior'], ['La 22 real', 'Es semiautomática y no lleva selector'], ['Interior', 'Macizo, sin mecanismo']] },
};
export const GLOCK22 = {
  ...GLOCK17G5, id: 'glock22', titulo: 'Glock 22 Gen5', lema: 'La Glock grande en calibre .40, de quinta generación, con un selector negro fijo que se quita y se pone.', modeloGLB: '/glock22/recursos/glock22.glb',
  piezas: GLOCK17G5.piezas.map((p) => ({ ...p, ...CAMBIOS[p.id] })), CARGADORES, primero: 'g22_15',
  calibres: { '40sw': '.40 S&W' },
  municion: { '40sw': [
    { id: 'fmj', nombre: '180 gr encamisada', tipo: 'fmj', golpe: 1.2, tono: 0.97, vol: 1.03, gr: 180, vel: 300, culote: ['BLAZER', '40 S&W'], texto: 'La carga clásica del calibre, con punta plana.' },
    { id: 'hp', nombre: '165 gr punta hueca', tipo: 'hp', golpe: 1.28, tono: 0.99, vol: 1.05, gr: 165, vel: 350, fulminante: 'niquel', casco: '#c9c9c4', culote: ['SPEER', '40 S&W'], texto: 'Gold Dot de Speer, con la camisa unida al núcleo.' },
  ] },
};
