// Ayudas para describir las armas nuevas del catálogo.
import { fondo, doblar } from './curvo.js';
export const F = (v) => ['Fuente', v];
/** Pieza del arma. `explode` va en unidades de la escena. */
export const pieza = (id, nombre, grupo, acabado, texto, funcion, datos, explode, o = {}) => ({ id, nombre, grupo, acabado, texto, funcion, datos, explode, ...o });
const NEG = 'Polímero negro';
const PZ = [
  { id: 'cuerpo', nombre: 'Cuerpo', explode: [0, 0, 0], texto: 'Tubo hueco con labios de acero arriba y relieve exterior.', funcion: 'Aloja los cartuchos en dos columnas alternas y los guía hacia arriba. Los labios retienen el primero.' },
  { id: 'cartuchos', nombre: 'Cartuchos', explode: [11, 0, 0], acabado: 'Latón y cobre', texto: 'Reproducciones macizas y decorativas. Usa el control «Cartuchos» para poner o quitar.', funcion: 'Son la munición que el cargador entrega de uno en uno. En el juego, cada disparo gasta uno.' },
  { id: 'elevador', nombre: 'Elevador', explode: [0, 4.4, 0], texto: 'Plataforma con la parte superior inclinada.', funcion: 'Sostiene la columna de cartuchos y sube empujado por el muelle.', datos: [['Nombre en inglés', 'Follower'], ['Material', 'Polímero']] },
  { id: 'muelle', nombre: 'Muelle', explode: [5.8, 0, 0], acabado: 'Acero', texto: 'Hélice que sigue la forma del cuerpo. Se comprime al añadir cartuchos.', funcion: 'Empuja el elevador hacia arriba para que siempre haya un cartucho junto a los labios.', datos: [['Nombre en inglés', 'Magazine spring'], ['Material', 'Metal']] },
  { id: 'placa', nombre: 'Placa interior', explode: [0.3, -2.2, 0], acabado: NEG, texto: 'Lámina entre el muelle y la base.', funcion: 'Apoya el extremo inferior del muelle y mantiene la base en su sitio.', datos: [['Nombre en inglés', 'Magazine insert'], ['Material', 'Polímero']] },
  { id: 'base', nombre: 'Base', explode: [0.7, -4.8, 0], acabado: NEG, texto: 'Tapa inferior con el frente saliente.', funcion: 'Cierra el cuerpo por abajo y ofrece dónde agarrarlo para extraerlo.', datos: [['Nombre en inglés', 'Floor plate'], ['Material', 'Polímero']] },
];
const TAMBOR = (doble) => ({
  cuerpo: { nombre: 'Torre', texto: 'Tubo que entra en el arma, con labios arriba.', funcion: 'Une el tambor con el arma y lleva los cartuchos hasta los labios.' },
  cartuchos: { explode: [doble ? 21 : 15, 0, 0], texto: 'Reproducciones decorativas: una columna en la torre y el resto en círculos dentro del tambor.' },
  muelle: { explode: [doble ? 10 : 7.5, 0, 0] },
  placa: { nombre: doble ? 'Tapas' : 'Tapa', explode: [-7, -5.5, 0], texto: 'Disco con anillos, tornillos y eje central.', funcion: 'Cierra el tambor por detrás y protege el interior.', datos: [['Nombre en inglés', 'Drum cover'], ['Cantidad', doble ? '2' : '1']] },
  base: { nombre: doble ? 'Tambores' : 'Tambor', explode: [0, -5.5, 0], texto: doble ? 'Dos cajas redondas unidas por un puente.' : 'Caja redonda con nervios en el frente y canto estriado.', funcion: 'Guarda los cartuchos enrollados: así caben muchos más sin alargar el cargador.', datos: [['Nombre en inglés', doble ? 'Twin drums' : 'Drum body'], ['Cajas', doble ? '2, una a cada lado' : '1']] },
});
/** Completa la descripción de un cargador curvo o de tambor. */
export const mag = (o) => ({ mat: 'humo', acabado: 'Polímero translúcido ahumado', colorElevador: 'polimero_negro', elevador: `elevador_${o.cal}`, placa: `placa_${o.cal}`, base: `base_${o.cal}`, claro: true, largo: o.L - 10.5, curvo: true, ...(o.zs ? { tambor: { centros: o.zs }, piezas: TAMBOR(o.zs.length > 1) } : {}), ...o });
export const piezasCurvo = (s) => PZ.map((d) => ({ ...d, ...s.piezas?.[d.id], ...(d.id === 'cartuchos' ? { datos: [['Calibre', s.datos.find(([k]) => k === 'Calibre')[1]], ['Caben', String(s.cap)]] } : d.id === 'cuerpo' ? { datos: [['Nombre en inglés', 'Magazine body'], ['Acabado', s.acabado]] } : {}) }));
/** Descenso del punto más bajo respecto al origen del arma, y altura extra para que no toque la mesa. */
export const subeCurvo = (E, y0, py) => (s) => Math.max(0, (fondo(s) - y0 + py) * E - 9.6);
export { fondo, doblar };
