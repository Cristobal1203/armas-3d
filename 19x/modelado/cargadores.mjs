// Volúmenes visuales de los cargadores, en sus propios ejes (u, v, z). Piezas decorativas, sin tolerancias reales.
import { span, box, extrude, profile, smin, smax } from '../../tools/sdf.mjs';
import { base } from './arma.mjs';
import { INCL } from '../datos/cargadores.js';
const C = Math.cos(INCL), S = Math.sin(INCL), LINEAS = 0.024;
const yArma = (u, v) => -u * S + v * C, xArma = (u, v) => u * C + v * S;
const perfil = (L) => profile([[6, -0.3, 0.1], [4.15, -0.1, 0.2], [2.7, -0.72, 0.1], [2.7, -10.27 - L], [6, -9.42 - L]], 0.03, 0.6);
const caja2 = (a, b, ha, hb, r) => { const x = Math.abs(a) - ha + r, y = Math.abs(b) - hb + r; return Math.hypot(Math.max(x, 0), Math.max(y, 0)) + Math.min(Math.max(x, y), 0) - r; };
const hombro = (u, v, z, w) => (Math.abs(z) + 0.17 * (v + 2 + (u - 4.3) * 0.22) - w) * 0.986;
const hueco = (u, v, z) => Math.max(caja2(u - 4.35, z, 1.42, 0.8, 0.22), hombro(u, v, z, 0.8));
/** Filas de testigos: alturas en la cara trasera. */
export const filas = (cap) => { const f = [-3, -4.03, -4.9, -5.62, -6.32, -7.02, -7.72]; while (3 + f.length * 2 < cap) f.push(f.at(-1) - 0.7); return f; };
const testigos = (F, cap, v, z, r) => { let d = 9; for (let i = 0; i < F.length; i++) for (const s of [-1, 1]) if (4 + i * 2 + (s < 0 ? 1 : 0) <= cap) d = Math.min(d, Math.hypot(v - F[i], z - s * 0.42) - r); return d; };
const labios = (P, u, v, z) => Math.max(hueco(u, v, z), P(u, v) - 0.05, -(P(u, v) + 0.07), -1.6 - v, 0.36 - Math.abs(z), u - 5);

