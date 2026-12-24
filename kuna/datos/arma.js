// Springfield Armory Kuna: piezas, cargadores, munición, modos y accesorios. Datos publicados por HS Produkt, Springfield Armory y prensa.
import { pieza, mag, piezasCurvo, subeCurvo, fondo, F } from '../../src/data/comun.js';
const HS = F('hs-produkt.hr'), SA = F('springfield-armory.com'), GEN = F('Prensa especializada'), AL = 'Aluminio negro anodizado', PO = 'Polímero negro', AC = 'Acero negro';
const E = 0.6;
/** Tambores de 50 y de 100 para los dos calibres. Solo el de 50 en 9 mm existe a la venta (ProMag DRM-A125); los demás son del juego. */
const PROPIO = [['Origen', 'Propio del juego: no hay uno real publicado para la Kuna']];
const tambores = [['9mm', 'k9', '9 mm', '9×19 mm'], ['40sw', 'k40', '.40 S&W', '.40 S&W']].flatMap(([cal, p, n, largo]) => [[50, [0]], [100, [-5.6, 5.6]]].map(([cap, zs]) => {
  const dos = cap > 50, real = p === 'k9' && !dos; return mag({ id: `${p}_${cap}`, nombre: `${n}, ${dos ? 'doble tambor' : 'tambor'} de ${cap}`, cal, cap, R: 4000, L: 9.6, zs, ...(cal === '40sw' && { aros: [4.12, 2.98, 1.84], hondo: 14.6 }), e: 'liso', cuerpo: `k_torre_${p}`, placa: `tapa_${p}_${cap}`, base: `tambor_${p}_${cap}`, mat: 'polimero_negro', acabado: PO, colorElevador: 'polimero_negro', espiral: true,
    texto: `${dos ? 'Dos tambores, uno a cada lado de la torre.' : 'Un tambor redondo bajo la torre.'} Todo en negro.`, datos: [['Capacidad', String(cap)], ['Calibre', largo], ...(real ? [['Fabricante', 'ProMag'], ['Referencia', 'DRM-A125'], F('gunmagwarehouse.com')] : PROPIO)] });
}));
export const CARGADORES = [
  mag({ id: 'k9_30', nombre: '9 mm de 30', cal: '9mm', cap: 30, R: 42, L: 18.6, e: 'kuna', cuerpo: 'k_cuerpo_9_30', marcas: [['10', 6.0, 0.62, 0.42], ['20', 11.0, 0.62, 0.42], ['30', 15.9, 0.62, 0.42]], texto: 'El de serie: curvo, translúcido, con costillas y testigos 10, 20 y 30.', datos: [['Referencia', 'KN6030'], ['Capacidad', '30'], ['Calibre', '9×19 mm'], ['Labios', 'Acero'], ['Precio', '25 $'], F('store.springfield-armory.com')] }),
  mag({ id: 'k9_10', nombre: '9 mm de 10', cal: '9mm', cap: 10, R: 42, L: 9.6, e: 'kuna', cuerpo: 'k_cuerpo_9_10', marcas: [['10', 6.0, 0.62, 0.42]], texto: 'Versión corta para los lugares que limitan la capacidad.', datos: [['Capacidad', '10'], ['Calibre', '9×19 mm'], ['Precio', '25 $'], F('store.springfield-armory.com')] }),
  mag({ id: 'k40_30', nombre: '.40 S&W de 30', cal: '40sw', cap: 30, R: 4000, L: 19.8, e: 'kuna', cuerpo: 'k_cuerpo_40_30', marcas: [['10', 6.4, 0.62, 0.42], ['20', 11.8, 0.62, 0.42], ['30', 17.3, 0.62, 0.42]], texto: 'Cuerpo recto y más ancho: la vaina del .40 S&W es menos cónica que la del 9 mm.', datos: [['Referencia', 'KN6430'], ['Capacidad', '30'], ['Calibre', '.40 S&W'], ['Labios', 'Acero'], ['Precio', '25 $'], F('store.springfield-armory.com')] }),
  mag({ id: 'k40_10', nombre: '.40 S&W de 10', cal: '40sw', cap: 10, R: 4000, L: 10.2, e: 'kuna', cuerpo: 'k_cuerpo_40_10', marcas: [['10', 6.4, 0.62, 0.42]], texto: 'Versión corta y recta para el modelo en .40.', datos: [['Capacidad', '10'], ['Calibre', '.40 S&W'], F('themagshack.com')] }),
  ...tambores,
];
const PIEZAS = [
  pieza('cajon', 'Cajón superior', 'Exterior', AL, 'Bloque de aluminio con carril superior, ranuras M-LOK y ventana de expulsión a la derecha.', 'Es la columna del arma: una sola pieza que une el guardamanos, el carril para miras y el alojamiento del cerrojo.', [['Nombre en inglés', 'Monolithic upper receiver'], ['Material', 'Aluminio'], ['Carril', 'Picatinny continuo'], ['Fijaciones', 'M-LOK a los lados y abajo'], HS], [0, 3.6, 0]),
  pieza('armazon', 'Armazón inferior', 'Exterior', PO, 'Cuerpo de polímero con guardamonte, brocal del cargador y pictogramas de los modos.', 'Aloja los mandos y guía el cargador. Al retirar los pasadores se separa del cajón superior.', [['Nombre en inglés', 'Lower receiver'], ['Material', 'Polímero'], ['Mandos', 'A los dos lados'], ['Ancho total', '55 mm'], HS], [0, -1.6, 0]),
  pieza('empunadura', 'Empuñadura', 'Exterior', PO, 'Textura rugosa y perfil inclinado, con la marca KUNA abajo.', 'Permite sujetar y controlar el arma con la mano fuerte.', [['Nombre en inglés', 'Pistol grip'], ['Material', 'Polímero'], HS], [-1.6, -5.2, 0]),
  pieza('canon', 'Cañón', 'Interior simplificado', AC, 'Volumen decorativo; asoma por el frente con su rosca.', 'Guía la bala y le da giro para estabilizarla.', [['Largo en EE. UU.', '152 mm (6 pulgadas), roscado'], ['Largo de HS Produkt', '165 mm, con tres tetones'], ['Rosca en 9 mm', '1/2×28'], ['Rosca en .40', '9/16×24'], ['Estrías', '6 a derechas'], HS, SA], [6.5, 1.3, 0]),
  pieza('freno', 'Freno de boca', 'Accesorios', AC, 'Pieza con dos anillos, aberturas laterales y ranura para herramienta.', 'Desvía parte de los gases para reducir el movimiento de la boca.', [['Nombre en inglés', 'Muzzle brake'], SA], [10.5, 1.3, 0]),
  pieza('cerrojo', 'Cerrojo', 'Interior simplificado', 'Acero claro', 'Bloque liso, con el calibre marcado en el costado que asoma por la ventana. Arrástralo hacia atrás en exhibición.', 'Se mueve hacia atrás con cada disparo, deja salir la vaina y vuelve hacia delante.', [['Nombre en inglés', 'Bolt carrier'], ['Sistema real', 'Retroceso retardado por un rodillo'], ['En el juego', 'Macizo, sin mecanismo'], HS], [-1.5, 1.2, 0]),
  pieza('muelle', 'Guía con muelle', 'Interior simplificado', 'Acero claro', 'Hélice decorativa sobre una varilla.', 'Devuelve el cerrojo a su posición delantera.', [['Nombre en inglés', 'Recoil spring'], GEN], [-6.5, 7.4, 0], { sym: 'ejeX' }),
  pieza('nucleo', 'Núcleo visual', 'Interior simplificado', PO, 'Bloque abstracto que rellena el interior.', 'Relleno del juego: ocupa un lugar sin reproducir ningún mecanismo.', [['En el arma real', 'No existe como pieza']], [-6.5, -1.2, 0], { sym: ['y'] }),
  pieza('tirador', 'Tirador', 'Controles', AC, 'Maneta plegable en el lado izquierdo del guardamanos. Arrástrala para mover el cerrojo.', 'Sirve para llevar el cerrojo hacia atrás con la mano. Puede montarse a cualquiera de los dos lados.', [['Nombre en inglés', 'Charging handle'], ['Al disparar', 'No se mueve'], SA], [3, 7.4, -3.5]),
  pieza('gatillo', 'Gatillo', 'Controles', AC, 'Hoja plana con estrías verticales. Púlsalo en exhibición para disparar.', 'Es el mando con el que se dispara.', [['Forma', 'Plana'], ['Fuerza', 'De 2,5 a 3,5 kg'], HS], [1.4, -1.6, 4.4]),
  pieza('selector', 'Selector de modo', 'Controles', AC, 'Palanca a los dos lados, junto a los pictogramas blancos y rojos. Púlsala para cambiar de modo.', 'Elige entre seguro, semiautomático y automático. La versión civil solo tiene seguro y semiautomático.', [['Versión militar', 'Seguro, semi y automático'], ['Versión civil', 'Seguro y semi'], ['Ráfaga de 3', 'No la ofrece'], HS], [-2.4, -1.6, 4.4]),
  pieza('reten', 'Retén del cerrojo', 'Controles', AC, 'Barra vertical estriada, a los dos lados.', 'Mantiene atrás el cerrojo cuando se vacía el cargador y lo suelta después.', [['Nombre en inglés', 'Bolt catch'], ['Lados', 'Los dos'], SA], [3.6, -1.6, 4.4]),
  pieza('boton', 'Botón del cargador', 'Controles', PO, 'Pulsador estriado a los lados y palanca tras el brocal.', 'Suelta el cargador.', [['Nombre en inglés', 'Magazine release'], ['Lados', 'Los dos'], SA], [2.2, -4.4, 4.4]),
  pieza('mira_delantera', 'Mira delantera', 'Miras', AL, 'Mira plegable con aro protector y poste.', 'Se alinea con la trasera para apuntar.', [['Nombre en inglés', 'Flip-up front sight'], SA], [1.5, 7.6, 0]),
  pieza('mira_trasera', 'Mira trasera', 'Miras', AL, 'Mira plegable de orificio, con rueda de ajuste a la derecha.', 'El ojo mira por su orificio y centra en él el poste delantero.', [['Nombre en inglés', 'Flip-up rear sight'], SA], [-1.5, 7.6, 0]),
  pieza('placa', 'Placa trasera', 'Exterior', AL, 'Tapa con carril vertical donde se fija la bisagra.', 'Cierra el cajón por detrás y recibe el apoyo plegable.', [['Interfaz', 'Picatinny vertical'], SA], [-4, 1.2, 0]),
  pieza('pasadores', 'Pasadores', 'Exterior', AC, 'Tres ejes que asoman por los costados.', 'Mantienen unidas las partes superior e inferior.', [['Nombre en inglés', 'Takedown pins'], GEN], [0, 1.2, 5.4]),
  pieza('cargador', 'Cargador', 'Exterior', 'Polímero translúcido', 'Cuerpo con los cartuchos a la vista.', 'Guarda los cartuchos y los presenta de uno en uno.', [], [0.5, -6.2, 0]),
  pieza('base', 'Base del cargador', 'Exterior', PO, 'Remate inferior del cargador.', 'Cierra el cargador por abajo.', [], [0.5, -8.2, 0]),
  pieza('bisagra', 'Bisagra', 'Exterior', AL, 'Bloque articulado con la «S» de Strike Industries y su tornillo.', 'Deja plegar el apoyo hacia el lado izquierdo.', [['Largo plegada', '382 mm'], ['Largo abierta', '615 mm, con culata'], HS], [-6.4, 0, 0]),
  pieza('brazo', 'Brazo del apoyo', 'Exterior', AL, 'Barra con ventanas trapezoidales.', 'Une la bisagra con el apoyo trasero.', [['Conjunto', 'Strike Industries FSA'], SA], [-9, 0, 0]),
  pieza('apoyo', 'Apoyo trasero', 'Exterior', PO, 'Pieza de polímero con ventana alargada, estrías y puente superior.', 'En la versión estadounidense es un estabilizador de antebrazo.', [['Nombre en inglés', 'Pistol brace'], ['Versión con él', 'Desde 1.149 $'], SA], [-12, 0, 0]),
  pieza('visor', 'Visor Aimpoint ACRO', 'Accesorios', AL, 'Visor cerrado de punto rojo sobre montura Reptilia, con tapas abatibles y botones de brillo. Pulsa una tapa o un botón del modelo para usarlos.', 'Proyecta un punto rojo que indica hacia dónde se apunta.', [['Tipo', 'Punto rojo cerrado'], ['Brillo', '10 niveles'], ['Montura', 'Reptilia'], GEN], [0, 9.4, 0]),
  pieza('aems', 'Visor Holosun AEMS', 'Accesorios', AL, 'Visor cerrado de ventana grande sobre una montura alta.', 'Ofrece un campo de visión más amplio que un visor compacto.', [['Tipo', 'Punto rojo cerrado'], GEN], [0, 9.4, 0], { opcional: true }),
  pieza('silenciador', 'Silenciador', 'Accesorios', AC, 'Cilindro con estrías en espiral. Sustituye al freno de boca.', 'Reduce el ruido del disparo. En el juego lo vuelve más grave y apaga el destello.', [['Nombre en inglés', 'Suppressor'], ['Usado con la Kuna', 'SilencerCo Octane 9, entre otros'], GEN], [14, 1.3, 0], { opcional: true, sym: 'ejeX' }),
  pieza('linterna', 'Linterna', 'Accesorios', AL, 'Linterna cilíndrica bajo el guardamanos.', 'Ilumina lo que hay delante.', [['Fijación', 'M-LOK'], GEN], [4, -4.6, 0], { opcional: true }),
  pieza('tope', 'Tope de mano', 'Accesorios', PO, 'Saliente curvo bajo el guardamanos.', 'Da una referencia a la mano y evita que se acerque a la boca.', [['Nombre en inglés', 'Hand stop'], ['Fijación', 'M-LOK'], GEN], [4, -4.6, 0], { opcional: true }),
  pieza('tapas', 'Tapas M-LOK', 'Accesorios', PO, 'Cuatro cubiertas con ranuras para las aberturas laterales.', 'Mejoran el agarre y protegen la mano del calor.', [['Fijación', 'M-LOK'], GEN], [3, 1.6, 5], { opcional: true }),
];
export const KUNA = {
  id: 'kuna', titulo: 'Kuna', marca: 'Springfield Armory', lema: 'Un subfusil croata de rodillo, en 9 mm y .40, para mirar de cerca, equipar y volver a armar.', modeloGLB: '/kuna/recursos/kuna.glb', E,
  piezas: PIEZAS, precolocadas: ['nucleo', 'pasadores', 'reten', 'boton', 'gatillo', 'selector', 'mira_delantera', 'mira_trasera', 'bisagra', 'brazo', 'muelle', 'placa'],
  CARGADORES, piezasDe: piezasCurvo, fondo, primero: 'k9_30', bajo: -10.8, pulsa: { boton: [0, 0, 0, 0.14] }, pivote: [4.4, -2.4, 0], origenMag: [18.8, -1.2], lejos: 1.72, sube: subeCurvo(E, -1.2, -4), paso: 8.6,
  calibres: { '9mm': '9×19 mm', '40sw': '.40 S&W' },
  municion: {
    '9mm': [{ id: 'fmj', nombre: '115 gr encamisada', tipo: 'fmj', golpe: 1, tono: 1, vol: 1, gr: 115, vel: 365, texto: 'La habitual para practicar.' }, { id: 'hp', nombre: '147 gr punta hueca, subsónica', tipo: 'hp', golpe: 0.9, tono: 0.93, vol: 0.82, gr: 147, vel: 300, texto: 'Pesada y lenta: no rompe la barrera del sonido.' }],
    '40sw': [{ id: 'fmj', nombre: '180 gr encamisada', tipo: 'fmj', golpe: 1.22, tono: 0.88, vol: 1.08, gr: 180, vel: 305, texto: 'La carga clásica del calibre.' }, { id: 'hp', nombre: '165 gr punta hueca', tipo: 'hp', golpe: 1.3, tono: 0.91, vol: 1.1, gr: 165, vel: 345, texto: 'Algo más ligera y rápida.' }],
  },
  MODOS: { seguro: { nombre: 'Seguro', giro: 0.62 }, semi: { nombre: 'Semi', giro: 0 }, auto: { nombre: 'Automático', giro: -0.72 } }, modo: 'semi',
  TIRO: { semi: { tiros: 1, cadencia: 0.07, ciclo: 0.066, golpe: 2.1 }, auto: { tiros: Infinity, cadencia: 60 / 750, ciclo: 0.068, golpe: 1.05 } }, rpm: 750, rpmNota: 'HS Produkt publica 750 ± 100',
  brilloZ: 1, moviles: ['cerrojo'], tira: ['cerrojo', 'tirador'], eyector: true, recorrido: 3.7, boca: [39.8, 0, 0], bocaLarga: [49.5, 0, 0], ventana: [18.2, 0.6, 2.1],
  equipo: [
    { id: 'visor', nombre: 'Visor', valor: 'visor', opciones: [['visor', 'Aimpoint ACRO'], ['aems', 'Holosun AEMS'], ['', 'Sin visor']] },
    { id: 'boca', nombre: 'Boca', valor: 'freno', opciones: [['freno', 'Freno de boca'], ['silenciador', 'Silenciador']] },
    { id: 'delante', nombre: 'Bajo el guardamanos', valor: '', opciones: [['', 'Nada'], ['linterna', 'Linterna'], ['tope', 'Tope de mano']] },
    { id: 'lados', nombre: 'Costados', valor: '', opciones: [['', 'Ranuras a la vista'], ['tapas', 'Tapas M-LOK']] },
    { id: 'culata', nombre: 'Apoyo', valor: 'abierta', opciones: [['abierta', 'Abierto'], ['plegada', 'Plegado']] },
    { id: 'miras', nombre: 'Miras', valor: 'plegadas', opciones: [['plegadas', 'Plegadas'], ['levantadas', 'Levantadas']] },
  ],
  pliegue: { piezas: ['brazo', 'apoyo'], eje: [-0.95, 0, -1.7] }, hojas: { mira_delantera: ['hoja_del', 1.5708], mira_trasera: ['hoja_tra', -1.5708] },
  miras: { y: 6.17, delante: 29.6, ojo: -9 }, planas: ['base', 'nucleo', 'mira_delantera', 'mira_trasera', 'visor', 'selector', 'reten', 'boton', 'gatillo', 'pasadores'],
};
