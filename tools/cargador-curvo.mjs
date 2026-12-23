// Piezas de los cargadores curvos y de tambor, en los ejes de `src/data/curvo.js`.
import { abs, max, min, hypot, atan2, cos, sin, PI, span, smin, smax, extrude, rect, rot, hunde, alza, profile } from './util.mjs';
import { desdoblar, doblar, medio, exterior, TAMBOR, hu, CARTUCHOS, deTubo } from '../src/data/curvo.js';
const kk = (c) => CARTUCHOS[c.cal].k ?? 1;
/** Cuerpo hueco. `e`: estilo del relieve exterior. */
function cuerpo(c) {
  const { R, L, cal, e } = c, Z = exterior(cal), HU = hu(cal), K = kk(c), pie = c.sesgo ?? 0;
  return (x, y, z) => {
    const [u, s] = desdoblar(R, x, y), az = abs(z), hz = s < 1.7 * K ? Z - (1.7 * K - s) * 0.42 : Z; let d = rect(u, z, -HU, HU, -hz, hz, 0.24); d = max(d, 0.18 - s, s - L + pie * u);
    if (e === 'kuna') { // costillas en frente, dorso y lados, con una ventana lisa en el centro
      const m = s - 7.3 - 2.55 * Math.round((s - 7.3) / 2.55); if (s > 6.4) { d = alza(d, max(abs(m) - 0.16, 0.55 - abs(u)), 0.07); d = alza(d, abs(abs(u) - 0.72) - 0.05, 0.05); }
    } else if (e === 'cz') { // marco lateral y listón delantero
      d = hunde(d, max(rect(u, s, -1.45, 1.35, 6.6, L - 0.9, 0.2), 0.7 - az), 0.05); d = alza(d, max(abs(u - 1.62) - 0.05, 6.3 - s), 0.05); const m = s - 1.4 * Math.round(s / 1.4); if (s > 6.6) d = alza(d, max(abs(m) - 0.05, abs(u + 1.0) - 0.28), 0.03);
    } else if (e === 'pmag') { const m = s - 0.95 * Math.round(s / 0.95); if (s > 6.8 && s < L - 1) d = hunde(d, max(abs(m) - 0.2, abs(u) - 1.25), 0.08); d = hunde(d, rect(u, s, -0.24, 0.24, 7, L - 1.6, 0.2), 0.12); }
    else if (e === 'fn') { d = hunde(d, max(rect(u, s, -1.5, 1.5, 3.6, L - 0.7, 0.2), 0.7 - az), 0.05); if (z < 0) for (let n = 2; n <= c.cap / 5; n++) d = smax(d, -max(hypot(u - 0.9, s - 1.06 - (n * 5 - 1) * 0.4) - 0.13, 0.8 - az), 0.02); }
    else if (e === 'pv') { // tubo estampado: canal central con pestaña, hombro del cuello, pliegue delantero y testigos en el dorso
      if (c.liso) { // el de la Kimber: escalón largo junto al dorso, pliegue delantero y hombro en diagonal, sin recuadro
        d = hunde(d, max(abs(u + 0.92) - 0.024, 3.3 - s, 0.6 - az), 0.04, 0.02); d = hunde(d, max(abs(s - 3.3) - 0.022, abs(u + 0.42) - 0.52, 0.6 - az), 0.035, 0.02); d = hunde(d, max(abs(u - 1.02) - 0.02, 4.6 - s, 0.6 - az), 0.022, 0.02);
        d = hunde(d, max(abs(u - 1.02 + (s - 1.9) * 0.2) - 0.07, 1.9 - s, s - 4.7, 0.5 - az), 0.06, 0.05); d = hunde(d, max(abs(s - 1.5) - 0.02, abs(u + 0.2) - 1.1, 0.4 - az), 0.03, 0.02);
      } else {
      const q = rect(u, s, -0.98, 0.72, 3.5, L - 0.75, 0.12); d = hunde(d, max(q, 0.7 - az), 0.06, 0.03); d = alza(d, max(abs(q + 0.02) - 0.035, 0.7 - az), 0.025, 0.02);
      d = hunde(d, max(abs(u - 0.62 - (3.4 - s) * 0.12) - 0.09, s - 3.4, 1.85 - s, 0.5 - az), 0.05, 0.04); d = hunde(d, max(abs(s - 2.55 + (u + 1.8) * 0.18) - 0.05, u - 0.3, 0.6 - az), 0.035, 0.04); }
      for (let n = 1; n * 5 <= c.cap; n++) d = smax(d, -max(hypot(z, s - 0.76 - (n * 5 - 1) * 0.495) - 0.12, u + HU - 0.35), 0.015); }
    else if (e === 'glock') { // laterales lisos con rebaje, nervio delantero y testigos en el dorso
      d = hunde(d, max(rect(u, s, -1.2, 1.05, 3.9, L - 0.55, 0.14), 0.7 - az), 0.035, 0.03); d = hunde(d, max(abs(s - 3.35 + u * 0.2) - 0.03, 0.6 - az), 0.03, 0.02); d = hunde(d, max(abs(z) - 0.42, 1.2 - u, 4 - s, s - L + 0.5), 0.04, 0.03);
      for (let n = 4; n <= (c.testigos ?? c.cap); n++) d = smax(d, -max(hypot(z - (n % 2 ? 0.36 : -0.36), s - 0.76 - (n - 1) * 0.503) - 0.095, u + HU - 0.3), 0.012);
      if (!c.zs) { d = smax(d, -max(rect(z, s, -0.3, 0.3, 2.86, 3.36, 0.06), HU - 0.24 - u), 0.015); d = hunde(d, max(abs(s - 1.72) - 0.02, 0.55 - az), 0.025, 0.012); d = hunde(d, max(abs(az - 1.02) - 0.016, u + HU - 0.25, 1.9 - s, s - L + 0.4), 0.02, 0.008); d = hunde(d, max(rect(z, s, -0.42, 0.42, L - 1.5, L - 0.66, 0.1), u + HU - 0.2), 0.02, 0.01); } }
    else if (e === 'luger') { for (const q of [-0.62, -0.95]) d = hunde(d, max(abs(u - q) - 0.045, 1.2 - s, 0.3 - az), 0.05, 0.02); d = smax(d, -max(rect(u, s, 0.28, 0.6, 1.9, Math.min(L - 1.5, 10.6), 0.15), 0.3 - az), 0.012); }
    else if (e === 'm82') { if (s > 3.4) { for (const q of [-6.9, -2.3, -0.2, 2.7]) d = alza(d, max(abs(u - q) - 0.28, 2 - az), 0.13, 0.08); d = hunde(d, max(abs(u - 4.3) - 0.9, 2 - az), 0.05, 0.04); d = hunde(d, max(abs(u + 4.6) - 1.7, 1.9 - az), 0.05, 0.04); d = alza(d, max(abs(az - 1.2) - 0.18, 6 - abs(u)), 0.1, 0.06); } }
    const i = medio(cal, s); d = max(d, -max(rect(u, z, -(HU - 0.19), HU - 0.23, -i, i, 0.12), 0.05 - s)); d = smax(d, -max(s - 0.75 * K, HU * 0.3 - u, az - 0.72 * K), 0.03);        // hueco y escote de los labios
    if (e === 'pv') return smax(d, -max(1.28 - u, abs(s - 3.15) - 0.17), 0.015); return smax(d, -max(abs(u - 0.35) - 0.42, abs(s - 3.1) - 0.24, 0.95 - az, 9 * 0), 0.03);                                                     // muesca del retén
  };
}
function labios(c) { const { R, cal } = c, HU = hu(cal), K = kk(c); return (x, y, z) => { const [u, s] = desdoblar(R, x, y), i = medio(cal, s) + 0.07; let d = rect(u, z, -(HU - 0.11), HU - 0.15, -i, i, 0.14); d = max(d, -(d + 0.1), 0.08 - s, s - 2.6 * K); return smax(d, -max(s - 0.8 * K, HU * 0.27 - u, abs(z) - 0.7 * K), 0.03); }; }
/** Zapata inclinada de la Five-seveN: remata la empuñadura en diagonal. */
const ZP = profile([[-2.73, -1.4, 0.1], [-0.55, -0.8, 0.2], [0.15, 0.02, 0.2], [2.72, 0.81, 0.08], [3.2, 0.46, 0.15], [3.03, 0.14, 0.15], [-0.23, -1.25, 0.6], [-2.47, -1.72, 0.25]], 0.03, 0.5);
const zapata = (Z) => (x, y, z) => { const az = abs(z); let d = extrude(ZP(x, y), z, 1.5, 0.16); return hunde(d, max(abs(y + 0.95 - x * 0.42) - 0.03, 1.2 - az), 0.04); };
/** Chapa inferior del cargador de la M82, inclinada como el cuerpo. */
const suela = (Z, HU, q) => (x, y, z) => { const Y = y - q * x; let d = extrude(rect(x, Y, -HU - 0.16, HU + 0.16, -0.32, 0.4, 0.1), z, Z + 0.16, 0.08); d = max(d, -max(rect(x, z, -HU - 0.02, HU + 0.02, -Z - 0.02, Z + 0.02, 0.2), -Y)); for (const s of [-4.5, 0, 4.5]) d = hunde(d, max(rect(x, z, s - 1.6, s + 1.6, -1, 1, 0.3), Y + 0.1), 0.08); return hunde(d, max(hypot(x, z) - 0.5, Y + 0.1), 0.2); };
/** Base de aluminio de la Pit Viper: canto trasero bajo, labio delantero alto y pasador de cierre debajo. */
const basePV = (Z, HU) => { const P = profile([[-HU - 0.2, 0.26, 0.06], [0.95, 0.26, 0.05], [1.02, 0.0, 0.04], [HU - 0.12, 0.0, 0.04], [HU - 0.02, 0.4, 0.05], [HU + 0.36, 0.4, 0.1], [HU + 0.46, -0.45, 0.12], [HU + 0.12, -1.0, 0.12], [-HU - 0.1, -1.0, 0.1], [-HU - 0.24, -0.8, 0.08]], 0.03, 0.5); return (x, y, z) => { const az = abs(z); let d = smax(extrude(P(x, y), z, Z + 0.2, 0.07), (x + az * 0.9 - 2.95) * 0.74, 0.05); d = smax(d, -max(rect(x, z, -HU - 0.03, HU + 0.03, -Z - 0.03, Z + 0.03, 0.2), -y), 0.015); d = hunde(d, max(abs(y + 0.62) - 0.025, 0), 0.035, 0.01); d = hunde(d, max(rect(x, z, -1.45, 1.2, -0.92, 0.92, 0.2), y + 0.8), 0.04, 0.012); return smax(d, -max(hypot(x - 1.55, z) - 0.11, y + 0.75), 0.01); }; };
/** Tope de polímero de la Kimber: `h` es lo que baja; el alto lleva una mordida a cada lado para tirar de él. */
const topeK = (Z, HU, h) => { const MO = profile([[-0.95, 0.7, 0.1], [1.35, 0.7, 0.1], [1.0, -h * 0.42, 0.45], [0.35, -h * 0.62, 0.4], [-0.5, -h * 0.55, 0.45]], 0.03, 0.5), P = profile([[-HU - 0.2, 0.36, 0.05], [HU + 0.22, 0.36, 0.05], [HU + 0.42, 0.1, 0.12], [HU + 0.36, -h + 0.25, 0.2], [HU + 0.05, -h - 0.06, 0.15], [-HU, -h + 0.06, 0.12], [-HU - 0.24, -h + 0.3, 0.12]], 0.03, 0.5); return (x, y, z) => { const az = abs(z); let d = smax(extrude(P(x, y), z, Z + 0.21, 0.1), (abs(x) + az * 0.9 - 2.95) * 0.74, 0.08); d = smax(d, -max(rect(x, z, -HU - 0.03, HU + 0.03, -Z - 0.03, Z + 0.03, 0.2), -y), 0.015); if (h > 1) d = smax(d, min(az - Z - 0.21 + (y + h) * 0.09, 9), 0.05), d = hunde(d, max(MO(x, y), 0.85 - az), 0.13, 0.12); return hunde(d, max(abs(hypot(x / 1.7, z) - 0.3) - 0.02, y + h - 0.2), 0.03, 0.008); }; };
/** Base +2 de Glock: bloque alto, con el frente saliente y el fondo inclinado. */
const masDos = (Z, HU, k = 0) => { const P = profile([[-HU - 0.12, 0.2, 0.05], ...(k ? [[0.1 / k, 0.2, 0.3], [HU + 0.12, k * HU + 0.16, 0.05]] : [[HU + 0.1, 0.2, 0.05], [HU + 0.14, 0.64, 0.05]]), [HU + 0.34, 0.1, 0.3], [HU + 0.3, -1.45, 0.4], [HU - 0.2, -1.85, 0.5], [-HU + 0.1, -1.85, 0.2], [-HU - 0.16, -1.7, 0.12], [-HU - 0.18, -0.86, 0.08]], 0.03, 0.5); return (x, y, z) => { const az = abs(z); let d = smax(extrude(P(x, y), z, Z + 0.2, 0.16), (x + az * 0.9 - 2.95) * 0.74, 0.12); d = smax(d, -max(rect(x, z, -HU - 0.03, HU + 0.03, -Z - 0.03, Z + 0.03, 0.2), k * x + 0.02 - y), 0.015); d = smax(d, -max(rect(x, z, -HU + 0.2, HU - 0.35, -Z + 0.2, Z - 0.2, 0.2), -1.0 - y), 0.03); d = hunde(d, max(abs(y - k * x + 0.12) - 0.02, 0), 0.03, 0.01); d = hunde(d, max(abs(z) - 0.3, 1.5 - x, abs(y + 0.55) - 0.42), 0.06, 0.03); return hunde(d, max(hypot(x - 0.7, y + 0.62) - 0.05, 0.9 - az), 0.03, 0.01); }; };
/** Base de la Luger: tapón bajo con un botón redondo a cada lado; y su elevador, inclinado y con botón lateral. */
const baseL = (x, y, z) => { const r = hypot(x - 0.62, y + 0.72), az = abs(z); let d = extrude(rect(x, y, -1.7, 1.72, -0.95, 0, 0.2), z, 0.7, 0.08); d = smax(d, (-y - 0.95 - x * 0.35) * 0.94, 0.08); d = smin(d, extrude(r - 0.7, z, 1.5, 0.06), 0.03); d = hunde(d, max(abs(r - 0.5) - 0.02, 1.3 - az), 0.025, 0.008); return hunde(d, max(r - 0.1, 1.3 - az), 0.04, 0.01); };
const elevadorL = (c) => { const { nariz } = CARTUCHOS[c.cal], t = Math.tan(nariz), i = medio(c.cal, 9) - 0.04; return (x, y, z) => { let d = max(rect(x, y, -1.45, 1.4, -1.5, 1.2, 0.1), abs(z) - i, (y - 0.02 - x * t) * cos(nariz)); d = smax(d, -max(hypot(z, (y - x * t) * cos(nariz) - 0.38) - 0.47, -9), 0.01); const a = x - 0.44, b = y + 0.62, r = hypot(a, b); return min(d, max(r - 0.13, abs(z + 0.55) - 0.35), max(r - 0.36, abs(z + 0.86) - 0.08) + (r < 0.33 && z < -0.9 ? 0.02 * abs(sin(a * 26) * sin(b * 26)) : 0)); }; };
function base(c) {
  if (c.e === 'luger') return baseL;
  if (c.masDos) return masDos(exterior(c.cal), hu(c.cal), c.sesgo);
  if (c.labio) { // base de Glock con el frente saliente y achaflanado
    const Z = exterior(c.cal), HU = hu(c.cal), P = profile([[-HU - 0.2, -0.08, 0.05], [HU + 0.32, -0.08, 0.05], [HU + 0.36, -0.3, 0.1], [HU + 0.02, -0.86, 0.22], [-HU + 0.05, -0.86, 0.12], [-HU - 0.26, -0.62, 0.1]], 0.03, 0.5); return (x, Y, z) => { const az = abs(z), y = (Y - (c.sesgo ?? 0) * x) * 0.94; let d = min(smax(extrude(P(x, y), z, Z + 0.17, 0.1), (abs(x) + az * 0.9 - 2.95) * 0.74, 0.1), span(x, y, z, -HU + 0.02, HU - 0.02, -0.3, 0.12, -Z + 0.02, Z - 0.02, 0.1)); d = hunde(d, max(abs(y + 0.45) - 0.015, 0.7 - az), 0.02, 0.008); d = hunde(d, max(abs(rect(z, y, -Z + 0.1, Z - 0.1, -0.7, -0.24, 0.05)) - 0.02, x + HU - 0.2), 0.03, 0.01); return smax(d, -max(hypot(x, z) - 0.2, y + 0.8), 0.01); }; }
  if (c.tope) return topeK(exterior(c.cal), hu(c.cal), c.tope);
  if (c.e === 'pv') return basePV(exterior(c.cal), hu(c.cal));
  const Z = exterior(c.cal), HU = hu(c.cal), k = c.e === 'pmag'; if (c.e === 'fn') return zapata(Z); if (c.e === 'm82') return suela(Z, HU, c.sesgo); return (x, Y, z) => { // ejes propios: y = 0 es el final del cuerpo
    const az = abs(z), y = c.sesgo ? (Y - c.sesgo * x) * 0.94 : Y; let d = extrude(rect(x, y, -HU - 0.22, HU + 0.3, -1.05, 0.28, 0.16), z, Z + 0.2, 0.12); d = smax(d, (x + az * 0.9 - 2.85) * 0.74, 0.08); d = smax(d, (y * -1 + x * 0.12 - 0.98), 0.06);
    d = smax(d, -max(rect(x, z, -HU - 0.03, HU + 0.03, -Z - 0.03, Z + 0.03, 0.2), 0.0 - y), 0.02); d = hunde(d, max(abs(y + 0.18) - 0.03, 0), 0.04); if (k) for (const q of [-0.45, -0.65, -0.85]) d = hunde(d, max(abs(y - q) - 0.045, abs(x) - 1.4), 0.05);
    return hunde(d, max(hypot(x, z) - 0.4, y + 0.6), 0.1); };
}
const elevador = (c) => (x, y, z) => { const h = hu(c.cal) - 0.33, q = kk(c), i = medio(c.cal, 9) - 0.05, az = abs(z); let d = extrude(rect(x, y, -h, h - 0.07, -1.25 * q, -0.02, 0.12), z, i, 0.08); d = smax(d, y + 0.02 + (z + 0.3) * 0.32, 0.05); d = smax(d, -max(abs(x) - h + 0.52, az - i + 0.22, -0.95 * q - y + (-0.2)), 0.04); return smin(d, max(abs(x + 0.9) - 0.4, abs(y + 0.35) - 0.35, az - i + 0.02), 0.05); };
const placa = (c) => (x, y, z) => { const i = medio(c.cal, 9) - 0.03, h = hu(c.cal) - 0.25; let d = max(rect(x, z, -h, h - 0.04, -i, i, 0.12), abs(y) - 0.09); d = smin(d, max(rect(x, z, -h + 0.4, h - 0.4, -0.5, 0.5, 0.2), abs(y - 0.14) - 0.12), 0.05); return smin(d, max(hypot(x, z) - 0.36, abs(y + 0.18) - 0.2), 0.05); };
// ---- Tambores ----
const an = (r, a, g) => abs(r - a) - g, RT = TAMBOR.r;
function tambor({ zs, cuello, sesgo = 0 }) {
  return (x, y, z) => { // centrado en el tambor; el frente mira a +x
    let d = 99, h = 99; const ax = abs(x);
    for (const c of zs) { const q = z - c, r = hypot(y, q), a = atan2(y, q); let t = smax(r - RT + (ax < 1.5 ? max(0, 0.05 * cos(a * 52)) : 0), ax - 2.1, 0.16); t = smax(t, -max(an(r, 3.9, 0.5), 1.98 - x), 0.05); const k = PI / 4, b = abs(((a % k) + k) % k - k / 2) * r; t = smin(t, max(b - 0.14, an(r, 3.7, 0.8), abs(x - 2.02) - 0.13), 0.05); t = smin(t, max(r - 1.05, abs(x - 2.15) - 0.2), 0.08); t = smax(t, -max(r - 0.45, 2.2 - x), 0.03); d = min(d, t); h = min(h, max(r - TAMBOR.dentro, x - 1.88, -2.3 - x)); }
    if (zs.length > 1) d = smin(d, extrude(rect(z, y, -zs[1], zs[1], -4.2, 4.0, 0.3), x, 1.9, 0.1), 0.12);
    const boca = cuello ? smax(extrude(rect(z, y, -1.75, 1.75, 2, cuello + 1.2, 0.25), x, 2.15, 0.12), (y - sesgo * x - cuello) * 0.93, 0.05) : extrude(rect(z, y, -1.75, 1.75, 2, 7.2, 0.25), x, 2.15, 0.12); d = smin(d, boca, 0.15); d = max(d, -h); return max(d, -max(rect(x, z, -1.95, 1.95, -1.22, 1.22, 0.15), 3.2 - y)); };
}
const tapa = (zs) => (x, y, z) => { let d = 99; for (const c of zs) { const q = z - c, r = hypot(y, q), a = atan2(y, q); let t = smax(r - RT + 0.06, abs(x + 2.24) - 0.17, 0.06); for (const g of [2, 2.9, 3.8]) t = smax(t, -max(an(r, g, 0.08), x + 2.33), 0.02); const k = PI / 3, w = ((a % k) + k) % k - k / 2, tx = r * cos(w) - 4.45, ty = r * sin(w), e = hypot(tx, ty); t = smin(t, max(e - 0.27, abs(x + 2.42) - 0.08), 0.02); t = smax(t, -max(abs(ty) - 0.05, e - 0.22, x + 2.45), 0.01); t = smin(t, max(r - 1.15, abs(x + 2.5) - 0.2), 0.06); t = smin(t, max(abs(q) - 0.2, abs(y) - 0.9, abs(x + 2.78) - 0.2), 0.05); d = min(d, t); } return d; };