function cuerpo(L, cap, claro) {
  const P = perfil(L), F = filas(cap);
  return (u, v, z) => {
    const az = Math.abs(z); let d = extrude(P(u, v), z, 1.06, 0.09);
    d = smax(d, hombro(u, v, z, 1.06), 0.04);
    d = smax(d, (az - (u - 2.7) * 0.5 - 0.88) * 0.894, 0.03);                                             // chaflanes del nervio trasero
    const lat = 1.03 - az;
    d = smax(d, -Math.max(Math.abs(u - 3.2) - LINEAS, lat, v + 1.9), 0.01);                               // línea del nervio
    d = smax(d, -Math.max(Math.abs(v + 1.9) - LINEAS, lat, u - 3.2), 0.01);
    d = smax(d, -span(u, v, az, 5.28, 6.5, -4.2, -3.42, 0.86, 1.6, 0.04), 0.03);                          // muesca del retén
    for (const w of [-3.9, -6.1 - L * 0.4, -8.1 - L]) d = smax(d, -Math.max(Math.abs(Math.hypot(u - 4.8, v - w) - 0.12) - 0.02, lat, 4.84 - u), 0.008); // marcas de molde
    const panel = caja2(z, v + 5.1 + L / 2, 0.78, 4.35 + L / 2, 0.22);
    d = smax(d, -Math.max(Math.abs(panel) - LINEAS, u - 2.735, v > -1.2 ? 1 : -1), 0.01);                 // marco grabado de la cara trasera
    if (!claro && u < 3.3) d = smax(d, -Math.max(testigos(F, cap, v, z, 0.135), u - 3), 0.02);
    d = Math.max(d, -Math.max(hueco(u, v, z), -99));
    d = smax(d, -span(u, v, z, 2, 3.2, -1.15, 1, -0.5, 0.5, 0.12), 0.03);                                 // escote trasero en U
    if (claro) { d = Math.min(d, labios(P, u, v, z) - 0.02); for (let i = 0; i < 3; i++) d = smin(d, Math.max(Math.abs(az - 1.05) - 0.03, Math.abs(u - 4 - i * 0.7) - 0.05, v + 3.2, -8.6 - L - v), 0.05); }
    return d;
  };
}
/** Tubo metálico que asoma por los labios y los testigos. */
function forro(L, cap) {
  const P = perfil(L), F = filas(cap);
  return (u, v, z) => {
    const h = hueco(u, v, z) + 0.004; let d = Math.max(h, -(h + 0.07), P(u, v) - 0.05, -10.45 - L - yArma(u, v + 0) + 0.0);
    if (u < 3.2) { d = Math.max(d, -testigos(F, cap, v, z, 0.078)); d = smax(d, -span(u, v, z, 2, 3.25, -1.02, 1, -0.4, 0.4, 0.1), 0.02); }
    return Math.min(d, labios(P, u, v, z) + 0.004);
  };
}
const PE = profile([[3, -1, 0.08], [3.7, -0.5, 0.15], [4.6, -0.12, 0.2], [5.2, 0.08, 0.06], [5.3, -0.12, 0.05], [5.68, -0.08, 0.06], [5.68, -1.3, 0.1], [5.4, -1.5, 0.05], [3.2, -1.5, 0.05], [3, -1.3, 0.1]], 0.02, 0.6);
function elevador(u, v, z) {
  const az = Math.abs(z); let d = extrude(PE(u, v), z, 0.74, 0.05); d = smax(d, hombro(u, v, z, 0.745), 0.04);
  d = smax(d, -Math.max(0.1 - az, az - 0.17, -(PE(u, v) + 0.06), u - 5.1), 0.02);                        // dos canales superiores
  d = smax(d, -Math.max(Math.abs(v + 1.0) - 0.05, 0.69 - az, Math.abs(u - 4.4) - 0.9), 0.02);
  return smin(d, span(u, v, z, 4, 4.7, -1.95, -1.4, -0.24, 0.24, 0.06), 0.05);
}
function placa(u, v, z) {
  const x = xArma(u, v), y = yArma(u, v), h = hueco(u, v, z) + 0.05; let d = smax(h, Math.abs(y + 10.42) - 0.07, 0.03);
  d = Math.min(d, Math.max(h, -(h + 0.09), Math.abs(y + 10.3) - 0.14));                                   // borde levantado
  return smin(d, Math.max(Math.hypot(x - 1.2, z) - 0.24, Math.abs(y + 10.5) - 0.22), 0.04);
}
function baseStd(u, v, z) {
  const x = xArma(u, v), y = yArma(u, v); let d = base(x, y, z);
  d = smax(d, -Math.max(Math.abs(Math.abs(z) - 1.0) - 0.03, x + 0.32), 0.01);                            // ranuras de los raíles
  return smax(d, -Math.max(caja2(u - 4.35, z, 1.68, 1.08, 0.1), -10.62 - y), 0.02);
}
const PB = profile([[6.32, -9.2, 0.06], [6.42, -10.6, 0.8], [6.56, -11.65, 0.25], [6.3, -12, 0.2], [2.5, -12, 0.22], [2.42, -10.2, 0.08]], 0.02, 0.6);
function baseExt(u, v, z) {
  const az = Math.abs(z), y = yArma(u, v); let d = extrude(PB(u, v), z, 1.36, 0.1);
  d = smax(d, (az + (u - 6.1) * 0.8 - 1.1) * 0.78, 0.06);                                                 // esquinas delanteras en chaflán
  d = smax(d, -span(u, v, az, 6.1, 7, -11.5, -10.95, 0.2, 0.5, 0.06), 0.03);                             // dos ranuras frontales
  d = smax(d, -Math.max(Math.abs(y + 10.95) - 0.025, 1.32 - az), 0.01);
  return smax(d, -Math.max(caja2(u - 4.35, z, 1.68, 1.08, 0.1), -10.62 - y), 0.02);
}
// ---- Tambores: caja abierta por detrás, tapa y puente ----
const R = 4.45, VC = -15.4, anillo = (r, r0, g) => Math.abs(r - r0) - g;
function tambor(centros) {
  const doble = centros.length > 1;
  return (u, v, z) => {
    const w = v - VC; let d = 99, dentro = 99, frente = 99;
    for (const c of centros) {
      const y = z - c, r = Math.hypot(w, y), a = Math.atan2(w, y), diente = 0.045 * Math.cos(a * 48);
      let q = smax(r - R + (Math.abs(u - 4.2) < 1.5 ? Math.max(0, diente) : 0), Math.abs(u - 4.2) - 2.15, 0.14);
      q = smax(q, -Math.max(anillo(r, 3.55, 0.42), 6.2 - u), 0.04);                                       // canal ancho del frente
      const k = Math.PI / 4, b = Math.abs(((a % k) + k) % k - k / 2) * r; q = smin(q, Math.max(b - 0.13, anillo(r, 3.4, 0.7), Math.abs(u - 6.22) - 0.13), 0.05); // nervios
      q = smin(q, Math.max(r - 0.95, Math.abs(u - 6.35) - 0.2), 0.08); q = smax(q, -Math.max(r - 0.42, 6.42 - u), 0.03); q = smax(q, -Math.max(anillo(r, 2.1, 0.05), 6.27 - u), 0.02);
      d = Math.min(d, q); dentro = Math.min(dentro, Math.max(r - 4.2, u - 6.0, 1.9 - u));
    }
    const cuello = doble ? smax(extrude(caja2(z, v + 14.3, 2.6, 5.5, 0.3), u - 4.3, 2.05, 0.12), yArma(u, v) + 10.5, 0.06) : smax(extrude(caja2(z, v + 11.2, 1.5, 2.8, 0.2), u - 4.35, 2.05, 0.12), yArma(u, v) + 10.5, 0.06); d = smin(d, cuello, 0.12);
    if (doble) { d = smin(d, extrude(caja2(z, v + 18.95, 6.2, 0.9, 0.2), u - 4.2, 1.8, 0.1), 0.1); for (const s of [-0.8, 0, 0.8]) d = smax(d, -Math.max(Math.abs(z - s) - 0.13, Math.abs(v + 15.6) - 2.2, 6.02 - u), 0.03); }
    d = Math.max(d, -dentro); d = Math.max(d, -Math.max(caja2(u - 4.35, z, 1.72, 1.1, 0.08), -13.2 - v));    // alojamiento de la torre
    return d;
  };
}
const tapa = (centros) => (u, v, z) => {
  let d = 99; for (const c of centros) {
    const w = v - VC, y = z - c, r = Math.hypot(w, y), a = Math.atan2(w, y); let q = smax(r - 4.38, Math.abs(u - 1.86) - 0.17, 0.06);
    for (const g of [1.7, 2.5, 3.3]) q = smax(q, -Math.max(anillo(r, g, 0.07), u - 1.76), 0.02);          // anillos concéntricos
    const k = Math.PI / 3, t = ((a % k) + k) % k - k / 2, tx = r * Math.cos(t) - 3.88, ty = r * Math.sin(t), s = Math.hypot(tx, ty); q = smin(q, Math.max(s - 0.24, Math.abs(u - 1.69) - 0.08), 0.02); q = smax(q, -Math.max(Math.abs(ty) - 0.045, s - 0.2, u - 1.66), 0.01); // seis tornillos
    q = smin(q, Math.max(r - 1.0, Math.abs(u - 1.6) - 0.2), 0.06); q = smin(q, Math.max(Math.abs(y) - 0.17, Math.abs(w) - 0.78, Math.abs(u - 1.32) - 0.2), 0.05); // eje con llave
    d = Math.min(d, q);
  } return d;
};
const caja = (L) => [2.55, 6.15, -10.45 - L, 0.05, -1.2, 1.2];
export const MODELOS = [
  ...[['cuerpo_17', 0, 17], ['cuerpo_24', 3.3, 24], ['cuerpo_33', 7.6, 33]].map(([id, L, cap]) => ({ id, sdf: cuerpo(L, cap), b: caja(L), cell: 0.034, tris: 26000 + L * 1800, mat: 'polimero_coyote', cap, L, extra: [{ sdf: forro(L, cap), b: caja(L), cell: 0.026, tris: 22000 + L * 1500, mat: 'acero_claro' }] })),
  { id: 'cuerpo_33t', sdf: cuerpo(7.6, 33, true), b: caja(7.6), cell: 0.036, tris: 26000, mat: 'transparente' },
  { id: 'cuerpo_tambor', sdf: cuerpo(1.6, 17, true), b: caja(1.6), cell: 0.034, tris: 22000, mat: 'polimero_negro' },
  { id: 'tambor_50', sdf: tambor([0]), b: [1.9, 6.7, -20, -8.8, -4.6, 4.6], cell: 0.05, tris: 40000, mat: 'polimero_negro', L: 8 },
  { id: 'tambor_100', sdf: tambor([-6.2, 6.2]), b: [1.9, 6.7, -20, -8.8, -10.8, 10.8], cell: 0.058, tris: 60000, mat: 'polimero_negro', L: 9 },
  { id: 'tapa_50', sdf: tapa([0]), b: [1, 2.15, -19.9, -10.9, -4.5, 4.5], cell: 0.04, tris: 16000, mat: 'polimero_negro' },
  { id: 'tapa_100', sdf: tapa([-6.2, 6.2]), b: [1, 2.15, -19.9, -10.9, -10.7, 10.7], cell: 0.045, tris: 28000, mat: 'polimero_negro' },
  { id: 'elevador', sdf: elevador, b: [2.9, 5.8, -2.05, 0.2, -0.85, 0.85], cell: 0.02, tris: 7000, mat: 'naranja' },
  { id: 'placa', sdf: placa, b: [2.85, 5.85, -10.7, -8.9, -0.9, 0.9], cell: 0.024, tris: 4000, mat: 'polimero_negro' },
  { id: 'base_std', sdf: baseStd, b: [2, 6.75, -11.2, -9.05, -1.6, 1.6], cell: 0.026, tris: 12000, mat: 'polimero_coyote' },
  { id: 'base_ext', sdf: baseExt, b: [2.3, 6.7, -12.15, -9.05, -1.5, 1.5], cell: 0.026, tris: 14000, mat: 'polimero_coyote' },
];
