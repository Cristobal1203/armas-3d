// Colt 1911 Government del .45 ACP: piezas, cargadores, munición y modos. Datos del manual de Colt y enciclopedias; formas y colores, de las fotos de referencia.
import { pieza, mag, piezasCurvo, subeCurvo, fondo, F } from '../../src/data/comun.js';
const W = F('Wikipedia'), MC = F('Manual de Colt'), FO = F('Fotos de referencia'), IN = 'Acero inoxidable', AC = 'Acero gris mate', E = 1;
/** Inclinación de la empuñadura y punto donde empiezan los labios del cargador. */
export const INCL = 0.29, ORIGEN = [4.25, -1.1];
const M = { cal: '45acp', R: 4000, e: 'colt', mat: 'inox', matLabios: 'inox', acabado: 'Acero inoxidable', claro: false, matBase: 'inox', placa: 'c_placa', elevador: 'c_elevador', base: 'c_base',
  piezas: { cuerpo: { texto: 'Tubo estrecho de chapa con agujeros redondos a los lados.', funcion: 'Aloja los cartuchos en una sola columna. Por los agujeros se ve cuántos quedan.' }, elevador: { texto: 'Chapa curvada que sostiene el último cartucho.', datos: [['Nombre en inglés', 'Follower'], ['Material', 'Acero']] }, base: { acabado: IN, texto: 'Chapa plana con un labio delante para tirar de ella.', datos: [['Nombre en inglés', 'Floor plate'], ['Material', 'Acero'], FO] } } };
