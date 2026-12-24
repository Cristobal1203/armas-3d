// Barrett M82A1: piezas, cargadores, munición, modos y accesorios. Datos publicados por Barrett, Small Arms Survey, FAS y prensa.
import { pieza, mag, piezasCurvo, subeCurvo, fondo, F } from '../../src/data/comun.js';
const BA = F('barrett.net'), SAS = F('smallarmssurvey.org'), GEN = F('Prensa especializada'), CH = 'Metal con acabado mate', AL = 'Aluminio negro', AC = 'Acero negro', PO = 'Polímero negro';
const E = 0.27;
export const ORIGEN = [59.5, -1.9];
const M50 = { R: 40000, L: 16.8, e: 'm82', sesgo: 0.163, pie: 1.5, cap: 10, mat: 'acero_negro', matBase: 'acero_negro', acabado: AC, claro: false, base: 'base_m82', elevador: 'elevador_50', placa: 'placa_50' };
export const CARGADORES = [
  mag({ ...M50, id: 'm50', nombre: '.50 BMG de 10', cal: '50bmg', cuerpo: 'm_cuerpo_50', marcas: [['.50 BMG', 13.6, 4.4, 0.7]], texto: 'El de serie: caja de chapa de acero con nervios verticales y fondo inclinado.', datos: [['Capacidad', '10'], ['Calibre', '.50 BMG'], ['Material', 'Acero'], ['Columnas', '2, alternas'], SAS] }),
  mag({ ...M50, id: 'm416', nombre: '.416 de 10', cal: '416', cuerpo: 'm_cuerpo_416', marcas: [['.416 BARRETT', 13.6, 5.6, 0.7]], texto: 'La misma caja de acero para la versión en .416 Barrett, con cartuchos más cortos.', datos: [['Capacidad', '10'], ['Calibre', '.416 Barrett'], ['Material', 'Acero'], F('gunmagwarehouse.com')] }),
];
const PIEZAS = [
  pieza('cajon', 'Cajón superior', 'Exterior', CH, 'Tubo de chapa de 1,1 metros con ventana a la derecha y guardamanos perforado.', 'Es la columna del arma: guía el cerrojo, sostiene el carril y protege el cañón.', [['Nombre en inglés', 'Upper receiver'], ['Largo total', '1448 mm'], ['Peso', '14,8 kg'], BA], [0, 6.2, 0]),
  pieza('riel', 'Carril superior', 'Exterior', AC, 'Carril dentado casi tan largo como el guardamanos.', 'Sirve de base a la mira telescópica, las miras y el asa.', [['Nombre en inglés', 'M1913 rail'], BA], [0, 9.0, 0]),
  pieza('armazon', 'Armazón inferior', 'Exterior', CH, 'Chapa con brocal, guardamonte y la marca BARRETT.', 'Aloja los mandos y guía el cargador.', [['Nombre en inglés', 'Lower receiver'], SAS], [0, -2.2, 0]),
  pieza('placa', 'Placa trasera', 'Exterior', CH, 'Marco vertical con ventana.', 'Cierra el cajón por detrás y une la culata con la cantonera.', [['Nombre en inglés', 'Backplate'], GEN], [-4, 0, 0]),
  pieza('cantonera', 'Cantonera', 'Exterior', 'Goma negra', 'Bloque curvo de goma con estrías.', 'Se apoya en el hombro y reparte el retroceso.', [['Nombre en inglés', 'Recoil pad'], ['Marca real', 'Sorbothane'], BA], [-7, 0, 0]),
  pieza('culata', 'Puente de la culata', 'Exterior', AL, 'Pieza inclinada con cuatro taladros bajo el tubo.', 'Da sitio a la mano que no dispara y sujeta el monopié.', [['Nombre en inglés', 'Rear hand grip'], GEN], [-3.6, -4.4, 0]),
  pieza('monopie', 'Monopié', 'Accesorios', AC, 'Vástago roscado con pie ovalado.', 'Apoya la parte trasera y ajusta la altura girándolo.', [['Nombre en inglés', 'Monopod'], ['Montaje', 'Encajado en la culata'], BA], [-5.6, -6.6, 0]),
  pieza('empunadura', 'Empuñadura', 'Exterior', PO, 'Empuñadura inclinada con cuadrícula y saliente para el dedo.', 'Permite sujetar el arma con la mano que dispara.', [['Nombre en inglés', 'Pistol grip'], GEN], [-1, -5.0, 0]),
  pieza('canon', 'Cañón', 'Exterior', AC, 'Barra gruesa con acanaladuras. Retrocede un poco con cada disparo.', 'Guía la bala y le da giro. Las acanaladuras quitan peso y ayudan a enfriarlo.', [['Largo', '737 mm (29 pulgadas)'], ['Otro largo', '508 mm (20 pulgadas)'], ['Estrías', '1 vuelta en 15 pulgadas'], BA], [9, 1.4, 0]),
  pieza('freno', 'Freno de boca', 'Accesorios', AC, 'Punta de flecha con dos cámaras abiertas a cada lado.', 'Desvía los gases hacia atrás y reduce mucho el retroceso.', [['Nombre en inglés', 'Muzzle brake'], ['Tipo', 'Dos cámaras'], SAS], [14, 1.4, 0]),
  pieza('cerrojo', 'Cerrojo', 'Interior simplificado', 'Acero claro', 'Bloque liso que asoma por la ventana. Arrástralo hacia atrás en exhibición.', 'Se mueve hacia atrás con cada disparo, deja salir la vaina y vuelve.', [['Nombre en inglés', 'Bolt carrier'], ['Sistema real', 'Retroceso corto del cañón'], ['En el juego', 'Macizo, sin mecanismo'], SAS], [-1, 3.0, 0]),
  pieza('manivela', 'Palanca de carga', 'Controles', AC, 'Brazo corto con bola, a la derecha. Arrástralo para mover el cerrojo.', 'Sirve para llevar el cerrojo atrás con la mano.', [['Nombre en inglés', 'Charging handle'], GEN], [2, 3.0, 5]),
  pieza('muelle', 'Guía con muelle', 'Interior simplificado', 'Acero claro', 'Hélice decorativa sobre una varilla.', 'Devuelve el cerrojo a su posición delantera.', [['Nombre en inglés', 'Main spring'], GEN], [-6, 3.4, 0], { sym: 'ejeX' }),
  pieza('nucleo', 'Núcleo visual', 'Interior simplificado', PO, 'Bloque abstracto que rellena el interior.', 'Relleno del juego: ocupa un lugar sin reproducir ningún mecanismo.', [['En el arma real', 'No existe como pieza']], [-5, 0.6, 3.6], { sym: ['y'] }),
  pieza('gatillo', 'Gatillo', 'Controles', AC, 'Hoja curva dentro del guardamonte. Púlsalo en exhibición para disparar.', 'Es el mando con el que se dispara.', [['Nombre en inglés', 'Trigger'], GEN], [1, -2.4, 4]),
  pieza('selector', 'Seguro', 'Controles', AC, 'Palanca sobre la empuñadura. Púlsala para cambiar de posición.', 'Impide disparar mientras está puesto.', [['Nombre en inglés', 'Safety'], ['Modos', 'Seguro y semiautomático'], SAS], [-2, -2.2, 4]),
  pieza('boton', 'Palanca del cargador', 'Controles', AC, 'Lengüeta estriada detrás del cargador.', 'Suelta el cargador al empujarla hacia delante.', [['Nombre en inglés', 'Magazine catch'], GEN], [1, -4.2, 4]),
  pieza('reten', 'Retén del cerrojo', 'Controles', AC, 'Mando visual en el lado izquierdo del brocal.', 'En el juego sujeta atrás el cerrojo cuando se vacía el cargador.', [['Forma', 'Simplificada para el juego']], [3, -1, -5]),
  pieza('mira_delantera', 'Mira delantera', 'Miras', AL, 'Mira plegable con aro y poste.', 'Se alinea con la trasera para apuntar sin mira telescópica.', [['Nombre en inglés', 'Flip-up front sight'], BA], [2, 11.4, 0]),
  pieza('mira_trasera', 'Mira trasera', 'Miras', AL, 'Mira plegable de orificio.', 'El ojo centra en su orificio el poste delantero.', [['Nombre en inglés', 'Flip-up rear sight'], BA], [-3.5, 11.4, 0]),
  pieza('visor', 'Mira telescópica', 'Accesorios', AL, 'Tubo con torretas estriadas, anillas y tapas abatibles. Pulsa una tapa para abrirla o cerrarla.', 'Aumenta la imagen para apuntar a lo lejos. En primera persona cambias el aumento con las teclas coma y punto.', [['Modelo', 'Leupold Mark 4 de 4,5-14×50'], ['En el juego', 'De 4,5 a 14 aumentos'], GEN], [0, 12.6, 0]),
  pieza('asa', 'Asa de transporte', 'Accesorios', PO, 'Agarre ondulado sobre un brazo que gira.', 'Permite llevar el arma con una mano. Se abate a un lado para no tapar la vista.', [['Nombre en inglés', 'Carry handle'], BA], [2.6, 10.6, 0]),
  pieza('bipode', 'Bípode', 'Accesorios', AC, 'Dos patas perforadas con pies anchos.', 'Sostiene la parte delantera. Se pliega hacia la boca para transportarlo.', [['Nombre en inglés', 'Bipod'], ['Patas', 'Regulables'], BA], [4, -4.6, 0]),
  pieza('anilla', 'Anilla portafusil', 'Exterior', 'Acero claro', 'Aro que cuelga de una orejeta.', 'Sirve para enganchar la correa.', [['Nombre en inglés', 'Sling loop'], GEN], [1, -3.4, 3.4]),
  pieza('pasadores', 'Pasadores', 'Exterior', AC, 'Dos ejes que cruzan el arma, uno con anilla.', 'Mantienen unidas las partes superior e inferior.', [['Nombre en inglés', 'Takedown pins'], GEN], [0, 0, 6.4]),
  pieza('cargador', 'Cargador', 'Exterior', AC, 'Caja de acero con diez cartuchos alternos.', 'Guarda los cartuchos y los presenta de uno en uno.', [], [0.5, -6.4, 0]),
  pieza('base', 'Fondo del cargador', 'Exterior', AC, 'Chapa inferior inclinada.', 'Cierra el cargador por abajo.', [], [0.5, -8.0, 0]),
  pieza('silenciador', 'Silenciador', 'Accesorios', AC, 'Cilindro de casi 40 cm. Sustituye al freno de boca.', 'Reduce el ruido del disparo. En el juego lo vuelve más grave y apaga el destello.', [['Nombre en inglés', 'Suppressor'], GEN], [15, 1.4, 0], { opcional: true, sym: 'ejeX' }),
];
export const M82 = {
  id: 'm82', titulo: 'M82A1', marca: 'Barrett', lema: 'Un fusil de casi metro y medio en .50 BMG, con mira telescópica, bípode y cargador de acero.', modeloGLB: '/m82/recursos/m82.glb', E, corre: 'cerrojo', vainaReal: true,
  piezas: PIEZAS, precolocadas: ['nucleo', 'pasadores', 'reten', 'boton', 'gatillo', 'selector', 'mira_delantera', 'mira_trasera', 'muelle', 'placa', 'anilla', 'manivela', 'riel', 'culata'],
  CARGADORES, piezasDe: piezasCurvo, fondo, primero: 'm50', bajo: -7.4, pulsa: { boton: [0.12, 0, 0, 0.12] }, pivote: [19.6, -1.9, 0], origenMag: ORIGEN, lejos: 1.72, sube: subeCurvo(E, -1.9, -7), paso: 9.4,
  calibres: { '50bmg': '.50 BMG', '416': '.416 Barrett' },
  municion: {
    '50bmg': [
      { id: 'fmj', nombre: 'M33, 661 gr', tipo: 'fmj', golpe: 1, tono: 1, vol: 1.3, gr: 661, vel: 853, texto: 'Bala encamisada con núcleo de acero, la de instrucción militar.' },
      { id: 'amax', nombre: 'A-MAX, 750 gr', tipo: 'fmj', golpe: 1.08, tono: 0.98, vol: 1.32, gr: 750, vel: 860, texto: 'Bala de precisión de Hornady, más pesada y afilada.' },
    ],
    '416': [{ id: 'fmj', nombre: 'Latón macizo, 398 gr', tipo: 'fmj', golpe: 0.85, tono: 1.05, vol: 1.2, gr: 398, vel: 960, texto: 'Bala torneada en latón, pensada para volar plana a gran distancia.' }],
  },
  MODOS: { seguro: { nombre: 'Seguro', giro: -0.7 }, semi: { nombre: 'Semi', giro: 0 } }, modo: 'semi',
  TIRO: { semi: { tiros: 1, cadencia: 0.17, ciclo: 0.15, golpe: 3.4 } }, rpm: null, rpmNota: 'Semiautomática: un tiro por pulsación',
  moviles: ['cerrojo', 'manivela'], tira: ['cerrojo', 'manivela'], recorrido: 26.3, comprime: { pieza: 'muelle', atras: 6.8, delante: 43.8 }, arrastra: { piezas: ['canon', 'freno', 'silenciador'], max: 0.7 }, boca: [145.6, 0, 0], bocaLarga: [171, 0, 0], ventana: [60, 0.6, 2.4], frenoLados: true,
  equipo: [
    { id: 'visor', nombre: 'Mira', valor: 'visor', opciones: [['visor', 'Telescópica'], ['', 'Sin mira']] },
    { id: 'boca', nombre: 'Boca', valor: 'freno', opciones: [['freno', 'Freno de boca'], ['silenciador', 'Silenciador']] },
    { id: 'bipode', nombre: 'Bípode', valor: 'abierto', opciones: [['abierto', 'Abierto'], ['plegado', 'Plegado']] },
    { id: 'asa', nombre: 'Asa', valor: 'lado', opciones: [['lado', 'A un lado'], ['arriba', 'Levantada']] },
    { id: 'atras', nombre: 'Monopié', valor: 'monopie', opciones: [['monopie', 'Puesto'], ['', 'Quitado']] },
    { id: 'miras', nombre: 'Miras', valor: 'plegadas', opciones: [['plegadas', 'Plegadas'], ['levantadas', 'Levantadas']] },
    { id: 'acabado', nombre: 'Acabado', valor: 'negro', opciones: [['negro', 'Negro'], ['gris', 'Gris'], ['arena', 'Arena']] },
  ],
  acabados: { material: 'gris_metal', negro: 0x35363a, gris: 0x74767a, arena: 0x9a835f },
  hojas: { mira_delantera: ['hoja_del', 1.5708], mira_trasera: ['hoja_tra', -1.5708], bipode: ['patas', 1.5708, 'bipode', 'plegado'], asa: ['asa_giro', -1.95, 'asa', 'lado', 'x'] },
  miras: { y: 8.2, delante: 94, ojo: 5 }, mirilla: { pieza: 'visor', y: 8.7, x: 70, aumentos: [4.5, 6, 8, 10, 12, 14] }, agarre: [40, -13, 0], planas: ['base', 'nucleo', 'mira_delantera', 'mira_trasera', 'visor', 'selector', 'reten', 'boton', 'gatillo', 'pasadores', 'anilla', 'riel', 'manivela', 'placa', 'asa'],
};
