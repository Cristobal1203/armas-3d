// CZ Shadow 2 Carry: piezas, cargadores, munición y modos. Datos de la marca y de las pruebas publicadas; formas y colores, de las fotos de referencia.
import { pieza, mag, piezasCurvo, subeCurvo, fondo, F } from '../../src/data/comun.js';
const N = F('American Rifleman'), I = F('Shooting Illustrated'), H = F('Handguns'), T = F('The Firearm Blog'), FO = F('Fotos oficiales de CZ'), FU = F('Tus fotos'), CP = F('CZ-Parts');
const NI = 'Acero nitrurado negro', AN = 'Aluminio anodizado negro', AC = 'Acero negro', E = 1;
/** Inclinación de la empuñadura y punto donde empiezan los labios del cargador. */
export const INCL = 0.283, ORIGEN = [4.62, -0.85];
const M = { cal: '9mm', R: 4000, e: 'czs', mat: 'mag_sh', matLabios: 'mag_sh', acabado: 'Acero pavonado pulido', claro: false, sesgo: 0.291, L: 10.55, alto: 0.85, colorElevador: 'polimero_negro', matBase: 'base_sh', base: 'sh_base', cuerpo: 'sh_cuerpo', testigos: 15, marcas: [] };
const cuerpo = { texto: 'Tubo de acero pavonado y brillante, con un pliegue largo bajo los labios y dos filas de agujeros numerados en el dorso.', funcion: 'Aloja los cartuchos en dos columnas alternas. Por los agujeros se ve cuántos quedan.' }, elevador = { texto: 'Pieza negra con la parte de arriba inclinada.', datos: [['Nombre en inglés', 'Follower'], ['Material', 'Polímero'], FO] };
const piezas = { cuerpo, elevador, base: { acabado: 'Polímero negro', texto: 'Base con el frente saliente y chaflán, que sigue la línea de la empuñadura.', datos: [['Nombre en inglés', 'Base pad'], ['Material', 'Polímero'], FO] } };
const dato = (n, ...o) => [['Capacidad', String(n)], ['Calibre', '9×19 mm'], ['Columnas', '2, alternas'], ...o];
export const CARGADORES = [
  mag({ ...M, piezas, id: 'sh15', nombre: 'De 15, de serie', cap: 15, texto: 'El que trae la pistola, por partida doble. Es el mismo de la CZ 75 Compact y la P-01.', datos: dato(15, ['Vienen', '2'], N) }),
  mag({ ...M, piezas: { cuerpo, elevador, base: { acabado: 'Acero pavonado', texto: 'Chapa fina que deja la base casi a ras.', datos: [['Nombre en inglés', 'Metal floor plate'], ['Material', 'Acero'], CP] } }, id: 'sh14', nombre: 'De 14, base de chapa', cap: 14, testigos: 14, cuerpo: 'sh_cuerpo_14', base: 'sh_base_m', matBase: 'mag_sh', chapa: true, alto: 0.5, texto: 'La versión de la CZ 75 Compact con la base metálica: un cartucho menos y más corta.', datos: dato(14, CP) }),
  mag({ ...M, piezas, id: 'sh10', nombre: 'De 10, limitado', cap: 10, testigos: 10, cuerpo: 'sh_cuerpo_10', texto: 'Para los lugares donde la ley limita la capacidad. Por fuera mide lo mismo.', datos: dato(10, F('Midwest Gun Works')) }),
];
const PIEZAS = [
  pieza('armazon', 'Armazón', 'Exterior', AN, 'De aluminio forjado, con carril de tres ranuras, guardamonte cuadrado y picado fino delante y detrás. A la izquierda lleva el emblema de CZ y «MADE IN CZECH REPUBLIC, CZ».', 'Guía la corredera por dentro, como todas las CZ 75, y sujeta los mandos y el cargador.', [['Nombre en inglés', 'Frame'], ['Material', 'Aluminio 7075-T6 forjado'], ['Largo total', '190 mm (7,5 pulgadas)'], ['Peso', 'Unos 865 g (30,5 onzas)'], N, I], [2, -2.2, 0]),
  pieza('cachas', 'Cachas', 'Exterior', AN, 'De duraluminio, con escamas talladas que se alargan hacia atrás, tres costillas en el borde y «CZ SHADOW» y el «2» en relieve.', 'Dan agarre a la mano sin engordar la empuñadura.', [['Nombre en inglés', 'Grip panels'], ['Material', 'Duraluminio'], H, FO], [-3.4, -4.8, 4.6]),
  pieza('corredera', 'Corredera', 'Exterior', NI, 'Costados rebajados, lomo estriado y escamas delante y detrás. A la izquierda, el emblema de CZ y «CZ SHADOW 2 CARRY»; a la derecha, el calibre. Arrástrala hacia atrás en exhibición.', 'Va y vuelve con cada disparo: deja salir la vaina y recoge el siguiente cartucho.', [['Nombre en inglés', 'Slide'], ['Material', 'Acero nitrurado'], N, FO], [-0.6, 4.6, 0]),
  pieza('extractor', 'Extractor', 'Exterior', AC, 'Barra larga a la vista en el lado derecho, detrás de la ventana.', 'En la pistola real engancha la vaina para sacarla de la recámara.', [['Nombre en inglés', 'External extractor'], FO], [0.6, 5.4, 5]),
  pieza('canon', 'Cañón', 'Interior simplificado', AC, 'Con el calibre grabado en la recámara, que se ve por la ventana.', 'Guía la bala y le da giro.', [['Nombre en inglés', 'Barrel'], ['Largo', '101,6 mm (4 pulgadas)'], N], [6.6, 2.4, 0]),
  pieza('muelle', 'Guía con muelle', 'Interior simplificado', AC, 'Su punta redonda asoma bajo la boca del cañón.', 'Devuelve la corredera a su posición delantera.', [['Nombre en inglés', 'Recoil spring and guide rod'], FO], [6.6, -0.4, 0], { sym: 'ejeX' }),
  pieza('nucleo', 'Núcleo visual', 'Interior simplificado', 'Acero claro', 'Bloque abstracto que rellena el interior.', 'Relleno del juego: ocupa un lugar sin reproducir ningún mecanismo.', [['En el arma real', 'No existe como pieza']], [-3, 1.4, 0], { sym: ['y'] }),
  pieza('gatillo', 'Gatillo', 'Controles', 'Acero pulido', 'Curvo, liso y acabado en punta. Púlsalo en exhibición para disparar.', 'Es el mando con el que se dispara. Con el martillo bajado hace doble recorrido: primero lo levanta y luego lo suelta.', [['Nombre en inglés', 'Trigger'], ['Acción', 'Doble y simple'], N], [1.8, -2.6, 4.2]),
  pieza('selector', 'Desamartillador', 'Controles', AC, 'Repisa estriada a los dos lados, donde la Shadow 2 de competición lleva el seguro. Púlsala para bajar el martillo.', 'Baja el martillo sin disparar. Esta pistola no tiene seguro manual: se lleva con el martillo abajo.', [['Nombre en inglés', 'Ambidextrous decocker'], ['Lados', 'Los dos'], N, I], [-1.8, 0.6, 4.8]),
  pieza('reten', 'Retén de la corredera', 'Controles', AC, 'Grande, con dos surcos para el pulgar. La punta de su eje asoma a la derecha, en un foso ovalado.', 'Mantiene atrás la corredera al vaciarse el cargador y la suelta después. También la une al armazón.', [['Nombre en inglés', 'Slide stop'], T, FO], [1.4, 1.4, -5]),
  pieza('boton', 'Botón del cargador', 'Controles', AC, 'Redondo y estriado, con una lengüeta. Al otro lado queda una tapa a ras.', 'Suelta el cargador. Se puede cambiar de lado para zurdos.', [['Nombre en inglés', 'Magazine catch'], ['Reversible', 'Sí'], H], [2.2, -4.4, -4.6]),
  pieza('pasadores', 'Pasadores', 'Exterior', AC, 'El del martillo, ranurado, y el del gatillo, con hueco de estrella.', 'Unen las piezas interiores al armazón.', [FO], [3.4, -2.6, 4.4]),
  pieza('martillo', 'Martillo', 'Controles', 'Acero satinado', 'Plano, aligerado con un hueco y con el canto dentado. Al tirar de la corredera queda amartillado, y cae al apretar el gatillo.', 'En la pistola real golpea la aguja percutora.', [['Nombre en inglés', 'Skeletonized hammer'], ['Tipo', 'Externo'], I, FO], [-5.6, 3.4, 0]),
  pieza('mira_trasera', 'Mira trasera', 'Miras', AC, 'De frente recto, con la cara trasera rayada para que no brille y dos puntos verdes.', 'El ojo centra en su muesca la mira delantera.', [['Nombre en inglés', 'Rear sight'], ['Puntos', 'Fotoluminiscentes: brillan tras recibir luz'], ['Ajuste', 'Lateral'], N], [-3, 6.8, 0]),
  pieza('mira_delantera', 'Mira delantera', 'Miras', AC, 'Hoja con un punto verde.', 'Se alinea con la muesca trasera.', [['Nombre en inglés', 'Front sight'], ['Punto', 'Fotoluminiscente'], N], [6.6, 5.2, 0]),
  pieza('placa_optica', 'Tapa del visor', 'Exterior', NI, 'Continúa las estrías del lomo y se sujeta con dos tornillos.', 'Cubre el hueco donde se atornilla el visor.', [['Nombre en inglés', 'Optic cover plate'], ['Medida del hueco', 'RMSc'], N], [1.2, 6.8, 0], { opcional: true }),
  pieza('visor', 'Visor FastFire C', 'Accesorios', 'Aluminio negro', 'Punto rojo abierto y pequeño, con el frente dentado. Es el de tus fotos.', 'Proyecta un punto rojo que indica hacia dónde se apunta.', [['Marca', 'Burris'], ['Modelo', 'FastFire C'], ['Tipo', 'Punto rojo abierto'], FU, I], [-1.4, 8.6, 0], { opcional: true }),
  pieza('visor_h', 'Visor Holosun 507K', 'Accesorios', 'Aluminio negro', 'Punto rojo abierto de ventana alta, con la pila a la derecha y dos botones a la izquierda.', 'Proyecta un punto rojo que indica hacia dónde se apunta.', [['Marca', 'Holosun'], ['Modelo', 'HE507K-GR X2'], ['Tipo', 'Punto rojo abierto'], F('Fotos de pruebas publicadas')], [-1.4, 8.6, 0], { opcional: true }),
  pieza('linterna', 'Linterna TLR-7', 'Accesorios', 'Aluminio negro', 'Corta y redonda, con mordaza al carril y dos aletas detrás.', 'Ilumina lo que hay delante.', [['Marca', 'Streamlight'], ['Modelo', 'TLR-7'], F('Fotos de pruebas publicadas')], [6, -4.8, 0], { opcional: true }),
  pieza('cargador', 'Cargador', 'Exterior', 'Acero pavonado pulido', 'Tubo de acero con testigos de carga en el dorso.', 'Guarda los cartuchos y los presenta de uno en uno.', [], [-1.6, -10.4, 0]),
  pieza('base', 'Base del cargador', 'Exterior', 'Polímero negro', 'Remate del cargador.', 'Cierra el cargador por abajo y ayuda a meterlo de un golpe.', [], [-2.2, -13, 0]),
];
const mueve = ['corredera', 'mira_delantera', 'mira_trasera', 'placa_optica', 'visor', 'visor_h', 'extractor'];
export const SHADOW2 = {
  id: 'shadow2', titulo: 'CZ Shadow 2 Carry', marca: 'CZ', lema: 'La pistola de competición más premiada de CZ, en tamaño de porte: armazón de aluminio, desamartillador y corredera lista para visor.', modeloGLB: '/shadow2/recursos/shadow2.glb', E, incl: INCL, corre: 'corredera', dentro: 10.3,
  piezas: PIEZAS, precolocadas: ['nucleo', 'pasadores', 'reten', 'boton', 'gatillo', 'selector', 'martillo', 'mira_delantera', 'mira_trasera', 'extractor', 'placa_optica'],
  CARGADORES, piezasDe: piezasCurvo, fondo, primero: 'sh15', bajo: -12.6, pulsa: { boton: [0, 0, 0.12, 0] }, pivote: [8.6, -5.6, 0], origenMag: ORIGEN, lejos: 1.35, sube: subeCurvo(E, -0.85, -5.6), paso: 6.6,
  calibres: { '9mm': '9×19 mm' },
  municion: { '9mm': [
    { id: 'fmj', culote: ['FC', '9MM LUGER'], nombre: '115 gr encamisada', tipo: 'fmj', golpe: 1, tono: 1, vol: 1, gr: 115, vel: 340, texto: 'La de practicar, con punta redonda de cobre.' },
    { id: 'hp', culote: ['FC', '9MM +P'], fulminante: 'niquel', nombre: '124 gr punta hueca +P', tipo: 'hp', golpe: 1.12, tono: 1.02, vol: 1.03, gr: 124, vel: 355, texto: 'De defensa, con la vaina niquelada como los cartuchos de tu foto.', casco: '#c9c9c4' },
    { id: 'sub', culote: ['FC', '9MM LUGER'], nombre: '147 gr subsónica', tipo: 'fmj', golpe: 0.95, tono: 0.94, vol: 0.93, gr: 147, vel: 300, texto: 'Pesada y tranquila: la que mejor agrupó en las pruebas publicadas.' },
  ] },
  MODOS: { semi: { nombre: 'Semi', giro: 0 } }, modo: 'semi', dobleAccion: true, abatible: 0.24, juegoGatillo: { eje: [7.767,-2.267], simple: 0.3, fondo: 0.39 }, // el gatillo acompaña al martillo: giros visuales, comparando las dos fotos
 
  TIRO: { semi: { tiros: 1, cadencia: 0.08, ciclo: 0.06, golpe: 1.35 } }, rpm: null, rpmNota: 'Semiautomática: un tiro por pulsación',
  moviles: mueve, tira: mueve, recorrido: 4.2, boca: [17.87, 0, 0], bocaLarga: [17.87, 0, 0], ventana: [9.0, 0.6, 1.0],
  equipo: [
    { id: 'visor', nombre: 'Visor', valor: 'placa_optica', opciones: [['placa_optica', 'Solo miras'], ['visor', 'Burris FastFire C'], ['visor_h', 'Holosun 507K']] },
    { id: 'delante', nombre: 'Carril', valor: '', opciones: [['', 'Nada'], ['linterna', 'Linterna TLR-7']] },
  ],
  hojas: {}, martillo: 0.86, miras: { y: 1.7, delante: 16.1, ojo: -25 }, agarre: [2, -7.2, 0], planas: ['base', 'nucleo', 'mira_delantera', 'mira_trasera', 'placa_optica', 'visor', 'visor_h', 'selector', 'reten', 'boton', 'gatillo', 'pasadores', 'martillo', 'extractor', 'cachas'],
};
