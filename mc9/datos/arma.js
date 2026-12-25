// Canik METE MC9 y sus versiones MC9L, MC9LS y Prime: piezas, cargadores, munición y accesorios. Datos de la marca, su manual y pruebas publicadas; lo estimado se dice.
import { pieza, mag, piezasCurvo, subeCurvo, fondo, F } from '../../src/data/comun.js';
const CA = F('canik.com'), MA = F('Manual de Canik de la MC9L'), GA = F('gunsandammo.com'), PA = F('primaryarms.com'), FO = F('Fotos de referencia');
const PO = 'Polímero', AC = 'Acero con acabado de color', NE = 'Negro mate', E = 1;
/** Inclinación de la empuñadura y punto donde empiezan los labios del cargador. */
export const INCL = 0.29, ORIGEN = [5.5, -0.85];
const M = { cal: '9mm', R: 4000, e: 'mc', mat: 'acero_negro', matLabios: 'acero_negro', acabado: 'Acero negro', claro: false, sesgo: 0.298, L: 9.0, alto: 0.62, colorElevador: 'negro_mc', matBase: 'arm_mc' };
const zapata = (texto, en, f) => ({ base: { acabado: PO, texto, datos: [['Nombre en inglés', en], f] } }), dato = (n, ...o) => [['Capacidad', String(n)], ['Calibre', '9×19 mm'], ['Cuerpo', 'Acero'], ...o], CORTO = ['Sirve en', 'La MC9, de empuñadura corta'], SOLO = ['mc9'];
export const CARGADORES = [
  mag({ ...M, id: 'mc12', nombre: 'De 12, a ras', cap: 12, solo: SOLO, cuerpo: 'mc_cuerpo_12', base: 'mc_base', tipoBase: 'plana', texto: 'El que deja la empuñadura más corta: la base queda casi a ras.', datos: dato(12, CORTO, ['Viene', 'De serie'], CA), piezas: zapata('Base fina con el borde delantero redondeado.', 'Flush base plate', FO) }),
  mag({ ...M, id: 'mc12a', nombre: 'De 12, con apoyo', cap: 12, solo: SOLO, cuerpo: 'mc_cuerpo_12', base: 'mc_base_a', tipoBase: 'apoyo', alto: 0.75, texto: 'El mismo cuerpo de 12 con una base que sobresale por delante.', datos: dato(12, CORTO, F('canikusa.com')), piezas: zapata('Base con un gancho delante para apoyar el meñique.', 'Finger rest base plate', FO) }),
  mag({ ...M, id: 'mc10', nombre: 'De 10, limitado', cap: 10, testigos: 10, solo: SOLO, cuerpo: 'mc_cuerpo_10', base: 'mc_base', tipoBase: 'plana', texto: 'Para los lugares que limitan la capacidad. Por fuera mide lo mismo que el de 12.', datos: dato(10, CORTO, CA), piezas: zapata('Base fina con el borde delantero redondeado.', 'Flush base plate', FO) }),
  mag({ ...M, id: 'mc15', nombre: 'De 15, con funda', cap: 15, L: 10.95, solo: SOLO, cuerpo: 'mc_cuerpo_15', base: 'mc_base_f', tipoBase: 'funda', alto: 0.6, texto: 'Más largo, con una funda rugosa que continúa la empuñadura hasta abajo.', datos: dato(15, CORTO, ['Viene', 'De serie'], PA), piezas: zapata('Funda con el mismo grano que la empuñadura y la base debajo.', 'Full-length grip sleeve', PA) }),
  mag({ ...M, id: 'mc17', nombre: 'De 17', cap: 17, L: 11.1, cuerpo: 'mc_cuerpo_17', base: 'mc_base_l', tipoBase: 'larga', alto: 0.95, texto: 'El de las versiones de empuñadura larga. En la MC9 corta también entra, y asoma por debajo.', datos: dato(17, ['Sirve en', 'Todas; de serie en la MC9L, la MC9LS y la Prime'], CA), piezas: zapata('Base alta con el centro rugoso, para tirar del cargador.', 'Textured magazine base plate', CA) }),
];
const L = ['mc9l', 'mc9ls', 'prime'], LS = ['mc9ls', 'prime'];
const medidas = { mc9: ['155 mm', '81 mm', '603 g', '12 o 15'], mc9l: ['159 mm', '80,8 mm', '630 g', '17'], mc9ls: ['171 mm', '92,5 mm', '673 g', '17'], prime: ['171 mm', '92 mm', '663 g', '17'] };
const ficha = (k) => [['Largo total', medidas[k][0]], ['Cañón', medidas[k][1]], ['Peso vacía', medidas[k][2]], ['Cartuchos', medidas[k][3]], CA];
const op = { opcional: true }, d3 = [0, -2.6, 0], up = [0, 4.6, 0];
const PIEZAS = [
  pieza('armazon', 'Armazón de la MC9', 'Exterior', PO, 'Empuñadura corta con paneles rugosos y «CANiK» en relieve, guardamonte ranurado por delante y carril.', 'Une los mandos, guía la corredera y recibe el cargador.', [['Nombre en inglés', 'Frame'], ['Material', 'Polímero'], ...ficha('mc9')], d3),
  pieza('armazon_l', 'Armazón de la MC9L', 'Versiones', PO, 'Empuñadura larga, para el cargador de 17, y cola de castor más saliente.', 'El mismo papel que el de la MC9, con sitio para toda la mano.', [['Nombre en inglés', 'Extended frame'], ['Alto', '138 mm'], ...ficha('mc9l')], d3, op),
  pieza('armazon_ls', 'Armazón de la MC9LS', 'Versiones', PO, 'El largo, con el frente alargado para acompañar a la corredera.', 'El mismo papel que el de la MC9, con sitio para toda la mano.', [['Nombre en inglés', 'Long slide frame'], ['Alto', '138 mm'], ...ficha('mc9ls')], d3, op),
  pieza('armazon_prime', 'Armazón de la Prime', 'Versiones', PO, 'Rugoso en casi toda la empuñadura, también delante y detrás, y más rebajado bajo el guardamonte.', 'El mismo papel que el de la MC9, con más agarre.', [['Nombre en inglés', 'Prime frame'], ['Color de fábrica', 'Negro. En arena es una opción del juego'], ...ficha('prime')], d3, op),
  pieza('dorso', 'Dorso pequeño', 'Exterior', PO, 'Pieza trasera de la empuñadura, con su pasador abajo.', 'Se cambia para ajustar la empuñadura a la mano.', [['Nombre en inglés', 'Backstrap (S)'], ['Tamaños', 'Tres'], MA], [-5, -2.2, 0]),
  pieza('dorso_g', 'Dorso grande', 'Accesorios', PO, 'Llena más la palma. Su forma exacta está estimada.', 'Se cambia para ajustar la empuñadura a la mano.', [['Nombre en inglés', 'Backstrap (L)'], MA], [-5, -2.2, 0], op),
  pieza('dorso_e', 'Dorso alargado', 'Accesorios', PO, 'Abulta más abajo. Su forma exacta está estimada.', 'Se cambia para ajustar la empuñadura a la mano.', [['Nombre en inglés', 'Backstrap (Extended)'], MA], [-5, -2.2, 0], op),
  pieza('dorso_l', 'Dorso pequeño, largo', 'Versiones', PO, 'El de las empuñaduras largas.', 'Se cambia para ajustar la empuñadura a la mano.', [['Nombre en inglés', 'Backstrap (S)'], ['Tamaños', 'Tres'], MA], [-5, -2.6, 0], op),
  pieza('dorso_lg', 'Dorso grande, largo', 'Versiones', PO, 'Llena más la palma. Su forma exacta está estimada.', 'Se cambia para ajustar la empuñadura a la mano.', [['Nombre en inglés', 'Backstrap (L)'], MA], [-5, -2.6, 0], op),
  pieza('dorso_le', 'Dorso alargado, largo', 'Versiones', PO, 'Abulta más abajo. Su forma exacta está estimada.', 'Se cambia para ajustar la empuñadura a la mano.', [['Nombre en inglés', 'Backstrap (Extended)'], MA], [-5, -2.6, 0], op),
  pieza('embudo', 'Embudo', 'Accesorios', NE, 'Aro bajo que ensancha la boca del cargador. La Prime lo trae puesto.', 'Guía el cargador al recargar deprisa.', [['Nombre en inglés', 'Low-profile magwell'], ['Se monta en', 'Las empuñaduras largas'], CA], [0, -8.4, 0], op),
  pieza('corredera', 'Corredera de la MC9', 'Exterior', AC, 'Bisel superior, cara rebajada con las marcas, cuatro estrías delante y ocho detrás. Arrástrala hacia atrás en exhibición.', 'Va y vuelve con cada disparo: deja salir la vaina y recoge el siguiente cartucho.', [['Nombre en inglés', 'Slide'], ['Material', 'Acero'], ['Lista para visor', 'Sí'], CA], up),
  pieza('corredera_l', 'Corredera de la MC9L', 'Versiones', AC, 'Igual de larga que la de la MC9, con su propio nombre grabado.', 'Va y vuelve con cada disparo.', [['Nombre en inglés', 'Slide'], CA], up, op),
  pieza('corredera_ls', 'Corredera de la MC9LS', 'Versiones', AC, 'Doce milímetros más larga: la mira delantera queda más lejos.', 'Va y vuelve con cada disparo.', [['Nombre en inglés', 'Long slide'], CA], up, op),
  pieza('corredera_prime', 'Corredera de la Prime', 'Versiones', AC, 'Ventana superior por la que se lee «PRIME» en el cañón, salidas de gas junto a la boca, estrías más hondas y el final ensanchado.', 'Va y vuelve con cada disparo; sus ventanas dejan salir los gases del cañón.', [['Nombre en inglés', 'Ported slide'], ['Color de fábrica', 'Negro'], GA], up, op),
  pieza('tapa', 'Tapa trasera', 'Exterior', NE, 'Placa del final de la corredera, con un orificio en el que asoma un punto rojo.', 'Cierra la corredera por detrás. En la real, el orificio deja ver si está montada.', [['Nombre en inglés', 'Slide end cap'], MA], [-4.2, 4.6, 0]),
  pieza('extractor', 'Extractor', 'Exterior', NE, 'Barra negra larga en el lado derecho, tras la ventana.', 'En la pistola real engancha la vaina para sacarla.', [['Nombre en inglés', 'External extractor'], MA], [0, 5.4, 5]),
  pieza('canon', 'Cañón', 'Interior simplificado', NE, 'Asoma por la ventana y a ras de la boca.', 'Guía la bala y le da giro para estabilizarla.', [['Nombre en inglés', 'Barrel'], ['Largo', '81 mm (3,18 pulgadas)'], CA], [7, 2.0, 0]),
  pieza('canon_r', 'Cañón roscado', 'Accesorios', NE, 'Un poco más largo, con rosca en la boca.', 'Permite montar un compensador o un silenciador.', [['Nombre en inglés', 'Threaded barrel'], ['Según el manual', 'Algunas llevan protector de rosca'], MA], [7, 2.0, 0], op),
  pieza('canon_ls', 'Cañón largo', 'Versiones', NE, 'El de la MC9LS.', 'Guía la bala y le da giro para estabilizarla.', [['Largo', '92,5 mm (3,64 pulgadas)'], CA], [7, 2.0, 0], op),
  pieza('canon_prime', 'Cañón de la Prime', 'Versiones', NE, 'Con cuatro planos, «PRIME» grabado arriba y tres orificios ovalados cerca de la boca.', 'Los orificios sueltan gas hacia arriba y la boca sube menos.', [['Nombre en inglés', 'Ported, fluted barrel'], ['Largo', '92 mm (3,63 pulgadas)'], ['Orificios', 'Tres'], GA], [7, 2.0, 0], op),
  pieza('muelle', 'Guía con muelle', 'Interior simplificado', 'Acero claro', 'Hélice decorativa bajo el cañón, con la cabeza plana a la vista.', 'Devuelve la corredera a su posición delantera.', [['Nombre en inglés', 'Recoil spring assembly'], MA], [8.5, -0.4, 0], { sym: 'ejeX' }),
  pieza('muelle_l', 'Guía con muelle, larga', 'Versiones', 'Acero claro', 'La de las correderas largas.', 'Devuelve la corredera a su posición delantera.', [['Nombre en inglés', 'Recoil spring assembly'], MA], [8.5, -0.4, 0], { sym: 'ejeX', opcional: true }),
  pieza('nucleo', 'Núcleo visual', 'Interior simplificado', NE, 'Bloque abstracto que rellena el interior.', 'Relleno del juego: ocupa un lugar sin reproducir ningún mecanismo.', [['En el arma real', 'No existe como pieza']], [-6, 1.6, 0], { sym: ['y'] }),
  pieza('gatillo', 'Gatillo', 'Controles', NE, 'Negro, con la lengüeta roja; la Prime lo lleva plano, con la lengüeta dorada. Púlsalo en exhibición para disparar.', 'Es el mando con el que se dispara. La lengüeta es su seguro: si no se aprieta, no se mueve.', [['Tipo', 'Acción simple, aguja lanzada'], ['Nombre en inglés', 'Trigger safety lever'], MA], [1.6, -2.4, 4.4]),
  pieza('reten', 'Retén de la corredera', 'Controles', NE, 'Palanca muy larga, a los dos lados.', 'Mantiene atrás la corredera al vaciarse el cargador y la suelta después.', [['Nombre en inglés', 'Ambidextrous slide stop lever'], ['Lados', 'Los dos'], MA], [-3.4, 1.0, -4.6]),
  pieza('desmontaje', 'Pestaña de despiece', 'Controles', NE, 'Pieza estriada delante del retén, a los dos lados.', 'En la pistola real libera la corredera para limpiarla.', [['Nombre en inglés', 'Take down catch'], MA], [3.6, 1.0, -4.6]),
  pieza('boton', 'Botón del cargador', 'Controles', NE, 'Ovalado, con estrías en el lado izquierdo.', 'Suelta el cargador.', [['Nombre en inglés', 'Magazine catch'], ['Lado', 'Reversible'], MA], [2.6, -3.8, 4.4]),
  pieza('mira_delantera', 'Mira delantera', 'Miras', NE, 'Hoja con un punto blanco.', 'Se alinea con la muesca trasera para apuntar.', [['Punto', 'Blanco'], MA], [2, 7, 0]),
  pieza('mira_delantera_l', 'Mira delantera, adelantada', 'Versiones', NE, 'La misma, en la punta de la corredera larga.', 'Se alinea con la muesca trasera para apuntar.', [['Punto', 'Blanco'], MA], [2, 7, 0], op),
  pieza('mira_delantera_p', 'Mira delantera de la Prime', 'Versiones', NE, 'Con un aro naranja vivo. Va más atrás para dejar sitio a las salidas de gas.', 'Se alinea con la muesca trasera para apuntar.', [['Marca', 'Night Fision'], ['Punto', 'Aro naranja con tritio'], GA], [2, 7, 0], op),
  pieza('mira_trasera', 'Mira trasera', 'Miras', NE, 'Bloque negro con muesca y la cara rayada.', 'El ojo centra en su muesca la mira delantera.', [['Nombre en inglés', 'Black out rear sight'], ['Ajuste', 'Lateral'], MA], [-2, 7, 0]),
  pieza('placa', 'Tapa del visor', 'Miras', AC, 'Cubre el rebaje superior, con dos tornillos.', 'Se quita para montar un visor de punto rojo.', [['Nombre en inglés', 'Optic sight lid'], MA], [0, 6.6, 0]),
  pieza('visor', 'Visor MeCanik MO1', 'Accesorios', 'Aluminio negro', 'Visor abierto de la propia casa, como el de tus fotos. Pulsa sus botones para cambiar el brillo.', 'Proyecta un punto rojo que indica hacia dónde se apunta.', [['Marca', 'MeCanik'], ['Tipo', 'Punto rojo abierto'], MA], [0, 9.2, 0], op),
  pieza('visor_c', 'Visor cerrado', 'Accesorios', 'Aluminio negro', 'Caja con cristal delante y detrás. Es un modelo genérico.', 'Hace lo mismo que el abierto, protegido del polvo y la lluvia.', [['Tipo', 'Punto rojo cerrado'], ['Marca', 'Ninguna: diseño del juego']], [0, 9.2, 0], op),
  pieza('compensador', 'Compensador', 'Accesorios', NE, 'Bloque con el mismo perfil que la corredera y dos ventanas arriba. Es un modelo genérico.', 'Desvía gases hacia arriba para que la boca suba menos.', [['Nombre en inglés', 'Compensator'], ['Necesita', 'El cañón roscado']], [11, 2, 0], op),
  pieza('silenciador', 'Silenciador', 'Accesorios', NE, 'Cilindro que se enrosca en la boca. Es un modelo genérico.', 'Reduce el ruido del disparo. En el juego lo vuelve más grave y apaga el destello.', [['Nombre en inglés', 'Suppressor'], ['Necesita', 'El cañón roscado']], [13, 2, 0], { opcional: true, sym: 'ejeX' }),
  pieza('linterna', 'Linterna compacta', 'Accesorios', 'Aluminio negro', 'Linterna corta en el carril.', 'Ilumina lo que hay delante.', [['Se monta en', 'El carril Picatinny'], MA], [6, -4.6, 0], op),
  pieza('pasadores', 'Pasadores', 'Exterior', NE, 'Dos ejes huecos que asoman por los costados.', 'Mantienen las piezas en su sitio.', [['Nombre en inglés', 'Pins'], FO], [0, 0.6, 6.4]),
  pieza('cargador', 'Cargador', 'Exterior', 'Acero negro', 'Cuerpo de acero con testigos en el dorso.', 'Guarda los cartuchos y los presenta de uno en uno.', [], [-1.4, -6.6, 0]),
  pieza('base', 'Base del cargador', 'Exterior', PO, 'Remate inferior.', 'Cierra el cargador por abajo.', [['Nombre en inglés', 'Magazine butt plate'], MA], [-1.9, -8.8, 0]),
];
const MUEVE = ['corredera', 'corredera_l', 'corredera_ls', 'corredera_prime', 'tapa', 'extractor', 'mira_delantera', 'mira_delantera_l', 'mira_delantera_p', 'mira_trasera', 'placa', 'visor', 'visor_c'];
const NC = [0x34363a, 0.55, 0.46], NP = [0x27282b, 0, 0.62], NR = [0x202123, 0, 0.78], NG = [0x85888d, 0.2, 0.55], enCorr = (m) => Object.fromEntries(['corredera', 'corredera_l', 'corredera_ls', 'corredera_prime'].map((k) => [k, m]));
export const MC9 = {
  id: 'mc9', titulo: 'METE MC9', marca: 'Canik', lema: 'La pequeña de Samsun, en sus cuatro versiones: MC9, MC9L, MC9LS y Prime.', modeloGLB: '/mc9/recursos/mc9.glb', E, incl: INCL, corre: 'corredera', dentro: 8,
  piezas: PIEZAS, precolocadas: ['nucleo', 'pasadores', 'reten', 'boton', 'gatillo', 'desmontaje', 'dorso', 'mira_delantera', 'mira_trasera', 'placa', 'tapa', 'extractor', 'muelle'],
  CARGADORES, piezasDe: piezasCurvo, fondo, primero: 'mc12', bajo: -13.6, pulsa: { boton: [0, 0, 0.12, 0] }, pivote: [8.4, -4.4, 0], origenMag: ORIGEN, lejos: 1.3, sube: subeCurvo(E, -0.85, -4.6), paso: 7.2,
  calibres: { '9mm': '9×19 mm' },
  municion: { '9mm': [
    { id: 'fmj', culote: ['WIN', '9mm LUGER'], nombre: '115 gr encamisada', tipo: 'fmj', golpe: 1, tono: 1.05, vol: 0.98, gr: 115, vel: 340, texto: 'La más común para practicar, de punta redonda.' },
    { id: 'hp', culote: ['FEDERAL', '9mm LUGER'], fulminante: 'niquel', nombre: '124 gr punta hueca', tipo: 'hp', golpe: 1.04, tono: 1.02, vol: 1, gr: 124, vel: 335, texto: 'Se abre al dar en el blanco.' },
    { id: 'sub', culote: ['FC', '9mm LUGER'], nombre: '147 gr subsónica', tipo: 'fmj', golpe: 1.02, tono: 0.94, vol: 0.92, gr: 147, vel: 285, texto: 'Más pesada y lenta que el sonido: la que mejor va con silenciador.' },
  ] },
  MODOS: { semi: { nombre: 'Semi', giro: 0 } }, modo: 'semi', TIRO: { semi: { tiros: 1, cadencia: 0.08, ciclo: 0.06, golpe: 2.7 } }, rpm: null, rpmNota: 'Semiautomática: un tiro por pulsación',
  moviles: MUEVE, tira: MUEVE, recorrido: 3.9, boca: [15.55, 0, 0], bocaLarga: [32.2, 0, 0], ventana: [9.2, 0.3, 1.25],
  /** Qué piezas lleva cada versión y qué elección necesita cada una. */
  exige: {
    armazon: { version: ['mc9'] }, armazon_l: { version: ['mc9l'] }, armazon_ls: { version: ['mc9ls'] }, armazon_prime: { version: ['prime'] }, corredera: { version: ['mc9'] }, corredera_l: { version: ['mc9l'] }, corredera_ls: { version: ['mc9ls'] }, corredera_prime: { version: ['prime'] },
    canon: { version: ['mc9', 'mc9l'], boca: [''] }, canon_r: { version: ['mc9', 'mc9l'], boca: ['compensador', 'silenciador'] }, canon_ls: { version: ['mc9ls'] }, canon_prime: { version: ['prime'] }, muelle: { version: ['mc9', 'mc9l'] }, muelle_l: { version: LS },
    mira_delantera: { version: ['mc9', 'mc9l'] }, mira_delantera_l: { version: ['mc9ls'] }, mira_delantera_p: { version: ['prime'] }, placa: { visor: [''] },
    dorso: { version: ['mc9'], dorso: ['s'] }, dorso_g: { version: ['mc9'], dorso: ['l'] }, dorso_e: { version: ['mc9'], dorso: ['e'] }, dorso_l: { version: L, dorso: ['s'] }, dorso_lg: { version: L, dorso: ['l'] }, dorso_le: { version: L, dorso: ['e'] },
  },
  nodosDe: { gatillo_curvo: ['gatillo', 'curvo'], gatillo_seguro: ['gatillo', 'curvo'], gatillo_plano: ['gatillo', 'plano'], gatillo_seguro_p: ['gatillo', 'plano'] },
  /** Lo que trae puesto cada versión, y lo que solo admite alguna: [accesorio, valor, otro, valores que sirven]. */
  trae: { mc9: { gatillo: 'curvo', embudo: '' }, mc9l: { gatillo: 'curvo', embudo: '' }, mc9ls: { gatillo: 'curvo', embudo: '' }, prime: { gatillo: 'plano', embudo: 'embudo' } },
  necesita: [['boca', 'compensador', 'version', ['mc9', 'mc9l']], ['boca', 'silenciador', 'version', ['mc9', 'mc9l']], ['embudo', 'embudo', 'version', L]],
  alarga: { mc9ls: 1.17, prime: 1.17 }, canones: { canon_ls: ['corredera_ls', 1.17], canon_prime: ['corredera_prime', 1.17], canon_r: ['corredera', 1.15] },
  acabados: { arena: null, bitono: { corr_mc: NC }, negro: { corr_mc: NC, arm_mc: NP, rug_mc: NR, grab_mc: NG } }, piezasAcabado: { bitono: { grab_mc: enCorr(NG) } },
  equipo: [
    { id: 'version', nombre: 'Versión', valor: 'mc9', opciones: [['mc9', 'MC9'], ['mc9l', 'MC9L'], ['mc9ls', 'MC9LS'], ['prime', 'Prime']] },
    { id: 'acabado', nombre: 'Color', valor: 'arena', opciones: [['arena', 'Arena'], ['negro', 'Negro'], ['bitono', 'Corredera negra']] },
    { id: 'visor', nombre: 'Visor', valor: '', opciones: [['', 'Solo miras'], ['visor', 'MeCanik MO1'], ['visor_c', 'Cerrado']] },
    { id: 'boca', nombre: 'Boca', valor: '', opciones: [['', 'Nada'], ['compensador', 'Compensador'], ['silenciador', 'Silenciador']] },
    { id: 'delante', nombre: 'Carril', valor: '', opciones: [['', 'Nada'], ['linterna', 'Linterna']] },
    { id: 'gatillo', nombre: 'Gatillo', valor: 'curvo', opciones: [['curvo', 'Curvo'], ['plano', 'Plano, de la Prime']] },
    { id: 'dorso', nombre: 'Dorso', valor: 's', opciones: [['s', 'Pequeño'], ['l', 'Grande'], ['e', 'Alargado']] },
    { id: 'embudo', nombre: 'Embudo', valor: '', opciones: [['', 'Sin embudo'], ['embudo', 'Con embudo']] },
  ],
  hojas: {}, ejeSeguro: [8.75, -3.75], giroSeguro: 0.14, miras: { y: 1.27, delante: 14.4, ojo: -26 }, agarre: [3, -7, 0], planas: ['base', 'nucleo', 'mira_delantera', 'mira_trasera', 'placa', 'tapa', 'extractor', 'visor', 'visor_c', 'reten', 'boton', 'gatillo', 'pasadores', 'desmontaje', 'dorso', 'embudo', 'compensador'],
};
