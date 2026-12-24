// Staccato HD P4.5: piezas, cargadores, munición y modos. Datos de la marca; formas y colores, de las fotos de referencia.
import { pieza, mag, piezasCurvo, subeCurvo, fondo, F } from '../../src/data/comun.js';
const S = F('staccato2011.com'), FO = F('Fotos de referencia'), NE = 'DLC negro mate', PO = 'Polímero negro', AL = 'Aluminio negro';
const E = 1;
/** Inclinación de la empuñadura y punto donde empiezan los labios del cargador. */
export const INCL = 0.31, ORIGEN = [4.22, -0.95];
/** Estrella de la marca, dibujada a línea. */
export const ESTRELLA = '<g fill="none" stroke="#fff" stroke-width="8" stroke-linejoin="miter"><path d="M50 8L60 39H92L66 58"/><path d="M92 39L66 58L76 90L50 71"/><path d="M76 90L50 71L24 90L34 58"/><path d="M24 90L34 58L8 39H40"/><path d="M8 39H40L50 8L60 39"/></g>';
const M = { cal: '9mm', R: 4000, e: 'pv', hd: true, sesgo: 0.32, mat: 'dlc', matLabios: 'acero_negro', acabado: 'Acero al carbono, negro', claro: false, matBase: 'polimero_tope', placa: 'placa_9mm', elevador: 'elevador_hd', colorElevador: 'verde_hd' };
const cuerpo = { texto: 'Tubo de acero negro con dos surcos largos a cada lado y dos filas de testigos en el dorso.', funcion: 'Aloja los cartuchos en dos columnas alternas. Por los agujeros del dorso se ven los que quedan.' }, elevador = { texto: 'Verde vivo, para ver de un vistazo que el cargador está vacío.', datos: [['Nombre en inglés', 'Follower'], ['Color', 'Verde'], FO] };
const base = (nombre, texto, d) => ({ cuerpo, elevador, base: { nombre, acabado: d === 'a' ? AL : PO, texto, datos: [['Nombre en inglés', 'Base pad'], ['Material', d === 'a' ? 'Aluminio' : 'Polímero'], FO] } });
const dato = (n, o) => [['Capacidad', String(n)], ['Calibre', '9×19 mm'], ['Patrón', 'El de la Glock 17'], ['Columnas', '2, alternas'], ...o];
export const CARGADORES = [
  mag({ ...M, id: 'hd_18', nombre: 'De 18, de serie', cap: 18, L: 11.4, hdh: 0.85, alto: 1.15, base: 'base_hd18', cuerpo: 'hd_cuerpo', debajo: [{ t: '', x: -0.1, y: 0, w: 1.3, h: 1.3, s: 1, m: 'grabado', cara: 'abajo', giro: Math.PI / 2, svg: ESTRELLA, vb: [0, 0, 100, 100] }], piezas: base('Base plana', 'Base baja con la estrella de la marca debajo.'), texto: 'El que viene con la pistola, fabricado por Mec-Gar. Vienen dos.', datos: dato(18, [['Marca', 'Mec-Gar'], S]) }),
  mag({ ...M, id: 'hd_20', nombre: 'De 20', cap: 20, L: 11.4, hdh: 1.75, alto: 2.05, pie: -1.25, base: 'base_hd20', cuerpo: 'hd_cuerpo', piezas: base('Base alargada', 'Más alta y con un rebaje a cada lado.'), texto: 'El mismo tubo con una base más alta, también de Mec-Gar.', datos: dato(20, [['Marca', 'Mec-Gar'], FO]) }),
  mag({ ...M, id: 'hd_22', nombre: 'De 22, con base Dawson', cap: 22, L: 11.4, hdh: 2.45, estilo: 'dawson', alto: 2.75, pie: -1.95, matBase: 'aluminio_negro', base: 'base_hd22', cuerpo: 'hd_cuerpo', piezas: base('Base Dawson', 'De aluminio, con estrías verticales a los lados.', 'a'), texto: 'Cargador de serie con una extensión de Dawson Precision.', datos: dato(22, [['Extensión', 'Dawson'], FO]) }),
  mag({ ...M, id: 'hd_23', nombre: 'De 23, con base Excess Arms', cap: 23, L: 11.4, hdh: 3.0, estilo: 'excess', alto: 3.3, pie: -2.45, matBase: 'aluminio_negro', base: 'base_hd23', cuerpo: 'hd_cuerpo', piezas: base('Base Excess Arms', 'La más alta: se ensancha hacia abajo y lleva surcos en el dorso.', 'a'), texto: 'El de mayor capacidad de la comparación de tus fotos.', datos: dato(23, [['Extensión', 'Excess Arms'], FO]) }),
];
const PIEZAS = [
  pieza('armazon', 'Armazón', 'Exterior', NE, 'Bloque de acero con carril, un surco largo y los rótulos «20☆11 HD» y «STACCATO HD».', 'Guía la corredera y sujeta la empuñadura y los mandos.', [['Nombre en inglés', 'Frame'], ['Material', 'Acero 4140'], ['Largo total', '206 mm'], ['Alto', '142 mm'], ['Peso', '964 g (34 onzas)'], S], [2, -1.8, 0]),
  pieza('empunadura', 'Empuñadura', 'Exterior', PO, 'Módulo con el guardamonte, textura granulada por los cuatro lados y la estrella cerca de la base.', 'Se agarra con la mano y aloja el cargador.', [['Nombre en inglés', 'Grip module'], ['Ancho', '30 mm'], S], [0, -4.6, 0]),
  pieza('brocal', 'Embudo del cargador', 'Exterior', PO, 'Boca ancha en la base, con labio delantero y una pestaña detrás.', 'Dirige el cargador hacia dentro al recargar.', [['Nombre en inglés', 'Tactical magwell'], S, FO], [-0.6, -7.6, 0]),
  pieza('cola', 'Cola de castor', 'Exterior', NE, 'Alta y ancha. En la HD es fija: no lleva seguro de empuñadura.', 'Deja subir la mano y la aparta del martillo.', [['Nombre en inglés', 'Beavertail'], ['Seguro de empuñadura', 'No tiene'], S], [-5.2, -0.6, 0]),
  pieza('corredera', 'Corredera', 'Exterior', NE, 'Cantos en chaflán y cuatro surcos inclinados delante y detrás. Arrástrala hacia atrás en exhibición.', 'Va y vuelve con cada disparo: deja salir la vaina y recoge el siguiente cartucho.', [['Nombre en inglés', 'Slide'], ['Material', 'Acero'], S, FO], [-0.6, 4.4, 0]),
  pieza('extractor', 'Extractor', 'Exterior', NE, 'Barra corta encajada entre los surcos del lado derecho.', 'En la pistola real engancha la vaina para sacarla de la recámara.', [['Nombre en inglés', 'External extractor'], ['Tipo', 'Externo'], FO], [0.6, 5.2, 5]),
  pieza('canon', 'Cañón con bloque de mira', 'Interior simplificado', 'Acero inoxidable y DLC', 'El bloque del morro es de una pieza con el cañón: al moverse la corredera, él se queda delante.', 'Guía la bala y le da giro. Como la mira va en el bloque, no se mueve con la corredera.', [['Nombre en inglés', 'Sight block barrel'], ['Largo', '4,5 pulgadas (114 mm)'], ['Tipo', 'Bull, sin casquillo'], S], [6.4, 2.2, 0]),
  pieza('muelle', 'Guía con muelle', 'Interior simplificado', NE, 'Hélice decorativa bajo el cañón.', 'Devuelve la corredera a su posición delantera.', [['Nombre en inglés', 'Recoil system'], ['Muelle', 'De alambre plano'], S], [6.6, -0.2, 0], { sym: 'ejeX' }),
  pieza('nucleo', 'Núcleo visual', 'Interior simplificado', 'Acero claro', 'Bloque abstracto que rellena el interior.', 'Relleno del juego: ocupa un lugar sin reproducir ningún mecanismo.', [['En el arma real', 'No existe como pieza']], [-3, 1.4, 0], { sym: ['y'] }),
  pieza('gatillo', 'Gatillo', 'Controles', AL, 'Curvo y con tres ventanas. Púlsalo en exhibición para disparar.', 'Es el mando con el que se dispara. Se desliza recto hacia atrás.', [['Material', 'Aluminio'], ['Peso', 'De 4 a 4,5 libras (1,8 a 2 kg)'], S], [1.8, -2.4, 4.2]),
  pieza('selector', 'Seguro manual', 'Controles', NE, 'Palanca con escalones a los dos lados. Púlsala para cambiar de posición.', 'Subida, bloquea el disparo; bajada, la pistola está lista.', [['Nombre en inglés', 'Ambidextrous safety'], ['Lados', 'Los dos'], S], [-1.8, 0.4, 4.6]),
  pieza('reten', 'Retén de la corredera', 'Controles', NE, 'Placa larga a los dos lados, con el apoyo del dedo detrás.', 'Mantiene atrás la corredera al vaciarse el cargador y la suelta después.', [['Nombre en inglés', 'Ambidextrous slide stop'], ['Lados', 'Los dos'], S], [2.6, 0.6, -5]),
  pieza('boton', 'Botón del cargador', 'Controles', NE, 'Aleta estriada en el lado izquierdo.', 'Suelta el cargador.', [['Nombre en inglés', 'Magazine release'], ['Lado', 'Se puede cambiar'], S], [2.2, -4, -4.6]),
  pieza('martillo', 'Martillo', 'Controles', NE, 'Calado, tras la corredera. Al tirar de ella queda amartillado, y cae al apretar el gatillo.', 'En la pistola real golpea la aguja percutora. Es de acción simple: el gatillo solo lo suelta.', [['Nombre en inglés', 'Skeletonized hammer'], FO], [-5.6, 3.4, 0]),
  pieza('mira_trasera', 'Mira trasera', 'Miras', NE, 'Delante del hueco del visor, con la cara estriada contra reflejos.', 'El ojo centra en su muesca la mira delantera.', [['Posición', 'Por delante del visor'], FO], [1.2, 6.8, 0]),
  pieza('mira_delantera', 'Mira delantera', 'Miras', NE, 'Alta y con un punto verde, sobre el bloque del cañón.', 'Se alinea con la muesca trasera.', [['Marca', 'Ameriglo o Trijicon, según la versión'], S], [6.6, 5.2, 0]),
  pieza('placa_optica', 'Tapa del visor', 'Exterior', NE, 'Placa con dos tornillos, detrás de la mira trasera.', 'Cubre el hueco donde se atornilla un visor de punto rojo.', [['Nombre en inglés', 'Optic cover plate'], ['Sistema', 'HOST'], S], [-2.6, 6.6, 0]),
  pieza('visor', 'Visor de punto rojo', 'Accesorios', AL, 'Visor abierto con el frente inclinado, botones y tornillo de la pila a los lados.', 'Proyecta un punto rojo que indica hacia dónde se apunta.', [['Tipo', 'Punto rojo abierto'], ['Inspirado en', 'Trijicon RMR HD'], FO], [-1.4, 9, 0], { opcional: true }),
  pieza('linterna', 'Linterna TLR-1 HL', 'Accesorios', AL, 'Cuerpo rectangular y cabeza redonda con aletas, montada en el carril.', 'Ilumina lo que hay delante.', [['Marca', 'Streamlight'], ['Modelo', 'TLR-1 HL'], FO], [6, -4.8, 0], { opcional: true }),
  pieza('tornillos', 'Tornillos de la empuñadura', 'Exterior', NE, 'Cabezas redondas con la estrella de la marca.', 'Fijan la empuñadura al armazón.', [['Nombre en inglés', 'Grip screws'], FO], [0, -1.6, 6]),
  pieza('pasadores', 'Tornillos pequeños', 'Exterior', NE, 'Los del guardamonte y el embudo.', 'Fijan el guardamonte al armazón y el embudo a la empuñadura.', [FO], [2, -5, 5]),
  pieza('cargador', 'Cargador', 'Exterior', 'Acero al carbono, negro', 'Tubo de acero con testigos de carga.', 'Guarda los cartuchos y los presenta de uno en uno.', [], [-1.6, -10.4, 0]),
  pieza('base', 'Base del cargador', 'Exterior', PO, 'Remate del cargador.', 'Cierra el cargador por abajo y ayuda a meterlo de un golpe.', [], [-2.2, -12.4, 0]),
];
const mueve = ['corredera', 'mira_trasera', 'placa_optica', 'visor', 'extractor'];
export const STACCATO = {
  id: 'staccato', titulo: 'HD P4.5', marca: 'Staccato', lema: 'La 2011 HD de acero: cañón con bloque de mira, surcos inclinados y cargadores del patrón de la Glock 17.', modeloGLB: '/staccato/recursos/staccato.glb', E, incl: INCL, corre: 'corredera', dentro: 10, vainaReal: true,
  piezas: PIEZAS, precolocadas: ['nucleo', 'pasadores', 'reten', 'boton', 'gatillo', 'selector', 'martillo', 'mira_delantera', 'mira_trasera', 'extractor', 'tornillos', 'muelle', 'placa_optica'],
  CARGADORES, piezasDe: piezasCurvo, fondo, primero: 'hd_18', bajo: -15, pulsa: { boton: [0, 0, 0.14, 0] }, pivote: [8.6, -5.2, 0], origenMag: ORIGEN, lejos: 1.4, sube: subeCurvo(E, -0.95, -5.2), paso: 7.2,
  calibres: { '9mm': '9×19 mm' },
  municionReal: true, municion: { '9mm': [
    { id: 'fmj', culote: ['9mm', 'LUGER'], fulminante: 'niquel', nombre: '115 gr encamisada', tipo: 'fmj', golpe: 1, tono: 1, vol: 1, gr: 115, vel: 360, texto: 'La habitual para practicar.' },
    { id: 'match', culote: ['9mm', 'LUGER'], fulminante: 'niquel', nombre: '124 gr encamisada', tipo: 'fmj', golpe: 1.05, tono: 0.98, vol: 1.02, gr: 124, vel: 345, texto: 'Muy usada en tiro deportivo.' },
    { id: 'hp', culote: ['9mm', 'LUGER +P'], fulminante: 'niquel', nombre: '147 gr punta hueca', tipo: 'hp', golpe: 0.9, tono: 0.94, vol: 0.9, gr: 147, vel: 295, texto: 'Pesada y lenta: no llega a la velocidad del sonido.' },
  ] },
  MODOS: { seguro: { nombre: 'Seguro', giro: 0.24 }, semi: { nombre: 'Semi', giro: 0 } }, modo: 'semi',
  TIRO: { semi: { tiros: 1, cadencia: 0.07, ciclo: 0.06, golpe: 2.4 } }, rpm: null, rpmNota: 'Semiautomática: un tiro por pulsación',
  moviles: mueve, tira: mueve, recorrido: 3.7, boca: [18.5, 0, 0], bocaLarga: [18.5, 0, 0], ventana: [8.9, 0.6, 1.1],
  equipo: [{ id: 'visor', nombre: 'Visor', valor: '', opciones: [['', 'Miras de hierro'], ['visor', 'Punto rojo']] }, { id: 'delante', nombre: 'Carril', valor: '', opciones: [['', 'Nada'], ['linterna', 'Linterna']] }],
  hojas: {}, martillo: 0.85, miras: { y: 1.93, delante: 17.6, ojo: -24 }, agarre: [2.7, -7, 0], planas: ['base', 'nucleo', 'mira_delantera', 'mira_trasera', 'placa_optica', 'visor', 'selector', 'reten', 'boton', 'gatillo', 'pasadores', 'tornillos', 'martillo', 'brocal', 'extractor'],
};
