// Bloques de modelado compartidos por las armas del catálogo. Unidades: centímetros; x hacia la boca, y hacia arriba, z hacia la derecha.
import { box, span, cylX, extrude, profile, smin, smax, clamp } from './sdf.mjs';
export { box, span, cylX, extrude, profile, smin, smax, clamp };
export const { abs, max, min, hypot, sin, cos, atan2, PI } = Math;
export const pz = (p, r = 0.06, c = 0.04) => profile(p.map(([x, y, q = r]) => [x, y, q]), c, 0.5);
/** Disco con eje Z. */
export const discoZ = (x, y, z, cx, cy, r, z0, z1, e = 0) => extrude(hypot(x - cx, y - cy) - r, z - (z0 + z1) / 2, (z1 - z0) / 2, e);
export const discoY = (x, y, z, cx, cz, r, y0, y1, e = 0) => extrude(hypot(x - cx, z - cz) - r, y - (y0 + y1) / 2, (y1 - y0) / 2, e);
/** Distancia 2D a una cápsula entre dos puntos, con radios distintos en cada extremo. */
export const capsula = (x, y, ax, ay, bx, by, r0, r1 = r0) => { const ex = bx - ax, ey = by - ay, t = clamp(((x - ax) * ex + (y - ay) * ey) / (ex * ex + ey * ey), 0, 1); return hypot(x - ax - ex * t, y - ay - ey * t) - r0 - (r1 - r0) * t; };
/** Ranura 2D de extremos redondos entre x0 y x1. */
export const ranura = (x, y, x0, x1, cy, r) => capsula(x, y, x0 + r, cy, x1 - r, cy, r);
export const rect = (x, y, x0, x1, y0, y1, r = 0.05) => { const a = abs(x - (x0 + x1) / 2) - (x1 - x0) / 2 + r, b = abs(y - (y0 + y1) / 2) - (y1 - y0) / 2 + r; return hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r; };
/** Hunde la zona 2D `p` una profundidad `h` bajo la superficie `d`. */
export const hunde = (d, p, h, k = 0.025) => smax(d, -max(p, -(d + h)), k);
/** Levanta la zona 2D `p` una altura `h`. */
export const alza = (d, p, h, k = 0.03) => smin(d, smax(p, d - h, 0.03), k);
/** Carril tipo Picatinny a lo largo de X. `yy`: altura sobre la base; `zz`: lateral. */
export function carril(x, yy, zz, x0, x1, d0, d1, paso = 1) {
  const az = abs(zz); let d = max(az - 1.06, yy - 0.9, (az + yy - 1.72) * 0.707, (az - yy - 0.5) * 0.707); d = min(d, max(az - 0.78, abs(yy - 0.15) - 0.45));
  d = max(d, x0 - x, x - x1); const m = (x - d0) - paso * Math.round((x - d0) / paso); return x > d0 - 0.3 && x < d1 + 0.3 ? smax(d, -max(abs(m) - 0.265, 0.5 - yy, d0 - 0.3 - x, x - d1 - 0.3), 0.03) : d;
}
/** Tornillo de cabeza cilíndrica con hueco hexagonal, eje Z, visto por fuera. */
export function tornillo(x, y, z, cx, cy, r, z1, h = 0.3) { const a = x - cx, b = y - cy, R = hypot(a, b); let d = extrude(R - r, z - z1 + h / 2, h / 2, 0.03); const hx = max(abs(a), abs(a) * 0.5 + abs(b) * 0.866) - r * 0.5; return smax(d, -max(hx, z1 - 0.14 - z), 0.01); }
/** Hélice de sección redonda a lo largo de X (aproximada). */
export function resorteX(x, y, z, x0, x1, r, g, paso) { const R = hypot(y, z), a = atan2(z, y) / (2 * PI), m = x / paso - a, dx = (m - Math.round(m)) * paso; return max(hypot(R - r, dx) - g, x0 - x, x - x1) * 0.9; }
/** Lista única de rótulos: el generador los dibuja, los empaqueta y los proyecta. */
export const rot = (t, x, y, w, h, s = 1, m = 'pintura', o = {}) => ({ t, x, y, w, h, s, m, ...o });
