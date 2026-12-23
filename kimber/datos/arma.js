// Kimber 2K11 Target OI: piezas, cargadores, munición y modos. Datos publicados por prensa especializada; los colores salen de las fotos de referencia.
import { pieza, mag, piezasCurvo, subeCurvo, fondo, F } from '../../src/data/comun.js';
const G = F('gunsandammo.com'), N = F('firearmsnews.com'), O = F('ontargetmagazine.com'), FO = F('Fotos de referencia'), NE = 'DLC negro mate', CO = 'PVD coyote', AL = 'Aluminio negro';
const E = 1;
/** Inclinación de la empuñadura y punto donde empiezan los labios del cargador. */
export const INCL = 0.27, ORIGEN = [4.0, -0.98];
const M = { cal: '9mm', R: 4000, e: 'pv', liso: true, mat: 'inox', matLabios: 'acero_claro', acabado: 'Acero inoxidable pulido', claro: false, matBase: 'polimero_tope', placa: 'placa_9mm', elevador: 'elevador_k',
  piezas: { cuerpo: { texto: 'Tubo de acero inoxidable con hombro en el cuello, muesca delantera y agujeros numerados en el dorso.', funcion: 'Aloja los cartuchos en dos columnas que se juntan en una arriba. Por los agujeros se ven los que quedan.' }, elevador: { texto: 'Plataforma de polímero negro.' }, base: { acabado: 'Polímero negro', texto: 'Tope negro que se puede quitar.', datos: [['Nombre en inglés', 'Base pad'], ['Material', 'Polímero'], FO] } } };
