// Beretta 93R: piezas, cargadores, munición y modos. Datos publicados; formas y colores, de las fotos de referencia.
import { pieza, mag, piezasCurvo, subeCurvo, fondo, F } from '../../src/data/comun.js';
const MF = F('modernfirearms.net'), OC = F('Folleto de la 93R'), WI = F('Wikipedia'), FO = F('Fotos de referencia'), AC = 'Acero pavonado', AL = 'Aluminio negro';
const E = 1;
/** Inclinación de la empuñadura y punto donde empiezan los labios del cargador. */
export const INCL = 0.3, ORIGEN = [3.95, -0.95];
const M = { cal: '9mm', R: 4000, e: 'pv', liso: true, sesgo: 0.12, mat: 'pavon_b', matLabios: 'acero_negro', acabado: AC, claro: false, matBase: 'pavon_b', placa: 'placa_9mm', elevador: 'elevador_b', base: 'base_b', tope: 0.72 };
M.piezas = { cuerpo: { texto: 'Tubo de acero pavonado con un pliegue a cada lado y agujeros en el dorso cada cinco cartuchos.', funcion: 'Aloja los cartuchos en dos columnas alternas. Por los agujeros se ven los que quedan.' }, base: { nombre: 'Base', acabado: AC, texto: 'Zapata con el frente saliente.', datos: [['Nombre en inglés', 'Floor plate'], FO] } };
const dato = (n, o) => [['Capacidad', String(n)], ['Calibre', '9×19 mm'], ['Patrón', 'El de la Beretta 92'], ['Columnas', '2, alternas'], ...o];
export const CARGADORES = [
  mag({ ...M, id: 'b_20', nombre: 'De 20, de serie', cap: 20, L: 13.9, cuerpo: 'b_cuerpo_20', texto: 'El propio de la 93R: asoma bajo la empuñadura, como en tus fotos.', datos: dato(20, [['Marca', 'Beretta'], MF]) }),
  mag({ ...M, id: 'b_15', nombre: 'De 15, a ras', cap: 15, L: 11.5, cuerpo: 'b_cuerpo_15', texto: 'El de la Beretta 92, que también le sirve. Queda a ras de la empuñadura.', datos: dato(15, [['Marca', 'Beretta'], WI]) }),
  mag({ ...M, id: 'b_30', nombre: 'De 30, largo', cap: 30, L: 18.8, cuerpo: 'b_cuerpo_30', texto: 'Cargador largo de Beretta, compartido con la 92 y la carabina CX4.', datos: dato(30, [['Marca', 'Beretta'], WI]) }),
];
const PIEZAS = [
  pieza('armazon', 'Armazón', 'Exterior', AL, 'Con el guardamonte alargado para sujetarla con las dos manos, y los puntos blancos y el rojo de los mandos.', 'Guía la corredera y sostiene la empuñadura y los mandos.', [['Nombre en inglés', 'Frame'], ['Largo total', '240 mm'], ['Peso', '1,17 kg sin cargar'], MF], [1.5, -2, 0]),
  pieza('cachas', 'Cachas', 'Exterior', 'Marrón cuadriculado', 'Una a cada lado, con la zona de abajo cuadriculada. Puedes cambiar su color en «Accesorios».', 'Dan agarre a la mano.', [['Nombre en inglés', 'Grip panels'], ['Colores', 'Marrón, negro o nogal'], FO], [-1.4, -4.4, 6.4]),
  pieza('anilla', 'Anilla para la correa', 'Exterior', AC, 'Cilindro hueco en el talón de la empuñadura.', 'Engancha una correa para no perder la pistola.', [['Nombre en inglés', 'Lanyard loop'], FO], [-4.6, -5.4, 0]),
  pieza('corredera', 'Corredera', 'Exterior', AC, 'Abierta por arriba, como en todas las Beretta de su familia: deja ver el cañón. Arrástrala hacia atrás en exhibición.', 'Va y vuelve con cada disparo: deja salir la vaina y recoge el siguiente cartucho.', [['Nombre en inglés', 'Slide'], ['Diseño', 'Abierta por arriba'], MF], [-0.6, 4.4, 0]),
  pieza('extractor', 'Extractor', 'Exterior', AC, 'Barrita en el lado derecho, detrás de la abertura.', 'En la pistola real engancha la vaina para sacarla de la recámara.', [['Nombre en inglés', 'Extractor']], [0.4, 5, 4.6]),
  pieza('canon', 'Cañón con compensador', 'Interior simplificado', AC, 'Sobresale de la corredera, con tres aberturas a cada lado.', 'Guía la bala. Las aberturas dejan salir parte de los gases para que la boca suba menos en las ráfagas.', [['Nombre en inglés', 'Barrel with compensator'], ['Largo', '125 mm (156 mm con el compensador)'], ['Aberturas', '6, tres por lado'], WI], [7, 2.2, 0]),
  pieza('muelle', 'Guía con muelle', 'Interior simplificado', 'Acero', 'Hélice decorativa bajo el cañón.', 'Devuelve la corredera a su posición delantera.', [['Nombre en inglés', 'Recoil spring and guide']], [6.6, -0.1, 0], { sym: 'ejeX' }),
  pieza('nucleo', 'Núcleo visual', 'Interior simplificado', 'Acero claro', 'Bloque abstracto que rellena el interior.', 'Relleno del juego: ocupa un lugar sin reproducir ningún mecanismo.', [['En el arma real', 'No existe como pieza']], [-3, 1.4, 0], { sym: ['y'] }),
  pieza('empunadura_del', 'Empuñadura delantera', 'Exterior', AL, 'Se pliega bajo el armazón o se baja. Cámbiala en «Accesorios».', 'Da un punto de agarre a la otra mano para controlar las ráfagas.', [['Nombre en inglés', 'Folding foregrip'], ['Material', 'Metal'], OC], [5.4, -4.6, 0]),
  pieza('gatillo', 'Gatillo', 'Controles', AC, 'Curvo y estrecho. Púlsalo en exhibición para disparar.', 'Es el mando con el que se dispara. La 93R es solo de acción simple.', [['Nombre en inglés', 'Trigger'], ['Tipo', 'Acción simple'], MF], [1.8, -3, 4.2]),
  pieza('selector', 'Selector y seguro', 'Controles', AC, 'Dos palancas sobre el mismo eje: la de delante elige entre un tiro y ráfaga, y la de atrás es el seguro. Púlsalas para cambiar.', 'Un punto blanco es tiro a tiro; tres, ráfaga de 3. El punto rojo a la vista indica que el seguro está quitado.', [['Nombre en inglés', 'Fire selector and safety'], ['Lado', 'Solo el izquierdo'], OC], [-1.8, 0.6, -5]),
  pieza('reten', 'Retén de la corredera', 'Controles', AC, 'Palanca larga en el lado izquierdo.', 'Mantiene atrás la corredera al vaciarse el cargador y la suelta después.', [['Nombre en inglés', 'Slide stop']], [1.6, 1, -5.4]),
  pieza('desmontaje', 'Palanca de desmontaje', 'Controles', AC, 'Disco con cola en el lado izquierdo y botón en el derecho.', 'Al girarla, la corredera puede salir hacia delante para limpiarla.', [['Nombre en inglés', 'Disassembly latch'], FO], [3.6, -0.2, -5.4]),
  pieza('barra', 'Barra del gatillo', 'Exterior', AC, 'Placa alargada, a la vista en el lado derecho.', 'En la pistola real transmite el movimiento del gatillo. Aquí es decorativa.', [['Nombre en inglés', 'Trigger bar'], FO], [1.6, -0.6, 5.2]),
  pieza('boton', 'Botón del cargador', 'Controles', AC, 'Redondo, detrás del guardamonte.', 'Suelta el cargador.', [['Nombre en inglés', 'Magazine release']], [2.4, -4.4, -4.6]),
  pieza('martillo', 'Martillo', 'Controles', AC, 'De cabeza redonda y calada. Con el seguro puesto puedes bajarlo a mano sin disparar.', 'En la pistola real golpea la aguja percutora. No tiene palanca para bajarlo.', [['Nombre en inglés', 'Hammer'], WI], [-5.6, 3.2, 0]),
  pieza('mira_trasera', 'Mira trasera', 'Miras', AC, 'Muesca con dos puntos blancos.', 'El ojo centra en su muesca la mira delantera.', [['Nombre en inglés', 'Rear sight']], [-1.6, 7, 0]),
  pieza('mira_delantera', 'Mira delantera', 'Miras', AC, 'Sobre el puente que rodea el cañón, con un punto blanco.', 'Se alinea con la muesca trasera.', [['Nombre en inglés', 'Front sight']], [4.6, 6.6, 0]),
  pieza('tornillos', 'Tornillos de las cachas', 'Exterior', 'Acero', 'Dos por lado, con ranura recta.', 'Fijan las cachas al armazón.', [['Nombre en inglés', 'Grip screws'], FO], [-1.4, -4.4, 9]),
  pieza('pasadores', 'Pasadores', 'Exterior', AC, 'Cilindros que cruzan el armazón.', 'Sujetan piezas internas.', [['Nombre en inglés', 'Pins']], [2.6, -6, 5]),
  pieza('cargador', 'Cargador', 'Exterior', AC, 'Tubo de acero con testigos de carga.', 'Guarda los cartuchos y los presenta de uno en uno.', [], [-1.2, -10.6, 0]),
  pieza('base', 'Base del cargador', 'Exterior', AC, 'Remate del cargador.', 'Cierra el cargador por abajo.', [], [-1.8, -12.6, 0]),
];
const mueve = ['corredera', 'mira_trasera', 'mira_delantera', 'extractor'];
export const BERETTA93R = {
  id: 'beretta93r', titulo: '93R', marca: 'Beretta', lema: 'La Beretta de ráfaga: selector de tiro único o ráfaga de 3, empuñadura delantera plegable y cañón con compensador.', modeloGLB: '/beretta93r/recursos/beretta93r.glb', E, incl: INCL, corre: 'corredera', dentro: 10, vainaReal: true,
  piezas: PIEZAS, precolocadas: ['nucleo', 'pasadores', 'reten', 'boton', 'gatillo', 'selector', 'martillo', 'mira_delantera', 'mira_trasera', 'extractor', 'tornillos', 'muelle', 'barra', 'desmontaje', 'anilla'],
  CARGADORES, piezasDe: piezasCurvo, fondo, primero: 'b_20', bajo: -20, pulsa: { boton: [0, 0, 0.14, 0] }, pivote: [10.2, -5.2, 0], origenMag: ORIGEN, lejos: 1.4, sube: subeCurvo(E, -0.95, -5.2), paso: 7.2,
  calibres: { '9mm': '9×19 mm' },
  municionReal: true, municion: { '9mm': [
    { id: 'fmj', culote: ['GFL', '9mm LUGER'], fulminante: 'niquel', nombre: '115 gr encamisada', tipo: 'fmj', golpe: 1, tono: 1, vol: 1, gr: 115, vel: 380, texto: 'La habitual. La velocidad es la publicada para la 93R.' },
    { id: 'nato', culote: ['GFL', '9mm NATO'], cruz: true, nombre: '124 gr NATO', tipo: 'fmj', golpe: 1.08, tono: 0.98, vol: 1.03, gr: 124, vel: 370, texto: 'La militar, algo más potente.' },
    { id: 'hp', culote: ['GFL', '9mm LUGER'], fulminante: 'niquel', nombre: '147 gr punta hueca', tipo: 'hp', golpe: 0.9, tono: 0.94, vol: 0.9, gr: 147, vel: 300, texto: 'Pesada y lenta: no llega a la velocidad del sonido.' },
  ] },
  MODOS: { seguro: { nombre: 'Seguro', giros: { giro_seguro: 0.55 } }, semi: { nombre: 'Semi', giros: { giro_seguro: 0, giro_izq: 0 } }, rafaga: { nombre: 'Ráfaga de 3', giros: { giro_seguro: 0, giro_izq: -0.62 } } }, modo: 'semi',
  TIRO: { semi: { tiros: 1, cadencia: 0.07, ciclo: 0.06, golpe: 2.2 }, rafaga: { tiros: 3, cadencia: 60 / 1100, ciclo: 0.05, golpe: 1.5 } }, rpm: 1100, rpmNota: 'La más citada; hay fuentes que dan 700',
  moviles: mueve, tira: mueve, recorrido: 3.7, boca: [22.5, 0, 0], bocaLarga: [22.5, 0, 0], ventana: [8.9, 0.6, 0.7],
  equipo: [{ id: 'delantera', nombre: 'Empuñadura delantera', valor: 'plegada', opciones: [['plegada', 'Plegada'], ['bajada', 'Bajada']] }, { id: 'acabado', nombre: 'Cachas', valor: 'marron', opciones: [['marron', 'Marrón'], ['negro', 'Negras'], ['nogal', 'Nogal']] }],
  acabados: { material: 'cacha_b_uso', marron: 0x5a3a33, negro: 0x232427, nogal: 0x5f3520 },
  hojas: { empunadura_del: ['giro_emp', -1.36, 'delantera', 'bajada'] }, martillo: 0.85, miras: { y: 1.1, delante: 17.5, ojo: -24 }, agarre: [3.2, -7, 0], planas: ['base', 'nucleo', 'mira_delantera', 'mira_trasera', 'selector', 'reten', 'boton', 'gatillo', 'pasadores', 'tornillos', 'martillo', 'extractor', 'barra', 'desmontaje', 'anilla', 'cachas'],
};
