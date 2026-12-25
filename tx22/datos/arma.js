// Taurus TX22 con gatillo FRT: piezas, cargadores, munición, modos y accesorios. Datos publicados por Taurus y prensa; lo estimado se dice.
import { pieza, mag, piezasCurvo, subeCurvo, fondo, F } from '../../src/data/comun.js';
const TA = F('taurususa.com'), GEN = F('Prensa especializada'), GU = F('guns.com'), PO = 'Polímero negro', AL = 'Aluminio negro mate', AC = 'Acero negro';
const E = 1;
/** Inclinación de la empuñadura y punto donde empiezan los labios del cargador. */
export const INCL = 0.276, ORIGEN = [5.75, -0.9];
const M22 = { cal: '22lr', R: 4000, e: 'tx', mat: 'polimero_negro', matLabios: 'polimero_negro', acabado: PO, claro: false, sesgo: 0.283, L: 10.55, alto: 0.72, base: 'base_tx', colorElevador: 'naranja' };
export const CARGADORES = [
  mag({ ...M22, id: 'tx16', nombre: 'De 16', cap: 16, cuerpo: 't_cuerpo_16', texto: 'El de serie: polímero negro, con una ranura larga a cada lado y botones para bajar el elevador al llenarlo.', datos: [['Capacidad', '16'], ['Calibre', '.22 Long Rifle'], ['Material', 'Polímero'], TA], marcas: [['16', 9.2, 0.42, 0.3]] }),
  mag({ ...M22, id: 'tx10', nombre: 'De 10', cap: 10, cuerpo: 't_cuerpo_10', texto: 'Por fuera mide lo mismo que el de 16, pero admite 10 cartuchos.', datos: [['Capacidad', '10'], ['Calibre', '.22 Long Rifle'], ['Uso', 'Lugares que limitan la capacidad'], TA], marcas: [['10', 9.2, 0.42, 0.3]] }),
  mag({ ...M22, id: 'tx22', nombre: 'De 22, base larga', cap: 22, cuerpo: 't_cuerpo_16', base: 'base_tx_larga', alto: 3.2, larga: true, texto: 'El cuerpo de 16 con una base alta que alarga la empuñadura y suma seis cartuchos.', datos: [['Capacidad', '22'], ['Calibre', '.22 Long Rifle'], ['Base', 'Prolonga la empuñadura'], TA], marcas: [['16', 9.2, 0.42, 0.3]] }),
  mag({ ...M22, id: 'tx34', nombre: 'De 34, largo', cap: 34, L: 15.4, cuerpo: 't_cuerpo_34', texto: 'Cargador largo de ProMag. Sobresale unos cinco centímetros por debajo de la empuñadura.', datos: [['Marca', 'ProMag'], ['Capacidad', '34'], ['Calibre', '.22 Long Rifle'], ['Material', 'Polímero'], F('bereli.com')], marcas: [['34', 14, 0.42, 0.3]] }),
  mag({ ...M22, id: 'tx52', nombre: 'Tambor de 52', cap: 52, L: 13.6, torre: 30, hondo: 17.1, zs: [0], aros: [4.18], cuello: 5.35, cuerpo: 't_torre', placa: 'tapa_tx52', base: 'tambor_tx52', matTambor: 'polimero_negro', texto: 'Tambor de polímero de ProMag, colgado de la torre que entra en la empuñadura.', datos: [['Marca', 'ProMag'], ['Capacidad', '52'], ['Calibre', '.22 Long Rifle'], ['No encaja en', 'La TX22 Compact'], F('gunmagwarehouse.com')] }),
  mag({ ...M22, id: 'tx100', nombre: 'EMS-L de 100, recto', cap: 100, L: 39.2, alza: true, cuerpo: 't_cuerpo_100', texto: 'El más largo que existe para esta pistola: un cargador recto, impreso en 3D por MacMounts en Georgia. Mide más del doble que el arma de alto.', datos: [['Marca', 'MacMounts'], ['Capacidad', '100 o más'], ['Calibre', '.22 Long Rifle'], ['Largo en el juego', 'Estimado por los cartuchos que caben'], F('thefirearmblog.com')], marcas: [['100', 37.6, 0.6, 0.3]] }),
];
const FASES = 'Qué se ve en cada tiro: 1, el dedo aprieta y sale el disparo. 2, la corredera retrocede y el sistema empuja el gatillo hacia delante, aunque el dedo siga haciendo fuerza. 3, el gatillo no puede volver a apretarse hasta que la corredera se cierra. 4, como el dedo no ha dejado de empujar, lo aprieta otra vez y sale el siguiente.';
const PIEZAS = [
  pieza('armazon', 'Armazón', 'Exterior', PO, 'Cuerpo de polímero con paneles rugosos, cabeza de toro en relieve, guardamonte anguloso y carril corto.', 'Une todos los mandos, guía el cargador y ofrece dónde sujetar la pistola.', [['Nombre en inglés', 'Frame'], ['Material', 'Polímero'], ['Largo total', '179 mm (7,06 pulgadas)'], ['Alto', '138 mm'], ['Ancho', '32 mm'], ['Peso vacía', '490 g'], TA], [0, -2.4, 0]),
  pieza('corredera', 'Corredera', 'Exterior', AL, 'Costados con seis estrías inclinadas delante y seis detrás, morro facetado y la marca TX. Arrástrala hacia atrás en exhibición.', 'Va y vuelve con cada disparo: deja salir la vaina y recoge el siguiente cartucho.', [['Nombre en inglés', 'Slide'], ['Material', 'Aluminio 7075 anodizado'], ['Sistema', 'Retroceso directo'], GEN], [0, 4.6, 0]),
  pieza('corredera_comp', 'Corredera Competition', 'Accesorios', AL, 'Versión aligerada: recámara al aire, ranura superior y ventanas a los lados. Trae la placa para el visor.', 'Pesa menos y admite visor de punto rojo.', [['Nombre en inglés', 'Competition slide'], ['De', 'TX22 Competition'], TA], [0, 4.6, 0], { opcional: true }),
  pieza('canon', 'Cañón', 'Interior simplificado', AC, 'Volumen decorativo. Asoma por la ventana con el calibre rotulado.', 'Guía la bala y le da giro para estabilizarla.', [['Largo', '104 mm (4,1 pulgadas)'], TA], [7, 1.6, 0]),
  pieza('canon_comp', 'Cañón roscado', 'Accesorios', AC, 'El de la Competition: más largo, con rosca y protector estriado.', 'Permite montar un compensador o un silenciador.', [['Nombre en inglés', 'Threaded barrel'], ['Largo', '133 mm (5,25 pulgadas), según Taurus'], TA], [9, 1.6, 0], { opcional: true, sym: 'ejeX' }),
  pieza('muelle', 'Guía con muelle', 'Interior simplificado', 'Acero claro', 'Hélice decorativa bajo el cañón.', 'Devuelve la corredera a su posición delantera.', [['Nombre en inglés', 'Recoil spring'], GEN], [8.5, -0.4, 0], { sym: 'ejeX' }),
  pieza('nucleo', 'Núcleo visual', 'Interior simplificado', PO, 'Bloque abstracto que rellena el interior.', 'Relleno del juego: ocupa un lugar sin reproducir ningún mecanismo.', [['En el arma real', 'No existe como pieza']], [-6, 1.6, 0], { sym: ['y'] }),
  pieza('frt', 'Gatillo FRT', 'Accesorios', 'Naranja', 'Módulo de reinicio forzado, representado con un bloque abstracto de color. No reproduce sus piezas.', FASES, [['Nombre en inglés', 'Forced Reset Trigger'], ['Frente al semiautomático', 'Allí el dedo tiene que aflojar para que el gatillo vuelva; aquí lo devuelve la propia corredera'], ['Frente al automático', 'El automático sigue disparando con el gatillo atrás; aquí hay un movimiento del gatillo por cada tiro'], ['Con munición floja', 'Si la corredera no completa el recorrido, el ciclo se corta'], ['Situación legal', 'Cambia según el país y el estado; en varios está prohibido'], ['Ritmo', 'No hay medida publicada para la TX22: los 900 por minuto son del juego'], GU], [2.4, -1.2, 5.4], { opcional: true }),
  pieza('gatillo', 'Gatillo', 'Controles', PO, 'Hoja curva con lengüeta central y pasador plateado. Púlsalo en exhibición para disparar; con el FRT verás cómo vuelve solo.', 'Es el mando con el que se dispara.', [['Tipo', 'Acción simple, aguja lanzada'], ['Nombre del sistema', 'Taurus Pittman'], GEN], [1.6, -2.4, 4.2]),
  pieza('selector', 'Seguro manual', 'Controles', PO, 'Palanca larga a los dos lados, bajo la parte trasera de la corredera. Púlsala para cambiar de posición.', 'Impide disparar.', [['Nombre en inglés', 'Manual safety'], ['Lados', 'Los dos'], TA], [-1.4, -1.4, 4.4]),
  pieza('reten', 'Retén de la corredera', 'Controles', AC, 'Palanca estriada en el lado izquierdo.', 'Mantiene atrás la corredera al vaciarse el cargador y la suelta después.', [['Nombre en inglés', 'Slide stop'], GEN], [-3.4, 1.4, -4.6]),
  pieza('desmontaje', 'Palanca de despiece', 'Controles', AC, 'Pestaña que asoma a los dos lados, sobre el gatillo.', 'En el arma real permite separar la corredera para limpiarla.', [['Nombre en inglés', 'Takedown lever'], GEN], [3.4, 1.0, -4.6]),
  pieza('boton', 'Botón del cargador', 'Controles', PO, 'Pulsador tras el guardamonte, estriado en el lado izquierdo.', 'Suelta el cargador.', [['Nombre en inglés', 'Magazine release'], ['Lado', 'Reversible'], GEN], [2.4, -3.8, 4.2]),
  pieza('mira_delantera', 'Mira delantera', 'Miras', PO, 'Hoja con punto blanco.', 'Se alinea con la muesca trasera para apuntar.', [['Punto', 'Blanco'], TA], [2, 7.0, 0]),
  pieza('mira_trasera', 'Mira trasera', 'Miras', PO, 'Bloque con muesca, dos puntos blancos y tornillos de ajuste.', 'El ojo centra en su muesca la mira delantera.', [['Ajuste', 'Lateral y de altura'], TA], [-2, 7.0, 0]),
  pieza('placa', 'Placa del visor', 'Miras', AC, 'Pieza acanalada con dos tornillos en el rebaje de la corredera Competition.', 'Sirve de base al visor de punto rojo.', [['Nombre en inglés', 'Optics plate'], TA], [0, 6.6, 0], { opcional: true }),
  pieza('visor', 'Visor de punto rojo', 'Accesorios', AL, 'Visor abierto como el Crimson Trace de tu foto. Pulsa sus botones para cambiar el brillo.', 'Proyecta un punto rojo que indica hacia dónde se apunta.', [['Tipo', 'Punto rojo abierto'], ['Necesita', 'La corredera Competition'], GEN], [0, 9.2, 0], { opcional: true }),
  pieza('compensador', 'Compensador', 'Accesorios', AC, 'Cilindro con ventanas arriba y a los lados.', 'Desvía los gases para que la boca suba menos.', [['Nombre en inglés', 'Compensator'], ['Necesita', 'El cañón roscado'], GEN], [13, 1.6, 0], { opcional: true }),
  pieza('silenciador', 'Silenciador', 'Accesorios', AC, 'Cilindro que se enrosca en la boca.', 'Reduce el ruido del disparo. En el juego lo vuelve más grave y apaga el destello.', [['Nombre en inglés', 'Suppressor'], ['Necesita', 'El cañón roscado'], GEN], [14, 1.6, 0], { opcional: true, sym: 'ejeX' }),
  pieza('pasadores', 'Pasadores', 'Exterior', AC, 'Tres ejes que asoman por los dos costados.', 'Mantienen las piezas en su sitio.', [['Nombre en inglés', 'Pins'], GEN], [0, 0.6, 6.2]),
  pieza('cargador', 'Cargador', 'Exterior', PO, 'Cuerpo con los cartuchos alternos.', 'Guarda los cartuchos y los presenta de uno en uno.', [], [-1.4, -6.4, 0]),
  pieza('base', 'Base del cargador', 'Exterior', PO, 'Remate inferior inclinado.', 'Cierra el cargador por abajo.', [], [-1.9, -8.6, 0]),
  pieza('linterna', 'Linterna compacta', 'Accesorios', 'Aluminio negro', 'Linterna corta en el carril.', 'Ilumina lo que hay delante.', [GEN], [6, -4.6, 0], { opcional: true }),
];
const MUEVE = ['corredera', 'corredera_comp', 'mira_delantera', 'mira_trasera', 'placa', 'visor'];
export const TX22 = {
  id: 'tx22', titulo: 'TX22', marca: 'Taurus', lema: 'La .22 de Taurus con gatillo de reinicio forzado: un movimiento del gatillo por cada tiro.', modeloGLB: '/tx22/recursos/tx22.glb', E, incl: INCL, corre: 'corredera', dentro: 8,
  piezas: PIEZAS, precolocadas: ['nucleo', 'pasadores', 'reten', 'boton', 'gatillo', 'selector', 'desmontaje', 'mira_delantera', 'mira_trasera', 'muelle'],
  CARGADORES, piezasDe: piezasCurvo, fondo, primero: 'tx16', bajo: -21.6, pulsa: { boton: [0, 0, 0.12, 0] }, pivote: [9.6, -4.2, 0], origenMag: ORIGEN, lejos: 1.35, sube: subeCurvo(E, -0.9, -4.6), paso: 7.2,
  calibres: { '22lr': '.22 LR' },
  municion: { '22lr': [
    { id: 'cci', nombre: 'CCI Mini-Mag, 40 gr', tipo: 'fmj', cobre: true, golpe: 0.24, tono: 1.5, vol: 0.46, gr: 40, vel: 376, texto: 'Bala cobreada de alta velocidad. Mueve bien la corredera, por eso se recomienda con el FRT.' },
    { id: 'fmj', nombre: '40 gr de punta redonda', plomo: true, tipo: 'fmj', golpe: 0.22, tono: 1.5, vol: 0.45, gr: 40, vel: 330, texto: 'Bala de plomo, la más común.' },
    { id: 'hp', nombre: '36 gr de punta hueca', tipo: 'hp', golpe: 0.22, tono: 1.55, vol: 0.45, gr: 36, vel: 350, texto: 'Más ligera y rápida, con la punta hueca.' },
  ] },
  MODOS: { seguro: { nombre: 'Seguro', giro: -0.17 }, semi: { nombre: 'Fuego', giro: 0.04 } }, modo: 'semi',
  TIRO: { semi: { tiros: 1, cadencia: 0.07, ciclo: 0.058, golpe: 2.6 }, frt: { tiros: Infinity, cadencia: 60 / 900, ciclo: 0.052, golpe: 1.5, reinicia: true } }, rpm: null, rpmNota: 'Con el gatillo FRT, unos 900 por minuto en el juego, a falta de una medida publicada. De serie, un tiro por pulsación',
  /** Con el FRT montado, la posición de fuego usa su propio ritmo. */
  variante: (modo, v) => (modo === 'semi' && v.gatillo === 'frt' ? 'frt' : modo), lento: 'Ver el reinicio del gatillo', avisoVariante: 'FRT',
  moviles: MUEVE, tira: MUEVE, recorrido: 3.1, boca: [17.9, 0, 0], bocaLarga: [31.4, 0, 0], ventana: [9.0, 0.35, 1.1],
  juntas: { canon: 'corredera', canon_comp: 'corredera_comp', placa: 'corredera_comp' }, pide: { corredera_comp: ['visor', 'compensador', 'silenciador'] },
  equipo: [
    { id: 'gatillo', nombre: 'Gatillo', valor: 'frt', opciones: [['frt', 'FRT, reinicio forzado'], ['', 'De serie']] },
    { id: 'corredera', nombre: 'Corredera', valor: 'corredera', opciones: [['corredera', 'Estándar'], ['corredera_comp', 'Competition']] },
    { id: 'visor', nombre: 'Visor', valor: '', opciones: [['', 'Sin visor'], ['visor', 'Punto rojo']] },
    { id: 'boca', nombre: 'Boca', valor: '', opciones: [['', 'Nada'], ['compensador', 'Compensador'], ['silenciador', 'Silenciador']] },
    { id: 'delante', nombre: 'Carril', valor: '', opciones: [['', 'Nada'], ['linterna', 'Linterna']] },
  ],
  hojas: {}, ejeSeguro: [8.95, -3.05], giroSeguro: 0.16, miras: { y: 1.45, delante: 16.4, ojo: -24 }, agarre: [3, -7, 0], planas: ['base', 'nucleo', 'mira_delantera', 'mira_trasera', 'visor', 'placa', 'selector', 'reten', 'boton', 'gatillo', 'frt', 'pasadores', 'desmontaje', 'compensador'],
};
