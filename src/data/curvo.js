// Geometría visual de los cargadores rectos y curvos, en centímetros. Sin dependencias: la usan la aplicación y `tools`.
// `s` baja por el eje del cargador desde los labios; `u` apunta hacia delante. `R` es el radio de la curva.
export const CARTUCHOS = {
  '9mm': { r: 0.49, largo: 2.95, nombre: '9×19 mm' }, '40sw': { r: 0.538, largo: 2.88, nombre: '.40 S&W' }, '22lr': { r: 0.36, largo: 2.54, nombre: '.22 LR' },
  // Tubo de una sola columna de la Luger: mismo cartucho, inclinado `nariz` hacia arriba
  '9mm_uno': { r: 0.49, largo: 2.95, nombre: '9×19 mm', hu: 1.74, uno: true, nariz: 0.5 },
  // hu: media profundidad del cargador; k: tamaño de labios y relieves
  '57': { r: 0.397, largo: 4.05, nombre: '5,7×28 mm', hu: 2.35 }, '50bmg': { r: 1.021, largo: 13.84, nombre: '.50 BMG', hu: 7.9, k: 2 }, '416': { r: 1.021, largo: 11.81, nombre: '.416 Barrett', hu: 7.9, k: 2 },
  '556': { r: 0.479, largo: 5.74, nombre: '5,56×45 mm', hu: 3.12 }, '300blk': { r: 0.4775, largo: 5.74, nombre: '.300 Blackout', hu: 3.12 },
  '762': { r: 0.598, largo: 7.11, nombre: '7,62×51 mm', hu: 3.95 }, '65cm': { r: 0.598, largo: 7.18, nombre: '6,5 Creedmoor', hu: 3.95 },
};
/** Punto del eje y su inclinación a una profundidad `s`, desplazado `u` hacia delante. */
export function doblar(R, s, u = 0) { const a = s / R; return { x: R - (R - u) * Math.cos(a), y: -(R - u) * Math.sin(a), a }; }
/** Inversa de `doblar`: devuelve [u, s]. */
export function desdoblar(R, x, y) { return [R - Math.hypot(R - x, y), Math.atan2(-y, R - x) * R]; }
export const hu = (cal) => CARTUCHOS[cal].hu ?? 1.85; const kk = (cal) => CARTUCHOS[cal].k ?? 1;
const separa = (r) => 0.863 * r;
/** Cargador con la forma de su tubo, que puede no ser la habitual de su calibre. */
export const deTubo = (c) => (c.tubo ? { ...c, cal: c.tubo } : c);
/** Media anchura interior a cada profundidad: se estrecha hacia los labios. */
export const medio = (cal, s) => { const { r, uno } = CARTUCHOS[cal], m = (uno ? 0.03 : separa(r)) + r + 0.012, t = 1.45 * kk(cal); return s < t ? m - (t - s) * (uno ? 0.1 : 0.42) : m; };
export const exterior = (cal) => Math.max(CARTUCHOS[cal].uno ? 0 : 1.12, medio(cal, 9) + (CARTUCHOS[cal].uno ? 0.15 : 0.17));
/** [s, z] de una columna de `n` cartuchos al tresbolillo. */
export function columna(cal, n) {
  const { r } = CARTUCHOS[cal], q = separa(r), out = []; let s = r + 0.26, z = 0;
  if (CARTUCHOS[cal].uno) { const p = (2 * r + 0.004) / Math.cos(CARTUCHOS[cal].nariz); return Array.from({ length: n }, (_, i) => [p / 2 + 0.2 + i * p, 0]); }
  for (let i = 0; i < n; i++) { if (i) { const z1 = i % 2 ? q : -q; s += Math.sqrt((2 * r + 0.004) ** 2 - (z1 - z) ** 2); z = z1; } out.push([s, z]); } return out;
}
export const TORRE = 15;
export const TAMBOR = { r: 5.05, dentro: 4.75, s: 13.4, aros: [4.18, 3.1] };
/** Profundidad del centro del tambor: en las pistolas queda por debajo de la empuñadura. */
/** Cuántos cartuchos de radio `r` caben en un círculo de radio `A`. */
export const caben = (r, A) => Math.floor((2 * Math.PI) / (2 * Math.asin((r + 0.005) / A)));
export const hondoTambor = (c) => c.hondo ?? TAMBOR.s;
export const enTorre = (c, n) => (c.zs ? Math.min(n, c.torre ?? TORRE) : n);
/** Colocación de cada cartucho, del primero al último: { x, y, z, a }. */
export function cartuchosDe(o0) {
  const c = deTubo(o0), sube = CARTUCHOS[c.cal].nariz ?? 0, pon = ([s, z]) => { const q = doblar(c.R, s, 0); return { ...q, a: q.a + sube, z, s }; }; if (!c.zs) return columna(c.cal, c.cap).map(pon);
  const out = columna(c.cal, c.torre ?? TORRE).map(pon), o = doblar(c.R, hondoTambor(c)), { r } = CARTUCHOS[c.cal], por = c.zs.map(() => []);
  c.zs.forEach((zc, k) => { for (const A of TAMBOR.aros) { const n = caben(r, A); for (let i = 0; i < n; i++) { const t = Math.PI / 2 + (zc > 0 ? -1 : 1) * (i / n) * 2 * Math.PI, w = A * Math.sin(t); por[k].push({ x: o.x - w * Math.sin(o.a), y: o.y + w * Math.cos(o.a), z: zc + A * Math.cos(t), a: o.a }); } } });
  for (let i = 0; out.length < c.cap; i++) out.push(por[i % por.length][Math.floor(i / por.length)]); return out;
}
/** Profundidad del elevador y extremos del muelle con `n` cartuchos en la columna. */
export function reposo(o0, n) { const c = deTubo(o0), k = enTorre(c, n), l = columna(c.cal, k), s = k ? l[k - 1][0] + CARTUCHOS[c.cal].r : 0.42; return { s, arriba: s + 0.72 * kk(c.cal), abajo: c.zs ? (c.tinte ? hondoTambor(c) - TAMBOR.aros[0] - 0.75 : c.L + 2.4) : c.L - 0.08 - (c.pie ?? 0.16) }; }
export const espiras = (c) => 7 + Math.round(c.L * 0.55);
/** Cuánto baja el cargador respecto a su origen. */
export const fondo = (c) => (c.zs ? hondoTambor(c) + TAMBOR.r + 0.4 : -doblar(c.R, c.L + (c.alto ?? 1.1), -hu(c.tubo ?? c.cal)).y + 0.3);
/** Malla del muelle, que sigue la curva del cuerpo. */
export function helice(o0, s0, s1, forma = (u) => u, S = 26, N = 7, g = 0.055 * kk(o0.cal)) {
  const c = deTubo(o0), V = espiras(c), M = V * S, pos = new Float32Array((M + 1) * N * 3), nor = new Float32Array(pos.length), idx = new Uint32Array(M * N * 6), pot = (x) => Math.sign(x) * Math.abs(x) ** 0.6, hz = medio(c.cal, 9) - 0.14, hx = hu(c.cal) - 0.45;
  for (let i = 0; i <= M; i++) {
    const t = (i / S) * 2 * Math.PI, u = hx * pot(Math.cos(t)), z = hz * pot(Math.sin(t)), s = s1 + (s0 - s1) * forma(i / M), { a } = doblar(c.R, s), l = Math.hypot(Math.cos(t) * 0.6, Math.sin(t)) || 1, nu = (Math.cos(t) * 0.6) / l, nz = Math.sin(t) / l;
    for (let j = 0; j < N; j++) { const b = (j / N) * 2 * Math.PI, k = (i * N + j) * 3, cb = Math.cos(b), sb = Math.sin(b), q = doblar(c.R, s - sb * g, u + nu * cb * g); pos.set([q.x, q.y, z + nz * cb * g], k); nor.set([nu * cb * Math.cos(a) - sb * Math.sin(a), nu * cb * Math.sin(a) + sb * Math.cos(a), nz * cb], k); }
    if (i < M) for (let j = 0; j < N; j++) { const p = i * N + j, q = i * N + ((j + 1) % N); idx.set([p, q, p + N, q, q + N, p + N], (i * N + j) * 6); }
  }
  return { pos, nor, idx };
}
// Vainas de cuello estrecho: largo de la vaina, hombro [altura, radio], cuello [altura, radio] y radio de la bala.
const CUELLO = { '57': { v: 2.89, h: [2.17, 0.395], c: [2.42, 0.319], q: 0.285 }, '50bmg': { v: 9.93, h: [7.63, 0.907], c: [8.33, 0.711], q: 0.649 }, '416': { v: 8.31, h: [6.25, 0.927], c: [6.95, 0.582], q: 0.528 }, '556': { v: 4.47, h: [3.65, 0.45], c: [3.96, 0.322], q: 0.285 }, '300blk': { v: 3.47, h: [2.75, 0.458], c: [2.88, 0.424], q: 0.391 }, '762': { v: 5.12, h: [3.96, 0.577], c: [4.35, 0.438], q: 0.391 }, '65cm': { v: 4.88, h: [3.79, 0.587], c: [4.14, 0.375], q: 0.335 } };
function botella(cal, tipo) {
  const { r, largo } = CARTUCHOS[cal], o = CUELLO[cal], h = largo / 2, k = r / 0.49, b = -h + o.v, l = largo - o.v, q = o.q, hueca = tipo === 'hp', G = 14;
  const p = r * 0.42, vaina = [[0, -h], [p, -h], [p, -h + 0.03 * k], [p + 0.02 * k, -h + 0.03 * k], [p + 0.02 * k, -h], [r - 0.03 * k, -h], [r, -h + 0.03 * k], [r, -h + 0.11 * k], [r - 0.08 * k, -h + 0.16 * k], [r - 0.08 * k, -h + 0.25 * k], [r - 0.004, -h + 0.33 * k], [o.h[1], -h + o.h[0]], [o.c[1], -h + o.c[0]], [o.c[1], b], [q, b]];
  const bala = [[q, b - 0.03]]; for (let i = 0; i <= G; i++) { const t = i / G, y = 0.12 + 0.88 * t; if (hueca && t > 0.93) break; bala.push([Math.max(q * (1 - t ** 1.9), i === G ? 0 : 0.03 * k), b + l * y]); } if (hueca) { const [a, y] = bala.at(-1); bala.push([a * 0.6, y - 0.02], [0, y - 0.25 * k]); }
  return { vaina, bala };
}
/** Perfiles [radio, posición] de cada cartucho, centrados en su eje; `hp`: bala de punta hueca. */
export function perfiles(cal, tipo) {
  if (CUELLO[cal]) return botella(cal, tipo); const { r, largo } = CARTUCHOS[cal], h = largo / 2, v = { '9mm': 1.915, '40sw': 2.16, '22lr': 1.56 }[cal], b = -h + v, q = { '9mm': 0.451, '40sw': 0.508, '22lr': 0.285 }[cal], l = largo - v, cu = cal === '22lr' ? q + 0.003 : r - 0.012, B = (t) => b + l * t;
  const culote = [[0, -h], ...(cal === '22lr' ? [] : [[0.222, -h], [0.222, -h + 0.03], [0.242, -h + 0.03], [0.242, -h]]), [r - 0.03, -h], [r, -h + 0.03], [r, -h + 0.12]], vaina = cal === '22lr' ? [...culote.map(([a, y]) => [a, Math.min(y, -h + 0.1)]), [cu, -h + 0.13], [cu, b], [cu - 0.02, b]] : [...culote, [r - 0.07, -h + 0.18], [r - 0.07, -h + 0.27], [r - 0.004, -h + 0.35], [cu, b], [cu - 0.03, b]];
  const bala = tipo === 'hp' ? [[q, b - 0.03], [q, B(0.35)], [q * 0.88, B(0.68)], [q * 0.62, B(0.95)], [q * 0.56, B(0.985)], [q * 0.46, B(0.97)], [q * 0.3, B(0.62)], [0, B(0.55)]] : cal === '40sw' ? [[q, b - 0.03], [q, B(0.3)], [q * 0.9, B(0.6)], [q * 0.72, B(0.92)], [q * 0.62, B(1)], [0, B(1)]] : [[q, b - 0.03], [q, B(0.25)], [q * 0.93, B(0.5)], [q * 0.76, B(0.74)], [q * 0.5, B(0.92)], [q * 0.25, B(0.985)], [0, B(1)]];
  return { vaina, bala };
}
