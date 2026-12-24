// Accesorios de carril que comparten varias armas. Solo aspecto. Cada función recibe dónde va: `x0`, centro a lo largo; `yr`, cara del carril.
import { abs, max, min, hypot, atan2, cos, sin, smin, smax, extrude, rect, hunde, clamp, span, cylX, discoZ, capsula, pz } from './util.mjs';
/** Distancia a un segmento en el espacio, con el radio de cada extremo. */
const barra = (x, y, z, a, b, r0, r1) => { const e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], t = clamp(((x - a[0]) * e[0] + (y - a[1]) * e[1] + (z - a[2]) * e[2]) / (e[0] ** 2 + e[1] ** 2 + e[2] ** 2), 0, 1); return hypot(hypot(x - a[0] - e[0] * t, y - a[1] - e[1] * t), z - a[2] - e[2] * t) - r0 - (r1 - r0) * t; };
/** Mordaza que abraza un carril por debajo. */
const mordaza = (X, Y, z) => { let d = span(X, Y, z, -2.6, 2.6, -1.75, 0.32, -1.5, 1.5, 0.18); d = max(d, -max(abs(z) - 1.1, -Y - 0.02)); d = min(d, discoZ(X, Y, z, -1.2, -0.75, 0.5, 1.4, 2.0, 0.08)); return hunde(d, max(abs(X - 1.4) - 0.06, 0), 0.08, 0.02); };
/** Empuñadura vertical con bípode: cuerpo con anillos y dos patas abiertas que salen de dentro. */
export const bipode = (x0, yr) => (x, y, z) => {
  const X = x - x0, Y = y - yr, r = hypot(X, z), a = atan2(z, X); let d = mordaza(X, Y, z), g = extrude(r - 1.52, Y + 5.6, 4.1, 0.22);
  for (let i = 0; i < 9; i++) g = hunde(g, max(abs(Y + 3.1 + i * 0.62) - 0.13, 0), 0.12, 0.05); if (Y < -8.9) g = smax(g, r - 1.42 + 0.07 * max(0, cos(a * 12)), 0.04); d = smin(d, g, 0.3); d = smin(d, discoZ(X, Y, z, 1.45, -8.2, 0.34, -0.5, 0.5, 0.06), 0.05);
  for (const s of [-1, 1]) { const p = [0, -9.4, 0.5 * s], q = [0, -14.2, 3.0 * s], f = [0, -18.6, 5.3 * s]; d = smin(d, barra(X, Y, z, p, q, 0.62, 0.56), 0.05); d = min(d, barra(X, Y, z, q, f, 0.4, 0.4)); d = smin(d, barra(X, Y, z, [0, -18.2, 5.1 * s], [0, -19.3, 5.65 * s], 0.62, 0.72), 0.04); d = min(d, barra(X, Y, z, [0, -13.9, 2.85 * s], [0, -14.3, 3.05 * s], 0.72, 0.72)); }
  return d;
};
export const cajaBipode = (x0, yr) => [x0 - 2.9, x0 + 2.9, yr - 20.3, yr + 0.6, -6.8, 6.8];
const PC = pz([[-2.3, 0.3, 0.1], [2.6, 0.3, 0.1], [2.7, -1.7, 0.4], [1.9, -2.6, 0.8], [1.5, -8.6, 0.5], [-1.5, -8.9, 0.6], [-2.0, -7.4, 0.8], [-1.55, -2.6, 0.7], [-2.5, -1.7, 0.4]]);
/** Empuñadura corta de polímero, de costados planos y dorso estriado. */
export const corta = (x0, yr) => (x, y, z) => {
  const X = x - x0, Y = y - yr, az = abs(z); let d = extrude(PC(X, Y), z, 1.35, 0.4); d = max(d, -max(az - 1.1, -Y - 0.02)); d = hunde(d, max(rect(X, Y, -1.05, 1.0, -7.8, -3.3, 0.35), 0.9 - az), 0.07, 0.04);
  for (let i = 0; i < 9; i++) d = hunde(d, max(abs(Y + 3.2 + i * 0.58) - 0.1, 1.15 - abs(X)), 0.09, 0.04); return min(d, discoZ(X, Y, z, 0.6, -1.0, 0.42, -1.55, 1.55, 0.06));
};
export const cajaCorta = (x0, yr) => [x0 - 2.9, x0 + 3.1, yr - 9.2, yr + 0.6, -1.7, 1.7];
/** Lupa de tres aumentos sobre montura abatible. `xa`, extremo trasero; `yo`, eje óptico. */
export const lupa = (xa, yo, yr) => (x, y, z) => {
  const X = x - xa, Y = y - yo, r = hypot(Y, z), az = abs(z), a = atan2(z, Y); let d = cylX(X, Y, z, 0, 9.6, 0, 0, 1.75, 0.12);
  d = smin(d, cylX(X, Y, z, 0, 2.3, 0, 0, 2.05, 0.15), 0.08); d = smin(d, cylX(X, Y, z, 7.4, 9.6, 0, 0, 1.95, 0.12), 0.1); for (const c of [0.45, 0.8, 1.15, 1.5, 1.85]) d = hunde(d, max(abs(X - c) - 0.09, 0), 0.09, 0.04); if (X > 2.5 && X < 3.3) d = smax(d, r - 1.95 + 0.06 * max(0, cos(a * 18)), 0.03);
  d = smin(d, max(hypot(X - 5.3, z) - 0.6, abs(Y - 1.95) - 0.35), 0.05); d = smin(d, discoZ(X, y, z, 5.3, yo, 0.6, 1.6, 2.25, 0.06), 0.05); d = max(d, -(r - 1.5));
  let m = max(span(X, y, z, 6.2, 9.2, yr - 0.35, yo - 0.9, -1.45, 1.45, 0.14), -(r - 1.65)); m = max(m, -max(az - 1.09, y - yr)); m = smin(m, max(abs(r - 1.95) - 0.2, abs(X - 7.0) - 0.55), 0.06); m = min(m, discoZ(X, y, z, 7.7, yr + 0.45, 0.55, 1.4, 2.1, 0.08)); m = min(m, extrude(capsula(X, y, 7.7, yr + 0.45, 5.6, yr + 0.55, 0.26, 0.2), z - 1.95, 0.14, 0.05)); return min(d, m);
};
export const cajaLupa = (xa, yo, yr) => [xa - 0.3, xa + 9.9, yr - 0.5, yo + 2.6, -2.3, 2.5];
