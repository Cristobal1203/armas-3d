// Desert Eagle Mark XIX: piezas, cargadores, munición y modos. Datos de Magnum Research y enciclopedias; formas y colores, de las fotos de referencia.
import { pieza, mag, piezasCurvo, subeCurvo, fondo, F } from '../../src/data/comun.js';
const W = F('Wikipedia'), MR = F('Magnum Research'), FO = F('Fotos de referencia'), IN = 'Acero inoxidable cepillado', AC = 'Acero negro', E = 1;
/** Inclinación de la empuñadura y punto donde empiezan los labios del cargador. */
export const INCL = 0.16, ORIGEN = [4.66, -1.3];
const M = { R: 4000, e: 'de', L: 12.6, sesgo: 0.161, mat: 'acero_negro', matLabios: 'acero_negro', acabado: 'Acero negro', claro: false, matBase: 'acero_negro', colorElevador: 'acero_claro', tintaMarca: 'grabado',
  piezas: { cuerpo: { texto: 'Tubo de chapa con un canal más estrecho delante. A un lado, agujeros numerados.', funcion: 'Aloja los cartuchos en una sola columna. Los agujeros enseñan cuántos quedan.' }, elevador: { texto: 'Chapa curvada que sostiene el último cartucho.', datos: [['Nombre en inglés', 'Follower'], ['Material', 'Acero']] }, base: { acabado: AC, texto: 'Chapa horizontal con un labio redondeado delante, que asoma bajo la empuñadura.', datos: [['Nombre en inglés', 'Floor plate'], ['Material', 'Acero'], FO] } } };
