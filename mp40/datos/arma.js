// MP40: piezas, cargadores, munición y modos. Datos del manual del Departamento de Guerra de EE. UU. (1943) y enciclopedias; formas y colores, de las fotos de referencia.
import { pieza, mag, piezasCurvo, subeCurvo, fondo, F } from '../../src/data/comun.js';
const W = F('Wikipedia'), LS = F('Manual del Departamento de Guerra de EE. UU., 1943'), FO = F('Fotos de referencia'), AC = 'Acero pavonado, algo gastado', CL = 'Acero claro', BQ = 'Baquelita marrón', E = 0.46;
/** Punto donde empiezan los labios del cargador y eje sobre el que se pliega la culata. */
export const ORIGEN = [35, -1.05], GOZNE = [2, -4.27];
const M = { cal: '9mm', cap: 32, R: 4000, L: 24.6, mat: 'acero_negro', matLabios: 'acero_negro', matBase: 'acero_negro', acabado: 'Acero pavonado', claro: false, base: 'mp_base', elevador: 'mp_elevador', placa: 'mp_placa',
  piezas: { cuerpo: { texto: 'Tubo largo y recto de chapa.', funcion: 'Aloja los cartuchos en dos columnas que se juntan en una arriba.' }, elevador: { texto: 'Chapa que sostiene el último cartucho.', datos: [['Nombre en inglés', 'Follower'], ['Material', 'Acero']] }, base: { acabado: 'Acero pavonado', texto: 'Chapa plana que cierra el tubo.', datos: [['Nombre en inglés', 'Floor plate'], ['Material', 'Acero']] } } };
