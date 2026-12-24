// Cargadores de la colección: medidas visuales, piezas y textos. Sin dependencias, para usarlo también desde `tools`.
// Ejes propios: u (de atrás a delante), v (hacia arriba) y z. INCL lleva esos ejes a los del arma.
export const INCL = 0.2532;
const COY = 'Polímero coyote', G = 'glock.com';
const NEG = 'Polímero negro', T = 'Tiendas especializadas';
/** Piezas que cambian de forma en los de tambor. */
const TAMBOR = (doble) => ({
  cuerpo: { nombre: 'Torre', texto: 'Tubo negro que entra en la empuñadura, con labios arriba.', funcion: 'Une el tambor con el arma y lleva los cartuchos en doble hilera hasta los labios.', datos: [['Nombre en inglés', 'Feed tower'], ['Material', 'Polímero negro']] },
  cartuchos: { explode: [doble ? 20 : 14, 0, 0], texto: 'Reproducciones macizas y decorativas: una columna en la torre y el resto en círculos dentro del tambor.' },
  elevador: { explode: [0, 4, 0] },
  muelle: { nombre: doble ? 'Muelles' : 'Muelle en espiral', explode: [doble ? 10 : 7.5, 0, 0], texto: `Un muelle en la torre y ${doble ? 'una cinta enrollada en cada tambor' : 'una cinta enrollada en el tambor'}.`, funcion: 'Empuja los cartuchos hacia la torre a medida que se gastan.', datos: [['Nombre en inglés', 'Drum spring'], ['Material', 'Metal']] },
  placa: { nombre: doble ? 'Tapas' : 'Tapa', explode: [-7, -5.5, 0], acabado: NEG, texto: `${doble ? 'Discos negros con anillos, tornillos' : 'Disco negro con anillos, tornillos'} y eje central.`, funcion: 'Cierra el tambor por detrás y protege el interior.', datos: [['Nombre en inglés', 'Drum cover'], ['Material', 'Polímero negro']] },
  base: { nombre: doble ? 'Tambores' : 'Tambor', explode: [0, -5.5, 0], texto: doble ? 'Dos cajas redondas unidas por un puente, una a cada lado de la torre.' : 'Caja redonda con nervios en el frente y canto estriado.', funcion: 'Guarda los cartuchos enrollados: así caben muchos más sin alargar el cargador.', datos: [['Nombre en inglés', doble ? 'Twin drums' : 'Drum body'], ['Material', 'Polímero negro']] },
});
/** `largo`: cuánto se alarga el cuerpo respecto al de 17. */
export const CARGADORES = [
  { id: 'g17', nombre: 'G19X de 17', cap: 17, largo: 0, cuerpo: 'cuerpo_17', base: 'base_std', elevador: 'polimero_negro', acabado: COY,
    texto: 'El que acompaña de serie a la 19X. Base plana, testigos numerados del 4 al 17 en la cara trasera y elevador negro.',
    datos: [['Nombre de catálogo', 'Magazine G19X'], ['Capacidad', '17'], ['Calibre', '9 mm Luger'], ['Construcción', 'Metal endurecido revestido de polímero'], ['Peso vacío', 'Unos 79 g (704 g con él, 625 g sin él)'], ['Fuente', G]] },
  { id: 'g19', nombre: 'G19X+2 de 19', cap: 19, largo: 0, cuerpo: 'cuerpo_17', base: 'base_ext', elevador: 'naranja', acabado: COY,
    texto: 'Mismo cuerpo que el de 17 con una base alargada que suma dos cartuchos y da más superficie de agarre. La 19X incluye dos.',
    datos: [['Nombre de catálogo', 'Magazine G19X+2'], ['Capacidad', '19 (17+2)'], ['Calibre', '9 mm Luger'], ['Elevador', 'Negro y naranja, según Glock'], ['Fuente', G]] },
  { id: 'g24', nombre: 'Coyote de 24', cap: 24, largo: 3.3, cuerpo: 'cuerpo_24', base: 'base_std', elevador: 'naranja', acabado: COY,
    texto: 'Cuerpo alargado con la base plana. Es la mayor capacidad que Glock anuncia en la ficha de la 19X.',
    datos: [['Nombre de catálogo', 'Magazine 24rd coyote'], ['Capacidad', '24'], ['Calibre', '9 mm Luger'], ['Fuente', G]] },
  { id: 'g33', nombre: 'Largo de 33', cap: 33, largo: 7.6, cuerpo: 'cuerpo_33', base: 'base_ext', elevador: 'naranja', acabado: COY,
    texto: 'El más largo de 9 mm. Sobresale mucho de la empuñadura y termina en la base alargada con dos ranuras.',
    datos: [['Nombre de catálogo', 'Magazine 33rd'], ['Capacidad', '33'], ['Calibre', '9 mm Luger'], ['Compatibilidad', 'Mismo calibre, salvo modelos Slimline'], ['Fuente', G]] },
  { id: 't33', nombre: 'Transparente de 33', cap: 33, largo: 7.6, cuerpo: 'cuerpo_33t', base: 'base_ext', elevador: 'naranja', claro: true, acabado: 'Polímero transparente ahumado',
    texto: 'Deja a la vista los cartuchos, el muelle y el elevador. Al disparar en el juego se ve cómo se vacía.',
    datos: [['Tipo', 'Accesorio de otros fabricantes'], ['Capacidad', '33'], ['Calibre', '9 mm Luger'], ['Cuerpo', 'Polímero translúcido, sin forro metálico'], ['Marca Glock', 'Sin versión transparente en su catálogo'], ['Fuente', T]] },
  { id: 'd50', nombre: 'Tambor de 50', cap: 50, largo: 0, cuerpo: 'cuerpo_tambor', placa: 'tapa_50', base: 'tambor_50', elevador: 'polimero_negro', acabado: NEG, tambor: { centros: [0], v: -15.4, fondo: 19.95 }, piezas: TAMBOR(false),
    texto: 'Un solo tambor redondo bajo la empuñadura. Todo en negro.',
    datos: [['Tipo', 'Accesorio de otros fabricantes'], ['Capacidad', '50'], ['Calibre', '9 mm Luger'], ['Construcción', 'Polímero con refuerzos de acero'], ['Marcas que lo venden', 'KCI, ProMag, SGM Tactical y Magpul'], ['Compatibilidad', 'Magpul incluye la G19X en su lista'], ['Fuente', T]] },
  { id: 'd100', nombre: 'Doble tambor de 100', cap: 100, largo: 0, cuerpo: 'cuerpo_tambor', placa: 'tapa_100', base: 'tambor_100', elevador: 'polimero_negro', acabado: NEG, tambor: { centros: [-6.2, 6.2], v: -15.4, fondo: 19.95 }, piezas: TAMBOR(true),
    texto: 'Dos tambores, uno a cada lado de la torre: las «orejas de Mickey Mouse». Todo en negro.',
    datos: [['Tipo', 'Accesorio de otros fabricantes'], ['Capacidad', '100'], ['Calibre', '9 mm Luger'], ['Peso vacío', 'Unos 900 g (2 libras) el de Beta'], ['Marcas que lo venden', 'Beta C-Mag y RWB'], ['Compatibilidad', 'Varía según el modelo y el fabricante'], ['Fuente', T]] },
];
// Tambores transparentes: misma forma y capacidad que los negros, con el interior a la vista
const CLARO = 'Polímero transparente ahumado';
for (const [de, id, nombre, texto] of [['d50', 't50', 'Tambor transparente de 50', 'Igual que el tambor negro de 50, pero transparente: se ven los cartuchos en círculos y la cinta del muelle.'], ['d100', 't100', 'Doble tambor transparente de 100', 'Igual que el doble tambor negro de 100, pero transparente: los cartuchos de las dos «orejas» quedan a la vista.']]) {
  const s = CARGADORES.find((c) => c.id === de), claras = Object.fromEntries(Object.entries(s.piezas).map(([k, p]) => [k, { ...p, ...(p.acabado ? { acabado: CLARO } : {}), ...(p.texto ? { texto: p.texto.replace('Tubo negro', 'Tubo transparente').replace(/Disco(s?) negro(s?)/, 'Disco$1 transparente$2') } : {}), ...(p.datos ? { datos: p.datos.map(([a, b]) => [a, b === 'Polímero negro' ? 'Polímero transparente' : b]) } : {}) }]));
  CARGADORES.push({ ...s, id, nombre, claro: true, acabado: CLARO, texto, piezas: claras, datos: s.datos.map(([a, b]) => (a === 'Construcción' ? [a, 'Versión transparente del juego'] : [a, b])) });
}
/** Profundidad del cargador bajo su origen y cuánto se alza al separarlo, para no tocar la mesa. */
export const fondo = (s) => s.tambor?.fondo ?? s.largo + (s.base === 'base_ext' ? 12.05 : 11.25);
/** Piezas con los textos propios de cada modelo. */
export const piezasDe = (s) => PIEZAS.map((d) => ({ ...d, ...s.piezas?.[d.id] }));
/** Piezas de cada cargador. `explode` en los ejes propios. */
export const PIEZAS = [
  { id: 'cuerpo', nombre: 'Cuerpo', explode: [0, 0, 0], texto: 'Tubo hueco con labios arriba, muesca lateral y nervio trasero.', funcion: 'Aloja los cartuchos en dos columnas alternas y los guía hacia arriba. Los labios superiores retienen el primero.', datos: [['Nombre en inglés', 'Magazine tube'], ['Material', 'Tubo metálico rígido revestido de polímero'], ['Disposición', 'Doble hilera al tresbolillo'], ['Testigos', 'Orificios traseros para contar de un vistazo'], ['Fuente', G]] },
  { id: 'cartuchos', nombre: 'Cartuchos', explode: [10, 0, 0], acabado: 'Latón y cobre', texto: 'Reproducciones macizas y decorativas. Usa el control «Cartuchos» para poner o quitar.', funcion: 'Son la munición que el cargador entrega de uno en uno. En el juego, cada disparo gasta uno.', datos: [['Calibre', '9 mm Luger (9×19 mm)'], ['Partes visibles', 'Vaina de latón y bala encamisada']] },
  { id: 'elevador', nombre: 'Elevador', explode: [0, 3.6, 0], texto: 'Plataforma con la parte superior inclinada.', funcion: 'Sostiene la columna de cartuchos y sube empujado por el muelle. En naranja, permite ver si queda alguno.', datos: [['Nombre en inglés', 'Follower'], ['Material', 'Polímero'], ['Colores', 'Negro o naranja'], ['Fuente', G]] },
  { id: 'muelle', nombre: 'Muelle', explode: [5.2, 0, 0], acabado: 'Acero', texto: 'Hélice alargada con la forma del interior del cuerpo. Se comprime al añadir cartuchos.', funcion: 'Empuja el elevador hacia arriba para que siempre haya un cartucho junto a los labios.', datos: [['Nombre en inglés', 'Magazine spring'], ['Material', 'Metal'], ['Fuente', G]] },
  { id: 'placa', nombre: 'Placa interior', explode: [0, -1.7, 0], acabado: 'Polímero negro', texto: 'Lámina que queda entre el muelle y la base.', funcion: 'Apoya el extremo inferior del muelle y mantiene la base en su sitio.', datos: [['Nombre en inglés', 'Magazine insert'], ['Material', 'Polímero']] },
  { id: 'base', nombre: 'Base', explode: [0, -4, 0], texto: 'Tapa inferior del cargador.', funcion: 'Cierra el cuerpo por abajo y ofrece dónde agarrarlo para extraerlo. La alargada añade hasta 2 cartuchos y más agarre.', datos: [['Nombre en inglés', 'Floor plate'], ['Versiones', 'Plana y alargada (+2)'], ['Fuente', G]] },
];