const R = { '50ae': 0.6896, '429de': 0.6896, '44mag': 0.6528, '357mag': 0.5588 };
/** Número junto a cada agujero del costado, como en los reales. */
const num = (cal, cap) => Array.from({ length: cap - 3 }, (_, i) => i + 4).map((n) => [String(n), 0.2 + ((n - 0.5) * 2 * R[cal]) / Math.cos(0.17), 0.2, 0.3]);
const dato = (n, c, ...m) => [['Capacidad', String(n)], ['Calibre', c], ['Columnas', '1'], ...m, MR];
const uno = (id, cal, n, nombre, texto, t = id) => mag({ ...M, id, cal, cap: n, nombre: `${nombre}, de ${n}`, cuerpo: `de_cuerpo_${t}`, elevador: `de_elevador_${t}`, placa: `de_placa_${t}`, base: `de_base_${t}`, marcas: num(cal, n), texto, datos: dato(n, nombre) });
export const CARGADORES = [
  uno('c50', '50ae', 7, '.50 AE', 'El del calibre más famoso de la pistola: siete cartuchos en una columna.'),
  uno('c44', '44mag', 8, '.44 Magnum', 'Un cartucho más que el del .50. Los rebordes se montan uno delante de otro.'),
  uno('c429', '429de', 7, '.429 DE', 'Es el mismo cargador del .50 AE: las dos vainas miden igual por abajo.', 'c50'),
  uno('c357', '357mag', 9, '.357 Magnum', 'El de más capacidad, porque es el cartucho más estrecho.'),
];
const PIEZAS = [
  pieza('armazon', 'Armazón', 'Exterior', IN, 'Bloque de acero con la empuñadura, el guardamonte cuadrado y una cola larga que protege la mano.', 'Guía la corredera y sujeta el cañón, que queda fijo.', [['Nombre en inglés', 'Frame'], ['Largo total', '273 mm'], ['Alto', '159 mm'], ['Peso', 'Unos 2 kg'], MR], [1.5, -2.4, 0]),
  pieza('corredera', 'Corredera', 'Exterior', IN, 'Bloque trasero con estrías inclinadas y dos brazos largos que pasan bajo el cañón.', 'Retrocede en cada disparo empujada por el gas, no por el retroceso del cañón como en otras pistolas.', [['Nombre en inglés', 'Slide'], ['Ancho', '32 mm'], MR], [-4, 3.6, 0]),
  pieza('cerrojo', 'Cerrojo', 'Interior', 'Acero pulido', 'Cilindro con resaltes en la cabeza. Se ve al abrir la corredera. Aquí es macizo.', 'En la real gira para cerrar la recámara, como el de un fusil. Es muy raro en una pistola.', [['Nombre en inglés', 'Bolt'], ['Resaltes', '4'], W], [-9, 6.4, 0]),
  pieza('canon', 'Cañón', 'Exterior', IN, 'Pieza alta de costados inclinados, con el carril tallado encima. La marca y la boca cambian con el calibre.', 'Queda fijo en el armazón: por eso admite una mira encima. Se cambia entero para cambiar de calibre.', [['Nombre en inglés', 'Barrel'], ['Largo', '152 mm'], ['Estrías', 'Poligonales'], MR], [5, 6.4, 0]),
  pieza('muelle', 'Muelles recuperadores', 'Interior', 'Acero', 'Dos muelles iguales con sus guías, uno a cada lado bajo el cañón.', 'Devuelven la corredera a su sitio después de cada disparo.', [['Nombre en inglés', 'Recoil springs'], ['Cantidad', '2'], MR], [6, -5, 0]),
  pieza('nucleo', 'Bloque interior', 'Interior', 'Polímero', 'Bloque macizo que representa el interior. No reproduce el mecanismo.', 'Rellena el hueco de los mecanismos en la maqueta.', [['Tipo', 'Pieza decorativa']], [4, -8, 0]),
  pieza('cachas', 'Cachas de goma', 'Exterior', 'Goma negra', 'Una pieza que envuelve la empuñadura, granulada y con una banda lisa en diagonal.', 'Dan agarre y reparten el golpe del disparo en la mano.', [['Nombre en inglés', 'Rubber grips'], FO], [0, 0, 5]),
  pieza('cachas_nogal', 'Cachas de nogal', 'Exterior', 'Nogal', 'Madera con picado en rombos y un medallón liso.', 'Sustituyen a las de goma.', [['Nombre en inglés', 'Walnut grips'], MR], [0, 0, 5], { opcional: true }),
  pieza('gatillo', 'Gatillo', 'Mandos', AC, 'Curvo y ancho.', 'Al apretarlo suelta el martillo. Es de acción simple: el martillo tiene que estar atrás.', [['Nombre en inglés', 'Trigger'], ['Distancia a la empuñadura', '70 mm'], MR], [3, -4.6, 0]),
  pieza('selector', 'Seguro', 'Mandos', AC, 'Palanca en forma de gota a los dos lados de la corredera, con un tornillo ranurado.', 'Abajo no deja disparar. Arriba deja a la vista el punto rojo.', [['Nombre en inglés', 'Safety'], ['Lados', '2'], FO], [-6, 6.4, 3]),
  pieza('reten', 'Retén de la corredera', 'Mandos', AC, 'Barra larga a la izquierda, sobre las cachas.', 'Sujeta la corredera atrás cuando se acaban los cartuchos.', [['Nombre en inglés', 'Slide stop'], FO], [2.6, -1.2, -5]),
  pieza('boton', 'Botón del cargador', 'Mandos', AC, 'Botón redondo detrás del gatillo; al otro lado asoma su tornillo.', 'Suelta el cargador.', [['Nombre en inglés', 'Magazine catch'], FO], [3, -3, -5]),
  pieza('cierre', 'Cierre del cañón', 'Mandos', AC, 'Palanca con su botón, encima del guardamonte.', 'Sujeta el cañón al armazón. Al girarla, el cañón sale hacia arriba.', [['Nombre en inglés', 'Barrel lock'], FO], [6.4, -4, 4]),
  pieza('martillo', 'Martillo', 'Mandos', AC, 'A la vista, con la cresta rayada.', 'Golpea el percutor. Al retroceder, la corredera lo deja atrás.', [['Nombre en inglés', 'Hammer'], FO], [-6, 0.6, 0]),
  pieza('mira_trasera', 'Alza', 'Miras', AC, 'Bloque inclinado con una muesca y dos puntos blancos.', 'Se alinea con el punto de mira.', [['Nombre en inglés', 'Rear sight'], ['Distancia entre miras', '216 mm'], MR], [-3, 7.4, 0]),
  pieza('mira_delantera', 'Punto de mira', 'Miras', AC, 'Rampa negra sobre la boca.', 'Marca hacia dónde apunta el cañón.', [['Nombre en inglés', 'Front sight'], FO], [6, 9, 0]),
  pieza('pasadores', 'Tornillos y pasadores', 'Interior', AC, 'El tornillo ranurado de las cachas y el pasador del gatillo.', 'Mantienen unidas las piezas pequeñas.', [['Nombre en inglés', 'Screws and pins'], FO], [-2, -4, 4]),
  pieza('cargador', 'Cargador', 'Alimentación', AC, 'Tubo de chapa de una sola columna.', 'Guarda los cartuchos y los empuja hacia arriba.', [['Nombre en inglés', 'Magazine'], ['Capacidad', '7, 8 o 9'], MR], [0, -7.5, 0]),
  pieza('base', 'Base del cargador', 'Alimentación', AC, 'Chapa inferior con un labio delante.', 'Cierra el cargador.', [['Nombre en inglés', 'Floor plate'], FO], [0, -10.5, 0]),
  pieza('freno', 'Boca con freno', 'Accesorios', 'Acero', 'Cuatro ranuras inclinadas a cada lado de la boca, como en dos de tus fotos.', 'Echan parte del gas hacia arriba y el arma salta menos.', [['Nombre en inglés', 'Muzzle brake'], ['Ranuras', '4 por lado'], FO], [9, 5, 0], { opcional: true }),
  pieza('riel', 'Carril inferior', 'Accesorios', 'Aluminio negro', 'Carril con dientes bajo el armazón.', 'Permite montar una linterna.', [['Nombre en inglés', 'Accessory rail'], FO], [5, -5.4, 0], { opcional: true }),
  pieza('visor', 'Punto rojo', 'Accesorios', 'Aluminio negro', 'Visor redondo abierto, con su montura en el carril del cañón.', 'Proyecta un punto rojo que se ve sobre el blanco.', [['Modelo de referencia', 'Trijicon SRO']], [2, 9.5, 0], { opcional: true }),
  pieza('linterna', 'Linterna', 'Accesorios', 'Aluminio negro', 'Linterna compacta con interruptores a los dos lados.', 'Ilumina hacia donde apunta el arma.', [['Modelo de referencia', 'Streamlight TLR-1 HL']], [7, -8, 0], { opcional: true }),
];
const N = [0x2a2b2e, 0.62, 0.5], NM = [0x232427, 0.55, 0.56], O = [0xd6a04a, 0.95, 0.24], OM = [0xc08f42, 0.9, 0.32], B = [0x6d4a36, 0.55, 0.5], BM = [0x5e4030, 0.5, 0.55], MJ = ['corredera', 'cerrojo', 'selector', 'mira_trasera'];
export const DEAGLE = {
  id: 'deagle', titulo: 'Desert Eagle', marca: 'Magnum Research', lema: 'La Mark XIX: dos kilos de acero, cerrojo giratorio y cuatro calibres Magnum.', modeloGLB: '/deagle/recursos/deagle.glb', E, incl: INCL, corre: 'corredera', dentro: 11.6,
  piezas: PIEZAS, precolocadas: ['nucleo', 'pasadores', 'reten', 'boton', 'gatillo', 'selector', 'martillo', 'mira_delantera', 'mira_trasera', 'cierre', 'muelle'],
  CARGADORES, piezasDe: piezasCurvo, fondo, primero: 'c50', bajo: -14.7, pulsa: { boton: [0, 0, 0.14, 0] }, pivote: [9.6, -5.2, 0], origenMag: ORIGEN, lejos: 1.55, sube: subeCurvo(E, -1.3, -5.2), paso: 7.8,
  calibres: { '50ae': '.50 AE', '44mag': '.44 Magnum', '429de': '.429 DE', '357mag': '.357 Magnum' },
  municion: {
    '50ae': [
      { id: 'xtp300', nombre: '300 gr punta hueca', tipo: 'hp', golpe: 2.1, tono: 1, vol: 1.1, gr: 300, vel: 450, culote: ['HORNADY', '50 AE'], texto: 'La clásica del .50 AE, con bala XTP de Hornady.' },
      { id: 'sp350', nombre: '350 gr punta blanda', tipo: 'plana', golpe: 2.2, tono: 0.97, vol: 1.12, gr: 350, vel: 396, culote: ['MAGNUM', '50 AE'], texto: 'Más pesada y lenta, con la punta plana de plomo a la vista. Velocidad aproximada.' },
    ],
    '44mag': [
      { id: 'jhp240', nombre: '240 gr punta hueca', tipo: 'hp', golpe: 1.75, tono: 1, vol: 1.06, gr: 240, vel: 450, culote: ['REM', '44 MAG'], texto: 'El peso clásico del .44 Magnum.' },
      { id: 'sp240', nombre: '240 gr punta blanda', tipo: 'plana', golpe: 1.6, tono: 0.98, vol: 1.03, gr: 240, vel: 360, culote: ['FEDERAL', '44 REM MAG'], texto: 'Punta plana y menos velocidad: más llevadera.' },
    ],
    '429de': [
      { id: 'jhp240', nombre: '240 gr punta hueca', tipo: 'hp', golpe: 2.05, tono: 1, vol: 1.1, gr: 240, vel: 495, culote: ['HORNADY', '429 DE'], bala: { total: 40.9, ojiva: 7, plano: 5.6 }, texto: 'De las dos cargas de fábrica con las que salió el calibre, en 2018.' },
      { id: 'jhp210', nombre: '210 gr punta hueca', tipo: 'hp', golpe: 1.95, tono: 1.03, vol: 1.1, gr: 210, vel: 533, culote: ['HORNADY', '429 DE'], bala: { total: 40.4, ojiva: 6.4, plano: 5.8 }, texto: 'La otra carga de fábrica: más ligera y la más rápida de la pistola.' },
    ],
    '357mag': [
      { id: 'jhp158', nombre: '158 gr punta hueca', tipo: 'hp', golpe: 1.25, tono: 1, vol: 1, gr: 158, vel: 378, culote: ['FEDERAL', '357 MAGNUM'], texto: 'El peso con el que nació el calibre.' },
      { id: 'jhp125', nombre: '125 gr punta hueca', tipo: 'hp', golpe: 1.2, tono: 1.04, vol: 1.03, gr: 125, vel: 442, fulminante: 'niquel', culote: ['REM', '357 MAG'], texto: 'Ligera, muy rápida y con un fogonazo enorme.' },
    ],
  },
  MODOS: { seguro: { nombre: 'Seguro', giro: -0.5 }, semi: { nombre: 'Semi', giro: 0 } }, modo: 'semi',
  TIRO: { semi: { tiros: 1, cadencia: 0.11, ciclo: 0.085, golpe: 2.3 } }, rpm: null, rpmNota: 'Semiautomática: un tiro por pulsación',
  moviles: MJ, tira: MJ, recorrido: 6.2, comprime: { pieza: 'muelle', atras: 11.5, delante: 21.1 }, boca: [24.59, 0, 0], bocaLarga: [24.59, 0, 0], ventana: [5.9, 0.75, 0.9],
  acabados: { inox: null, negro: { inox_c: N, inox_m: NM, grab_c: [0x8b8d90, 0.2, 0.6] }, oro: { inox_c: O, inox_m: OM }, bronce: { inox_c: B, inox_m: BM } },
  equipo: [
    { id: 'acabado', nombre: 'Acabado', valor: 'inox', opciones: [['inox', 'Inoxidable'], ['negro', 'Negro mate'], ['oro', 'Oro de titanio'], ['bronce', 'Bronce']] },
    { id: 'cachas', nombre: 'Cachas', valor: 'cachas', opciones: [['cachas', 'Goma'], ['cachas_nogal', 'Nogal']] },
    { id: 'boca', nombre: 'Boca', valor: '', opciones: [['', 'Lisa'], ['freno', 'Con freno']] },
    { id: 'visor', nombre: 'Visor', valor: '', opciones: [['', 'Miras de hierro'], ['visor', 'Punto rojo']] },
    { id: 'carril', nombre: 'Carril', valor: '', opciones: [['', 'Sin carril'], ['riel', 'Inferior']] },
    { id: 'delante', nombre: 'Delante', valor: '', opciones: [['', 'Nada'], ['linterna', 'Linterna']] },
  ], pide: { riel: ['linterna'] },
  hojas: {}, martillo: 0.7, miras: { y: 1.58, delante: 23.4, ojo: -24 }, agarre: [2.8, -8, 0], planas: ['base', 'nucleo', 'mira_delantera', 'mira_trasera', 'selector', 'reten', 'boton', 'cierre', 'gatillo', 'pasadores', 'martillo', 'freno', 'riel', 'visor'],
};