const dato = (n, l, f) => [['Capacidad', String(n)], ['Calibre', '9×19 mm'], ['Largo del tubo', l], ['Columnas', '2, alternas'], f];
export const CARGADORES = [
  mag({ ...M, id: 'k11_17', nombre: 'De 17, a ras', cap: 17, L: 12.2, tope: 0.5, base: 'base_k_corta', cuerpo: 'v_cuerpo_17', texto: 'Queda casi a ras del embudo. Es el que se ve en las fotos de lado.', datos: dato(17, '126 mm, aproximado', O) }),
  mag({ ...M, id: 'k11_20', nombre: 'De 20', cap: 20, L: 13.2, tope: 1.75, base: 'base_k_larga', cuerpo: 'v_cuerpo_20', texto: 'Asoma bajo el embudo, con un tope negro grande para meterlo de un golpe. Con la pistola vienen dos.', datos: dato(20, 'Tipo 140 mm, deducido de las fotos', O) }),
  mag({ ...M, id: 'k11_26', nombre: 'De 26, compatible', cap: 26, L: 16.5, tope: 0.5, base: 'base_k_corta', cuerpo: 'v_cuerpo_26', texto: 'Cargador largo de competición para pistolas del tipo 2011. No viene con la Kimber.', datos: dato(26, '170 mm', F('midwestgunworks.com')) }),
];
const PIEZAS = [
  pieza('armazon', 'Armazón', 'Exterior', NE, 'Bloque de acero negro con carril debajo, un surco largo y el frente cortado en diagonal.', 'Guía la corredera y sujeta la empuñadura y los mandos.', [['Nombre en inglés', 'Frame'], ['Material', 'Acero inoxidable con DLC'], ['Largo total', '217 mm'], ['Alto', '146 mm'], ['Peso', 'De 1,13 a 1,2 kg, según la fuente'], G, N], [2, -1.8, 0]),
  pieza('empunadura', 'Empuñadura', 'Exterior', AL, 'Módulo cuadriculado, con hueco para el pulgar y el guardamonte unido.', 'Es por donde se sujeta la pistola; dentro va el cargador.', [['Nombre en inglés', 'Grip module'], ['Material', 'Aluminio con anodizado tipo III'], ['Textura', 'Cuadriculado fino'], G, N], [0, -4.8, 0]),
  pieza('dorso', 'Dorso cuadriculado', 'Exterior', NE, 'Pieza trasera cubierta de pequeñas pirámides.', 'Se apoya en la palma y evita que la pistola resbale.', [['Nombre en inglés', 'Mainspring housing'], FO], [-5.4, -4.4, 0]),
  pieza('brocal', 'Embudo', 'Exterior', CO, 'Boca ancha en la base de la empuñadura, con el dibujo en «S» grabado en línea.', 'Guía el cargador hacia dentro y acelera la recarga.', [['Nombre en inglés', 'Magwell'], ['Diseño', 'Stan Chen Customs'], ['Forma', 'De una pieza, con bordes redondeados'], G, N], [-0.6, -7.4, 0]),
  pieza('cola', 'Cola de castor', 'Exterior', NE, 'Lengüeta curva que sube sobre la mano y termina abajo en un resalte.', 'Protege la mano de la corredera. En la pistola real es también el seguro de empuñadura.', [['Nombre en inglés', 'Beavertail grip safety'], ['Detalle', 'Resalte inferior'], G], [-5.6, -0.4, 0]),
  pieza('corredera', 'Corredera', 'Exterior', CO, 'Costados cepillados, dibujo en «S» delante y detrás, tres aberturas inclinadas por lado y el morro redondo. Arrástrala hacia atrás en exhibición.', 'Va y vuelve con cada disparo: deja salir la vaina y recoge el siguiente cartucho.', [['Nombre en inglés', 'Slide'], ['Material', 'Acero inoxidable'], ['Acabado', 'Cepillado, con PVD coyote'], ['Aberturas', 'Aligeran la corredera'], G, O], [-0.6, 4.4, 0]),
  pieza('extractor', 'Extractor', 'Exterior', NE, 'Barra negra encajada en el lado derecho de la corredera.', 'En la pistola real engancha la vaina para sacarla de la recámara.', [['Nombre en inglés', 'External extractor'], ['Tipo', 'Externo'], G, N], [0.6, 5.2, 5]),
  pieza('canon', 'Cañón', 'Interior simplificado', 'DLC negro pulido', 'Negro, con canales en la recámara y la boca más gruesa.', 'Guía la bala y le da giro para estabilizarla.', [['Largo', '5 pulgadas (127 mm)'], ['Material', 'Acero inoxidable'], ['Estrías', '5R, una vuelta cada 10 pulgadas'], ['Boca', 'Corona profunda'], G], [5.6, 2.2, 0], { sym: 'ejeX' }),
  pieza('muelle', 'Guía con muelle', 'Interior simplificado', NE, 'Hélice decorativa bajo el cañón, con el tapón a la vista en el morro.', 'Devuelve la corredera a su posición delantera.', [['Nombre en inglés', 'Full-length guide rod'], O], [6.6, -0.2, 0], { sym: 'ejeX' }),
  pieza('nucleo', 'Núcleo visual', 'Interior simplificado', 'Polímero negro', 'Bloque abstracto que rellena el interior.', 'Relleno del juego: ocupa un lugar sin reproducir ningún mecanismo.', [['En el arma real', 'No existe como pieza']], [-3, 1.4, 0], { sym: ['y'] }),
  pieza('gatillo', 'Gatillo', 'Controles', 'PVD coyote oscuro', 'Cara plana y cuatro ventanas que dibujan la «K» de Kimber. Púlsalo en exhibición para disparar.', 'Es el mando con el que se dispara. Se desliza recto hacia atrás.', [['Modelo', 'GT Match Grade'], ['Material', 'Aluminio'], ['Peso', 'De 3,1 a 3,8 libras (1,4 a 1,7 kg)'], G, N, O], [1.8, -2.4, 4.2]),
  pieza('selector', 'Seguro manual', 'Controles', NE, 'Palanca larga y estriada a los dos lados. Púlsala para cambiar de posición.', 'Subida, bloquea el disparo; bajada, la pistola está lista.', [['Nombre en inglés', 'Ambidextrous thumb safety'], ['Lados', 'Los dos'], G, O], [-1.8, 0.4, 4.6]),
  pieza('reten', 'Retén de la corredera', 'Controles', NE, 'Palanca del lado izquierdo; su eje asoma por el derecho.', 'Mantiene atrás la corredera al vaciarse el cargador y la suelta después.', [['Nombre en inglés', 'Slide stop'], ['Superficie', 'Estriada'], G], [2.6, 0.6, -5]),
  pieza('boton', 'Botón del cargador', 'Controles', NE, 'Pulsador redondo y cuadriculado.', 'Suelta el cargador.', [['Nombre en inglés', 'Magazine release'], ['Lado derecho', 'Tapa con tornillo hexagonal'], G], [2.2, -4, -4.6]),
  pieza('martillo', 'Martillo', 'Controles', NE, 'Calado y estriado, tras la corredera. Al tirar de ella queda amartillado, y cae al apretar el gatillo.', 'En la pistola real golpea la aguja percutora. Es de acción simple: el gatillo solo lo suelta, y es la corredera la que lo echa atrás.', [['Nombre en inglés', 'Skeletonized hammer'], G], [-5.6, 3.4, 0]),
  pieza('mira_trasera', 'Mira trasera', 'Miras', NE, 'Mira ajustable unida a la chapa que cubre la corredera.', 'El ojo centra en su muesca la mira delantera.', [['Tipo', 'Ajustable'], ['En la versión OR', 'Su sitio lo ocupa la base para un visor'], N], [-2, 7.2, 0]),
  pieza('mira_delantera', 'Mira de fibra roja', 'Miras', NE, 'Varilla roja dentro de un soporte negro con dos ventanas.', 'La fibra recoge luz y se ve como un punto brillante.', [['Modelo', 'TAG Precision FiberLok 2'], ['Color', 'Rojo'], G, O], [6, 6.4, 0]),
  pieza('tornillos', 'Tornillos de la empuñadura', 'Exterior', CO, 'Cabezas redondas de color bronce con hueco hexagonal.', 'Fijan la empuñadura al armazón.', [['Nombre en inglés', 'Grip screws'], ['Color', 'Coyote'], G], [0, -1.6, 6]),
  pieza('pasadores', 'Tornillos pequeños', 'Exterior', NE, 'Los del guardamonte y el embudo.', 'Fijan el guardamonte al armazón y el embudo a la empuñadura.', [FO, ['Cantidad', '4 cabezas visibles']], [2, -5, 5]),
  pieza('cargador', 'Cargador', 'Exterior', 'Acero inoxidable', 'Tubo de acero con testigos de carga.', 'Guarda los cartuchos y los presenta de uno en uno.', [], [-1.6, -10.4, 0]),
  pieza('base', 'Base del cargador', 'Exterior', 'Polímero negro', 'Remate del cargador.', 'Cierra el cargador por abajo y ayuda a meterlo de un golpe.', [], [-2.2, -12.4, 0]),
];
export const KIMBER = {
  id: 'kimber', titulo: '2K11', marca: 'Kimber', lema: 'La 2K11 Target OI: corredera coyote con el dibujo en «S», gatillo con la «K» y embudo para recargar rápido.', modeloGLB: '/kimber/recursos/kimber.glb', E, incl: INCL, corre: 'corredera', dentro: 10, vainaReal: true,
  piezas: PIEZAS, precolocadas: ['nucleo', 'pasadores', 'reten', 'boton', 'gatillo', 'selector', 'martillo', 'mira_delantera', 'extractor', 'tornillos', 'muelle', 'dorso'],
  CARGADORES, piezasDe: piezasCurvo, fondo, primero: 'k11_20', bajo: -15.2, pulsa: { boton: [0, 0, 0.14, 0] }, pivote: [8.5, -5.3, 0], origenMag: ORIGEN, lejos: 1.4, sube: subeCurvo(E, -0.98, -5.3), paso: 7.2,
  calibres: { '9mm': '9×19 mm' },
  municion: { '9mm': [
    { id: 'fmj', nombre: '115 gr encamisada', tipo: 'fmj', golpe: 1, tono: 1, vol: 1, gr: 115, vel: 365, texto: 'La habitual para practicar.' },
    { id: 'match', nombre: '124 gr encamisada', tipo: 'fmj', golpe: 1.05, tono: 0.98, vol: 1.02, gr: 124, vel: 350, texto: 'Muy usada en tiro deportivo.' },
    { id: 'hp', nombre: '147 gr punta hueca', tipo: 'hp', golpe: 0.9, tono: 0.94, vol: 0.9, gr: 147, vel: 300, texto: 'Pesada y lenta: no llega a la velocidad del sonido.' },
  ] },
  MODOS: { seguro: { nombre: 'Seguro', giro: 0.2 }, semi: { nombre: 'Semi', giro: 0 } }, modo: 'semi',
  TIRO: { semi: { tiros: 1, cadencia: 0.07, ciclo: 0.06, golpe: 2.3 } }, rpm: null, rpmNota: 'Semiautomática: un tiro por pulsación',
  moviles: ['corredera', 'mira_trasera', 'mira_delantera', 'extractor'], tira: ['corredera', 'mira_trasera', 'mira_delantera', 'extractor'], recorrido: 3.7, boca: [19.2, 0, 0], bocaLarga: [19.2, 0, 0], ventana: [8.5, 0.6, 1.1],
  equipo: [], hojas: {}, martillo: 1.05, miras: { y: 1.66, delante: 18, ojo: -24 }, agarre: [2.6, -7, 0], planas: ['base', 'nucleo', 'mira_delantera', 'mira_trasera', 'selector', 'reten', 'boton', 'gatillo', 'pasadores', 'tornillos', 'martillo', 'dorso', 'brocal', 'extractor'],
};