const dato = (f, ...m) => [['Capacidad', '32'], ['Calibre', '9×19 mm'], ['Columnas', '2, con salida única'], ...m, f];
export const CARGADORES = [
  mag({ ...M, id: 'mp32', nombre: 'De 32, con nervios', e: 'mp40', cuerpo: 'mp_cuerpo', texto: 'El habitual: dos nervios largos a cada lado refuerzan la chapa.', datos: dato(LS) }),
  mag({ ...M, id: 'mp32l', nombre: 'De 32, liso', e: 'mp38', cuerpo: 'mp_cuerpo_liso', texto: 'Los primeros, de la MP38, tenían los costados lisos.', datos: dato(W, ['Época', 'Los primeros años']) }),
];
const PIEZAS = [
  pieza('cajon', 'Tubo del cajón', 'Exterior', AC, 'Tubo con canales a lo largo. A la izquierda lleva la ranura de la palanca, con una muesca marcada con una «S».', 'Guía el cerrojo en su vaivén.', [['Nombre en inglés', 'Receiver'], ['Largo total', '833 mm; plegada, 630 mm'], ['Peso', '≈ 4 kg'], W], [0, 4.6, 0]),
  pieza('bastidor', 'Bastidor', 'Exterior', AC, 'Tapa trasera redonda con un ojal, y el guardamonte.', 'Une el tubo con la empuñadura y la culata, y protege el gatillo.', [['Nombre en inglés', 'Grip frame'], ['El ojal', 'Sujeta la correa'], FO], [-3, -2.2, 0]),
  pieza('cuna', 'Guardamanos', 'Exterior', BQ, 'Funda en «U» bajo el tubo, con estrías en la punta.', 'Es donde se apoya la mano izquierda. Aísla del calor.', [['Material', 'Baquelita, uno de los primeros plásticos'], ['Nombre en inglés', 'Lower receiver panels'], FO], [0.5, -4.4, 0]),
  pieza('empunadura', 'Empuñadura', 'Exterior', BQ, 'Inclinada, con estrías a lo ancho.', 'Es por donde se sujeta el arma.', [['Nombre en inglés', 'Pistol grip'], ['Material', 'Baquelita'], FO], [-4, -5.4, 0]),
  pieza('tornillos', 'Tornillos', 'Exterior', CL, 'Cabezas ranuradas a los dos lados.', 'Fijan la baquelita al bastidor.', [['Cantidad', '6 a la vista'], FO], [0, -4, 6]),
  pieza('brocal', 'Alojamiento del cargador', 'Exterior', AC, 'Caja de chapa con cinco nervios a cada lado, unida al cañón. Encima está la ventana de expulsión.', 'Guía el cargador. Muchos soldados la usaban como agarre, aunque no convenía.', [['Nombre en inglés', 'Magazine housing'], ['Nervios', 'Aparecen en 1941'], FO], [3.4, 0.8, 0]),
  pieza('boton', 'Botón del cargador', 'Controles', CL, 'Disco redondo detrás del alojamiento.', 'Suelta el cargador.', [['Nombre en inglés', 'Magazine catch'], FO], [2.6, -2.6, -5]),
  pieza('canon', 'Cañón', 'Exterior', AC, 'Tuerca gruesa que se estrecha y cañón cónico.', 'Guía la bala y le da giro para estabilizarla.', [['Largo', '251 mm'], ['Velocidad', '≈ 400 m/s'], W], [9, 2.6, 0]),
  pieza('barra', 'Barra de apoyo', 'Exterior', AC, 'Barra bajo el cañón que termina en un gancho.', 'Permitía apoyar el arma en el borde de un vehículo sin que resbalara hacia dentro.', [['Nombre en inglés', 'Resting bar'], W], [10, -2.4, 0]),
  pieza('mira_delantera', 'Mira delantera', 'Miras', AC, 'Poste en punta dentro de un aro.', 'Se alinea con la muesca trasera. El aro la protege.', [['Forma', 'Uve invertida con capucha'], LS], [12, 5, 0]),
  pieza('tuerca', 'Tuerca de la boca', 'Exterior', CL, 'Anillo moleteado al final del cañón.', 'Protege la rosca de la boca.', [['Nombre en inglés', 'Muzzle nut'], FO], [15, 1.4, 0]),
  pieza('cerrojo', 'Cerrojo', 'Interior simplificado', CL, 'Cilindro macizo, a la vista por la ventana y por la ranura.', 'En la real descansa atrás: al apretar el gatillo avanza, empuja un cartucho y dispara.', [['Nombre en inglés', 'Bolt'], ['Sistema real', 'Retroceso simple, a cerrojo abierto'], ['En el juego', 'Macizo, sin mecanismo'], LS], [2, 8, 0], { sym: 'ejeX' }),
  pieza('muelle', 'Muelle con funda', 'Interior simplificado', CL, 'Tres tubos que entran unos en otros.', 'Devuelve el cerrojo hacia delante. La funda telescópica lo protege del polvo.', [['Nombre en inglés', 'Telescoping recoil spring'], LS], [-6, 8, 0], { sym: 'ejeX' }),
  pieza('nucleo', 'Núcleo visual', 'Interior simplificado', 'Polímero negro', 'Bloque abstracto que rellena el interior.', 'Relleno del juego: ocupa un lugar sin reproducir ningún mecanismo.', [['En el arma real', 'No existe como pieza']], [-2, -8.4, 0], { sym: ['y'] }),
  pieza('gatillo', 'Gatillo', 'Controles', CL, 'Hoja curva y lisa. Púlsalo en exhibición para disparar.', 'Es el mando con el que se dispara. No tiene tiro a tiro: con un toque corto sale uno solo.', [['Modo', 'Solo automático'], LS], [-1, -4.8, 4.6]),
  pieza('selector', 'Palanca de montar', 'Controles', CL, 'Gancho del lado izquierdo, unido al cerrojo. Arrástrala hacia atrás para montarla, o púlsala para poner el seguro.', 'Lleva el cerrojo atrás. Girada hacia la muesca «S», lo deja trabado: es el único seguro.', [['Nombre en inglés', 'Cocking handle'], LS], [3, 5.6, -5]),
  pieza('mira_trasera', 'Mira trasera', 'Miras', AC, 'Base con una muesca fija y una hoja que se levanta.', 'El ojo centra en su muesca la mira delantera.', [['Alcances', '100 m la fija y 200 m la hoja'], LS], [-1, 7.4, 0]),
  pieza('culata', 'Culata plegable', 'Exterior', AC, 'Dos brazos con un disco a cada lado.', 'Apoya el arma en el hombro. Plegada, queda bajo el arma.', [['Nombre en inglés', 'Folding stock'], ['Detalle', 'De las primeras de su tipo en un subfusil'], W], [-7, 0, 0]),
  pieza('cantonera', 'Cantonera', 'Exterior', AC, 'Marco curvo que gira sobre la punta de los brazos.', 'Es la parte que toca el hombro.', [['Nombre en inglés', 'Butt plate'], FO], [-10, 0, 0]),
  pieza('correa', 'Correa de cuero', 'Accesorios', 'Cuero marrón', 'Cinta con costuras que cuelga del lado izquierdo.', 'Sirve para llevar el arma al hombro.', [['Nombre en inglés', 'Sling'], FO], [0, -3, -9], { opcional: true }),
  pieza('cargador', 'Cargador', 'Exterior', 'Acero pavonado', 'Tubo largo de chapa.', 'Guarda los cartuchos y los presenta de uno en uno.', [], [2, -7, 0]), pieza('base', 'Base del cargador', 'Exterior', 'Acero pavonado', 'Remate inferior del cargador.', 'Cierra el cargador por abajo.', [], [2, -9, 0]),
];
export const MP40 = {
  id: 'mp40', titulo: 'MP40', marca: 'Erma', lema: 'El subfusil alemán de 1940: chapa, baquelita, culata plegable y cerrojo abierto.', modeloGLB: '/mp40/recursos/mp40.glb', E, piezas: PIEZAS, vainaReal: true, municionReal: true,
  // Dispara con el cerrojo atrás: no hay cartucho en la recámara mientras espera
  abierto: true, ejeGiro: 'x',
  precolocadas: ['nucleo', 'boton', 'gatillo', 'selector', 'tornillos', 'muelle', 'mira_delantera', 'mira_trasera', 'tuerca', 'barra'],
  CARGADORES, piezasDe: piezasCurvo, fondo, primero: 'mp32', bajo: -13.4, dentro: 5.6, pulsa: { boton: [0, 0, 0.16, 0] }, pivote: [22, -4, 0], origenMag: ORIGEN, lejos: 2, sube: subeCurvo(E, -1.05, -6), paso: 7.4, calibres: { '9mm': '9×19 mm' },
  municion: { '9mm': [
    { id: 'fmj', nombre: '124 gr encamisada', tipo: 'fmj', golpe: 1, tono: 1, vol: 1, gr: 124, vel: 400, culote: ['9 mm', '1941'], texto: 'Como la de dotación de la época: bala de punta redonda.' },
    { id: 'lig', nombre: '115 gr encamisada', tipo: 'fmj', golpe: 0.96, tono: 1.03, vol: 0.98, gr: 115, vel: 410, culote: ['9 mm', 'LUGER'], texto: 'La actual para practicar, algo más ligera.' },
    { id: 'sub', nombre: '147 gr subsónica', tipo: 'hp', golpe: 0.9, tono: 0.93, vol: 0.84, gr: 147, vel: 310, fulminante: 'niquel', culote: ['9 mm', 'LUGER'], texto: 'Pesada y lenta: no rompe la barrera del sonido.' },
  ] },
  MODOS: { seguro: { nombre: 'Seguro', giro: 0.5 }, auto: { nombre: 'Automático', giro: 0 } }, modo: 'auto',
  TIRO: { auto: { tiros: Infinity, cadencia: 60 / 500, ciclo: 0.118, golpe: 1.0 } }, rpm: 500, rpmNota: 'La publicada va de 500 a 550. Solo tiene automático: con un toque corto sale un tiro',
  moviles: ['cerrojo', 'selector'], tira: ['cerrojo', 'selector'], recorrido: 14.9, comprime: { pieza: 'muelle', atras: 6.6, delante: 24 }, boca: [62.86, 0, 0], bocaLarga: [62.86, 0, 0], ventana: [34, 1.3, 1.9],
  acabados: { marron: null, negra: { baquelita: [0x4a4a4d, 0, 0.42] } },
  equipo: [
    { id: 'culata', nombre: 'Culata', valor: 'abierta', opciones: [['abierta', 'Abierta'], ['plegada', 'Plegada']] },
    { id: 'acabado', nombre: 'Baquelita', valor: 'marron', opciones: [['marron', 'Marrón'], ['negra', 'Negra']] },
    { id: 'llevar', nombre: 'Correa', valor: '', opciones: [['', 'Sin correa'], ['correa', 'De cuero']] },
  ],
  pliegue: { piezas: ['culata', 'cantonera'], eje: [...GOZNE, 0], gira: 'z' }, hojas: { cantonera: ['estribo_eje', -Math.PI / 2, 'culata', 'plegada', 'z'] }, miras: { y: 2.72, delante: 60.3, ojo: -12 }, agarre: [3, -11, 0],
  planas: ['base', 'nucleo', 'mira_delantera', 'mira_trasera', 'selector', 'boton', 'gatillo', 'tornillos', 'barra', 'cantonera', 'tuerca'],
};
