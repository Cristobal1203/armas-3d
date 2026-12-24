// SIG Sauer P211-GTO: piezas, cargadores, munición y modos. Datos de la marca y de las pruebas publicadas; formas y colores, de las fotos de referencia.
import { pieza, mag, piezasCurvo, subeCurvo, fondo, F } from '../../src/data/comun.js';
const S = F('sigsauer.com'), R = F('American Rifleman'), U = F('SSUSA'), FO = F('Fotos de referencia'), NE = 'Negro mate', AL = 'Aluminio negro';
const E = 1;
/** Inclinación de la empuñadura y punto donde empiezan los labios del cargador. */
export const INCL = 0.32, ORIGEN = [4.55, -0.95];
const M = { cal: '9mm', R: 4000, e: 'pv', sesgo: 0.331, mat: 'dlc', matLabios: 'acero_negro', acabado: 'Acero negro', claro: false, matBase: 'polimero_negro', hd: true, estilo: 'p320', placa: 'placa_9mm', elevador: 'elevador_p320', colorElevador: 'naranja', cuerpo: 'p2_cuerpo', L: 12.3 };
const cuerpo = { texto: 'Tubo de acero negro del patrón de la P320, estrecho arriba y con testigos en el dorso.', funcion: 'Aloja los cartuchos en dos columnas alternas. Por los agujeros del dorso se ven los que quedan.' }, elevador = { texto: 'Naranja, para ver de un vistazo que el cargador está vacío.', datos: [['Nombre en inglés', 'Follower'], ['Color', 'Naranja'], FO] };
const base = (nombre, texto) => ({ cuerpo, elevador, base: { nombre, acabado: 'Polímero negro', texto, datos: [['Nombre en inglés', 'Base pad'], ['Material', 'Polímero'], FO] } });
const dato = (n, o) => [['Capacidad', String(n)], ['Calibre', '9×19 mm'], ['Patrón', 'El de la SIG P320'], ['Columnas', '2, alternas'], ...o];
const baja = { hdh: 0.85, alto: 1.15, base: 'base_p2b', piezas: base('Base plana', 'Baja, casi a ras del embudo.') }, alta = { hdh: 2.45, alto: 2.75, pie: -1.95, base: 'base_p2a', piezas: base('Base alargada', 'Alta y negra, con un escalón y nervios en la mitad de abajo.') };
export const CARGADORES = [
  mag({ ...M, ...alta, id: 'p2_21', nombre: 'De 21, de serie', cap: 21, texto: 'La pistola viene con dos de estos y uno de 23.', datos: dato(21, [['Vienen', '2'], S]) }),
  mag({ ...M, ...alta, hdh: 2.95, alto: 3.25, pie: -2.45, base: 'base_p2c', id: 'p2_23', nombre: 'De 23, de serie', cap: 23, texto: 'El más grande de los tres que vienen en la caja.', datos: dato(23, [['Viene', '1'], S]) }),
  mag({ ...M, ...baja, id: 'p2_17', nombre: 'De 17, de la P320', cap: 17, texto: 'El de la P320 grande: también encaja en la P211.', datos: dato(17, [S]) }),
  mag({ ...M, ...baja, id: 'p2_10', nombre: 'De 10, limitado', cap: 10, texto: 'Para los lugares donde la ley limita la capacidad.', datos: dato(10, [S]) }),
  mag({ ...M, ...baja, id: 'p2_30', nombre: 'De 30, extendido', cap: 30, L: 17.2, cuerpo: 'p2_cuerpo30', texto: 'El largo de la P320. Asoma mucho por debajo.', datos: dato(30, [['Largo del tubo', 'Estimado'], S]) }),
];
const PIEZAS = [
  pieza('armazon', 'Armazón', 'Exterior', NE, 'Bloque de acero que llega hasta la boca, con una acanaladura larga, carril de tres ranuras y los rótulos de la marca.', 'Guía la corredera y sujeta la empuñadura. Su peso delante reduce el salto al disparar.', [['Nombre en inglés', 'Frame with full-length dust cover'], ['Material', 'Acero'], ['Largo total', '216 mm (8,5 pulgadas)'], ['Peso', '1,3 kg (45,9 onzas)'], S, R], [2, -1.8, 0]),
  pieza('empunadura', 'Módulo de la empuñadura', 'Exterior', 'Aleación, negro mate', 'De metal, con el guardamonte cuadrado y estrías delante y detrás.', 'Se agarra con la mano y aloja el cargador.', [['Nombre en inglés', 'Alloy grip module'], ['Material', 'Aleación de aluminio'], S], [0, -4.6, 0]),
  pieza('cachas', 'Cachas de G10', 'Exterior', 'G10 negro', 'Dos placas de Hogue: picado fino arriba, escamas abajo y el recuadro «GTO».', 'Dan agarre a los lados de la empuñadura.', [['Nombre en inglés', 'G10 grip panels'], ['Marca', 'Hogue'], ['Material', 'Fibra de vidrio y resina'], S, U], [0, -3.4, 6.4]),
  pieza('brocal', 'Embudo acampanado', 'Exterior', AL, 'Óvalo ancho que se abre por los cuatro lados, con el borde biselado.', 'Dirige el cargador hacia dentro para recargar más deprisa. Se puede quitar.', [['Nombre en inglés', 'Removable magwell'], S, FO], [-0.6, -8, 0], { opcional: true }),
  pieza('cola', 'Cola de castor y seguro de empuñadura', 'Exterior', NE, 'Curva y larga, con la tecla del seguro debajo.', 'Aparta la mano del martillo. En la pistola real, la tecla se aprieta al empuñarla.', [['Nombre en inglés', 'Beavertail grip safety'], ['Seguro de empuñadura', 'Sí'], R], [-5.4, -0.6, 0]),
  pieza('corredera', 'Corredera', 'Exterior', NE, 'Costados biselados, escamas inclinadas detrás y cinco cortes delante que muerden el canto. Acaba antes del compensador. Arrástrala hacia atrás en exhibición.', 'Va y vuelve con cada disparo: deja salir la vaina y recoge el siguiente cartucho.', [['Nombre en inglés', 'Slide'], ['Material', 'Acero inoxidable'], S, FO], [-0.6, 4.4, 0]),
  pieza('extractor', 'Extractor', 'Exterior', NE, 'Barra larga encajada en el lado derecho, hasta la ventana.', 'En la pistola real engancha la vaina para sacarla de la recámara.', [['Nombre en inglés', 'External extractor'], ['Tipo', 'Externo'], FO], [0.6, 5.2, 5]),
  pieza('canon', 'Cañón con compensador Mach3D', 'Interior simplificado', NE, 'Cañón grueso, sin casquillo. El compensador lleva una boca inclinada a cada lado, dos arriba y láminas dentro. Al moverse la corredera, se queda delante.', 'Guía la bala y le da giro. El compensador lanza gases hacia arriba y a los lados para que la boca suba menos: un 30 %, según la marca.', [['Nombre en inglés', 'Bull barrel, Mach3D compensator'], ['Largo del cañón', '112 mm (4,4 pulgadas)'], ['Compensador', 'Impreso en 3D, en metal'], S, U], [6.4, 2.2, 0]),
  pieza('muelle', 'Guía con muelle', 'Interior simplificado', NE, 'Hélice decorativa bajo el cañón.', 'Devuelve la corredera a su posición delantera.', [['Nombre en inglés', 'Recoil spring and guide rod'], FO], [6.6, -0.2, 0], { sym: 'ejeX' }),
  pieza('nucleo', 'Núcleo visual', 'Interior simplificado', 'Acero claro', 'Bloque abstracto que rellena el interior.', 'Relleno del juego: ocupa un lugar sin reproducir ningún mecanismo.', [['En el arma real', 'No existe como pieza']], [-3, 1.4, 0], { sym: ['y'] }),
  pieza('gatillo', 'Gatillo', 'Controles', AL, 'Plano por delante y con dos ventanas. Púlsalo en exhibición para disparar.', 'Es el mando con el que se dispara. Se desliza recto hacia atrás.', [['Nombre en inglés', 'Flat skeletonized trigger'], ['Peso', 'De 3,5 a 4 libras (1,6 a 1,8 kg)'], S], [1.8, -2.4, 4.2]),
  pieza('selector', 'Seguro manual', 'Controles', NE, 'Palanca ancha con escalones a los dos lados. Púlsala para cambiar de posición.', 'Subida, bloquea el disparo; bajada, la pistola está lista.', [['Nombre en inglés', 'Ambidextrous thumb safety'], ['Lados', 'Los dos'], S], [-1.8, 0.4, 4.6]),
  pieza('reten', 'Retén de la corredera', 'Controles', NE, 'Placa con el apoyo del dedo detrás y su eje a la vista.', 'Mantiene atrás la corredera al vaciarse el cargador y la suelta después.', [['Nombre en inglés', 'Slide catch'], FO], [2.6, 0.6, -5]),
  pieza('boton', 'Botón del cargador', 'Controles', NE, 'Redondo y picado en el lado izquierdo.', 'Suelta el cargador.', [['Nombre en inglés', 'Magazine release'], FO], [2.2, -4, -4.6]),
  pieza('martillo', 'Martillo', 'Controles', NE, 'Calado, tras la corredera. Al tirar de ella queda amartillado, y cae al apretar el gatillo.', 'En la pistola real golpea la aguja percutora. Es de acción simple: el gatillo solo lo suelta.', [['Nombre en inglés', 'Skeletonized hammer'], FO], [-5.6, 3.4, 0]),
  pieza('visor', 'Visor ROMEO-X Pro', 'Accesorios', AL, 'Caja cerrada con la lente verdosa, dos botones a la izquierda y la tapa redonda de la pila a la derecha. Va encajado en la corredera.', 'Proyecta un punto rojo que indica hacia dónde se apunta. Al ser cerrado, no le entra suciedad.', [['Marca', 'SIG Sauer'], ['Modelo', 'ROMEO-X Pro'], ['Tipo', 'Punto rojo cerrado'], S, FO], [-1.4, 8.6, 0], { opcional: true }),
  pieza('mira_trasera', 'Mira trasera', 'Miras', NE, 'Alta, con la cara estriada contra reflejos. Va con la tapa del visor.', 'El ojo centra en su muesca la mira delantera.', [['Nombre en inglés', 'Rear sight'], FO], [-3, 6.8, 0], { opcional: true }),
  pieza('mira_delantera', 'Mira delantera', 'Miras', NE, 'Con una varilla de fibra verde.', 'Se alinea con la muesca trasera. La fibra recoge la luz y brilla.', [['Nombre en inglés', 'Fiber-optic front sight'], S], [6.6, 5.2, 0]),
  pieza('placa_optica', 'Tapa del visor', 'Exterior', NE, 'Placa con dos tornillos, delante de la mira trasera.', 'Cubre el hueco donde se atornilla el visor.', [['Nombre en inglés', 'Optic cover plate'], FO], [1.2, 6.6, 0], { opcional: true }),
  pieza('linterna', 'Linterna TLR-1 HL', 'Accesorios', AL, 'Cuerpo rectangular y cabeza redonda con aletas, montada en el carril.', 'Ilumina lo que hay delante.', [['Marca', 'Streamlight'], ['Modelo', 'TLR-1 HL']], [6, -4.8, 0], { opcional: true }),
  pieza('tornillos', 'Tornillos de las cachas', 'Exterior', NE, 'Dos a cada lado, con hueco de estrella.', 'Fijan las cachas a la empuñadura.', [['Nombre en inglés', 'Grip screws'], FO], [0, -1.6, 6]),
  pieza('pasadores', 'Tornillo del guardamonte', 'Exterior', NE, 'Pequeño, en la esquina de delante.', 'Une el guardamonte al armazón.', [FO], [3.4, -4.4, 4]),
  pieza('cargador', 'Cargador', 'Exterior', 'Acero negro', 'Tubo de acero con testigos de carga.', 'Guarda los cartuchos y los presenta de uno en uno.', [], [-1.6, -10.4, 0]),
  pieza('base', 'Base del cargador', 'Exterior', 'Polímero negro', 'Remate del cargador.', 'Cierra el cargador por abajo y ayuda a meterlo de un golpe.', [], [-2.2, -13, 0]),
];
const mueve = ['corredera', 'mira_delantera', 'mira_trasera', 'placa_optica', 'visor', 'extractor'];
/** Acabados sobre las versiones de la marca: [color, metal, rugosidad]. */
const NG = [0x34363a, 0.75, 0.42], PL = [0xb9bbbe, 0.88, 0.32], ARENA = [0xa08762, 0.25, 0.52], ORO = [0xcf9f4e, 0.95, 0.27], AZUL = [0x2c5fae, 0.85, 0.32];
export const P211 = {
  id: 'p211', titulo: 'P211-GTO', marca: 'SIG Sauer', lema: 'La 2011 de SIG: acero hasta la boca, compensador Mach3D, embudo ancho y visor cerrado ROMEO-X Pro.', modeloGLB: '/p211/recursos/p211.glb', E, incl: INCL, corre: 'corredera', dentro: 11,
  piezas: PIEZAS, precolocadas: ['nucleo', 'pasadores', 'reten', 'boton', 'gatillo', 'selector', 'martillo', 'mira_delantera', 'extractor', 'tornillos', 'muelle'],
  CARGADORES, piezasDe: piezasCurvo, fondo, primero: 'p2_21', bajo: -15.9, pulsa: { boton: [0, 0, 0.14, 0] }, pivote: [8.6, -5.6, 0], origenMag: ORIGEN, lejos: 1.45, sube: subeCurvo(E, -0.95, -5.6), paso: 7.4,
  calibres: { '9mm': '9×19 mm' },
  municion: { '9mm': [
    { id: 'fmj', culote: ['SIG', '9MM LUGER'], fulminante: 'niquel', nombre: '115 gr encamisada', tipo: 'fmj', golpe: 0.95, tono: 1, vol: 1, gr: 115, vel: 361, texto: 'SIG Elite Ball, la habitual para practicar.' },
    { id: 'match', culote: ['SIG', '9MM LUGER'], fulminante: 'niquel', nombre: '124 gr encamisada', tipo: 'fmj', golpe: 1, tono: 0.98, vol: 1.02, gr: 124, vel: 351, texto: 'Mueve bien una pistola con compensador.' },
    { id: 'hp', culote: ['SIG', '9MM LUGER'], fulminante: 'niquel', nombre: '147 gr punta hueca', tipo: 'hp', golpe: 0.88, tono: 0.94, vol: 0.9, gr: 147, vel: 300, texto: 'Pesada y lenta: no llega a la velocidad del sonido.' },
  ] },
  MODOS: { seguro: { nombre: 'Seguro', giro: 0.24 }, semi: { nombre: 'Semi', giro: 0 } }, modo: 'semi',
  TIRO: { semi: { tiros: 1, cadencia: 0.07, ciclo: 0.06, golpe: 2 } }, rpm: null, rpmNota: 'Semiautomática: un tiro por pulsación',
  moviles: mueve, tira: mueve, recorrido: 4.1, boca: [18.95, 0, 0], bocaLarga: [18.95, 0, 0], ventana: [8.34, 0.55, 1.12], frenoArriba: [18.15], frenoLados: true, juntas: { mira_trasera: 'placa_optica' },
  acabados: { gris: null, negro: { metal_p: NG, comp_p: NG, bast_p: NG, mando_p: NG, mag_p: NG }, plata: { metal_p: NG, comp_p: NG, bast_p: NG, mando_p: NG, mag_p: PL, gat_p: PL }, arena: { metal_p: ARENA, bast_p: ARENA, comp_p: ARENA }, oro: { metal_p: NG, bast_p: NG, gat_p: ORO, mag_p: ORO, mando_p: ORO, comp_p: ORO }, azul: { metal_p: NG, bast_p: NG, comp_p: AZUL }, acero: { metal_p: PL, bast_p: [0xa9abae, 0.8, 0.4], comp_p: PL, mag_p: PL } },
  equipo: [
    { id: 'visor', nombre: 'Miras', valor: 'visor', opciones: [['visor', 'ROMEO-X Pro'], ['placa_optica', 'De hierro']] },
    { id: 'embudo', nombre: 'Embudo', valor: 'brocal', opciones: [['brocal', 'Acampanado'], ['', 'Sin embudo']] },
    { id: 'acabado', nombre: 'Acabado', valor: 'gris', opciones: [['gris', 'Gris grafito'], ['negro', 'Negro'], ['plata', 'Detalles plateados'], ['arena', 'Arena'], ['oro', 'Detalles dorados'], ['azul', 'Compensador azul'], ['acero', 'Plateado']] },
    { id: 'delante', nombre: 'Carril', valor: '', opciones: [['', 'Nada'], ['linterna', 'Linterna']] },
  ],
  hojas: {}, martillo: 0.8, miras: { y: 1.7, delante: 15.9, ojo: -24 }, agarre: [2.7, -7.4, 0], planas: ['base', 'nucleo', 'mira_delantera', 'mira_trasera', 'placa_optica', 'visor', 'selector', 'reten', 'boton', 'gatillo', 'pasadores', 'tornillos', 'martillo', 'brocal', 'extractor', 'cachas'],
};