/** Dorso de los cargadores Glock: número junto a cada testigo, calibre arriba y logotipo abajo. */
const dorsoGlock = (c) => [...Array.from({ length: c.testigos - 3 }, (_, i) => i + 4).map((n) => rot(String(n), n % 2 ? 0.7 : -0.7, -(0.76 + (n - 1) * 0.503), n > 9 ? 0.27 : 0.14, 0.2, 1, 'grabado', { cara: 'atras' })), rot('9mm', 0, -1.52, 0.6, 0.24, 1, 'grabado', { cara: 'atras' }), ...(c.logo ? [rot('', 0, -(c.L - 1.08), 0.62, 0.51, 1, 'grabado', { cara: 'atras', svg: c.logo, vb: [0, 0, 104, 86] })] : [])];
/** Dorso de los cargadores de la Kimber: cada cinco cartuchos, su número bajo el testigo. */
const dorsoLiso = (c) => Array.from({ length: Math.floor(c.cap / 5) }, (_, i) => (i + 1) * 5).map((n) => rot(String(n), 0, -(1.12 + (n - 1) * 0.495), n > 9 ? 0.34 : 0.17, 0.26, 1, 'tinta_oscura', { cara: 'atras', peso: 700 }));
/** Genera las piezas de una lista de cargadores; las repetidas se comparten. */
export function modelosDe(lista) {
  const out = new Map(), pon = (id, f) => { if (!out.has(id)) out.set(id, { id, mag: true, ...f() }); };
  for (const c of lista.map(deTubo)) {
    const H = hu(c.cal), dH = H - 1.85, Q = kk(c), LM = c.matLabios ?? 'acero_negro', Z = exterior(c.cal) + 0.15 + (c.e === 'm82' ? 0.15 : 0), p = [0, 4, 8, 12, 16, c.L].filter((s) => s <= c.L).flatMap((s) => [-H - 0.15, H + 0.15].map((u) => doblar(c.R, s, u))), xs = p.map((q) => q.x), ys = p.map((q) => q.y), b = [min(...xs) - 0.2, max(...xs) + 0.3, min(...ys) - 0.2 - abs(c.sesgo ?? 0) * H, 0.3, -Z, Z];
    pon(c.cuerpo, () => ({ sdf: cuerpo(c), b, cell: c.e === 'pv' || c.e === 'glock' ? 0.03 : 0.05 * (Q > 1 ? 1.9 : 1), tris: (c.e === 'pv' ? 34000 : 22000) + c.L * 900, mat: c.mat, extra: [{ sdf: labios(c), b: [-2.1 - dH, 2.2 + dH, -2.8 * Q, 0.2, -Z, Z], cell: 0.035 * (Q > 1 ? 2 : 1), tris: 7000, mat: LM }],
      decals: [...(c.e === 'glock' && !c.zs ? dorsoGlock(c) : c.liso ? dorsoLiso(c) : []), ...[-1, 1].flatMap((s) => (c.marcas ?? []).map(([t, S, w, h]) => { const q = doblar(c.R, S, 0); return rot(t, q.x, q.y, w, h, s, 'pintura', { giro: q.a }); }))] }));
    pon(c.elevador, () => ({ sdf: c.e === 'luger' ? elevadorL(c) : elevador(c), b: c.e === 'luger' ? [-1.6, 1.6, -1.6, 1.1, -1, 0.7] : [-1.8 - dH, 1.8 + dH, -1.5 * Q, 0.5, -Z, Z], cell: 0.03 * Q, tris: 5000, mat: c.colorElevador, decals: c.sobre }));
    pon(c.placa, () => (c.zs ? { sdf: tapa(c.zs), b: [-3.1, -1.9, -5.3, 5.3, c.zs[0] - 5.3, c.zs.at(-1) + 5.3], cell: 0.05, tris: 20000, mat: c.matTambor ?? 'polimero_negro' } : { sdf: placa(c), b: [-1.8 - dH, 1.8 + dH, -0.5, 0.4, -Z, Z], cell: 0.03 * Q, tris: 3000, mat: 'polimero_negro' }));
    pon(c.base, () => (c.zs ? { sdf: tambor(c), b: [-2.4, 2.5, -5.3, 7.4, c.zs[0] - 5.3, c.zs.at(-1) + 5.3], cell: 0.065, tris: 46000, mat: c.matTambor ?? 'polimero_negro' } : { sdf: base(c), b: c.e === 'luger' ? [-1.9, 1.9, -1.6, 0.2, -1.6, 1.6] : c.tope ? [-2.4, 2.5, -c.tope - 0.3, 0.6, -Z - 0.25, Z + 0.25] : c.masDos ? [-2.4, 2.6, -2.4, 1, -Z - 0.2, Z + 0.2] : c.labio ? [-2.5, 2.6, -2, 1.1, -Z - 0.2, Z + 0.2] : c.e === 'fn' ? [-2.9, 3.4, -1.95, 1, -1.6, 1.6] : c.e === 'm82' ? [-8.2, 8.2, -1.8, 1.9, -Z - 0.2, Z + 0.2] : [-2.3, 2.5, c.sesgo ? -2.2 : -1.3, c.sesgo ? 1.3 : 0.5, -Z - 0.2, Z + 0.2], cell: Q > 1 ? 0.065 : 0.032, tris: c.e === 'pv' ? 14000 : 9000, mat: c.matBase ?? 'polimero_negro', decals: c.debajo }));
  }
  return [...out.values()];
}
