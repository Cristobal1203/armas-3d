// FN Five-seveN Mk3 MRD coyote (FDE): piezas, cargadores, munición, modos y accesorios. Datos publicados por FN Herstal, FN America y prensa.
import { pieza, mag, piezasCurvo, subeCurvo, fondo, F } from '../../src/data/comun.js';
const FN = F('fnherstal.com'), FA = F('fnamerica.com'), GEN = F('Prensa especializada'), CO = 'Polímero coyote', CM = 'Coyote mate', PO = 'Polímero negro', AC = 'Acero negro';
const E = 1;
/** Inclinación de la empuñadura y punto donde empiezan los labios del cargador. */
export const INCL = 0.24, ORIGEN = [5.75, -0.9];
const M57 = { cal: '57', R: 4000, e: 'fn', mat: 'polimero_negro', matLabios: 'polimero_negro', acabado: PO, claro: false, base: 'base_fn', sesgo: 0.33, pie: 0.95 };
export const CARGADORES = [
  mag({ ...M57, id: 'fn20', nombre: 'De 20', cap: 20, L: 11.2, cuerpo: 'f_cuerpo_20', texto: 'El de serie: polímero negro con testigos a la izquierda y zapata inclinada que remata la empuñadura.', datos: [['Capacidad', '20'], ['Calibre', '5,7×28 mm'], ['Material', 'Polímero'], ['Columnas', '2, alternas'], FN] }),
  mag({ ...M57, id: 'fn10', nombre: 'De 10', cap: 10, L: 11.2, cuerpo: 'f_cuerpo_10', texto: 'Por fuera mide lo mismo que el de 20, pero admite 10 cartuchos.', datos: [['Capacidad', '10'], ['Calibre', '5,7×28 mm'], ['Uso', 'Lugares que limitan la capacidad'], F('gunmagwarehouse.com')] }),
  mag({ ...M57, id: 'fn30', nombre: 'De 30, coyote', cap: 30, L: 15.6, cuerpo: 'f_cuerpo_30', mat: 'coyote', matBase: 'coyote', base: 'base_fn_coyote', acabado: CO, texto: 'Cargador largo de ProMag en coyote. Sobresale por debajo de la empuñadura.', datos: [['Marca', 'ProMag'], ['Capacidad', '30'], ['Calibre', '5,7×28 mm'], ['Anunciado para', 'Five-seveN USG; no consta para la Mk3'], F('midwestgunworks.com')] }),
];
const PIEZAS = [
  pieza('armazon', 'Armazón', 'Exterior', CO, 'Cuerpo de polímero con empuñadura rugosa, guardamonte anguloso y carril delantero.', 'Une todos los mandos, guía el cargador y ofrece dónde sujetar la pistola.', [['Nombre en inglés', 'Frame'], ['Material', 'Polímero'], ['Carril', 'MIL-STD-1913'], ['Largo total', '208 mm'], ['Alto', '145 mm'], ['Peso vacía', '714 g'], FN, FA], [0, -2.4, 0]),
  pieza('lomo', 'Dorso de la empuñadura', 'Exterior', CO, 'Pieza trasera con estrías horizontales y puntos en relieve.', 'Se apoya en la palma. Cambiarla adapta la empuñadura al tamaño de la mano.', [['Nombre en inglés', 'Backstrap'], FA], [-5.2, -3.4, 0]),
  pieza('corredera', 'Corredera', 'Exterior', CM, 'Costados con estrías inclinadas delante y detrás, rótulos y ventana de expulsión. Arrástrala hacia atrás en exhibición.', 'Va y vuelve con cada disparo: deja salir la vaina y recoge el siguiente cartucho.', [['Nombre en inglés', 'Slide'], ['Construcción', 'Acero cubierto de polímero'], ['Sistema real', 'Retroceso retardado'], GEN], [0, 4.6, 0]),
  pieza('canon', 'Cañón', 'Interior simplificado', AC, 'Volumen decorativo. Asoma por la ventana, con el calibre rotulado.', 'Guía la bala y le da giro para estabilizarla.', [['Largo', '122 mm (4,8 pulgadas)'], ['Material', 'Acero forjado en frío, cromado por dentro'], FA], [7, 1.6, 0]),
  pieza('protector', 'Protector de rosca', 'Accesorios', AC, 'Anillo estriado en la punta del cañón.', 'Cubre la rosca cuando no hay silenciador.', [['Nombre en inglés', 'Thread protector'], GEN], [11, 1.6, 0], { opcional: true, sym: 'ejeX' }),
  pieza('muelle', 'Guía con muelle', 'Interior simplificado', 'Acero claro', 'Hélice decorativa bajo el cañón.', 'Devuelve la corredera a su posición delantera.', [['Nombre en inglés', 'Recoil spring'], GEN], [8.5, -0.4, 0], { sym: 'ejeX' }),
  pieza('nucleo', 'Núcleo visual', 'Interior simplificado', PO, 'Bloque abstracto que rellena el interior.', 'Relleno del juego: ocupa un lugar sin reproducir ningún mecanismo.', [['En el arma real', 'No existe como pieza']], [-6, 1.6, 0], { sym: ['y'] }),
  pieza('gatillo', 'Gatillo', 'Controles', PO, 'Hoja curva y estrecha. Púlsalo en exhibición para disparar.', 'Es el mando con el que se dispara.', [['Tipo', 'Acción simple'], ['Martillo', 'Interno'], FA], [1.6, -2.4, 4.2]),
  pieza('selector', 'Seguro manual', 'Controles', PO, 'Paleta estriada a los dos lados, sobre el gatillo. Púlsala para cambiar de posición.', 'Impide disparar. El punto rojo del armazón indica que está lista.', [['Nombre en inglés', 'Manual safety'], ['Lados', 'Los dos'], ['Posición real', 'Se acciona con el índice'], FA], [-1.4, -1.4, 4.4]),
  pieza('reten', 'Retén de la corredera', 'Controles', AC, 'Palanca estriada en el lado izquierdo.', 'Mantiene atrás la corredera al vaciarse el cargador y la suelta después.', [['Nombre en inglés', 'Slide stop'], FA], [-3.4, 1.4, -4.6]),
  pieza('desmontaje', 'Palanca de despiece', 'Controles', PO, 'Mando moleteado en el lado izquierdo, delante del gatillo.', 'En el arma real permite separar la corredera. Aquí es una pieza decorativa.', [['Nombre en inglés', 'Takedown lever'], FA], [3.4, 1.0, -4.6]),
  pieza('boton', 'Botón del cargador', 'Controles', PO, 'Pulsador estriado tras el guardamonte.', 'Suelta el cargador.', [['Nombre en inglés', 'Magazine release'], ['Lado', 'Reversible'], GEN], [2.4, -3.8, 4.2]),
  pieza('mira_delantera', 'Mira delantera', 'Miras', AC, 'Hoja alta con punto blanco.', 'Se alinea con la muesca trasera para apuntar.', [['Altura', 'Se ve por encima del visor'], ['Ajuste', 'De altura'], FA], [2, 7.6, 0]),
  pieza('mira_trasera', 'Mira trasera', 'Miras', AC, 'Bloque con muesca y dos puntos blancos.', 'El ojo centra en su muesca la mira delantera.', [['Ajuste', 'Lateral'], FA], [-2, 7.6, 0]),
  pieza('placa', 'Placa del visor', 'Miras', AC, 'Lámina atornillada en el rebaje de la corredera.', 'Sirve de base al visor de punto rojo.', [['Nombre en inglés', 'Optics mounting plate'], ['Sistema', 'Preparada para visor'], FA], [0, 7.0, 0]),
  pieza('visor', 'Visor Trijicon RMR', 'Accesorios', CM, 'Visor abierto en coyote con la silueta de «orejas» y dos botones de goma. Pulsa los botones del modelo para cambiar el brillo.', 'Proyecta un punto rojo que indica hacia dónde se apunta.', [['Tipo', 'Punto rojo abierto'], ['En el juego', '10 niveles de brillo'], GEN], [0, 9.6, 0]),
  pieza('pasadores', 'Pasadores', 'Exterior', AC, 'Cinco ejes que asoman por los dos costados.', 'Mantienen las piezas en su sitio.', [['Nombre en inglés', 'Pins'], GEN], [0, 0.6, 6.2]),
  pieza('chapa', 'Chapa del número', 'Exterior', 'Acero claro', 'Placa metálica encajada junto al carril.', 'Lleva el número de serie. El de este modelo es inventado.', [['Nombre en inglés', 'Serial number plate'], GEN], [3, -2.4, 4.6]),
  pieza('cargador', 'Cargador', 'Exterior', PO, 'Cuerpo con los cartuchos alternos.', 'Guarda los cartuchos y los presenta de uno en uno.', [], [-1.4, -6.4, 0]),
  pieza('base', 'Zapata del cargador', 'Exterior', PO, 'Remate inferior inclinado.', 'Cierra el cargador por abajo y da apoyo al meñique.', [], [-1.9, -8.6, 0]),
  pieza('linterna', 'Linterna TLR-7 A', 'Accesorios', 'Aluminio negro', 'Linterna compacta en el carril, con dos teclas traseras.', 'Ilumina lo que hay delante.', [['Marca', 'Streamlight'], GEN], [6, -4.6, 0], { opcional: true }),
  pieza('silenciador', 'Silenciador', 'Accesorios', AC, 'Cilindro que se pone en lugar del protector de rosca.', 'Reduce el ruido del disparo. En el juego lo vuelve más grave y apaga el destello.', [['Nombre en inglés', 'Suppressor'], GEN], [14, 1.6, 0], { opcional: true, sym: 'ejeX' }),
];
export const FIVESEVEN = {
  id: 'fiveseven', titulo: 'Five-seveN', marca: 'FN Herstal', lema: 'La pistola belga de 5,7×28 en coyote, con visor y seguro a los dos lados.', modeloGLB: '/fiveseven/recursos/fiveseven.glb', E, incl: INCL, corre: 'corredera', dentro: 9.4, 
  piezas: PIEZAS, precolocadas: ['nucleo', 'pasadores', 'reten', 'boton', 'gatillo', 'selector', 'desmontaje', 'mira_delantera', 'mira_trasera', 'placa', 'chapa', 'muelle'],
  CARGADORES, piezasDe: piezasCurvo, fondo, primero: 'fn20', bajo: -13.9, pulsa: { boton: [0, 0, 0.14, 0] }, pivote: [10.4, -4.6, 0], origenMag: ORIGEN, lejos: 1.35, sube: subeCurvo(E, -0.9, -4.6), paso: 7.2,
  calibres: { '57': '5,7×28 mm' },
  // Peso, tipo y color de punta publicados de cada carga; las dimensiones de la bala se ajustan a su peso y a las fotos.
  municion: { '57': [
    { id: 'fmj', nombre: 'SS197SR, 40 gr', tipo: 'pico', bala: { ojiva: 9.8, plano: 1.3 }, golpe: 0.9, tono: 1, vol: 1.05, gr: 40, vel: 529, punta: '#2f6fc4', largoPunta: 0.36, texto: 'Tiro deportivo, con bala V-Max de Hornady y punta de plástico azul.' },
    { id: 'ss196', nombre: 'SS196SR, 40 gr', tipo: 'pico', bala: { ojiva: 9.8, plano: 1.3 }, golpe: 0.87, tono: 1, vol: 1.03, gr: 40, vel: 500, punta: '#b3262a', largoPunta: 0.36, texto: 'La anterior a la SS197SR: misma bala, con la punta roja y algo más lenta. Ya no se fabrica.' },
    { id: 'ss195', nombre: 'SS195LF, 27 gr', tipo: 'hp', bala: { ojiva: 10.4, plano: 1.7 }, fulminante: 'niquel', golpe: 0.82, tono: 1.03, vol: 1, gr: 27, vel: 576, texto: 'Punta hueca sin marcar, con núcleo de aluminio. No lleva plomo, y el fulminante es plateado.' },
    { id: 'ss198', nombre: 'SS198LF, 27 gr', tipo: 'hp', bala: { ojiva: 10.4, plano: 1.7 }, fulminante: 'niquel', golpe: 0.84, tono: 1.03, vol: 1.02, gr: 27, vel: 625, punta: '#3f7d45', largoPunta: 0.3, texto: 'La misma bala sin plomo de la SS195LF, más rápida y con la punta pintada de verde.' },
    { id: 'ss192', nombre: 'SS192, 28 gr', tipo: 'hp', bala: { ojiva: 10.4, plano: 1.7 }, golpe: 0.83, tono: 1.02, vol: 1, gr: 28, vel: 600, texto: 'Punta hueca con camisa de cobre y núcleo de aluminio. Se dejó de fabricar en 2004.' },
    { id: 'ss190', nombre: 'SS190, 31 gr', tipo: 'fmj', bala: { ojiva: 11, plano: 1.2 }, golpe: 0.92, tono: 1.02, vol: 1.06, gr: 31, vel: 650, punta: '#1b1c1e', largoPunta: 0.34, texto: 'La carga militar original, de 1993, con la punta negra. FN solo la vende a ejércitos y policías.' },
    { id: 'l191', nombre: 'L191 trazadora, 31 gr', tipo: 'fmj', bala: { ojiva: 11, plano: 1.2 }, golpe: 0.92, tono: 1.02, vol: 1.06, gr: 31, vel: 650, punta: '#a32420', largoPunta: 0.34, texto: 'Vuela como la SS190 y deja un rastro de luz. Se distingue por la punta roja.' },
    { id: 'sb193', nombre: 'SB193 subsónica, 55 gr', tipo: 'fmj', bala: { ojiva: 11.6, plano: 1 }, golpe: 0.66, tono: 0.86, vol: 0.72, gr: 55, vel: 300, punta: '#e9e8e2', largoPunta: 0.34, texto: 'Bala pesada y lenta, pensada para usar con silenciador. Lleva la punta blanca.' },
    { id: 't194', nombre: 'T194 de instrucción, 28 gr', tipo: 'hp', bala: { ojiva: 10.4, plano: 1.7 }, golpe: 0.83, tono: 1.02, vol: 1, gr: 28, vel: 600, punta: '#4c8a4a', largoPunta: 0.3, texto: 'Carga de prácticas con la punta verde. Se retiró en 2002.' },
    { id: 'ae', nombre: 'American Eagle, 40 gr', tipo: 'fmj', bala: { ojiva: 9.4, plano: 1.6 }, golpe: 0.89, tono: 1, vol: 1.04, gr: 40, vel: 520, texto: 'AE5728A de Federal, para tiro. La camisa cubre toda la bala.' },
    { id: 'gold', nombre: 'Speer Gold Dot, 40 gr', tipo: 'hp', bala: { ojiva: 9.4, plano: 2.3 }, fulminante: 'niquel', golpe: 0.95, tono: 0.98, vol: 1.05, gr: 40, vel: 548, texto: 'Punta hueca con la camisa unida al núcleo.' },
    { id: 'ftx', nombre: 'Hornady Critical Defense, 40 gr', tipo: 'pico', bala: { ojiva: 9.4, plano: 2 }, fulminante: 'niquel', golpe: 0.95, tono: 0.98, vol: 1.05, gr: 40, vel: 551, punta: '#a3262b', largoPunta: 0.22, texto: 'Bala FTX, con la punta hueca rellena de plástico rojo.' },
  ] },
  MODOS: { seguro: { nombre: 'Seguro', giro: 0.42 }, semi: { nombre: 'Semi', giro: 0 } }, modo: 'semi',
  TIRO: { semi: { tiros: 1, cadencia: 0.075, ciclo: 0.066, golpe: 3.1 } }, rpm: null, rpmNota: 'Semiautomática: un tiro por pulsación',
  moviles: ['corredera', 'mira_delantera', 'mira_trasera', 'placa', 'visor'], tira: ['corredera', 'mira_delantera', 'mira_trasera', 'placa', 'visor'], recorrido: 3.7, boca: [20.9, 0, 0], bocaLarga: [36.5, 0, 0], ventana: [10.8, 0.5, 1.2],
  equipo: [
    { id: 'visor', nombre: 'Visor', valor: 'visor', opciones: [['visor', 'Trijicon RMR'], ['', 'Sin visor']] },
    { id: 'boca', nombre: 'Boca', valor: '', opciones: [['', 'Cañón liso'], ['protector', 'Protector de rosca'], ['silenciador', 'Silenciador']] },
    { id: 'delante', nombre: 'Carril', valor: '', opciones: [['', 'Nada'], ['linterna', 'Linterna']] },
  ],
  hojas: {}, miras: { y: 1.88, delante: 19.2, ojo: -24 }, agarre: [4, -7, 0], planas: ['base', 'nucleo', 'mira_delantera', 'mira_trasera', 'visor', 'placa', 'chapa', 'selector', 'reten', 'boton', 'gatillo', 'pasadores', 'desmontaje'],
};
