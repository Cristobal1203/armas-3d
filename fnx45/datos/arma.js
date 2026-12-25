// FN FNX-45 Tactical: piezas, cargadores, munición y modos. Datos de la marca y de las pruebas publicadas; formas y colores, de las fotos de referencia.
import { pieza, mag, piezasCurvo, subeCurvo, fondo, F } from '../../src/data/comun.js';
const N = F('FN America'), W = F('Wikipedia'), R = F('American Rifleman'), I = F('Shooting Illustrated'), FO = F('Fotos de referencia'), AR = 'Acero inoxidable, color arena', PO = 'Polímero color tierra', NE = 'Negro mate', E = 1;
/** Inclinación de la empuñadura y punto donde empiezan los labios del cargador. */
export const INCL = 0.31, ORIGEN = [4.35, -0.95];
const M = { cal: '45acp', tubo: '45acp_dos', R: 4000, e: 'fnx', L: 11.75, alto: 1.5, testigos: 15, mat: 'acero_fnx', matLabios: 'acero_fnx', acabado: 'Acero negro pulido', claro: false, matBase: 'arena_pol', placa: 'fx_placa', elevador: 'fx_elevador', base: 'fx_base', cuerpo: 'fx_cuerpo', marcas: [['45 ACP', 9.4, 1.5, 0.26]], tintaMarca: 'grabado' };
const cuerpo = { texto: 'Tubo ancho de acero pulido, con un pliegue en V bajo los labios y dos filas de agujeros numerables detrás.', funcion: 'Aloja los cartuchos del .45 en dos columnas alternas. Por los agujeros del dorso se ven los que quedan.' }, elevador = { texto: 'Pieza negra con la parte de arriba inclinada.', datos: [['Nombre en inglés', 'Follower'], ['Material', 'Polímero'], FO] };
const zapata = { cuerpo, elevador, base: { acabado: PO, texto: 'Zapata del color del armazón, con el frente saliente. Continúa la línea de la empuñadura.', datos: [['Nombre en inglés', 'Base pad'], ['Material', 'Polímero'], FO] } };
const dato = (n, ...o) => [['Capacidad', String(n)], ['Calibre', '.45 ACP'], ['Columnas', '2, alternas'], ...o];
export const CARGADORES = [
  mag({ ...M, piezas: zapata, id: 'fx15', nombre: 'De 15, de serie', cap: 15, texto: 'El que trae la pistola: quince del .45 sin asomar de la empuñadura.', datos: dato(15, ['Vienen', '2'], N) }),
  mag({ ...M, piezas: zapata, id: 'fx15p', nombre: 'De 15, plateado', cap: 15, cuerpo: 'fx_cuerpo_p', mat: 'inox', matLabios: 'inox', acabado: 'Acero inoxidable', texto: 'El mismo cargador sin pavonar, también de la marca.', datos: dato(15, FO) }),
  mag({ ...M, piezas: zapata, id: 'fx10', nombre: 'De 10, limitado', cap: 10, testigos: 10, cuerpo: 'fx_cuerpo_10', texto: 'Para los lugares donde la ley limita la capacidad. Por fuera mide lo mismo.', datos: dato(10, N) }),
  mag({ ...M, id: 'fx15l', nombre: 'De 15, base larga', cap: 15, larga: true, alto: 3.35, base: 'fx_base_l', matBase: 'polimero_negro', texto: 'Con la base negra y alta de una de tus fotos. Es de otra marca: puede que admita más, pero no encontré el dato y se deja en quince.', datos: dato(15, ['Capacidad real', 'Sin confirmar'], FO), piezas: { cuerpo, elevador, base: { acabado: 'Negro mate', texto: 'Bloque alto con cuatro estrías a cada lado.', datos: [['Nombre en inglés', 'Extended base pad'], FO] } } }),
];
const PIEZAS = [
  pieza('armazon', 'Armazón', 'Exterior', PO, 'De polímero, con carril de cuatro ranuras, guardamonte redondo y puntas de diamante alrededor del óvalo de FN.', 'Guía la corredera y sujeta los mandos y el cargador.', [['Nombre en inglés', 'Frame'], ['Material', 'Polímero con carriles de acero'], ['Largo total', '218 mm (8,6 pulgadas)'], ['Peso', '944 g (33,3 onzas), con el cargador vacío'], N, I], [2, -2.2, 0]),
  pieza('dorso', 'Dorso de la empuñadura', 'Exterior', PO, 'Pieza trasera con púas y un ojal para el cordón.', 'Se cambia por otra para ajustar la empuñadura a la mano.', [['Nombre en inglés', 'Interchangeable backstrap'], ['En la caja', 'Varios, lisos y con relieve'], N], [-5.4, -4.6, 0]),
  pieza('corredera', 'Corredera', 'Exterior', AR, 'Con «FNX-45 TACTICAL», el óvalo de FN y el calibre a la izquierda, y la dirección de la fábrica a la derecha. Diez escamas detrás y once cortes delante. Arrástrala hacia atrás en exhibición.', 'Va y vuelve con cada disparo: deja salir la vaina y recoge el siguiente cartucho.', [['Nombre en inglés', 'Slide'], ['Material', 'Acero inoxidable'], N, FO], [-0.6, 4.6, 0]),
  pieza('extractor', 'Extractor', 'Exterior', NE, 'Barra negra con la cabeza redonda, en el lado derecho.', 'En la pistola real engancha la vaina para sacarla de la recámara.', [['Nombre en inglés', 'External extractor'], ['Tipo', 'Externo'], N], [0.6, 5.4, 5]),
  pieza('canon', 'Cañón roscado', 'Interior simplificado', NE, 'Asoma por delante de la corredera y acaba en rosca.', 'Guía la bala y le da giro. La rosca sirve para poner un silenciador.', [['Nombre en inglés', 'Threaded barrel'], ['Largo', '135 mm (5,3 pulgadas)'], ['Rosca', '0,578 × 28'], ['Giro', 'Una vuelta en 16 pulgadas'], N], [6.6, 2.4, 0]),
  pieza('muelle', 'Guía con muelle', 'Interior simplificado', NE, 'Hélice decorativa bajo el cañón.', 'Devuelve la corredera a su posición delantera.', [['Nombre en inglés', 'Recoil spring and guide rod'], FO], [6.6, -0.4, 0], { sym: 'ejeX' }),
  pieza('nucleo', 'Núcleo visual', 'Interior simplificado', 'Acero claro', 'Bloque abstracto que rellena el interior.', 'Relleno del juego: ocupa un lugar sin reproducir ningún mecanismo.', [['En el arma real', 'No existe como pieza']], [-3, 1.4, 0], { sym: ['y'] }),
  pieza('gatillo', 'Gatillo', 'Controles', NE, 'Curvo, con el tope detrás. Púlsalo en exhibición para disparar.', 'Es el mando con el que se dispara. Con el martillo bajado hace doble recorrido: primero lo levanta y luego lo suelta.', [['Nombre en inglés', 'Trigger'], ['Acción', 'Doble y simple'], N], [1.8, -2.6, 4.2]),
  pieza('selector', 'Seguro y desamartillador', 'Controles', NE, 'Palanca con forma de lágrima a los dos lados. Púlsala para cambiar de posición.', 'Subida, bloquea el disparo y tapa el punto rojo. Bajada, la pistola está lista. Empujada más abajo, baja el martillo sin disparar.', [['Nombre en inglés', 'Ambidextrous safety/decocker'], ['Lados', 'Los dos'], N], [-1.8, 0.6, 4.8]),
  pieza('reten', 'Retén de la corredera', 'Controles', NE, 'Pequeño y estriado, a los dos lados.', 'Mantiene atrás la corredera al vaciarse el cargador y la suelta después.', [['Nombre en inglés', 'Slide stop'], ['Lados', 'Los dos'], N], [1.4, 1.4, -5]),
  pieza('boton', 'Botón del cargador', 'Controles', NE, 'Ovalado y rayado, a los dos lados.', 'Suelta el cargador.', [['Nombre en inglés', 'Magazine release'], ['Lados', 'Los dos'], N], [2.2, -4.4, -4.6]),
  pieza('desmontaje', 'Palanca de desmontaje', 'Controles', NE, 'Aleta estriada a la izquierda; a la derecha solo asoma su eje.', 'Girada un cuarto de vuelta, deja salir la corredera para limpiar.', [['Nombre en inglés', 'Takedown lever'], FO], [4.4, 0.2, -5]),
  pieza('pasadores', 'Pasador', 'Exterior', NE, 'Cabeza pequeña sobre el gatillo.', 'Une piezas interiores al armazón.', [FO], [3.4, -2.6, 4.4]),
  pieza('martillo', 'Martillo', 'Controles', NE, 'De anillo, tras la corredera. Al tirar de ella queda amartillado, y cae al apretar el gatillo.', 'En la pistola real golpea la aguja percutora.', [['Nombre en inglés', 'Ring hammer'], ['Tipo', 'Externo'], N], [-5.6, 3.4, 0]),
  pieza('mira_trasera', 'Mira trasera', 'Miras', NE, 'Alta, con dos puntos blancos de centro verde.', 'El ojo centra en su muesca la mira delantera. Su altura salva el visor y el silenciador.', [['Nombre en inglés', 'High-profile night sights'], ['Puntos', 'Tritio, brillan en la oscuridad'], N], [-3, 6.8, 0]),
  pieza('mira_delantera', 'Mira delantera', 'Miras', NE, 'Alta, con un punto blanco de centro verde.', 'Se alinea con la muesca trasera.', [['Nombre en inglés', 'Front sight'], ['Punto', 'Tritio'], N], [6.6, 5.2, 0]),
  pieza('placa_optica', 'Tapa del visor', 'Exterior', AR, 'Placa del color de la corredera, con dos tornillos.', 'Cubre el hueco donde se atornilla el visor.', [['Nombre en inglés', 'Optic cover plate'], R], [1.2, 6.8, 0], { opcional: true }),
  pieza('visor', 'Visor Viper', 'Accesorios', NE, 'Punto rojo abierto y bajo, con los botones a la izquierda. Es el de una de tus fotos.', 'Proyecta un punto rojo que indica hacia dónde se apunta.', [['Marca', 'Vortex'], ['Modelo', 'Viper'], ['Tipo', 'Punto rojo abierto'], FO], [-1.4, 8.6, 0], { opcional: true }),
  pieza('protector', 'Protector de rosca', 'Accesorios', NE, 'Anillo moleteado en rombos en la punta del cañón.', 'Cubre la rosca cuando no hay silenciador.', [['Nombre en inglés', 'Thread protector'], N], [11, 1.6, 0], { opcional: true, sym: 'ejeX' }),
  pieza('silenciador', 'Silenciador Osprey 45', 'Accesorios', NE, 'De caja alta y descentrada, para no tapar las miras.', 'Reduce el ruido del disparo. En el juego lo vuelve más grave y apaga el destello.', [['Marca', 'SilencerCo'], ['Modelo', 'Osprey 45'], ['Medidas', 'Aproximadas']], [14, 1.6, 0], { opcional: true }),
  pieza('linterna', 'Linterna TLR-1 HL', 'Accesorios', 'Aluminio color tierra', 'Cuerpo rectangular y cabeza redonda, del tono de la pistola, como en tu foto.', 'Ilumina lo que hay delante.', [['Marca', 'Streamlight'], ['Modelo', 'TLR-1 HL'], FO], [6, -4.8, 0], { opcional: true }),
  pieza('cargador', 'Cargador', 'Exterior', 'Acero negro pulido', 'Tubo ancho de acero con testigos de carga.', 'Guarda los cartuchos y los presenta de uno en uno.', [], [-1.6, -10.4, 0]),
  pieza('base', 'Base del cargador', 'Exterior', PO, 'Remate del cargador.', 'Cierra el cargador por abajo y ayuda a meterlo de un golpe.', [], [-2.2, -13, 0]),
];
const mueve = ['corredera', 'mira_delantera', 'mira_trasera', 'placa_optica', 'visor', 'extractor'];
/** Acabados que vende o vendió la marca: [color, metal, rugosidad]. */
const CN = [0x36373a, 0.55, 0.47], PN = [0x27282a, 0, 0.62], GN = [0x8b8d91, 0.4, 0.55];
export const FNX45 = {
  id: 'fnx45', titulo: 'FNX-45 Tactical', marca: 'FN Herstal', lema: 'La .45 más completa de FN: quince cartuchos, cañón roscado, miras altas de tritio y corredera preparada para visor.', modeloGLB: '/fnx45/recursos/fnx45.glb', E, incl: INCL, corre: 'corredera', dentro: 10.8,
  piezas: PIEZAS, precolocadas: ['nucleo', 'pasadores', 'reten', 'boton', 'gatillo', 'selector', 'martillo', 'mira_delantera', 'mira_trasera', 'extractor', 'placa_optica'],
  CARGADORES, piezasDe: piezasCurvo, fondo, primero: 'fx15', bajo: -14.2, pulsa: { boton: [0, 0, 0.12, 0] }, pivote: [8.6, -5.6, 0], origenMag: ORIGEN, lejos: 1.45, sube: subeCurvo(E, -0.95, -5.6), paso: 7.4,
  calibres: { '45acp': '.45 ACP' },
  municion: { '45acp': [
    { id: 'fmj', culote: ['FC', '45 AUTO'], nombre: '230 gr encamisada', tipo: 'fmj', golpe: 1.3, tono: 1, vol: 1, gr: 230, vel: 255, texto: 'La clásica, de punta redonda. Como no supera la velocidad del sonido, va muy bien con silenciador.' },
    { id: 'hp', culote: ['SPEER', '45 AUTO'], fulminante: 'niquel', nombre: '230 gr punta hueca', tipo: 'hp', golpe: 1.32, tono: 0.99, vol: 1.01, gr: 230, vel: 271, texto: 'Se abre al dar en el blanco. Mismo peso que la de practicar.' },
    { id: 'hpp', culote: ['45 AUTO', '+P'], fulminante: 'niquel', nombre: '185 gr punta hueca +P', tipo: 'hp', golpe: 1.45, tono: 1.04, vol: 1.05, gr: 185, vel: 347, texto: 'Más ligera, rápida y con más presión. La marca pensó esta pistola para admitirla.' },
  ] },
  MODOS: { seguro: { nombre: 'Seguro', giro: 0.32 }, semi: { nombre: 'Semi', giro: 0 } }, modo: 'semi', dobleAccion: true, abatible: -0.3,
  TIRO: { semi: { tiros: 1, cadencia: 0.08, ciclo: 0.066, golpe: 2.3 } }, rpm: null, rpmNota: 'Semiautomática: un tiro por pulsación',
  moviles: mueve, tira: mueve, recorrido: 4.5, boca: [20.05, 0, 0], bocaLarga: [38.95, 0, 0], ventana: [8.5, 0.55, 1.28],
  acabados: { arena: null, bitono: { arena_corr: CN, grabado_fnx: GN }, negro: { arena_corr: CN, arena_pol: PN, arena_luz: PN, relieve_fnx: [0x55575b, 0, 0.6], grabado_fnx: GN } },
  equipo: [
    { id: 'acabado', nombre: 'Acabado', valor: 'arena', opciones: [['arena', 'Arena'], ['bitono', 'Corredera negra'], ['negro', 'Negro']] },
    { id: 'boca', nombre: 'Boca', valor: 'protector', opciones: [['protector', 'Protector de rosca'], ['silenciador', 'Silenciador'], ['', 'Rosca al aire']] },
    { id: 'visor', nombre: 'Visor', valor: 'placa_optica', opciones: [['placa_optica', 'Solo miras'], ['visor', 'Punto rojo Viper']] },
    { id: 'delante', nombre: 'Carril', valor: '', opciones: [['', 'Nada'], ['linterna', 'Linterna']] },
  ],
  hojas: {}, martillo: 0.75, miras: { y: 2.1, delante: 16.5, ojo: -24 }, agarre: [2, -7.4, 0], planas: ['base', 'nucleo', 'mira_delantera', 'mira_trasera', 'placa_optica', 'visor', 'selector', 'reten', 'boton', 'gatillo', 'pasadores', 'martillo', 'extractor', 'desmontaje', 'dorso', 'protector'],
};
