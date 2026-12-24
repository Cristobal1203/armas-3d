// Glock 20 Gen4, en 10 mm Auto: parte de las piezas de la 18C, sin selector, y cambia lo que la distingue. Cifras publicadas por Glock y fuentes de referencia.
import { mag, subeCurvo, F } from '../../src/data/comun.js';
import { GLOCK18, LOGO, tamboresGlock, transparente } from '../../glock18/datos/arma.js';
export { LOGO };
const G = F('eu.glock.com'), WK = F('en.wikipedia.org/wiki/Glock'), FO = F('Fotos de referencia'), PO = 'Polímero negro';
/** Inclinación de la empuñadura y punto donde empiezan los labios del cargador. */
export const INCL = 0.38, ORIGEN = [5.68, -0.985];
const debajo = [{ t: '', x: -0.1, y: 0, w: 1.25, h: 1.05, s: 1, m: 'grabado', cara: 'abajo', giro: Math.PI / 2, svg: LOGO, vb: [0, 0, 104, 86] }];
const M = { cal: '10mm', R: 4000, e: 'glock', sesgo: 0.4, salto: 0.554, sello: '10mm', mat: 'polimero_negro', acabado: PO, claro: false, elevador: 'elevador_g', placa: 'placa_10mm', debajo, logo: LOGO, base: 'base_g', chapa: true, alto: 0.75 };
const { cuerpo, base } = GLOCK18.CARGADORES.find((c) => c.id === 'g18_17').piezas, piezas = { cuerpo: { ...cuerpo, texto: 'Tubo de acero recubierto de polímero, más hondo que el de 9 mm. En el dorso lleva «10mm» y un número junto a cada testigo.' }, base };
const dato = (n, o = []) => [['Capacidad', String(n)], ['Calibre', '10 mm Auto'], ['Columnas', '2, alternas'], ...o];
const RECTOS = [
  mag({ ...M, id: 'g20_15', nombre: 'De 15', cap: 15, testigos: 15, L: 11.3, cuerpo: 'g10_cuerpo_15', piezas, texto: 'El de serie, como el de tu foto: testigos numerados del 4 al 15 y la marca «10mm» arriba.', datos: dato(15, [G, FO]) }),
  mag({ ...M, id: 'g20_10', nombre: 'De 10', cap: 10, testigos: 10, L: 11.3, cuerpo: 'g10_cuerpo_10', piezas, texto: 'Por fuera mide lo mismo que el de 15, pero admite 10.', datos: dato(10, [['Uso', 'Lugares que limitan la capacidad'], G]) }),
  mag({ ...M, id: 'g20_30', nombre: 'De 30', cap: 30, testigos: 30, L: 19.5, cuerpo: 'g10_cuerpo_30', piezas, texto: 'Cargador largo, que no es de la marca: sobresale bajo la empuñadura.', datos: dato(30, [['Tipo', 'Accesorio de otros fabricantes']]) }),
];
const claro = (n) => transparente(RECTOS.find((c) => c.cap === n), `g20_t${n}`);
export const CARGADORES = [
  ...RECTOS, claro(15), claro(30),
  // El 10 mm es tan grueso como el .40: la torre lleva 18 para llegar a 50 y 100
  ...tamboresGlock(M, 'g20').map((s) => ({ ...s, torre: 18, datos: [['Tipo', 'Accesorio del juego'], ['Capacidad', String(s.cap)], ['Calibre', '10 mm Auto'], ['Basado en', 'Los tambores de 9 mm de otros fabricantes']] })),
];
const CAMBIOS = {
  armazon: { texto: 'De cuarta generación y tamaño grande: surcos para los dedos, cuadritos en relieve en los costados, el frente y el dorso, y carril delantero.', datos: [['Nombre en inglés', 'Frame'], ['Textura', 'RTF (cuadritos)'], ['Material', 'Polímero'], ['Ancho total', '34 mm'], ['Alto con cargador', '140 mm'], ['Peso sin cargador', '780 g'], G] },
  corredera: { nombre: 'Corredera', texto: 'Más larga y más ancha que la de la 17, y cerrada por arriba. Arrástrala hacia atrás en exhibición.', funcion: 'Va y vuelve con cada disparo. Su mayor peso ayuda a frenar el 10 mm.', datos: [['Nombre en inglés', 'Slide'], ['Largo', '193 mm'], ['Ancho', '28,5 mm'], G, FO] },
  canon: { nombre: 'Cañón', texto: 'De 117 mm, liso por fuera, con el ánima de 10 mm.', funcion: 'Guía la bala y le da giro para estabilizarla.', datos: [['Nombre en inglés', 'Barrel'], ['Largo', '117 mm'], ['Perfil interior', 'Hexagonal'], ['Calibre', '10 mm Auto'], G] },
  muelle: { texto: 'Hélice decorativa bajo el cañón. En la cuarta generación real es doble.' },
  gatillo: { datos: [['Nombre en inglés', 'Safe action trigger'], ['Fuerza', '28 N'], ['Distancia al gatillo', '72,5 mm'], G] },
  boton: { texto: 'Pulsador grande con estrías, tras el guardamonte. En la cuarta generación se puede cambiar de lado.', datos: [['Nombre en inglés', 'Magazine catch, reversible'], ['Lado', 'Izquierdo'], FO] },
  mira_delantera: { datos: [['Nombre en inglés', 'Front sight'], ['Distancia entre miras', '172 mm'], G] },
};
const K = 1.0365, sin = (l) => l.filter((i) => i !== 'selector');
const { gases, frenoArriba, rpmNota, ...BASE } = GLOCK18;                                              // la 20 no lleva ranuras ni selector
export const GLOCK20 = {
  ...BASE, id: 'glock20', titulo: 'Glock 20 Gen4', lema: 'La Glock grande en 10 mm Auto, de cuarta generación: más larga, más ancha y con más retroceso.', modeloGLB: '/glock20/recursos/glock20.glb', incl: INCL, dentro: 10.8,
  piezas: GLOCK18.piezas.filter((p) => p.id !== 'selector').map((p) => ({ ...p, ...CAMBIOS[p.id] })), CARGADORES, primero: 'g20_15', origenMag: ORIGEN, pivote: [9, -5.3, 0], sube: subeCurvo(1, -0.985, -5.3), bajo: -18.2,
  calibres: { '10mm': '10 mm Auto' },
  municion: { '10mm': [
    { id: 'fmj', nombre: '180 gr encamisada', tipo: 'fmj', golpe: 1.42, tono: 0.96, vol: 1.07, gr: 180, vel: 395, culote: ['FEDERAL', '10mm AUTO'], texto: 'Encamisada de punta plana, para practicar.' },
    { id: 'hp', nombre: '175 gr punta hueca', tipo: 'hp', golpe: 1.4, tono: 0.97, vol: 1.07, gr: 175, vel: 395, fulminante: 'niquel', casco: '#c9c9c4', camisa: '#b9bab6', culote: ['WINCHESTER', '10mm AUTO'], texto: 'Silvertip de Winchester, con la camisa plateada.' },
  ] },
  MODOS: { semi: { nombre: 'Semi' } }, modo: 'semi', TIRO: { semi: { tiros: 1, cadencia: 0.07, ciclo: 0.055, golpe: 2.9 } }, rpm: 0,
  moviles: sin(GLOCK18.moviles), tira: sin(GLOCK18.tira), planas: sin(GLOCK18.planas), recorrido: 3.95, boca: [18.8 * K, 0, 0], bocaLarga: [18.8 * K, 0, 0], ventana: [9.25, 0.62, 1.15], ejeSeguro: [7.55 * K, -3.55 * K], miras: { y: 1.4 * K, delante: 17.8 * K, ojo: -24 }, agarre: [2.7, -7.2, 0],
};