export const BALA = { r: 0.37, largo: 2.62, u: 4.33 };
const HUECO = 0.8, PASO = 0.35, ARRIBA = -0.86;
/** Media anchura interior a una altura dada: se estrecha hacia los labios. */
export const medioHueco = (v) => HUECO - 0.17 * Math.max(0, v + 2);
/** Centros [v, z] de los `n` cartuchos, del primero al último. */
export function columna(n) {
  const out = []; let v = ARRIBA, z = 0;
  for (let i = 0; i < n; i++) {
    if (i) { const s = i % 2 ? 1 : -1; let w = v - 0.3, z1 = 0; for (let k = 0; k < 8; k++) { z1 = s * Math.min(PASO, Math.max(0, medioHueco(w) - BALA.r - 0.02)); w = v - Math.sqrt(Math.max(0.04, (2 * BALA.r + 0.006) ** 2 - (z1 - z) ** 2)); if (i > 1) w = Math.min(w, out[i - 2][0] - 2 * BALA.r - 0.006); } v = w; z = z1; }
    out.push([v, z]);
  }
  return out;
}
export const TORRE = 17, AROS = [3.78, 2.98];
/** Cuántos cartuchos caben en un círculo de radio `R`. */
export const caben = (R) => Math.floor((2 * Math.PI) / (2 * Math.asin((BALA.r + 0.006) / R)));
/** Todos los cartuchos del modelo, del primero al último: la torre y luego los aros de cada tambor. */
export function cartuchosDe(s) {
  if (!s.tambor) return columna(s.cap); const { centros, v } = s.tambor, out = columna(TORRE), por = centros.map(() => []);
  for (const [k, z] of centros.entries()) for (const R of AROS) { const n = caben(R); for (let i = 0; i < n; i++) { const a = Math.PI / 2 + (z > 0 ? -1 : 1) * (i / n) * 2 * Math.PI; por[k].push([v + R * Math.sin(a), z + R * Math.cos(a)]); } }
  for (let i = 0; out.length < s.cap; i++) out.push(por[i % por.length][Math.floor(i / por.length)]);
  return out;
}
export const enTorre = (s, n) => (s.tambor ? Math.min(n, TORRE) : n);
/** Descenso del elevador con `n` cartuchos y extremos del muelle. */
export function reposo(n, largo, hondo = 0) {
  const c = columna(n), baja = n ? Math.min(0, c[n - 1][0] - BALA.r + 0.3) : 0;
  return { baja, arriba: -1.55 + baja, abajo: -9.62 - largo - hondo };
}
/** Malla del muelle: hélice oblonga entre dos alturas. */
export function helice(v1, v0, vueltas, forma = (u) => u, S = 30, L = 7, r = 0.042) {
  const N = Math.round(vueltas * S), pos = new Float32Array((N + 1) * L * 3), nor = new Float32Array(pos.length), idx = new Uint32Array(N * L * 6), pot = (x) => Math.sign(x) * Math.abs(x) ** 0.62;
  for (let i = 0; i <= N; i++) {
    const a = (i / S) * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a), nu = c * 0.5, nz = s * 1.15, l = Math.hypot(nu, nz) || 1, v = v0 + (v1 - v0) * forma(i / N);
    for (let j = 0; j < L; j++) { const b = (j / L) * 2 * Math.PI, k = (i * L + j) * 3, cb = Math.cos(b), sb = Math.sin(b); nor.set([(nu / l) * cb, sb, (nz / l) * cb], k); pos.set([4.35 + 1.15 * pot(c) + nor[k] * r, v + sb * r, 0.5 * pot(s) + nor[k + 2] * r], k); }
    if (i < N) for (let j = 0; j < L; j++) { const p = i * L + j, q = i * L + ((j + 1) % L); idx.set([p, q, p + L, q, q + L, p + L], (i * L + j) * 6); }
  }
  return { pos, nor, idx };
}
/** La base alargada baja la placa y deja sitio para dos cartuchos más. */
export const hondura = (spec) => (spec.base === 'base_ext' ? 0.8 : 0);
export const vueltas = (largo) => 10 + Math.round(largo);
/** Perfiles [radio, altura] del cartucho, centrados a lo largo de su eje. */
export const PERFIL = {
  vaina: [[0, -1.31], [0.345, -1.31], [0.37, -1.28], [0.37, -1.2], [0.322, -1.15], [0.322, -1.08], [0.365, -1.02], [0.36, 0.4], [0.32, 0.4]],
  bala: [[0.335, 0.38], [0.338, 0.62], [0.317, 0.85], [0.275, 1.06], [0.19, 1.22], [0.1, 1.295], [0, 1.31]],
};