const dato = (n, f, ...m) => [['Capacidad', String(n)], ['Calibre', '.45 ACP'], ['Columnas', '1'], ...m, f], GOMA = { matBase: 'goma', base: 'c_base_goma', goma: true, piezas: { ...M.piezas, base: { acabado: 'Goma negra', texto: 'Tope grueso que amortigua la caída y ayuda a meterlo de un golpe.', datos: [['Nombre en inglés', 'Bumper pad'], ['Material', 'Goma']] } } };
export const CARGADORES = [
  mag({ ...M, id: 'c7', nombre: 'De 7, inoxidable', cap: 7, L: 11.25, cuerpo: 'c_cuerpo_7', texto: 'El de siempre, a ras de la empuñadura.', datos: dato(7, W) }),
  mag({ ...M, id: 'c7n', nombre: 'De 7, pavonado', cap: 7, L: 11.25, cuerpo: 'c_cuerpo_7n', base: 'c_base_n', mat: 'acero_negro', matLabios: 'acero_negro', matBase: 'acero_negro', acabado: 'Acero pavonado', texto: 'El mismo tubo en negro, como el de la foto de la M1991A1.', datos: dato(7, FO), piezas: { ...M.piezas, base: { ...M.piezas.base, acabado: 'Acero pavonado' } } }),
  mag({ ...M, ...GOMA, id: 'c8', nombre: 'De 8, con tope', cap: 8, L: 11.9, cuerpo: 'c_cuerpo_8', texto: 'Un cartucho más y un tope de goma. Muy usado en tiro deportivo.', datos: dato(8, W, ['Largo del tubo', 'Aproximado']) }),
  mag({ ...M, ...GOMA, id: 'c10', nombre: 'De 10, largo', cap: 10, L: 14.6, agujeros: 10, cuerpo: 'c_cuerpo_10', texto: 'Asoma unos tres centímetros bajo la empuñadura.', datos: dato(10, W, ['Largo del tubo', 'Aproximado']) }),
];
const PIEZAS = [
  pieza('armazon', 'Armazón', 'Exterior', IN, 'Bloque de acero de una pieza con la empuñadura y el guardamonte. Lleva el rótulo de Colt a la derecha.', 'Guía la corredera y sujeta los mandos, las cachas y el cargador.', [['Nombre en inglés', 'Receiver'], ['Largo total', '216 mm'], ['Peso', '1,1 kg sin cartuchos'], ['Autor', 'John Browning'], W], [1.5, -2.4, 0]),
  pieza('dorso', 'Dorso inferior', 'Exterior', IN, 'Pieza trasera con estrías verticales.', 'Se apoya en la palma. En la real aloja el muelle del martillo.', [['Nombre en inglés', 'Mainspring housing'], FO], [-5.2, -5.4, 0]),
  pieza('cola', 'Seguro de empuñadura', 'Exterior', IN, 'Pieza curva con una lengüeta sobre la mano.', 'En la real, si la mano no la aprieta, el gatillo no se mueve.', [['Nombre en inglés', 'Grip safety'], MC], [-5.4, -1.4, 0]),
  pieza('corredera', 'Corredera', 'Exterior', IN, 'Lomo redondo mate, costados cepillados y veinte estrías verticales detrás. Arrástrala hacia atrás en exhibición.', 'Va y vuelve con cada disparo: deja salir la vaina y recoge el siguiente cartucho.', [['Nombre en inglés', 'Slide'], ['Marcas', '«COLT M1991A1» a la izquierda y «COLT GOVERNMENT MODEL» a la derecha'], FO], [-0.6, 4.6, 0]),
  pieza('casquillo', 'Casquillo del cañón', 'Exterior', IN, 'Anillo de la boca, con una uña que baja sobre el tapón.', 'Centra el cañón en la corredera y retiene el tapón del muelle.', [['Nombre en inglés', 'Barrel bushing'], MC], [10.4, 3.6, 0]),
  pieza('tapon', 'Tapón del muelle', 'Interior simplificado', IN, 'Vaso redondo que asoma bajo la boca.', 'Cierra por delante el alojamiento del muelle.', [['Nombre en inglés', 'Recoil spring plug'], MC], [10.4, 0.2, 0], { sym: 'ejeX' }),
  pieza('canon', 'Cañón', 'Interior simplificado', 'Acero pulido', 'Asoma por la ventana de la corredera y por la boca.', 'Guía la bala y le da giro para estabilizarla.', [['Largo', '5 pulgadas (127 mm)'], ['Calibre', '.45 ACP'], ['Velocidad', '≈ 253 m/s con 230 gr'], W], [5.6, 2.2, 0], { sym: 'ejeX' }),
  pieza('muelle', 'Guía con muelle', 'Interior simplificado', 'Acero claro', 'Hélice decorativa con una guía corta.', 'Devuelve la corredera a su posición delantera.', [['Nombre en inglés', 'Recoil spring'], MC], [5.6, -0.4, 0], { sym: 'ejeX' }),
  pieza('nucleo', 'Núcleo visual', 'Interior simplificado', 'Polímero negro', 'Bloque abstracto que rellena el interior.', 'Relleno del juego: ocupa un lugar sin reproducir ningún mecanismo.', [['En el arma real', 'No existe como pieza']], [-3, 1.2, 0], { sym: ['y'] }),
  pieza('cachas', 'Cachas de palisandro', 'Exterior', 'Madera rojiza', 'Dos tapas picadas en rombos, con un rombo liso alrededor de cada tornillo.', 'Dan agarre a los lados de la empuñadura.', [['Nombre en inglés', 'Double diamond grips'], ['Material', 'Palisandro'], FO], [0, -4.4, 6]),
  pieza('cachas_goma', 'Cachas de goma', 'Accesorios', 'Goma negra', 'Tapas negras con picado grueso y un medallón redondo con el logotipo de Colt.', 'Agarran más que las de madera. Son las de la M1991A1.', [['Material', 'Goma'], ['En la real', 'El medallón lleva el potro de Colt'], FO], [0, -4.4, 6], { opcional: true }),
  pieza('tornillos', 'Tornillos de las cachas', 'Exterior', 'Acero pulido', 'Cuatro cabezas redondas con ranura.', 'Fijan las cachas al armazón.', [['Nombre en inglés', 'Grip screws'], ['Cantidad', '4']], [0, -4.4, 9]),
  pieza('gatillo', 'Gatillo', 'Controles', AC, 'Cara curva y estriada. Púlsalo en exhibición para disparar.', 'Es el mando con el que se dispara. Se desliza recto hacia atrás.', [['Tipo', 'Acción simple'], MC], [2.2, -3.4, 4.2]),
  pieza('selector', 'Seguro manual', 'Controles', AC, 'Palanca del lado izquierdo, detrás de la corredera. Púlsala para cambiar de posición.', 'Subida, bloquea el disparo; bajada, la pistola está lista.', [['Nombre en inglés', 'Thumb safety'], ['Lado', 'Izquierdo'], MC], [-2.4, 0.6, -5]),
  pieza('reten', 'Retén de la corredera', 'Controles', AC, 'Palanca del lado izquierdo; su eje asoma por el derecho.', 'Mantiene atrás la corredera al vaciarse el cargador y la suelta después.', [['Nombre en inglés', 'Slide stop'], MC], [2.6, 0.4, -5.4]),
  pieza('boton', 'Botón del cargador', 'Controles', AC, 'Pulsador redondo y cuadriculado, tras el gatillo.', 'Suelta el cargador.', [['Nombre en inglés', 'Magazine catch'], MC], [2.4, -5, -5]),
  pieza('martillo', 'Martillo', 'Controles', AC, 'De espolón, tras la corredera. Al tirar de ella queda amartillado, y cae al apretar el gatillo.', 'En la pistola real golpea la aguja percutora. Es de acción simple: el gatillo solo lo suelta.', [['Nombre en inglés', 'Spur hammer'], MC], [-5.8, 3, 0]),
  pieza('mira_trasera', 'Mira trasera', 'Miras', 'Acero negro', 'Bloque bajo con una muesca y dos puntos blancos.', 'El ojo centra en su muesca la mira delantera.', [['Tipo', 'Fija'], FO], [-2, 7.2, 0]),
  pieza('mira_delantera', 'Mira delantera', 'Miras', 'Acero negro', 'Lámina en rampa con un punto blanco.', 'Se alinea con la trasera para apuntar.', [['Tipo', 'Fija'], FO], [6, 6.6, 0]),
  pieza('pasadores', 'Pasadores', 'Exterior', 'Acero pulido', 'Puntas redondas a ras del armazón.', 'En la real sujetan las piezas interiores. Aquí son decorativos.', [FO], [-2.4, -7, 5]),
  pieza('cargador', 'Cargador', 'Exterior', IN, 'Tubo de una columna con testigos redondos.', 'Guarda los cartuchos y los presenta de uno en uno.', [], [-1.6, -10.4, 0]),
  pieza('base', 'Base del cargador', 'Exterior', IN, 'Remate del cargador.', 'Cierra el cargador por abajo.', [], [-2.2, -12.4, 0]),
];
const N = [0x2b2c2f, 0.6, 0.5], T = [0xa08b66, 0.15, 0.55], O = [0x454b38, 0.15, 0.55];
export const COLT1911 = {
  id: 'colt1911', titulo: '1911', marca: 'Colt', lema: 'La Government del .45 ACP: acero, martillo a la vista y siete cartuchos en una sola columna.', modeloGLB: '/colt1911/recursos/colt1911.glb', E, incl: INCL, corre: 'corredera', dentro: 9.6, vainaReal: true, municionReal: true,
  piezas: PIEZAS, precolocadas: ['nucleo', 'pasadores', 'reten', 'boton', 'gatillo', 'selector', 'martillo', 'mira_delantera', 'mira_trasera', 'tornillos', 'muelle', 'dorso'],
  CARGADORES, piezasDe: piezasCurvo, fondo, primero: 'c7', bajo: -14.6, pulsa: { boton: [0, 0, 0.14, 0] }, pivote: [8.6, -5.2, 0], origenMag: ORIGEN, lejos: 1.4, sube: subeCurvo(E, -1.1, -5.2), paso: 7.2,
  calibres: { '45acp': '.45 ACP' },
  municion: { '45acp': [
    { id: 'fmj', nombre: '230 gr encamisada', tipo: 'fmj', golpe: 1.35, tono: 1, vol: 1, gr: 230, vel: 255, culote: ['COLT', '45 AUTO'], texto: 'La clásica, de punta redonda. Pesada y más lenta que el sonido.' },
    { id: 'hp', nombre: '185 gr punta hueca +P', tipo: 'hp', golpe: 1.45, tono: 1.04, vol: 1.04, gr: 185, vel: 366, fulminante: 'niquel', culote: ['45 AUTO', '+P'], texto: 'Más ligera, rápida y con más presión.' },
    { id: 'lig', nombre: '165 gr encamisada', tipo: 'fmj', golpe: 1.2, tono: 1.05, vol: 0.98, gr: 165, vel: 323, culote: ['45', 'AUTO'], texto: 'La más ligera de las tres, con menos retroceso.' },
  ] },
  MODOS: { seguro: { nombre: 'Seguro', giro: 0.24 }, semi: { nombre: 'Semi', giro: 0 } }, modo: 'semi',
  TIRO: { semi: { tiros: 1, cadencia: 0.08, ciclo: 0.07, golpe: 2.4 } }, rpm: null, rpmNota: 'Semiautomática: un tiro por pulsación',
  moviles: ['corredera', 'mira_trasera', 'mira_delantera', 'casquillo', 'tapon'], tira: ['corredera', 'mira_trasera', 'mira_delantera', 'casquillo', 'tapon'], recorrido: 4.7, comprime: { pieza: 'muelle', atras: 9.1, delante: 18.8 }, boca: [19.62, 0, 0], bocaLarga: [19.62, 0, 0], ventana: [8.6, 0.6, 1.1],
  acabados: { inox: null, negro: { inox_c: N, inox_m: N, inox_a: N, mando_c: [0x3a3b3e, 0.7, 0.45] }, bitono: { inox_c: T, inox_m: T, inox_a: O, mando_c: [0x5a5b5e, 0.8, 0.42] } }, piezasAcabado: { bitono: { inox_m: { dorso: O, cola: [0x77787b, 0.8, 0.42], casquillo: [0x333437, 0.6, 0.5] } } },
  equipo: [
    { id: 'acabado', nombre: 'Acabado', valor: 'inox', opciones: [['inox', 'Inoxidable'], ['negro', 'Negro mate'], ['bitono', 'Arena y verde']] },
    { id: 'cachas', nombre: 'Cachas', valor: 'cachas', opciones: [['cachas', 'Palisandro'], ['cachas_goma', 'Goma negra']] },
  ], hojas: {}, martillo: 0.86, miras: { y: 1.6, delante: 18.4, ojo: -24 }, agarre: [2.4, -7, 0], planas: ['base', 'nucleo', 'mira_delantera', 'mira_trasera', 'selector', 'reten', 'boton', 'gatillo', 'pasadores', 'tornillos', 'martillo', 'dorso', 'casquillo'],
};
