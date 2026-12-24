// AK-47 de cajón fresado: piezas, cargadores, munición y modos. Datos de enciclopedias y del manual citado; formas y colores, de las fotos de referencia.
import { pieza, mag, piezasCurvo, subeCurvo, fondo, F } from '../../src/data/comun.js';
import { kalash } from '../../src/data/kalash.js';
const W = F('Wikipedia'), MN = F('Manual del Ejército de EE. UU. sobre el AK-47'), FO = F('Fotos de referencia'), AC = 'Acero pavonado, algo gastado', MA = 'Madera laminada barnizada', E = 0.43;
export const ORIGEN = kalash.origen;
const { dato, PO, TAMBOR } = kalash, M = { ...kalash.M, uso: 0.5 };
export const CARGADORES = [
  mag({ ...M, id: 'k30', nombre: 'De 30, acero con nervios', cap: 30, L: 21, e: 'ak', cuerpo: 'k_cuerpo_30', texto: 'El más conocido: chapa de acero con un refuerzo liso arriba y cuatro nervios largos a cada lado.', datos: dato(30, W, ['Peso vacío', '0,33 kg']) }),
  mag({ ...M, id: 'k30l', nombre: 'De 30, acero liso', cap: 30, L: 21, e: 'ak_liso', cuerpo: 'k_cuerpo_liso', texto: 'El primero de todos: costados lisos y chapa más gruesa.', datos: dato(30, W, ['Peso vacío', '0,43 kg'], ['Época', 'Los primeros años']) }),
  mag({ ...M, ...PO, id: 'k30b', nombre: 'De 30, naranja', cap: 30, L: 21, e: 'ak_bak', arriba: 0.9, matArriba: 'acero_ak', uso: undefined, cuerpo: 'k_cuerpo_bak', mat: 'baquelita_ak', matBase: 'baquelita_ak', base: 'k_base_bak', acabado: 'Plástico naranja con fibra de vidrio', texto: 'Se le llama «baquelita», aunque es otro plástico reforzado con fibra. Más ligero.', datos: dato(30, FO, ['Labios', 'Acero']) }),
  mag({ ...M, id: 'k40', nombre: 'De 40, de la RPK', cap: 40, L: 26.8, e: 'ak', cuerpo: 'k_cuerpo_40', texto: 'Más largo y muy curvo: es el de la ametralladora ligera RPK y encaja en el AK.', datos: dato(40, W, ['Largo', 'Aproximado']) }),
  mag({ ...TAMBOR, datos: dato(75, W, ['Origen', 'Ametralladora RPK']) }),
];
const PIEZAS = [
  pieza('cajon', 'Cajón', 'Exterior', AC, 'Bloque de acero fresado, con un rebaje largo sobre el cargador y las letras del selector.', 'Es el cuerpo del arma: guía el cerrojo y sujeta todo lo demás.', [['Nombre en inglés', 'Receiver'], ['Largo total', '880 mm'], ['Peso', '3,47 kg sin cargador'], ['Marcas', 'АВ, automático, y ОД, tiro a tiro'], W], [0, -1, 0]),
  pieza('tapa', 'Tapa del cajón', 'Exterior', AC, 'Chapa curva y lisa que cubre la parte de arriba.', 'Protege el cerrojo del polvo. Se quita sin herramientas.', [['Nombre en inglés', 'Receiver cover'], MN], [-3, 6.6, 0]),
  pieza('tope', 'Botón de la tapa', 'Controles', AC, 'Asoma por detrás de la tapa.', 'Traba la tapa. Al hundirlo, la tapa se suelta.', [['Nombre en inglés', 'Recoil spring guide button'], MN], [-9.5, 4.6, 0]),
  pieza('cerrojo', 'Cerrojo y émbolo', 'Interior simplificado', 'Acero gris', 'Pieza larga con la manija a la derecha. Arrástrala hacia atrás en exhibición.', 'Los gases empujan el émbolo hacia atrás, y con él todo el conjunto.', [['Nombre en inglés', 'Bolt carrier and piston'], ['Sistema real', 'Toma de gases, émbolo largo y cerrojo rotativo'], ['En el juego', 'Macizo, sin mecanismo'], W], [3, 9.4, 0]),
  pieza('muelle', 'Muelle con su guía', 'Interior simplificado', 'Acero claro', 'Hélice decorativa sobre una varilla.', 'Devuelve el cerrojo hacia delante.', [['Nombre en inglés', 'Recoil spring assembly'], MN], [-7, 9.4, 0], { sym: 'ejeX' }),
  pieza('nucleo', 'Núcleo visual', 'Interior simplificado', 'Polímero negro', 'Bloque abstracto que rellena el interior.', 'Relleno del juego: ocupa un lugar sin reproducir ningún mecanismo.', [['En el arma real', 'No existe como pieza']], [-6, 3.6, 0], { sym: ['y'] }),
  pieza('canon', 'Cañón', 'Exterior', AC, 'Tubo largo que asoma entre las maderas y la boca.', 'Guía la bala y le da giro para estabilizarla.', [['Largo', '415 mm'], ['Velocidad', '≈ 715 m/s'], W], [8, -1, 0], { sym: 'ejeX' }),
  pieza('tubo', 'Tubo de gases', 'Exterior', AC, 'Tubo sobre el cañón, unido a la madera de arriba.', 'Guía el émbolo del cerrojo.', [['Nombre en inglés', 'Gas tube'], MN], [6, 6.6, 0], { sym: 'ejeX' }),
  pieza('bloque', 'Base de la mira', 'Exterior', AC, 'Bloque delante de la tapa, con una palanca pequeña a la derecha.', 'Sujeta la mira trasera. Su palanca suelta el tubo de gases.', [['Nombre en inglés', 'Rear sight block'], FO], [2, 4.4, 0]),
  pieza('mira_trasera', 'Mira trasera', 'Miras', AC, 'Hoja con números y una corredera.', 'Se sube según la distancia: de 100 a 800 metros.', [['Alcances', '100 a 800 m'], ['Nombre en inglés', 'Tangent sight'], W], [1, 9.4, 0]),
  pieza('toma', 'Bloque de gases', 'Exterior', AC, 'Pieza inclinada que une el cañón con el tubo.', 'Desvía parte de los gases del disparo hacia el émbolo.', [['Nombre en inglés', 'Gas block'], FO], [11, 3, 0]),
  pieza('mira_delantera', 'Mira delantera', 'Miras', AC, 'Torre con una ventana y dos orejas que protegen el poste.', 'Se alinea con la muesca trasera para apuntar.', [['Distancia entre miras', '378 mm'], W], [15, 3, 0]),
  pieza('tuerca', 'Tuerca de la boca', 'Exterior', AC, 'Anillo liso al final del cañón.', 'Protege la rosca de la boca.', [['Nombre en inglés', 'Muzzle nut'], FO], [18, 0, 0]),
  pieza('freno', 'Freno inclinado', 'Accesorios', AC, 'Tubo corto cortado en diagonal.', 'Desvía los gases hacia arriba para que la boca suba menos.', [['Nombre en inglés', 'Slant brake'], ['Origen', 'AKM, el modelo siguiente'], W], [18, 0, 0], { opcional: true }),
  pieza('varilla', 'Varilla de limpieza', 'Exterior', AC, 'Barra fina bajo el cañón.', 'Sirve para limpiar el cañón y se guarda en la propia arma.', [['Nombre en inglés', 'Cleaning rod'], MN], [12, -4, 0], { sym: 'ejeX' }),
  pieza('guardamanos_sup', 'Guardamanos superior', 'Exterior', MA, 'Media caña sobre el tubo de gases.', 'Protege la mano del calor.', [['Nombre en inglés', 'Upper handguard'], FO], [6, 10, 0]),
  pieza('guardamanos_inf', 'Guardamanos inferior', 'Exterior', MA, 'Se ensancha junto al cajón y tiene dos aberturas arriba.', 'Es donde se apoya la mano izquierda.', [['Nombre en inglés', 'Lower handguard'], FO], [6, -4.6, 0]),
  pieza('herrajes', 'Herrajes', 'Exterior', AC, 'Abrazaderas de la madera, rabillo trasero y anilla de la correa.', 'Unen las maderas al arma.', [FO], [-1, -5.4, 0]),
  pieza('culata', 'Culata', 'Exterior', MA, 'Maciza y caída hacia atrás.', 'Apoya el arma en el hombro.', [['Nombre en inglés', 'Buttstock'], FO], [-7, 0, 0]),
  pieza('cantonera', 'Cantonera', 'Exterior', AC, 'Chapa con dos tornillos y una trampilla.', 'Protege la culata. En la real, detrás de la trampilla van los útiles de limpieza.', [['Nombre en inglés', 'Butt plate'], FO], [-11, 0, 0]),
  pieza('empunadura', 'Empuñadura', 'Exterior', MA, 'De madera, estrecha y con el borde inferior redondo.', 'Es por donde se sujeta el arma.', [['Nombre en inglés', 'Pistol grip'], FO], [-3.6, -6, 0]),
  pieza('remaches', 'Pasadores', 'Exterior', AC, 'Cabezas redondas a los lados del cajón.', 'En la real sujetan las piezas interiores. Aquí son decorativos.', [FO], [-2, 0, 6]),
  pieza('gatillo', 'Gatillo', 'Controles', AC, 'Gancho fino y curvo. Púlsalo en exhibición para disparar.', 'Es el mando con el que se dispara.', [['Nombre en inglés', 'Trigger'], FO], [-1, -5, 4]),
  pieza('guardamonte', 'Guardamonte', 'Exterior', AC, 'Pletina doblada alrededor del gatillo.', 'Protege el gatillo.', [['Nombre en inglés', 'Trigger guard'], FO], [-1, -8, 0]),
  pieza('boton', 'Palanca del cargador', 'Controles', AC, 'Aleta entre el guardamonte y el cargador.', 'Suelta el cargador al empujarla hacia delante.', [['Nombre en inglés', 'Magazine catch'], MN], [2, -8, 4]),
  pieza('selector', 'Selector', 'Controles', AC, 'Hoja larga del lado derecho. Púlsala para cambiar de modo.', 'Arriba, seguro, y además tapa la ranura de la manija; en medio, automático; abajo, tiro a tiro.', [['Nombre en inglés', 'Safety and selector lever'], ['Lado', 'Derecho'], MN], [0, 2, 7]),
  pieza('correa', 'Correa de lona', 'Accesorios', 'Lona verde', 'Cinta con costuras que cuelga del lado izquierdo.', 'Sirve para llevar el arma al hombro.', [['Nombre en inglés', 'Sling'], FO], [0, -4, -9], { opcional: true }),
  pieza('cargador', 'Cargador', 'Exterior', 'Acero pavonado', 'Caja muy curva, por la forma cónica de los cartuchos.', 'Guarda los cartuchos y los presenta de uno en uno.', [], [3, -8, 0]), pieza('base', 'Base del cargador', 'Exterior', 'Acero pavonado', 'Remate inferior del cargador.', 'Cierra el cargador por abajo.', [], [4.4, -10, 0]),
];
export const AK47 = {
  id: 'ak47', titulo: 'AK-47', marca: 'Kalashnikov', lema: 'El fusil soviético de 1947: acero fresado, madera y un cargador curvo de 30.', modeloGLB: '/ak47/recursos/ak47.glb', E, piezas: PIEZAS, ...kalash.comun, bajo: -9.6, pivote: [22, -4, 0], sube: subeCurvo(E, -0.75, -6), paso: 8,
  precolocadas: ['nucleo', 'remaches', 'boton', 'gatillo', 'selector', 'guardamonte', 'herrajes', 'cantonera', 'tuerca', 'varilla', 'bloque', 'mira_trasera', 'mira_delantera', 'toma', 'tope'],
  CARGADORES, piezasDe: piezasCurvo, fondo, primero: 'k30', municion: { '762x39': kalash.municion(1) },
  MODOS: { seguro: { nombre: 'Seguro', giro: 0 }, auto: { nombre: 'Automático', giro: -0.19 }, semi: { nombre: 'Semi', giro: -0.36 } }, modo: 'semi',
  TIRO: { semi: { tiros: 1, cadencia: 0.09, ciclo: 0.094, golpe: 2.7 }, auto: { tiros: Infinity, cadencia: 60 / 600, ciclo: 0.094, golpe: 1.5 } }, rpm: 600, rpmNota: 'La cadencia publicada',
  boca: [63.4, 0, 0], bocaLarga: [63.4, 0, 0],
  acabados: { roja: null, clara: { madera_ak: [0xb9854c, 0, 0.45] }, negra: { madera_ak: [0x3a3a3d, 0, 0.6] } },
  equipo: [
    { id: 'acabado', nombre: 'Madera', valor: 'roja', opciones: [['roja', 'Rojiza'], ['clara', 'Clara'], ['negra', 'Negra']] },
    { id: 'boca', nombre: 'Boca', valor: 'tuerca', opciones: [['tuerca', 'Tuerca'], ['freno', 'Freno inclinado']] },
    { id: 'llevar', nombre: 'Correa', valor: '', opciones: [['', 'Sin correa'], ['correa', 'De lona']] },
  ],
  hojas: {}, miras: { y: 4.86, delante: 61, ojo: -14 }, agarre: [2.6, -9, 0],
  planas: ['base', 'nucleo', 'mira_delantera', 'mira_trasera', 'selector', 'boton', 'gatillo', 'remaches', 'cantonera', 'tuerca', 'guardamonte', 'tope', 'herrajes', 'varilla'],
};
