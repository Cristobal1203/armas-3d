// Luger P08: piezas, cargadores, munición y modos. Cifras de las fuentes citadas en LEEME.md; formas y colores, de las fotos de referencia.
import { pieza, mag, piezasCurvo, subeCurvo, fondo, F } from '../../src/data/comun.js';
const WI = F('en.wikipedia.org'), WD = F('de.wikipedia.org'), FO = F('Fotos de referencia'), PA = 'Acero pavonado', MA = 'Acero pavonado o paja', AC = 'Acero visto';
const E = 1;
/** Inclinación de la empuñadura y punto donde empiezan los labios del cargador. */
export const INCL = 0.56, ORIGEN = [7.53, -0.74];
/** Ejes visibles del cierre articulado: el fijo de atrás, el del centro y el del bloque. */
export const RODILLA = { atras: [1.25, 0.35], medio: [4.4, 0.46], delante: [8.7, 0.55] };
const M = { cal: '9mm', tubo: '9mm_uno', R: 4000, e: 'luger', mat: 'pavonado', matLabios: 'acero_claro', acabado: 'Acero pavonado', claro: false, placa: 'l_placa', elevador: 'l_elevador',
  piezas: { cuerpo: { texto: 'Tubo estrecho de acero con una ranura larga y dos acanaladuras a cada lado.', funcion: 'Aloja los cartuchos en una sola columna, inclinados para que la punta mire al cañón.' }, elevador: { texto: 'Plataforma inclinada. Su botón lateral asoma por la ranura.', funcion: 'Sostiene la columna de cartuchos. En el cargador real, el botón ayuda a bajarlo con el dedo.', datos: [['Nombre en inglés', 'Follower'], FO] } } };
