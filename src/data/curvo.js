// Geometría visual de los cargadores rectos y curvos, en centímetros. Sin dependencias: la usan la aplicación y `tools`.
// `s` baja por el eje del cargador desde los labios; `u` apunta hacia delante. `R` es el radio de la curva.
export const CARTUCHOS = {
  '9mm': { r: 0.49, largo: 2.95, nombre: '9×19 mm' }, '40sw': { r: 0.538, largo: 2.88, nombre: '.40 S&W' }, '10mm': { r: 0.538, largo: 3.2, nombre: '10 mm Auto', hu: 2.02 }, '22lr': { r: 0.36, largo: 2.54, nombre: '.22 LR' },
  // Tubo de una sola columna de la Luger: mismo cartucho, inclinado `nariz` hacia arriba
  '9mm_uno': { r: 0.49, largo: 2.95, nombre: '9×19 mm', hu: 1.74, uno: true, nariz: 0.5 },
  // Una sola columna, como en la 1911
  '45acp': { r: 0.6045, largo: 3.24, nombre: '.45 ACP', hu: 1.76, uno: true, nariz: 0.25 },
  // El mismo cartucho en un tubo ancho de dos columnas: el de la FNX-45
  '45acp_dos': { r: 0.6045, largo: 3.24, nombre: '.45 ACP' },
  // Una sola columna y bolsillo: los de la Walther PPK
  '380': { r: 0.475, largo: 2.5, nombre: '.380 ACP', hu: 1.42, uno: true, nariz: 0.12 }, '32acp': { r: 0.4547, largo: 2.5, nombre: '.32 ACP', hu: 1.42, uno: true, nariz: 0.12 }, '25acp': { r: 0.38, largo: 2.311, nombre: '.25 ACP', hu: 1.42, uno: true, nariz: 0.12 },
  // Una sola columna: los de la Desert Eagle. `r` es lo más ancho del cartucho: el reborde en los Magnum de revólver, el cuerpo en el .50 y el .429
  '50ae': { r: 0.6896, largo: 4.09, nombre: '.50 AE', hu: 2.16, uno: true, nariz: 0.17 }, '429de': { r: 0.6896, largo: 4.09, nombre: '.429 DE', hu: 2.16, uno: true, nariz: 0.17 }, '44mag': { r: 0.6528, largo: 4.09, nombre: '.44 Magnum', hu: 2.16, uno: true, nariz: 0.17 }, '357mag': { r: 0.5588, largo: 4.04, nombre: '.357 Magnum', hu: 2.16, uno: true, nariz: 0.17 },
  // El mismo .22 en un tubo de una columna
  '22_uno': { r: 0.36, largo: 2.54, nombre: '.22 LR', hu: 1.42, uno: true, nariz: 0.2 },
  // hu: media profundidad del cargador; k: tamaño de labios y relieves
  '57': { r: 0.397, largo: 4.05, nombre: '5,7×28 mm', hu: 2.35 }, '50bmg': { r: 1.021, largo: 13.84, nombre: '.50 BMG', hu: 7.9, k: 2 }, '416': { r: 1.021, largo: 11.81, nombre: '.416 Barrett', hu: 7.9, k: 2 },
  '556': { r: 0.479, largo: 5.74, nombre: '5,56×45 mm', hu: 3.12 }, '300blk': { r: 0.4775, largo: 5.74, nombre: '.300 Blackout', hu: 3.12 },
  '762x25': { r: 0.4975, largo: 3.52, nombre: '7,62×25 mm', hu: 2.08 },
  '762x39': { r: 0.5675, largo: 5.6, nombre: '7,62×39 mm', hu: 3.05 },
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
  c.zs.forEach((zc, k) => { for (const A of c.aros ?? TAMBOR.aros) { const n = caben(r, A); for (let i = 0; i < n; i++) { const t = Math.PI / 2 + (zc > 0 ? -1 : 1) * (i / n) * 2 * Math.PI, w = A * Math.sin(t); por[k].push({ x: o.x - w * Math.sin(o.a), y: o.y + w * Math.cos(o.a), z: zc + A * Math.cos(t), a: o.a }); } } });
  for (let i = 0; out.length < c.cap; i++) out.push(por[i % por.length][Math.floor(i / por.length)]); return out;
}
/** Profundidad del elevador y extremos del muelle con `n` cartuchos en la columna. */
export function reposo(o0, n) { const c = deTubo(o0), k = enTorre(c, n), l = columna(c.cal, k), s = k ? l[k - 1][0] + CARTUCHOS[c.cal].r : 0.42; return { s, arriba: s + 0.72 * kk(c.cal), abajo: c.zs ? (c.tinte ? hondoTambor(c) - TAMBOR.aros[0] - 0.75 : c.L + 2.4) : c.L - 0.08 - (c.pie ?? 0.16) }; }
export const espiras = (c) => 7 + Math.round(c.L * 0.55);
/** Cuánto baja el cargador respecto a su origen. */
export const fondo = (c) => (c.zs ? hondoTambor(c) + (c.radio ?? TAMBOR.r) + 0.4 : -doblar(c.R, c.L + (c.alto ?? 1.1), -hu(c.tubo ?? c.cal)).y + 0.3);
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
// Vainas de fusil con las medidas publicadas, en milímetros: reborde (R1, alto R, bisel f), ranura (E1, ancho e, fin E),
// cuerpo (P1), hombro (P2 a la altura L1), cuello (H a la altura L2), largo (L3), bala (G) y fulminante (F).
const FINAS = {
  '556': { R1: 9.6, R: 1.14, f: 0.45, E1: 8.43, e: 0.76, E: 3.13, P1: 9.58, L1: 36.52, P2: 9, L2: 39.55, H: 6.43, L3: 44.7, G: 5.7, F: 4.45, r1: 0.4, r2: 0.35 },
  '300blk': { R1: 9.6, R: 1.14, f: 0.45, E1: 8.43, e: 0.76, E: 3.15, P1: 9.6, L1: 27.2, P2: 9.16, L2: 28, H: 8.48, L3: 34.75, G: 7.82, F: 4.45, r1: 0.16, r2: 0.26 },
  '762': { R1: 12.01, R: 1.37, f: 0.46, E1: 10.39, e: 1.4, E: 3.85, P1: 11.94, L1: 39.62, P2: 11.53, L2: 43.48, H: 8.72, L3: 51.18, G: 7.82, F: 5.33, r1: 0.6, r2: 0.45 },
  '65cm': { R1: 12.01, R: 1.37, f: 0.38, E1: 10.39, e: 1.4, E: 3.84, P1: 11.95, L1: 37.84, P2: 11.74, L2: 41.52, H: 7.49, L3: 48.77, G: 6.72, F: 5.33, r1: 0.85, r2: 0.25 },
  '762x39': { R1: 11.35, R: 1.5, f: 0.4, E1: 9.56, e: 0.95, E: 3.1, P1: 11.25, L1: 30.5, P2: 10.07, L2: 33, H: 8.6, L3: 38.7, G: 7.9, F: 5.5, r1: 0.5, r2: 0.35 },
  // El fondo de la ranura y la altura del hombro del 7,62×25 son aproximados: no figuran en la fuente
  '762x25': { R1: 9.95, R: 1.32, f: 0.35, E1: 8.5, e: 0.9, E: 3, P1: 9.83, L1: 18.4, P2: 9.48, L2: 20, H: 8.5, L3: 25, G: 7.85, F: 5, r1: 0.35, r2: 0.3 },
  // .50 AE estrechado al .429, con reborde rebajado; la altura del hombro es aproximada
  '429de': { R1: 13.06, R: 1.52, f: 0.4, E1: 11.5, e: 0.9, E: 3.4, P1: 13.79, L1: 23.4, P2: 13.55, L2: 25, H: 11.7, L3: 32.64, G: 10.9, F: 5.33, r1: 0.4, r2: 0.5 },
  '57': { R1: 7.8, R: 1.14, f: 0.3, E1: 6.6, e: 0.9, E: 2.75, P1: 7.95, L1: 21.7, P2: 7.92, L2: 24.2, H: 6.38, L3: 28.9, G: 5.7, F: 4.45, r1: 0.3, r2: 0.3 },
  '50bmg': { R1: 20.42, R: 2.11, f: 0.8, E1: 17.27, e: 2.6, E: 6.6, P1: 20.42, L1: 76.35, P2: 18.14, L2: 83.3, H: 14.22, L3: 99.31, G: 12.98, F: 8, r1: 1.2, r2: 1.2 },
  '416': { R1: 20.42, R: 2.11, f: 0.8, E1: 17.27, e: 2.6, E: 6.6, P1: 20.4, L1: 62.5, P2: 18.54, L2: 69.5, H: 11.63, L3: 83.06, G: 10.57, F: 8, r1: 1.2, r2: 1 },
};
/** Vainas rectas: largo `v`, radio de la bala `q`, de la boca `cu`, del cuerpo junto a la base `rb`, de la ranura `g` y del fulminante `F`; `R` y `t`, radio y grosor del reborde cuando no mide lo que el cuerpo. */
export const RECTAS = { '9mm': { v: 1.915, q: 0.451, cu: 0.4825 }, '40sw': { v: 2.16, q: 0.508, cu: 0.537 }, '10mm': { v: 2.52, q: 0.508, cu: 0.537 }, '45acp': { v: 2.281, q: 0.574, cu: 0.6005, F: 0.267 }, '22lr': { v: 1.56, q: 0.285, cu: 0.288, F: 0 }, '380': { v: 1.727, q: 0.451, cu: 0.4737 }, '32acp': { v: 1.727, q: 0.397, cu: 0.4274, rb: 0.428, g: 0.395 }, '25acp': { v: 1.562, q: 0.319, cu: 0.3505, rb: 0.353, g: 0.32, F: 0.2 },
  '50ae': { v: 3.264, q: 0.635, cu: 0.6744, rb: 0.6896, g: 0.59, F: 0.267, R: 0.6528, t: 0.152 }, '44mag': { v: 3.264, q: 0.545, cu: 0.5804, rb: 0.5804, g: 0.57, F: 0.267, R: 0.6528, t: 0.152 }, '357mag': { v: 3.277, q: 0.4534, cu: 0.4813, rb: 0.4813, g: 0.472, R: 0.5588, t: 0.152 } };
