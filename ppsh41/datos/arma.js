// PPSh-41: piezas, cargadores, munición y modos. Datos de enciclopedias; formas y colores, de las fotos de referencia.
import { pieza, mag, piezasCurvo, subeCurvo, fondo, F } from '../../src/data/comun.js';
const W = F('Wikipedia'), RU = F('Wikipedia en ruso'), MF = F('modernfirearms.net'), FO = F('Fotos de referencia'), AC = 'Acero pavonado, gastado', CL = 'Acero claro', MA = 'Madera barnizada', E = 0.345;
/** Punto donde empiezan los labios del cargador. */
export const ORIGEN = [52.5, -0.95];
const M = { cal: '762x25', R: 40, mat: 'acero_pp', matLabios: 'acero_pp', matBase: 'acero_pp', acabado: 'Acero pavonado', claro: false, uso: 0.35, base: 'pp_base', elevador: 'pp_elevador', placa: 'pp_placa', colorElevador: 'acero_gris_ak' };
const dato = (n, ...m) => [['Capacidad', String(n)], ['Calibre', '7,62×25 mm'], ...m];
export const CARGADORES = [
  mag({ ...M, id: 'pp71', nombre: 'Tambor de 71', cap: 71, R: 4000, L: 1.95, e: 'ppsh_torre', torre: 2, hondo: 8.75, zs: [0], aros: [6.15, 5.05], radio: 7, disco: true, cuerpo: 'pp_torre', base: 'pp_tambor', placa: 'pp_tapa', matTambor: 'acero_pp',
    piezas: { cuerpo: { nombre: 'Cuello', explode: [0, 1.5, 0], texto: 'Boca corta de chapa, con los labios.', funcion: 'Une el tambor con el arma y presenta los cartuchos.' }, cartuchos: { explode: [13, 0, 0], texto: 'Reproducciones decorativas, en dos círculos dentro del tambor.' }, muelle: { explode: [7, 0, 0], texto: 'Cinta de acero enrollada, como la de un reloj.' }, placa: { nombre: 'Tapa', explode: [-6, -3, 0], acabado: 'Acero pavonado', texto: 'Disco con anillos estampados y un pestillo arriba.', funcion: 'Se quita para llenar el tambor.', datos: [['Nombre en inglés', 'Drum cover'], ['Material', 'Acero']] }, base: { nombre: 'Tambor', explode: [0, -4, 0], acabado: 'Acero pavonado', texto: 'Caja redonda de chapa con anillos y dos surcos en el canto.', funcion: 'Guarda los cartuchos enrollados.', datos: [['Nombre en inglés', 'Drum body'], ['Material', 'Acero; desde 1944, de 1 mm'], W] } },
    texto: 'El más conocido, tomado del Suomi finlandés. Cada arma salía con dos ajustados a mano, con su mismo número.', datos: dato(71, ['Peso del arma cargada', '≈ 5,4 kg'], ['Detalle', 'Lento de llenar; con más de 65 aumentan los fallos'], W) }),
  mag({ ...M, id: 'pp35', nombre: 'Curvo de 35', cap: 35, L: 21.8, e: 'ppsh', cuerpo: 'pp_cuerpo', marcas: [['ИК 535', 20.6, 1.5, 0.4]], piezas: { cuerpo: { texto: 'Caja curva de chapa, con dos nervios largos y un refuerzo arriba.', funcion: 'Aloja los cartuchos en dos columnas que se juntan en una arriba.' }, elevador: { texto: 'Chapa que sostiene el último cartucho.', datos: [['Nombre en inglés', 'Follower'], ['Material', 'Acero']] }, base: { acabado: 'Acero pavonado', texto: 'Chapa que cierra la caja.', datos: [['Nombre en inglés', 'Floor plate'], ['Material', 'Acero']] } },
    texto: 'Más ligero y fácil de llenar que el tambor. Apareció en 1942.', datos: dato(35, ['Columnas', '2, con salida única'], ['Peso del arma cargada', '≈ 4,3 kg'], W) }),
];
const PIEZAS = [
  pieza('camisa', 'Camisa del cañón', 'Exterior', AC, 'Una sola chapa estampada, de la boca a la mira trasera, con ventanas ovaladas. La boca va cortada en diagonal.', 'Protege del calor y guía el cerrojo. El corte de la boca echa los gases hacia arriba y frena el salto.', [['Nombre en inglés', 'Barrel jacket'], ['Largo del arma', '843 mm'], ['Peso sin cargador', '3,6 kg'], W], [3, 5, 0]),
  pieza('tapon', 'Tapa trasera', 'Exterior', AC, 'Remate redondo del cajón, con un pestillo encima.', 'Cierra el arma por detrás. En la real, al soltarla el arma se abre como un libro.', [['Nombre en inglés', 'Receiver cap'], FO], [-5, 6, 0]),
  pieza('cajon', 'Caja inferior', 'Exterior', AC, 'Bloque de chapa delante de la madera, con el hueco del cargador.', 'Sujeta el cargador y lleva la bisagra que une las dos mitades.', [['Nombre en inglés', 'Lower receiver'], ['El número', 'Inventado, como en las reales'], FO], [3, -3, 0]),
  pieza('pasadores', 'Bisagra y tornillos', 'Exterior', CL, 'Eje grande delante del cargador, un remache y los tornillos de la madera.', 'Unen las piezas. Sobre el eje delantero gira la mitad de arriba.', [FO], [1, -1, 7]),
  pieza('culata', 'Culata', 'Exterior', MA, 'De una pieza: empieza junto al cargador y acaba en la cantonera, con un bulto bajo la muñeca.', 'Apoya el arma en el hombro y sirve de empuñadura.', [['Nombre en inglés', 'Stock'], ['Madera', 'Abedul'], RU], [-5, -3, 0]),
  pieza('escudo', 'Paso de la correa', 'Exterior', AC, 'Placa ovalada con dos ranuras, a la izquierda.', 'Por ella pasa la correa.', [['Nombre en inglés', 'Sling escutcheon'], FO], [-5, -3, -6]),
  pieza('cantonera', 'Cantonera', 'Exterior', AC, 'Chapa curva con una trampilla.', 'Protege la madera. En la real, detrás de la trampilla van los útiles de limpieza.', [['Nombre en inglés', 'Butt plate'], FO], [-9, -3, 0]),
  pieza('canon', 'Cañón', 'Exterior', CL, 'Tubo liso dentro de la camisa. Se ve por las ventanas.', 'Guía la bala y le da giro para estabilizarla.', [['Nombre en inglés', 'Barrel'], ['Largo', '269 mm'], ['Interior', 'Cromado'], ['Velocidad', '488 m/s'], W], [11, 1.5, 0]),
  pieza('mira_delantera', 'Mira delantera', 'Miras', AC, 'Poste fino dentro de un aro.', 'Se alinea con la muesca trasera. El aro la protege.', [['Nombre en inglés', 'Hooded front sight'], FO], [6, 8, 0]),
  pieza('mira_trasera', 'Mira trasera', 'Miras', AC, 'Hoja en «L» entre dos orejas onduladas. Se cambia en «Alza».', 'El ojo centra en su muesca la mira delantera.', [['Alcances', '100 y 200 m'], ['Las primeras', 'Alza graduada hasta 500 m'], W, MF], [0, 9, 0]),
  pieza('cerrojo', 'Cerrojo', 'Interior simplificado', CL, 'Bloque macizo, a la vista por la ventana de arriba.', 'En la real descansa atrás: al apretar el gatillo avanza, empuja un cartucho y dispara.', [['Nombre en inglés', 'Bolt'], ['Sistema real', 'Retroceso simple, a cerrojo abierto'], ['En el juego', 'Macizo, sin mecanismo'], W], [2, 10, 0]),
  pieza('manija', 'Palanca de montar', 'Controles', CL, 'Gancho del lado derecho, unido al cerrojo. Arrástrala hacia atrás para montarla.', 'Lleva el cerrojo atrás. En la real, la pieza estriada que se desliza sobre ella es el seguro.', [['Nombre en inglés', 'Cocking handle'], ['Lado', 'Derecho'], RU, FO], [2, 8, 6]),
  pieza('muelle', 'Muelle', 'Interior simplificado', CL, 'Hélice larga sobre una guía fina.', 'Devuelve el cerrojo hacia delante.', [['Nombre en inglés', 'Recoil spring'], FO], [-4, 9, 0], { sym: 'ejeX' }),
  pieza('tope', 'Amortiguador', 'Interior simplificado', 'Fibra marrón', 'Taco al fondo del cajón.', 'Recibe el golpe del cerrojo cuando llega atrás.', [['Nombre en inglés', 'Bolt buffer'], ['Material', 'Fibra'], RU], [-7, 9, 0]),
  pieza('nucleo', 'Núcleo visual', 'Interior simplificado', 'Polímero negro', 'Bloque abstracto que rellena el interior de la madera.', 'Relleno del juego: ocupa un lugar sin reproducir ningún mecanismo.', [['En el arma real', 'No existe como pieza']], [-1, -9, 0], { sym: ['y'] }),
  pieza('guardamonte', 'Guardamonte', 'Exterior', AC, 'Pletina doblada, con sitio para el gatillo y el selector.', 'Protege los dos mandos.', [['Nombre en inglés', 'Trigger guard'], FO], [-1, -7, 0]),
  pieza('gatillo', 'Gatillo', 'Controles', AC, 'Gancho fino y curvo. Púlsalo en exhibición para disparar.', 'Es el mando con el que se dispara.', [['Nombre en inglés', 'Trigger'], FO], [-2, -6, 4]),
  pieza('selector', 'Selector', 'Controles', CL, 'Botón que se desliza delante del gatillo, dentro del guardamonte. Púlsalo para cambiar de modo.', 'Delante, automático; detrás, tiro a tiro.', [['Nombre en inglés', 'Fire selector'], RU, MF], [1, -6, 4]),
  pieza('boton', 'Retén del cargador', 'Controles', AC, 'Palanca plegada bajo la caja, detrás del cargador.', 'Suelta el cargador. Queda plegada para que no se accione sin querer.', [['Nombre en inglés', 'Magazine catch'], FO], [4, -6, 0]),
  pieza('anilla', 'Anilla delantera', 'Exterior', AC, 'Aro que cuelga de la camisa.', 'Sujeta la correa por delante.', [['Nombre en inglés', 'Sling swivel'], FO], [7, -3, 0]),
  pieza('correa', 'Correa de lona', 'Accesorios', 'Lona verde', 'Cinta con costuras, como la de tus fotos.', 'Sirve para llevar el arma al hombro.', [['Nombre en inglés', 'Sling'], FO], [0, -6, -9], { opcional: true }),
  pieza('cargador', 'Cargador', 'Exterior', 'Acero pavonado', 'Tambor de 71 o caja curva de 35.', 'Guarda los cartuchos y los presenta de uno en uno.', [], [5, -7, 0]), pieza('base', 'Base del cargador', 'Exterior', 'Acero pavonado', 'Remate del cargador.', 'Cierra el cargador.', [], [5, -9, 0]),
];
const V = '#7f8a63', AC2 = '#a08a5c', R0 = '#7c241f', pb = { total: 34.8, ojiva: 8.6, plano: 3.4 };
export const PPSH41 = {
  id: 'ppsh41', titulo: 'PPSh-41', marca: 'Shpaguin', lema: 'El subfusil soviético de 1941: chapa estampada, madera y un tambor de 71 cartuchos.', modeloGLB: '/ppsh41/recursos/ppsh41.glb', E, piezas: PIEZAS,
  // Dispara con el cerrojo atrás: no hay cartucho en la recámara mientras espera
  abierto: true, corre: 'cerrojo',
  precolocadas: ['nucleo', 'pasadores', 'escudo', 'anilla', 'boton', 'gatillo', 'selector', 'guardamonte', 'cantonera', 'tope', 'muelle', 'manija', 'mira_delantera', 'mira_trasera'],
  CARGADORES, piezasDe: piezasCurvo, fondo, primero: 'pp71', bajo: -11.8, dentro: 3.6, pulsa: { boton: [0, 0.12, 0, 0] }, pivote: [42, -5, 0], origenMag: ORIGEN, lejos: 2, sube: subeCurvo(E, -0.95, -5), paso: 7.4, calibres: { '762x25': '7,62×25 mm' },
  municion: { '762x25': [
    { id: 'p132', bala: pb, sello: R0, culote: ['38', '43'], nombre: 'P (57-N-132), reglamentaria', tipo: 'fmj', golpe: 1, tono: 1, vol: 1, gr: 85, vel: 488, texto: 'La militar soviética: núcleo de plomo y vaina de latón.' },
    { id: 'p134', bala: pb, casco: V, sello: R0, culote: ['270', '53'], nombre: '57-N-134, vaina de acero', tipo: 'fmj', golpe: 1, tono: 1, vol: 1, gr: 85, vel: 488, texto: 'La misma bala con vaina de acero, más barata.' },
    { id: 'pst', bala: pb, casco: AC2, sello: R0, culote: ['38', '53'], nombre: 'Pst (57-N-134S), núcleo de acero', tipo: 'fmj', golpe: 1, tono: 1, vol: 1, gr: 85, vel: 490, texto: 'Núcleo de acero en lugar de plomo.' },
    { id: 'p41', bala: { ...pb, plano: 2.6 }, sello: R0, punta: '#1c1c1e', largoPunta: 0.34, culote: ['539', '43'], nombre: 'P-41, incendiaria', tipo: 'fmj', golpe: 0.97, tono: 1.02, vol: 1, gr: 74, vel: 490, texto: 'Punta negra; la real lleva además un aro rojo. Más ligera, con núcleo de acero.' },
    { id: 'pt', bala: pb, sello: R0, punta: '#2f6b45', largoPunta: 0.36, culote: ['38', '44'], nombre: 'PT, trazadora', tipo: 'fmj', golpe: 0.98, tono: 1, vol: 1, gr: 85, vel: 488, texto: 'Punta verde. Deja un rastro luminoso para ver hacia dónde va.' },
    { id: 'sb', bala: pb, culote: ['S&amp;B', '7.62x25'], nombre: '85 gr encamisada', tipo: 'fmj', golpe: 1, tono: 1, vol: 1, gr: 85, vel: 500, texto: 'La civil de Sellier & Bellot, con vaina de latón.' },
    { id: 'jhp', bala: { total: 34.2, ojiva: 8, plano: 4.4 }, culote: ['WOLF', '7.62x25'], nombre: '85 gr punta hueca', tipo: 'hp', golpe: 1, tono: 1.01, vol: 1, gr: 85, vel: 500, texto: 'De punta abierta, de Wolf.' },
    { id: 'sub', bala: { total: 35, ojiva: 13, plano: 1.8 }, casco: AC2, culote: ['11', '82'], nombre: 'Tipo P china, subsónica', tipo: 'fmj', golpe: 0.8, tono: 0.92, vol: 0.8, gr: 123, vel: 290, texto: 'Bala larga y pesada, para armas con silenciador. No rompe la barrera del sonido.' },
  ] },
  MODOS: { seguro: { nombre: 'Seguro', giros: {} }, semi: { nombre: 'Semi', giro: -0.03 }, auto: { nombre: 'Automático', giro: 0.03 } }, modo: 'auto', ladoSelector: -1,
  TIRO: { semi: { tiros: 1, cadencia: 0.09, ciclo: 0.048, golpe: 0.95 }, auto: { tiros: Infinity, cadencia: 60 / 1250, ciclo: 0.047, golpe: 0.62 } }, rpm: 1250, rpmNota: 'La publicada va de 900 a 1.250 según la fuente. En las grabaciones reales del juego se miden unos 1.215',
  moviles: ['cerrojo', 'manija'], tira: ['cerrojo', 'manija'], eyector: true, arriba: true, recorrido: 8.2, comprime: { pieza: 'muelle', atras: 34.7, delante: 43.1 }, boca: [84, 0, 0], bocaLarga: [84, 0, 0], ventana: [51.5, 1.5, 0],
  acabados: { nogal: null, clara: { madera_pp_uso: [0xffc27a, 0, 0.42] }, oscura: { madera_pp_uso: [0x8a4a2c, 0, 0.42] } },
  equipo: [
    { id: 'acabado', nombre: 'Madera', valor: 'nogal', opciones: [['nogal', 'Castaña'], ['clara', 'Clara'], ['oscura', 'Oscura']] },
    { id: 'alza', nombre: 'Alza', valor: '100', opciones: [['100', '100 m'], ['200', '200 m']] },
    { id: 'llevar', nombre: 'Correa', valor: '', opciones: [['', 'Sin correa'], ['correa', 'De lona']] },
  ],
  hojas: { mira_trasera: ['hoja_alza', Math.PI / 2, 'alza', '200', 'z'] }, miras: { y: 3.0, delante: 76.7, ojo: 14 }, agarre: [27, -6, 0],
  planas: ['base', 'nucleo', 'mira_delantera', 'mira_trasera', 'selector', 'boton', 'gatillo', 'pasadores', 'escudo', 'cantonera', 'anilla', 'manija', 'guardamonte', 'tope'],
};