const dato = (n, col, f) => [['Capacidad', String(n)], ['Calibre', '9×19 mm'], ['Columnas', col], f];
export const CARGADORES = [
  mag({ ...M, id: 'l8', nombre: 'De 8, base de aluminio', cap: 8, L: 11.75, base: 'l_base', cuerpo: 'l_cuerpo', matBase: 'aluminio_l', texto: 'El habitual, con un botón redondo a cada lado de la base para tirar de él.', datos: dato(8, '1', WI), piezas: { ...M.piezas, base: { acabado: 'Aluminio', texto: 'Tapón con un botón redondo a cada lado.', datos: [['Material', 'Aluminio'], FO] } } }),
  mag({ ...M, id: 'l8m', nombre: 'De 8, base de madera', cap: 8, L: 11.75, base: 'l_base_madera', cuerpo: 'l_cuerpo', matBase: 'nogal', texto: 'El mismo tubo con la base de madera, como en las pistolas más antiguas.', datos: dato(8, '1', WI), piezas: { ...M.piezas, base: { acabado: 'Madera', texto: 'Tapón de madera con un botón redondo a cada lado.', datos: [['Material', 'Madera']] } } }),
  mag({ ...M, id: 'l32', nombre: 'Tambor de 32', cap: 32, L: 14.4, torre: 12, hondo: 17.8, zs: [-3.2], cuello: 4.2, base: 'l_tambor', placa: 'l_tapa', cuerpo: 'l_cuerpo_32', matTambor: 'pavonado', texto: 'El «caracol» de la Primera Guerra Mundial, hecho para la Luger de artillería. El tambor cuelga a la izquierda.', datos: [...dato(32, '1 en el tubo y el resto en el tambor', WI), ['Nombre', 'Trommelmagazin 08'], ['Proporciones', 'Aproximadas']],
    piezas: { cuerpo: M.piezas.cuerpo, elevador: M.piezas.elevador, placa: { acabado: 'Acero pavonado' }, base: { acabado: 'Acero pavonado' } } }),
];
const PIEZAS = [
  pieza('armazon', 'Armazón', 'Exterior', PA, 'De una pieza con el guardamonte, el interior de la empuñadura y las dos orejas traseras.', 'Sujeta todo lo demás. Las orejas de atrás levantan el cierre cuando retrocede.', [['Nombre en inglés', 'Frame'], ['Largo total', '222 mm'], ['Peso', '871 g'], ['Marcas', '«P.08» y «GESICHERT»'], WI], [-1, -3.4, 0]),
  pieza('recamara', 'Receptor', 'Exterior', PA, 'Anillo donde entra el cañón, con dos carriles largos hacia atrás y la fecha arriba.', 'Lleva el cañón y guía el cierre. Al disparar, retrocede un poco con ellos.', [['Nombre en inglés', 'Barrel extension'], ['Marca superior', 'Año de fabricación'], FO], [1.5, 2.2, 0]),
  pieza('canon', 'Cañón', 'Exterior', 'Pavonado pulido', 'Fino y a la vista, algo cónico, con un anillo en la boca.', 'Guía la bala y le da giro para estabilizarla.', [['Largo', '100 mm'], ['Estrías', '6, a la derecha'], WI, WD], [6.4, 1.4, 0], { sym: 'ejeX' }),
  pieza('mira_delantera', 'Mira delantera', 'Miras', PA, 'Cuña sobre el anillo de la boca, con la cara trasera rayada.', 'Se alinea con la muesca de la mira trasera.', [['Nombre en inglés', 'Front sight blade'], FO], [7.6, 4, 0]),
  pieza('cierre', 'Bloque de cierre', 'Mecanismo visible', 'Pavonado pulido', 'Bloque que corre entre los dos carriles. Arrastra los botones hacia atrás en exhibición.', 'Tapa la recámara. Al retroceder deja salir la vaina hacia arriba y recoge el siguiente cartucho.', [['Nombre en inglés', 'Breechblock'], ['Expulsión', 'Hacia arriba']], [2.6, 5.4, 0]),
  pieza('extractor', 'Extractor', 'Mecanismo visible', MA, 'Lengüeta sobre el bloque de cierre.', 'Engancha la vaina. En la pistola real también sobresale un poco cuando hay un cartucho en la recámara.', [['Nombre en inglés', 'Extractor'], ['Uso doble', 'Aviso de recámara cargada'], WD], [4.2, 7.4, 0]),
  pieza('eslabon_del', 'Eslabón delantero', 'Mecanismo visible', PA, 'Brazo largo con el monograma del fabricante arriba.', 'Une el bloque con los botones. Al abrirse se levanta y forma el pico tan característico de la Luger.', [['Nombre en inglés', 'Front toggle link'], ['Monograma', 'DWM, su primer fabricante'], WI], [-1, 7, 0]),
  pieza('eslabon_tra', 'Eslabón trasero con botones', 'Mecanismo visible', PA, 'Dos botones redondos moleteados y, detrás, la muesca de la mira.', 'Los botones son el asa: se tira de ellos hacia atrás y arriba para abrir el cierre.', [['Nombre en inglés', 'Rear toggle link'], ['Mira trasera', 'Muesca en V'], FO], [-5, 5.4, 0]),
  pieza('barra', 'Barra lateral', 'Mecanismo visible', AC, 'Chapa clara en la ventana del lado izquierdo, con su número.', 'En la pistola real transmite el movimiento del gatillo. Aquí es decorativa.', [['Nombre en inglés', 'Sear bar'], ['Acabado', 'Sin pavonar'], FO], [-1.4, 1.6, -5]),
  pieza('expulsor', 'Expulsor', 'Mecanismo visible', MA, 'Lámina larga encajada en el lado derecho.', 'En la pistola real golpea la vaina para echarla fuera.', [['Nombre en inglés', 'Ejector'], FO], [-1.4, 1.6, 5]),
  pieza('cubierta', 'Cubierta lateral', 'Exterior', PA, 'Placa saliente sobre el gatillo, con un nervio vertical.', 'Tapa el hueco lateral del armazón.', [['Nombre en inglés', 'Side plate'], ['Lado', 'Izquierdo'], FO], [2, -0.6, -5.4]),
  pieza('pestillo', 'Palanca delantera', 'Controles', MA, 'Palanca pequeña con botón moleteado.', 'Mantiene unidos el armazón y la parte superior.', [['Nombre en inglés', 'Takedown lever'], FO], [5, -2.6, -4.4]),
  pieza('gatillo', 'Gatillo', 'Controles', MA, 'Media luna fina y muy curvada. Púlsalo en exhibición para disparar.', 'Es el mando con el que se dispara.', [['Nombre en inglés', 'Trigger'], FO], [2.4, -4.4, 3.6]),
  pieza('boton', 'Botón del cargador', 'Controles', MA, 'Redondo y moleteado, detrás del gatillo.', 'Suelta el cargador.', [['Nombre en inglés', 'Magazine release'], FO], [0.6, -3, -5]),
  pieza('selector', 'Seguro', 'Controles', MA, 'Palanca con el extremo estriado. Al bajarla deja ver «GESICHERT». Púlsala para cambiar de posición.', 'Bajada, bloquea el disparo; subida, la pistola está lista.', [['Nombre en inglés', 'Safety lever'], ['GESICHERT', 'Asegurada, en alemán'], FO], [-4, 0.6, -5]),
  pieza('cachas', 'Cachas de nogal', 'Exterior', 'Nogal', 'Dos piezas de madera con cuadriculado fino y borde liso.', 'Dan agarre y cubren los lados de la empuñadura.', [['Nombre en inglés', 'Grip panels'], ['Material', 'Madera; desde 1941, algunas en baquelita negra'], WI, FO], [-1.6, -6.2, 4]),
  pieza('tornillos', 'Tornillos de las cachas', 'Exterior', PA, 'Uno por lado, de cabeza ranurada.', 'Fijan las cachas al armazón.', [['Cantidad', '2'], FO], [-5, -8, 5]),
  pieza('anilla', 'Anilla', 'Exterior', PA, 'Aro rectangular en la parte trasera.', 'Sirve para enganchar un cordón y no perder la pistola.', [['Nombre en inglés', 'Lanyard loop'], FO], [-6, -0.6, 0]),
  pieza('muelle', 'Muelle', 'Interior simplificado', 'Acero', 'Hélice decorativa que va dentro de la empuñadura.', 'Devuelve el cierre a su sitio. En la Luger no está bajo el cañón, sino detrás del cargador.', [['Nombre en inglés', 'Mainspring'], FO], [-6.4, -4, 0]),
  pieza('nucleo', 'Núcleo visual', 'Interior simplificado', 'Polímero negro', 'Bloque abstracto que rellena el interior.', 'Relleno del juego: ocupa un lugar sin reproducir ningún mecanismo.', [['En el arma real', 'No existe como pieza']], [6, -1.6, 0], { sym: ['y'] }),
  pieza('cargador', 'Cargador', 'Exterior', PA, 'Tubo estrecho de acero con una ranura a cada lado.', 'Guarda los cartuchos y los presenta de uno en uno.', [], [-3.4, -9.4, 0]),
  pieza('base', 'Base del cargador', 'Exterior', 'Aluminio', 'Tapón con botones redondos.', 'Cierra el cargador por abajo y sirve de asa para sacarlo.', [], [-4.8, -11.4, 0]),
];
export const LUGER = {
  id: 'luger', titulo: 'P08', marca: 'Luger', lema: 'La Pistole 08: cañón fino, empuñadura de nogal muy inclinada y un cierre articulado que se dobla hacia arriba.', modeloGLB: '/luger/recursos/luger.glb', E, incl: INCL, corre: 'cerrojo', arriba: true, dentro: 11, 
  piezas: PIEZAS, precolocadas: ['nucleo', 'pestillo', 'boton', 'gatillo', 'selector', 'mira_delantera', 'extractor', 'tornillos', 'muelle', 'barra', 'expulsor', 'anilla'],
  CARGADORES, piezasDe: piezasCurvo, fondo, primero: 'l8', bajo: -16.7, pulsa: { boton: [0, 0, 0.14, 0] }, pivote: [10.7, -5, 0], origenMag: ORIGEN, lejos: 1.4, sube: subeCurvo(E, -0.74, -5), paso: 7.2,
  calibres: { '9mm': '9×19 mm' },
  sinPresion: true, municion: { '9mm': [
    { id: 'fmj', nombre: '115 gr encamisada', tipo: 'fmj', golpe: 1, tono: 1, vol: 1, gr: 115, vel: 350, texto: 'La habitual hoy para practicar.' },
    { id: 'match', nombre: '124 gr encamisada', tipo: 'fmj', golpe: 1.05, tono: 0.98, vol: 1.02, gr: 124, vel: 340, texto: 'El peso más cercano al de los cartuchos militares de la época.' },
    { id: 'hp', nombre: '147 gr punta hueca', tipo: 'hp', golpe: 0.9, tono: 0.94, vol: 0.9, gr: 147, vel: 295, texto: 'Pesada, lenta y moderna: no existía cuando se fabricaba la Luger.' },
  ] },
  MODOS: { seguro: { nombre: 'Seguro', giro: 0.62 }, semi: { nombre: 'Semi', giro: 0 } }, modo: 'semi',
  TIRO: { semi: { tiros: 1, cadencia: 0.1, ciclo: 0.085, golpe: 2.2 } }, rpm: null, rpmNota: 'Semiautomática: un tiro por pulsación',
  moviles: ['cierre', 'extractor', 'eslabon_del', 'eslabon_tra'], tira: ['cierre', 'extractor', 'eslabon_del', 'eslabon_tra'], recorrido: 4.4, rodilla: { ...RODILLA, piezas: ['eslabon_del', 'eslabon_tra'] }, arrastra: { piezas: ['canon', 'recamara', 'mira_delantera', 'barra', 'expulsor'], max: 0.5, hasta: 0.9 }, boca: [21.46, 0, 0], bocaLarga: [21.46, 0, 0], ventana: [9.6, 0.9, 0],
  equipo: [{ id: 'acabado', nombre: 'Mandos', valor: 'azul', opciones: [['azul', 'Pavonados'], ['paja', 'Color paja']] }], acabados: { material: 'mando_l', azul: 0x30333b, paja: 0xb9843c },
  hojas: {}, miras: { y: 1.53, delante: 20.7, ojo: -22 }, agarre: [2.6, -7, 0], planas: ['base', 'nucleo', 'mira_delantera', 'extractor', 'barra', 'expulsor', 'cubierta', 'pestillo', 'boton', 'gatillo', 'selector', 'tornillos', 'anilla', 'cierre'],
};