/** Redondea la esquina `b` entre `a` y `c`, a `d` de distancia. */
const curva = (a, b, c, d, n = 6) => { const h = (p) => { const m = Math.hypot(p[0] - b[0], p[1] - b[1]); return [b[0] + ((p[0] - b[0]) / m) * d, b[1] + ((p[1] - b[1]) / m) * d]; }, u = h(a), v = h(c); return Array.from({ length: n + 1 }, (_, i) => { const t = i / n, s = 1 - t; return [0, 1].map((k) => s * s * u[k] + 2 * s * t * b[k] + t * t * v[k]); }); };
/** Cartucho de fusil. `b.bala`: largo total, largo de la ojiva y diámetro de la punta, en milímetros. */
function fina(cal, tipo, b) {
  const o = FINAS[cal], h = CARTUCHOS[cal].largo * 5, { total = h * 2, ojiva = (total - o.L3) * 0.94, plano = 1.1 } = b?.bala ?? {}, F = o.F / 2, H = o.H / 2, P = o.P2 / 2, q = o.G / 2, prieta = tipo === 'fmj' ? 0.09 : 0;
  const base = [[0, 0.1], [F * 0.55, 0.11], [F * 0.86, 0.16], [F - 0.04, 0.32], [F + 0.03, 0.32], [F + 0.13, 0], [o.R1 / 2 - o.f * 0.7, 0], [o.R1 / 2, o.f]];
  const lado = [[o.R1 / 2, o.f], [o.R1 / 2, o.R], [o.E1 / 2, o.R + 0.06], [o.E1 / 2, o.R + o.e], [o.P1 / 2, o.E], ...curva([o.P1 / 2, o.E], [P, o.L1], [H, o.L2], o.r1), ...curva([P, o.L1], [H, o.L2], [H, o.L3], o.r2), [H, o.L3 - 0.9], [H - prieta, o.L3 - 0.08], [H - prieta - 0.08, o.L3], [q, o.L3]];
  // Ojiva: arco de círculo tangente al cuerpo de la bala que termina en la punta
  const m = plano / 2, fin = total, y0 = fin - ojiva, fmj = tipo === 'fmj'; let N = ojiva, R = 1, fi = 0, ro = 0; for (let i = 0; i < 6; i++) { R = ((q - m) ** 2 + N * N) / (2 * (q - m)); fi = Math.asin(N / R); ro = fmj ? m / Math.cos(fi) : 0; N = ojiva - ro * (1 - Math.sin(fi)); } // la punta es una esfera que continúa la ojiva
  const arco = (x) => q - R + Math.sqrt(R * R - x * x), bala = [[q, o.L3 - 0.8], [q, o.L3], [q, (o.L3 + y0) / 2], ...Array.from({ length: 25 }, (_, i) => { const x = N * Math.sin((i / 24) * Math.PI / 2) ** 0.85; return [arco(x), y0 + x]; })];
  if (fmj) for (let i = 1; i <= 14; i++) { const t = fi + (Math.PI / 2 - fi) * (i / 14); bala.push([i === 14 ? 0 : ro * Math.cos(t), fin - ro + ro * Math.sin(t)]); }
  else if (tipo === 'pico') bala.push([m * 0.7, fin + 0.12], [0, fin + 0.16]);
  else bala.push([m * 0.9, fin + 0.05], [m * 0.66, fin], [m * 0.56, fin - 0.8], [m * 0.4, fin - 2.4], [0, fin - 2.6]);
  const cm = (l) => l.map(([a, y]) => [a / 10, (y - h) / 10]); return { vaina: cm([...base, ...lado.slice(1)]), bala: cm(bala), fina: { base: cm(base), lado: cm(lado), F: F / 10, hombro: (o.L1 - h) / 10, largo: o.L3 / 10 } };
}
/** Perfiles [radio, posición] de cada cartucho, centrados en su eje; `hp`: bala de punta hueca. */
export function perfiles(cal, tipo, carga) {
  if (FINAS[cal]) return fina(cal, tipo, carga); const { r, largo } = CARTUCHOS[cal], h = largo / 2, { v, q, cu, rb = r - 0.004, g = r - 0.07, F = 0.222, R = r, t = 0.12 } = RECTAS[cal], b = -h + v, l = largo - v, B = (t) => b + l * t;
  const culote = [[0, -h], ...(cal === '22lr' ? [] : [[F, -h], [F, -h + 0.03], [F + 0.02, -h + 0.03], [F + 0.02, -h]]), [R - 0.03, -h], [R, -h + 0.03], [R, -h + t]], vaina = cal === '22lr' ? [...culote.map(([a, y]) => [a, Math.min(y, -h + 0.1)]), [cu, -h + 0.13], [cu, b], [cu - 0.02, b]] : [...culote, [g, -h + t + 0.06], [g, -h + t + 0.15], [rb, -h + t + 0.23], [cu, b], [cu - 0.03, b]];
  const bala = tipo === 'hp' ? [[q, b - 0.03], [q, B(0.35)], [q * 0.88, B(0.68)], [q * 0.62, B(0.95)], [q * 0.56, B(0.985)], [q * 0.46, B(0.97)], [q * 0.3, B(0.62)], [0, B(0.55)]] : tipo === 'swc' ? [[q, b - 0.03], [q, B(0.12)], [q * 0.8, B(0.14)], [q * 0.46, B(1)], [0, B(1)]] : cal === '40sw' || cal === '10mm' || tipo === 'plana' ? [[q, b - 0.03], [q, B(0.3)], [q * 0.9, B(0.6)], [q * 0.72, B(0.92)], [q * 0.62, B(1)], [0, B(1)]] : [[q, b - 0.03], [q, B(0.25)], [q * 0.93, B(0.5)], [q * 0.76, B(0.74)], [q * 0.5, B(0.92)], [q * 0.25, B(0.985)], [0, B(1)]];
  return { vaina, bala };
}
