// Draco: piezas, cargadores, munición y modos. Datos de enciclopedias; formas y colores, de las fotos de referencia.
import { pieza, mag, piezasCurvo, subeCurvo, fondo, F } from '../../src/data/comun.js';
import { kalash } from '../../src/data/kalash.js';
const W = F('Wikipedia'), MN = F('Manual del Ejército de EE. UU. sobre el AK-47'), FO = F('Fotos de referencia'), AC = 'Acero negro mate', MA = 'Haya barnizada', E = 0.62;
export const ORIGEN = kalash.origen;
const { M, dato, PO, TAMBOR } = kalash;
export const CARGADORES = [
  mag({ ...M, ...PO, id: 'k30p', nombre: 'De 30, cuadriculado', cap: 30, L: 21, e: 'ak_pol', cuerpo: 'k_cuerpo_pol', mat: 'polimero_ak', matBase: 'polimero_ak', base: 'k_base_pol', acabado: 'Polímero negro', texto: 'El de tus fotos: polímero con cuadrícula, bordes dentados y pie macizo.', datos: dato(30, FO, ['Tipo', 'Como los de US Palm']) }),
  mag({ ...M, id: 'k30', nombre: 'De 30, acero con nervios', cap: 30, L: 21, e: 'ak', cuerpo: 'k_cuerpo_30', texto: 'El clásico del AK-47, de chapa con nervios.', datos: dato(30, W) }),
  mag({ ...M, ...PO, id: 'k10', nombre: 'De 10, corto', cap: 10, L: 9.2, e: 'ak_bak', cuerpo: 'k_cuerpo_10', mat: 'polimero_ak', matBase: 'polimero_ak', base: 'k_base_pol', acabado: 'Polímero negro', texto: 'Casi a ras del guardamonte: deja el arma muy recogida.', datos: dato(10, W, ['Largo', 'Aproximado']) }),
  mag({ ...M, id: 'k40', nombre: 'De 40, de la RPK', cap: 40, L: 26.8, e: 'ak', cuerpo: 'k_cuerpo_40', texto: 'Más largo que la propia empuñadura y muy curvo.', datos: dato(40, W, ['Largo', 'Aproximado']) }),
  mag({ ...TAMBOR, datos: dato(75, W, ['Origen', 'Ametralladora RPK']) }),
];
const PIEZAS = [
  pieza('cajon', 'Cajón', 'Exterior', AC, 'Chapa doblada en «U» con remaches y un hoyuelo a cada lado.', 'Es el cuerpo del arma: guía el cerrojo y sujeta todo lo demás.', [['Nombre en inglés', 'Receiver'], ['Largo total', '≈ 445 mm'], ['Diferencia con el AK-47', 'Chapa en vez de acero fresado'], W], [0, -1, 0]),
  pieza('tapa', 'Tapa del cajón', 'Exterior', AC, 'Chapa curva con refuerzos a lo ancho.', 'Protege el cerrojo del polvo. Se quita sin herramientas.', [['Nombre en inglés', 'Receiver cover'], MN], [-3, 6.6, 0]),
  pieza('tope', 'Botón de la tapa', 'Controles', AC, 'Asoma por detrás de la tapa.', 'Traba la tapa. Al hundirlo, la tapa se suelta.', [['Nombre en inglés', 'Recoil spring guide button'], MN], [-9.5, 4.6, 0]),
  pieza('cerrojo', 'Cerrojo y émbolo', 'Interior simplificado', 'Acero gris', 'Pieza larga con la manija a la derecha. Arrástrala hacia atrás en exhibición.', 'Los gases empujan el émbolo hacia atrás, y con él todo el conjunto.', [['Nombre en inglés', 'Bolt carrier and piston'], ['Sistema real', 'Toma de gases, émbolo largo y cerrojo rotativo'], ['En el juego', 'Macizo, sin mecanismo'], W], [3, 9.4, 0]),
  pieza('muelle', 'Muelle con su guía', 'Interior simplificado', 'Acero claro', 'Hélice decorativa sobre una varilla.', 'Devuelve el cerrojo hacia delante.', [['Nombre en inglés', 'Recoil spring assembly'], MN], [-7, 9.4, 0], { sym: 'ejeX' }),
  pieza('nucleo', 'Núcleo visual', 'Interior simplificado', 'Polímero negro', 'Bloque abstracto que rellena el interior.', 'Relleno del juego: ocupa un lugar sin reproducir ningún mecanismo.', [['En el arma real', 'No existe como pieza']], [-6, 3.6, 0], { sym: ['y'] }),
  pieza('canon', 'Cañón', 'Exterior', AC, 'Muy corto: apenas asoma del guardamanos.', 'Guía la bala y le da giro para estabilizarla.', [['Largo', '7,75 pulgadas (197 mm)'], ['Velocidad', 'Menor que en el AK-47: aquí es una estimación'], W], [8, -1, 0], { sym: 'ejeX' }),
  pieza('tubo', 'Tubo de gases', 'Exterior', AC, 'Tubo corto entre las dos miras.', 'Guía el émbolo del cerrojo.', [['Nombre en inglés', 'Gas tube'], MN], [5, 6.8, 0], { sym: 'ejeX' }),
  pieza('bloque', 'Base de la mira', 'Exterior', AC, 'Bloque delante de la tapa, con una palanca pequeña a la derecha.', 'Sujeta la mira trasera. Su palanca suelta el tubo de gases.', [['Nombre en inglés', 'Rear sight block'], FO], [2, 4.4, 0]),
  pieza('mira_trasera', 'Mira trasera', 'Miras', AC, 'Hoja con números y una corredera.', 'Se sube según la distancia: de 100 a 800 metros.', [['Alcances', '100 a 800 m'], ['Nombre en inglés', 'Tangent sight'], W], [1, 9.4, 0]),
  pieza('mira_delantera', 'Mira delantera y toma de gases', 'Miras', AC, 'Una sola torre con dos orejas y un agujero.', 'Reúne en una pieza lo que en el AK-47 son dos: así el cañón puede ser más corto.', [['Nombre en inglés', 'Front sight and gas block'], FO], [10, 4, 0]),
  pieza('collar', 'Rosca de la boca', 'Exterior', AC, 'Casquillo con anillos.', 'Une la bocacha con el cañón.', [FO], [11.6, 0, 0], { sym: 'ejeX' }),
  pieza('bocacha', 'Apagallamas', 'Exterior', AC, 'Tubo con seis ranuras a lo largo.', 'Reparte la llama, que en un cañón tan corto es muy grande.', [['Nombre en inglés', 'Flash hider'], FO], [14.6, 0, 0], { sym: 'ejeX' }),
  pieza('tapon', 'Tuerca de la boca', 'Accesorios', AC, 'Anillo corto y estriado.', 'Protege la rosca cuando no hay apagallamas.', [['Nombre en inglés', 'Muzzle nut']], [14.6, 0, 0], { opcional: true }),
  pieza('guardamanos_inf', 'Guardamanos recto', 'Exterior', MA, 'Bloque de madera clara con un arco suave debajo.', 'Es donde se apoya la mano izquierda. Aísla del calor.', [['Nombre en inglés', 'Handguard'], FO], [6, -4, 0]),
  pieza('guardamanos_curvo', 'Guardamanos curvo', 'Accesorios', MA, 'Con dos panzas redondas y un hueco para la mano.', 'La panza delantera frena la mano para que no llegue a la boca.', [['Se ve en', 'El Micro Draco'], FO], [6, -4, 0], { opcional: true }),
  pieza('guardamanos_sup', 'Tapa del guardamanos', 'Exterior', MA, 'Pieza baja de madera a los lados del tubo de gases.', 'Protege la mano del calor.', [['Nombre en inglés', 'Upper handguard'], FO], [6, 9.6, 0]),
  pieza('trasera', 'Tapa trasera', 'Exterior', AC, 'Bloque plano donde el fusil lleva la culata.', 'Cierra el cajón por detrás. Sin culata, en EE. UU. se vende como pistola.', [['Nombre en inglés', 'Rear trunnion'], FO], [-6, 0, 0]),
  pieza('empunadura', 'Empuñadura', 'Exterior', 'Plástico negro', 'Con paneles rugosos y la base más ancha.', 'Es por donde se sujeta el arma.', [['Nombre en inglés', 'Pistol grip'], FO], [-3.6, -6, 0]),
  pieza('remaches', 'Remaches', 'Exterior', AC, 'Cabezas redondas a los lados del cajón.', 'En la real unen la chapa con los bloques delantero y trasero.', [['Nombre en inglés', 'Rivets'], FO], [-2, 0, 6]),
  pieza('gatillo', 'Gatillo', 'Controles', AC, 'Gancho fino y curvo. Púlsalo en exhibición para disparar.', 'Es el mando con el que se dispara.', [['Nombre en inglés', 'Trigger'], FO], [-1, -5, 4]),
  pieza('guardamonte', 'Guardamonte', 'Exterior', AC, 'Pletina doblada alrededor del gatillo.', 'Protege el gatillo.', [['Nombre en inglés', 'Trigger guard'], FO], [-1, -8, 0]),
  pieza('boton', 'Palanca del cargador', 'Controles', AC, 'Aleta entre el guardamonte y el cargador.', 'Suelta el cargador al empujarla hacia delante.', [['Nombre en inglés', 'Magazine catch'], MN], [2, -8, 4]),
  pieza('selector', 'Seguro', 'Controles', AC, 'Hoja larga del lado derecho. Púlsala para cambiar de posición.', 'Arriba, seguro, y además tapa la ranura de la manija; en medio, automático (solo en el juego); abajo, tiro a tiro.', [['Nombre en inglés', 'Safety lever'], ['Lado', 'Derecho'], ['El Draco real', 'Solo tiro a tiro'], FO], [0, 2, 7]),
  pieza('riel', 'Carril superior', 'Accesorios', AC, 'Carril con ranuras sobre la mira trasera.', 'Sirve para montar visores.', [['Nombre en inglés', 'Picatinny rail'], FO], [2, 12, 0], { opcional: true }),
  pieza('cargador', 'Cargador', 'Exterior', 'Acero pavonado', 'Caja muy curva, por la forma cónica de los cartuchos.', 'Guarda los cartuchos y los presenta de uno en uno.', [], [3, -8, 0]), pieza('base', 'Base del cargador', 'Exterior', 'Acero pavonado', 'Remate inferior del cargador.', 'Cierra el cargador por abajo.', [], [4.4, -10, 0]),
];
export const DRACO = {
  id: 'draco', titulo: 'Draco', marca: 'Cugir', lema: 'Un AK rumano recortado, sin culata y con guardamanos de madera clara.', modeloGLB: '/draco/recursos/draco.glb', E, piezas: PIEZAS, ...kalash.comun, bajo: -13.6, pivote: [20, -4, 0], sube: subeCurvo(E, -0.75, -6), paso: 11,
  precolocadas: ['nucleo', 'remaches', 'boton', 'gatillo', 'selector', 'guardamonte', 'trasera', 'collar', 'bloque', 'mira_trasera', 'mira_delantera', 'tope'],
  CARGADORES, piezasDe: piezasCurvo, fondo, primero: 'k30p', municion: { '762x39': kalash.municion(0.83) },
  MODOS: { seguro: { nombre: 'Seguro', giro: 0 }, auto: { nombre: 'Automático', giro: -0.19 }, semi: { nombre: 'Semi', giro: -0.36 } }, modo: 'semi',
  TIRO: { semi: { tiros: 1, cadencia: 0.09, ciclo: 0.092, golpe: 3.1 }, auto: { tiros: Infinity, cadencia: 60 / 600, ciclo: 0.092, golpe: 1.8 } }, rpm: 600, rpmNota: 'El automático es del juego, con la cadencia del AK-47: el Draco real es semiautomático',
  boca: [44.52, 0, 0], bocaLarga: [44.52, 0, 0],
  acabados: { clara: null, roja: { madera_ak: [0x7a4020, 0, 0.36] }, negra: { madera_ak: [0x3a3a3d, 0, 0.6] } },
  equipo: [
    { id: 'guarda', nombre: 'Guardamanos', valor: 'guardamanos_inf', opciones: [['guardamanos_inf', 'Recto'], ['guardamanos_curvo', 'Curvo']] },
    { id: 'acabado', nombre: 'Madera', valor: 'clara', opciones: [['clara', 'Clara'], ['roja', 'Rojiza'], ['negra', 'Negra']] },
    { id: 'boca', nombre: 'Boca', valor: 'bocacha', opciones: [['bocacha', 'Apagallamas'], ['tapon', 'Tuerca']] },
    { id: 'arriba', nombre: 'Encima', valor: '', opciones: [['', 'Sin carril'], ['riel', 'Carril']] },
  ],
  hojas: {}, miras: { y: 4.86, delante: 38.6, ojo: -20 }, agarre: [2.6, -9, 0],
  planas: ['base', 'nucleo', 'mira_delantera', 'mira_trasera', 'selector', 'boton', 'gatillo', 'remaches', 'guardamonte', 'tope', 'trasera', 'collar', 'bocacha', 'guardamanos_sup'],
};
