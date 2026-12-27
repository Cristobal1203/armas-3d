// Aspecto exterior de la Springfield Armory Kuna. Volúmenes visuales: el interior es macizo y simplificado, sin mecanismo.
import { abs, max, min, hypot, atan2, sin, cos, box, span, cylX, extrude, smin, smax, pz, discoZ, discoY, capsula, ranura, rect, hunde, alza, carril, tornillo, resorteX, rot } from '../../tools/util.mjs';
import { modelosDe } from '../../tools/cargador-curvo.mjs';
import { CARGADORES } from '../datos/arma.js';
/** Nombre en letra ancha de contorno, como en el cajón real. */
const KU = { svg: '<text x="4" y="84" font-family="Arial" font-weight="800" font-size="104" letter-spacing="14" fill="none" stroke="#fff" stroke-width="5">KUNA</text>', vb: [0, 0, 400, 100] };

// ---- Cajón superior ----
const PC = pz([[1.1, -1.85], [5, -1.85], [5.7, -0.92], [12.4, -0.92], [13.2, -1.85], [24.4, -1.85], [24.7, -1.72], [33.75, -1.72], [34.1, -1.1], [34.1, 1.0], [32.2, 4.0], [1.35, 4.0], [1.1, 3.6]], 0.05);
const ALTO = pz([[2.9, 3.35, 0.05], [3.8, 2.5, 0.12], [17.6, 2.5, 0.12], [18.2, 1.85, 0.12], [31.25, 1.85, 0.3], [31.75, 2.3, 0.2], [31.2, 3.35, 0.1]]);
const PUERTO = pz([[15.55, -0.32, 0.12], [20.75, -0.32, 0.12], [20.75, 1.5, 0.12], [15.55, 1.5, 0.12]]);
const mlok = (x, y) => min(ranura(x, y, 26, 29.4, -0.14, 0.37), ranura(x, y, 30.1, 33.4, -0.14, 0.37));
function cajon(x, y, z) {
  const az = abs(z); let d = extrude(PC(x, y), z, 2.0, 0.07);
  d = smax(d, (az * 0.87 + (y - 2.55) * 0.49 - 1.74), 0.05); if (x > 23) d = smax(d, (az - y - 3.12) * 0.707, 0.05);
  d = hunde(d, max(ALTO(x, y), 0.9 - az), 0.1); d = hunde(d, max(abs(y - 1.6) - 0.045, x - 15.1, 1.2 - x), 0.09); d = hunde(d, max(abs(y - 0.3) - 0.035, x - 15.1, 5.4 - x), 0.06);
  d = hunde(d, max(abs(y - 3.72) - 0.04, x - 31.5), 0.07); d = hunde(d, max(abs(y + 1.2) - 0.03, x - 33.2, 24.4 - x), 0.06);
  if (z > 0) { d = hunde(d, rect(x, y, 14.95, 21.25, -0.75, 1.72, 0.15), 0.07); d = smax(d, -max(PUERTO(x, y), 0.6 - z), 0.03); d = hunde(d, max(capsula(x, y, 18.2, -1.85, 19.1, -0.75, 0.11), 1 - z), 0.12); }
  else d = hunde(d, rect(x, y, 11.6, 21.0, -0.72, 0.1, 0.1), 0.05);
  d = smax(d, -max(ranura(x, y, 18.3, 28.95, 2.78, 0.35), 0.4 - az), 0.03); d = hunde(d, ranura(x, y, 17.95, 29.3, 2.78, 0.5), 0.05);
  d = smax(d, -max(mlok(x, y), 1 - az), 0.05); d = hunde(d, mlok(x, y) - 0.12, 0.05); d = smax(d, -max(min(ranura(x, z, 26, 29.4, 0, 0.37), ranura(x, z, 30.1, 33.4, 0, 0.37)), y + 1), 0.05);
  d = smax(d, -span(x, y, z, 1.9, 33.2, -1.35, 2.3, -1.5, 1.5, 0.2), 0.02); d = smax(d, -span(x, y, z, 15, 29.6, 2, 3.25, -1.0, 1.0, 0.1), 0.02); d = smax(d, -span(x, y, z, 5.2, 23.4, -4, -1, -1.35, 1.35, 0.1), 0.02);
  d = smax(d, -max(hypot(y, z) - 0.95, 32 - x), 0.04); d = smax(d, -max(rect(z, y, -1.25, 1.25, -1.3, 2.6, 0.4), 33.45 - x), 0.04); for (const s of [-1, 1]) d = smax(d, -max(hypot(y - 1.75, z - s * 0.75) - 0.28, 32 - x), 0.03);
  d = smax(d, -max(hypot(x - 2.45, y - 3.03) - 0.46, 1.1 - az), 0.03); d = smax(d, -max(hypot(x - 2.15, y + 1.15) - 0.33, 1.6 - az), 0.02); for (const [a, b] of [[22.6, 1.0], [24.2, -0.6]]) d = min(max(d, -max(hypot(x - a, y - b) - 0.22, 1.85 - az)), tornillo(x, y, az, a, b, 0.19, 1.97, 0.2));
  return min(d, carril(x, y - 3.92, z, 2.1, 31.2, 5.35, 28.35));
}
// ---- Armazón inferior ----
const PA = pz([[1.2, -1.93, 0.03], [5.05, -1.93, 0.05], [5.75, -1.0, 0.05], [12.35, -1.0, 0.05], [13.15, -1.93, 0.05], [24.1, -1.93, 0.1], [24.65, -2.35, 0.3], [24.3, -3.25, 0.4], [22.75, -3.6, 0.3], [22.35, -4.6, 0.4], [22.15, -5.9, 0.15], [22.6, -6.35, 0.1], [22.45, -6.85, 0.12], [14.15, -8.05, 0.2], [8.6, -7.95, 0.5], [7.75, -7.0, 0.5], [7.95, -4.0, 0.3], [2.3, -3.25, 0.3], [1.2, -2.75, 0.2]]);
const HG = pz([[8.75, -4.15, 0.35], [13.35, -4.15, 0.12], [13.35, -7.3, 0.35], [9.2, -7.3, 0.7]]), PUNTEADO = pz([[19.15, -3.05, 0.1], [22.3, -3.75, 0.1], [21.85, -6.1, 0.1], [17.15, -6.6, 0.1], [17.15, -5.1, 0.15]]);
const CONTORNO = pz([[1.5, -2.05], [5.15, -2.05], [5.85, -1.12], [12.25, -1.12], [13.0, -2.05], [13.1, -2.5], [12.4, -3.3], [6.2, -3.3], [4.6, -2.65], [1.5, -2.6]]);
export const rugosoArmazon = (x, y, z) => max(PUNTEADO(x, y) + 0.06, 1.3 - abs(z));
function armazon(x, y, z) {
  const az = abs(z), guarda = x < 13.7 && y < -3.9; let d = extrude(PA(x, y), z, 1.8, 0.14); d = smax(d, az - (x < 13.5 ? (y < -4 ? 0.95 : 1.8) : x < 16.2 ? 1.5 : 1.8), 0.12);
  d = smax(d, -max(HG(x, y), -9), 0.08); if (!guarda) { d = alza(d, max(CONTORNO(x, y), 1 - az), 0.09); d = hunde(d, max(PUNTEADO(x, y), 1.2 - az), 0.06); }
  d = smax(d, (az + (y + 6.0) * -0.25 - 1.95) * 0.97, 0.06); if (y < -5.9 && x > 13.6) d = alza(d, max(abs(y + 6.75 + (22.4 - x) * 0.145) - 0.33, 0), 0.09, 0.08);
  for (let i = 0; i < 5; i++) d = hunde(d, max(abs(y + 3.95 + i * 0.46) - 0.075, 21.4 - x), 0.13);
  d = smin(d, discoZ(x, y, z, 23.95, -2.62, 0.72, -1.55, 1.55, 0.1), 0.15); d = smax(d, -max(hypot(x - 23.95, y + 2.62) - 0.3, 0), 0.02);
  d = smax(d, -span(x, y, z, 5.6, 23.2, -3.6, 0, -1.33, 1.33, 0.12), 0.03); d = smax(d, -span(x, y, z, 16.95, 21.05, -9, -1, -1.27, 1.27, 0.12), 0.04); d = smax(d, -max(hypot(x - 8.15, y + 2.1) - 0.36, 1.2 - az), 0.02);
  for (const [a, b] of [[10.9, -3.62], [14.6, -2.55]]) d = smax(d, -max(hypot(x - a, y - b) - 0.17, 1.45 - az), 0.015);
  return hunde(d, max(rect(x, y, 13.75, 15.4, -5.75, -3.95, 0.12), 0.6 - az), 0.12);
}
const PG = pz([[2.3, -3.1, 0.5], [7.7, -3.75, 0.3], [8.1, -5.4, 0.8], [7.95, -7.5, 0.8], [6.75, -9.1, 1.2], [7.35, -10.6, 1.2], [6.75, -14.2, 0.4], [6.65, -15.05, 0.25], [1.55, -14.35, 0.3], [2.1, -11.2, 1.5], [3.6, -7.2, 1.5], [3.75, -5.2, 1.2]]);
export const rugosoGrip = (x, y) => max(y + 6.15, -14.0 - y);
function empunadura(x, y, z) {
  const az = abs(z), p = PG(x, y), t = max(0, -13.4 - y); let d = smax(p, az - 1.55 - t * 0.12, 0.75); d = hunde(d, max(abs(y + 6.1) - 0.05, 0), 0.05, 0.02); d = hunde(d, max(abs(y + 14.05 - (x - 4) * 0.13) - 0.05, 0), 0.06, 0.02);
  d = smax(d, -max(box(x, y, z, 4.1, -15, 0, 1.7, 1.2, 0.8, 0.3), 0), 0.05); return smax(d, -max(hypot(x - 6.6, y + 3.95) - 0.2, 1.3 - az), 0.02);
}
// ---- Cañón y boca ----
function canon(x, y, z) { let d = cylX(x, y, z, 20.5, 35.9, 0, 0, 0.66, 0.05); d = min(d, cylX(x, y, z, 20.5, 21.9, 0, 0, 1.02, 0.08)); d = smin(d, cylX(x, y, z, 20.8, 23.6, 0, 0, 0.88, 0.05), 0.1); d = min(d, cylX(x, y, z, 32.6, 34.2, 0, 0, 0.86, 0.06)); for (let i = 0; i < 9; i++) d = hunde(d, max(abs(x - 34.6 - i * 0.14) - 0.04, 0), 0.05, 0.01); return max(d, -max(hypot(y, z) - 0.45, 33 - x)); }
function freno(x, y, z) {
  const r = hypot(y, z), a = atan2(z, y); let d = cylX(x, y, z, 35.3, 39.75, 0, 0, 0.82, 0.07); for (const c of [35.72, 36.38]) d = smin(d, cylX(x, y, z, c - 0.2, c + 0.2, 0, 0, 0.95, 0.06), 0.04);
  d = smin(d, max(max(abs(y), abs(y) * 0.5 + abs(z) * 0.866) - 0.93, abs(x - 39.1) - 0.62), 0.05); d = max(d, -max(r - 0.47, 35 - x)); d = max(d, -max(r - 0.62, 39.55 - x));
  for (const s of [-1, 1]) d = smax(d, -max(rect(x, y, 38.6, 39.35, -0.42, 0.42, 0.15), s * z < 0 ? 1 : -1), 0.02); for (const t of [-0.5, 0.5]) d = smax(d, -max(rect(x, a - t, 36.95, 38.15, -0.17, 0.17, 0.05), 0.3 - r), 0.03); return smax(d, -max(rect(x, z, 38.6, 39.35, -0.3, 0.3, 0.12), -y), 0.02);
}
// ---- Interior simplificado ----
function cerrojo(x, y, z) {
  const az = abs(z); let d = span(x, y, z, 6.6, 20.55, -0.75, 1.62, -1.36, 1.36, 0.14); d = smax(d, -cylX(x, y, z, 14.2, 21, 0, 0, 1.06, 0), 0.03); d = hunde(d, max(rect(x, y, 15.7, 19.2, 0.75, 1.35, 0.08), 1 - z), 0.04);
  if (z > 0) { d = smin(d, span(x, y, z, 17.9, 20.75, 0.1, 0.66, 1.1, 1.46, 0.08), 0.02); d = smax(d, -max(hypot(x - 18.5, y - 0.38) - 0.12, 1.36 - z), 0.01); }
  for (let i = 0; i < 4; i++) d = hunde(d, max(abs(x - 7.6 - i * 0.6) - 0.1, 0.8 - az), 0.1); return d;
}
const muelle = (x, y, z) => { const Y = y - 2.02; return min(cylX(x, Y, z, 2.1, 14, 0, 0, 0.15, 0.04), resorteX(x, Y, z, 2.3, 13.7, 0.34, 0.07, 0.42), cylX(x, Y, z, 13.6, 14.1, 0, 0, 0.44, 0.05), cylX(x, Y, z, 2.0, 2.35, 0, 0, 0.44, 0.05)); };
function nucleo(x, y, z) { let d = span(x, y, z, 5.9, 13.6, -3.35, -1.3, -1.2, 1.2, 0.2); for (let i = 0; i < 3; i++) d = hunde(d, max(abs(x - 7.8 - i * 1.9) - 0.25, 0.8 - abs(z)), 0.12); return d; }
function tirador(x, y, z) { // corredera ligera dentro de la ranura, con maneta plegada a la izquierda y tope a la derecha
  let d = span(x, y, z, 21.6, 28.45, 2.52, 3.03, -0.92, 0.92, 0.08); for (const c of [22.4, 27.9]) d = min(d, span(x, y, z, c - 0.38, c + 0.38, 2.52, 3.03, -2.0, 1.95, 0.1)); d = hunde(d, max(abs(x - 25.2) - 1.7, 0.5 - abs(z)), 0.15);
  let m = span(x, y, z, 22.1, 28.3, 2.38, 3.16, -2.62, -1.98, 0.14); for (let i = 0; i < 8; i++) m = hunde(m, max(abs(x - 22.6 - i * 0.24) - 0.05, z + 2.5), 0.07); m = smax(m, -max(rect(x, y, 25.3, 27.6, 2.62, 2.92, 0.1), z + 2.52), 0.03); d = smin(d, m, 0.05); return smin(d, discoZ(x, y, z, 27.95, 2.78, 0.33, 1.9, 2.22, 0.06), 0.03);
}
// ---- Mandos ----
const PT = pz([[9.95, -3.5, 0.1], [11.4, -3.5, 0.1], [11.0, -4.3, 0.3], [10.78, -5.2, 0.4], [10.85, -7.0, 0.15], [10.45, -7.1, 0.12], [10.3, -5.2, 0.3], [10.15, -4.2, 0.2]], 0.1, 0.02);
const gatillo = (x, y, z) => { let d = extrude(PT(x, y), z, 0.42, 0.1); for (const s of [-0.2, 0, 0.2]) d = smax(d, -max(abs(z - s) - 0.03, abs(y + 5.9) - 0.9, 10.72 - x), 0.015); return smax(d, -max(rect(x, y, 10.45, 10.62, -4.95, -4.4, 0.08), 0), 0.02); };
/** Palanca centrada en su eje; `s`: lado. */
const palanca = (s) => (x, y, z) => { const w = z * s; let d = extrude(capsula(x, y, 0, 0, -1.95, -0.92, 0.56, 0.3), w - 2.12, 0.2, 0.07); d = min(d, extrude(hypot(x, y) - 0.33, w - 1.6, 0.55, 0.02)); d = hunde(d, max(capsula(x, y, 0.05, 0, 0.4, 0.17, 0.045), 2.2 - w), 0.05, 0.01); const t = (x * -0.905 + y * -0.427); for (let i = 0; i < 5; i++) d = hunde(d, max(abs(t - 1.2 - i * 0.2) - 0.05, 2.2 - w), 0.07, 0.015); return d; };
function reten(x, y, z) { const az = abs(z); let d = extrude(pz2(x, y), az - 1.78, 0.2, 0.06); d = smin(d, extrude(rect(x, y, 14.05, 15.15, -1.55, -0.85, 0.1), az - 1.92, 0.22, 0.06), 0.04); d = smin(d, extrude(rect(x, y, 14.0, 15.2, -3.55, -2.95, 0.1), az - 1.96, 0.26, 0.06), 0.04); for (let i = 0; i < 3; i++) d = hunde(d, max(abs(y + 3.08 + i * 0.17) - 0.035, 2 - az), 0.06, 0.012); return min(d, span(x, y, z, 14.3, 14.9, -2.6, -2.1, -1.6, 1.6, 0.05)); }
const pz2 = pz([[14.3, -0.9], [14.95, -0.9], [14.95, -3.5], [14.3, -3.5]], 0.08);
function boton(x, y, z) { const az = abs(z); let d = extrude(rect(x, y, 13.85, 15.1, -5.45, -4.25, 0.12), z, 1.62, 0.1); for (let i = 0; i < 4; i++) d = hunde(d, max(abs(x - 14.02 - i * 0.3) - 0.05, 1.4 - az), 0.09, 0.015); return smin(d, extrude(pz3(x, y), z, 0.7, 0.12), 0.08); }
const pz3 = pz([[13.7, -5.3], [15.3, -5.3], [15.5, -7.2], [15.1, -8.0], [14.7, -7.9], [14.6, -6.4], [13.9, -6.0]], 0.15);
// ---- Miras, placa y pasadores ----
function miraBase(x, y, z, a, b) { let d = extrude(rect(x, y, a, b, 4.05, 4.86, 0.1), z, 1.2, 0.1); d = max(d, -max(abs(z) - 1.0, y - 4.32)); d = smax(d, -span(x, y, z, a - 1, b + 1, 4.62, 6, -0.85, 0.85, 0.05), 0.03); return d; }
const miraDel = (x, y, z) => { let d = miraBase(x, y, z, 28.75, 31.1); d = smin(d, discoZ(x, y, z, 29.6, 4.62, 0.42, -1.3, 1.3, 0.06), 0.05); return max(d, -discoZ(x, y, z, 29.6, 4.62, 0.16, 1.2, 2)); };
const miraTra = (x, y, z) => { let d = miraBase(x, y, z, 2.25, 4.95); d = smin(d, discoZ(x, y, z, 4.15, 4.62, 0.42, -1.3, 1.3, 0.06), 0.05); d = smin(d, discoZ(x, y, z, 4.15, 4.45, 0.5, 1.25, 1.75, 0.06), 0.03); const a = atan2(y - 4.45, x - 4.15); return z > 1.3 ? max(d, -(0.46 - hypot(x - 4.15, y - 4.45) + 0.03 * cos(a * 20)) * -1 - 0.06) : d; };
/** Hojas plegables, centradas en su eje y dibujadas levantadas. */
const hojaDel = (x, y, z) => { let d = span(x, y, z, -0.17, 0.17, -0.3, 1.0, -0.72, 0.72, 0.08); const r = hypot(y - 1.55, z); d = smin(d, max(abs(r - 0.78) - 0.12, abs(x) - 0.17), 0.06); d = smax(d, -max(r - 0.62, 1.05 - y), 0.02); return min(d, max(hypot(x, z) - 0.09, abs(y - 1.2) - 0.42)); };
const hojaTra = (x, y, z) => { let d = span(x, y, z, -0.17, 0.17, -0.3, 1.05, -0.72, 0.72, 0.08); const r = hypot(y - 1.55, z); d = smin(d, max(r - 0.62, abs(x) - 0.15), 0.08); return max(d, -(r - 0.24)); };
function placa(x, y, z) { let d = span(x, y, z, 0.15, 1.14, -2.55, 3.72, -1.75, 1.75, 0.16); d = smax(d, (abs(z) + y - 4.6) * 0.707, 0.05); const c = -(carril(y, 0.98 - x, z, -2.3, 3.4, -1.75, 3.3)); return min(d, carril(y, 0.32 - x, z, -2.2, 3.35, -1.6, 2.5), c < 9 ? 99 : 99); }
const pasadores = (x, y, z) => { const az = abs(z); let d = 99; for (const [a, b, r, w] of [[2.45, 3.03, 0.42, 1.55], [2.15, -1.15, 0.3, 1.94], [23.95, -2.62, 0.29, 1.68]]) { let q = discoZ(x, y, z, a, b, r, -w, w, 0.05); q = hunde(q, max(hypot(x - a, y - b) - r * 0.45, w - 0.2 - az), 0.1, 0.015); d = min(d, q); } return d; };
// ---- Apoyo plegable ----
function bisagra(x, y, z) { let d = span(x, y, z, -2.05, 0.25, -1.25, 1.75, -1.15, 1.15, 0.12); d = smin(d, max(discoY(x, y, z, -0.95, -1.55, 0.62, -1.3, 1.8, 0.05), 0), 0.12); d = smax(d, -max(abs(y - 0.25) - 0.05, x + 1.1), 0.02); d = smin(d, span(x, y, z, -0.6, 0.3, -1.6, 2.4, -1.45, 1.45, 0.1), 0.05); d = min(max(d, -max(hypot(x + 0.15, y - 0.5) - 0.34, 1.2 - z)), tornillo(x, y, z, -0.15, 0.5, 0.31, 1.42, 0.3)); return hunde(d, max(rect(x, y, -1.95, -0.75, -0.7, 1.2, 0.12), 0.8 - z), 0.04); }
const VAC = [pz([[-15.9, -0.2], [-14.3, -0.2], [-14.9, 1.15], [-15.9, 1.15]], 0.12), pz([[-13, -0.2], [-6.5, -0.2], [-7.2, 1.15], [-12.4, 1.15]], 0.15), pz([[-5.4, -0.2], [-3.2, -0.2], [-3.2, 1.15], [-4.8, 1.15]], 0.12)];
function brazo(x, y, z) { const az = abs(z); let d = span(x, y, z, -17.2, -1.9, -0.58, 1.52, -0.5, 0.5, 0.12); for (const v of VAC) d = smax(d, -max(v(x, y), 0), 0.05); d = hunde(d, max(rect(x, y, -16.6, -2.6, -0.4, 1.36, 0.1), 0), 0.05); for (const [a, b] of [[-13.5, 1.05], [-6.05, 1.05], [-14.05, 0.0], [-5.95, -0.05]]) d = smax(d, -max(hypot(x - a, y - b) - 0.17, 0), 0.02); return smin(d, span(x, y, z, -2.9, -1.95, -0.9, 1.7, -0.75, 0.75, 0.1), 0.08); }
const PP = pz([[-16.9, 2.6, 0.2], [-16.5, 2.0, 0.2], [-16.5, -1.0, 0.2], [-17.35, -2.4, 0.3], [-17.45, -8.6, 0.4], [-16.6, -10.2, 0.2], [-16.75, -10.75, 0.15], [-20.5, -11.2, 0.2], [-20.7, -10.6, 0.2], [-20.35, -8.4, 0.4], [-20.9, -2.2, 0.4], [-22.2, -1.4, 0.25], [-22.4, 1.6, 0.3], [-21.3, 3.05, 0.3], [-18.2, 3.05, 0.3]]);
function apoyo(x, y, z) {
  const az = abs(z); let d = extrude(PP(x, y), z, 1.35, 0.2); d = smax(d, az - (y < -1.6 ? 1.0 : 1.35), 0.12); d = smax(d, -max(rect(x, y, -19.55, -18.35, -7.4, -2.9, 0.3), 0), 0.08); d = smin(d, max(hypot(y - 0.6, z) - 0.85, abs(x + 21.6) - 0.95), 0.15);
  for (let i = 0; i < 5; i++) d = hunde(d, max(abs((x + 19.4) * 0.8 + (y - 2.5) * 0.6 - i * 0.32 + 0.7) - 0.06, 2.15 - y, y - 2.9, 0.4 - az), 0.09); for (const [a, b] of [[-20.2, -8.1], [-17.9, -8.6]]) d = hunde(d, max(abs(capsula(x, y, a, b, a + 0.3, b + 3, 0.1)) - 0.03, 0.6 - az), 0.05); for (let i = 0; i < 6; i++) d = hunde(d, max(abs(x + 20.1 - i * 0.6) - 0.09, y + 10.5), 0.12);
  d = hunde(d, max(rect(x, y, -21.4, -17.2, -0.7, 1.75, 0.2), 0.8 - az), 0.05); return smax(d, -max(hypot(x + 17.6, y + 0.1) - 0.2, 1.1 - az), 0.02);
}
// ---- Accesorios ----
function acro(x, y, z) {
  const az = abs(z); let d = span(x, y, z, 12.1, 16.9, 5.35, 8.55, -1.62, 1.62, 0.16); d = smax(d, (az + y - 9.75) * 0.707, 0.06); d = smax(d, -max(rect(z, y, -1.12, 1.12, 5.95, 8.2, 0.3), 0), 0.04); for (const a of [12.75, 16.25]) d = hunde(d, max(abs(x - a) - 0.05, 0), 0.06);
  d = min(d, discoZ(x, y, z, 14.9, 6.95, 0.95, -2.0, -1.5, 0.1)); d = hunde(d, max(rect(x * 0.9 + y * 0.43 - 16.4, y * 0.9 - x * 0.43 + 0.15, -0.75, 0.75, -0.09, 0.09, 0.03), z + 1.8), 0.12); for (const b of BRILLO) { d = min(d, discoZ(x, y, z, 13.15, b, 0.43, -1.76, -1.5, 0.05)); d = smax(d, -max(hypot(x - 13.15, y - b) - 0.35, z + 1.6), 0.02); } d = min(d, tornillo(x, y, z, 13.0, 7.5, 0.4, 1.78, 0.3));
  let m = span(x, y, z, 10.5, 18.6, 4.42, 5.0, -1.45, 1.45, 0.1); m = smin(m, span(x, y, z, 11.9, 17.1, 4.8, 5.45, -1.3, 1.3, 0.08), 0.08); m = max(m, -max(az - 1.08, y - 4.86)); m = smin(m, span(x, y, z, 10.6, 12.3, 4.15, 4.95, 1.25, 1.85, 0.12), 0.05); m = min(m, tornillo(x, y, z, 11.45, 4.55, 0.36, 2.0, 0.3), tornillo(x, y, z, 16.9, 4.6, 0.26, 1.6, 0.3)); d = min(d, m);
  for (const [a, s] of [[11.95, -1], [17.05, 1]]) { d = min(d, max(abs(rect(z, y, -1.62, 1.62, 5.4, 8.5, 0.3) + 0.12) - 0.13, abs(x - a) - 0.26)); // Orejas de la bisagra de cada tapa
    const X = a + s * 0.42, q = max(min(hypot(x - X, y - 8.68) - 0.19, rect(x, y, Math.min(a, X), Math.max(a, X), 8.3, 8.68, 0.05)), abs(az - 1.17) - 0.17); d = smin(d, q, 0.04); d = min(d, max(hypot(x - X, y - 8.68) - 0.075, az - 1.4)); } return d;
}
const BRILLO = [6.35, 7.35];
/** Tapa abatible, dibujada cerrada y colgando de su eje. `s`: -1 la del ojo, 1 la delantera. */
const tapa = (s) => (x, y, z) => {
  const X = x * s, az = abs(z); let d = extrude(rect(z, y, -1.56, 1.56, -3.24, -0.08, 0.34), X - 0.06, 0.1, 0.05); // hoja
  d = min(d, extrude(rect(z, y, -1.05, 1.05, -2.68, -0.55, 0.28), X + 0.12, 0.14, 0.05)); // junta que entra en la ventana
  d = hunde(d, max(rect(z, y, -1.22, 1.22, -2.86, -0.42, 0.24), 0.05 - X), 0.05, 0.02); d = smin(d, max(abs(hypot(z, y + 1.64) - 0.62) - 0.05, abs(X - 0.13) - 0.04), 0.02); // rebaje y aro exterior
  d = smin(d, max(hypot(x, y) - 0.19, az - 0.93), 0.06); d = smin(d, span(X, y, z, -0.05, 0.16, -0.4, 0.02, -0.93, 0.93, 0.04), 0.05); // charnela
  d = smin(d, span(X, y, z, 0.0, 0.34, -3.5, -3.12, -0.62, 0.62, 0.07), 0.06); for (let i = 0; i < 5; i++) d = hunde(d, max(abs(z + 0.44 - i * 0.22) - 0.045, 0.24 - X), 0.05, 0.015); // uña estriada
  for (const c of [-1.25, 1.25]) d = hunde(d, max(hypot(z - c, y + 3.0) - 0.09, 0.08 - X), 0.05, 0.015); return d;
};
/** Botón de brillo con su signo en hueco. */
const signo = (mas) => (x, y, z) => { let d = discoZ(x, y, z, 0, 0, 0.31, -0.2, 0.2, 0.06); d = hunde(d, max(rect(x, y, -0.17, 0.17, -0.04, 0.04, 0.02), z + 0.1), 0.06, 0.012); return mas ? hunde(d, max(rect(x, y, -0.04, 0.04, -0.17, 0.17, 0.02), z + 0.1), 0.06, 0.012) : d; };
const PE = pz([[11.8, 5.9, 0.2], [17.9, 5.9, 0.2], [18.6, 7.1, 0.3], [18.3, 9.6, 0.4], [17.2, 10.2, 0.3], [12.4, 10.0, 0.4], [11.6, 7.8, 0.4]]);
function aems(x, y, z) {
  const az = abs(z); let d = extrude(PE(x, y), z, 1.85, 0.18); d = smax(d, (az + (y - 9.2) * 0.8 - 1.85) * 0.78, 0.08); d = smax(d, -max(rect(z, y, -1.42, 1.42, 6.9, 9.75, 0.25), 0), 0.04); d = hunde(d, rect(x, y, 12.6, 17.4, 7.5, 9.2, 0.25), 0.07); for (const a of [13.1, 14.1]) d = min(d, discoZ(x, y, z, a, 6.6, 0.33, -2.05, -1.7, 0.06)); d = min(d, tornillo(x, y, az, 17.3, 6.7, 0.24, 1.95, 0.3), tornillo(x, y, z, 12.6, 6.6, 0.24, 1.95, 0.3));
  let m = extrude(pz4(x, y), z, 1.15, 0.1); m = smax(m, -max(rect(x, y, 13.7, 16.1, 4.95, 5.6, 0.2), 0), 0.05); m = max(m, -max(az - 1.08, y - 4.7)); m = min(m, span(x, y, z, 12.4, 17.6, 4.15, 4.85, 1.12, 1.6, 0.1), tornillo(x, y, z, 13.2, 4.5, 0.3, 1.75, 0.3), tornillo(x, y, z, 16.8, 4.5, 0.3, 1.75, 0.3)); return min(d, m);
}
const pz4 = pz([[12.2, 4.4], [17.8, 4.4], [17.6, 6.1], [12.4, 6.1]], 0.1);
/** Silenciador con estrías en espiral que cambian de sentido. */
export const silenciador = (x0, x1, R, ch = 0.12) => (x, y, z) => { const r = hypot(y, z), a = atan2(z, y); let d = cylX(x, y, z, x0, x1, 0, 0, R, ch); const m = (x0 + x1) / 2, t = (abs(x - m) * 0.55 + a * 2.2) / 1.1519, w = abs(t - Math.round(t)) * 1.1519; d = hunde(d, max(w - 0.1, abs(x - m) - (x1 - x0) * 0.36, abs(abs(x - m) - (x1 - x0) * 0.17) - (x1 - x0) * 0.15), 0.09, 0.03); for (const c of [x0 + 0.9, x1 - 0.7]) d = hunde(d, max(abs(x - c) - 0.05, 0), 0.07, 0.02); for (let i = 0; i < 6; i++) { const q = (i / 6) * 6.2832; d = smax(d, -max(hypot(y - cos(q) * R * 0.68, z - sin(q) * R * 0.68) - 0.13, x1 - 0.2 - x), 0.02); } d = smax(d, -max(r - 0.55, 0), 0.04); return smax(d, -max(r - 0.95 + (x1 - x) * 0.9, 0), 0.03); };
/** Linterna bajo el guardamanos: cuerpo, cabezal con aletas y pulsador trasero. */
export const linterna = (x0, cy, base) => (x, y, z) => { const Y = y - cy, r = hypot(Y, z), a = atan2(z, Y); let d = cylX(x, Y, z, x0, x0 + 6.4, 0, 0, 1.15, 0.12); d = smin(d, cylX(x, Y, z, x0 + 6, x0 + 9.4, 0, 0, 1.5, 0.14), 0.35); for (let i = 0; i < 4; i++) d = hunde(d, max(abs(x - x0 - 6.7 - i * 0.36) - 0.09, 0), 0.16, 0.03); for (const q of [0, 1.571, 3.142, -1.571]) d = smax(d, -max(rect(x, sin(a - q) * r, x0 + 1.4, x0 + 5.2, -0.28, 0.28, 0.15), cos(a - q) > 0.7 ? 1.04 - r : 1), 0.03); d = smin(d, cylX(x, Y, z, x0 - 0.75, x0 + 0.1, 0, 0, 0.72, 0.15), 0.08); d = max(d, -max(r - 1.28, x0 + 8.75 - x)); d = smin(d, span(x, y, z, x0 + 1.6, x0 + 5, cy + 0.9, base, -0.75, 0.75, 0.12), 0.12); for (const c of [x0 + 2.3, x0 + 4.3]) d = min(d, tornillo(x, y, abs(z), c, base - 0.35, 0.22, 0.85, 0.3)); return d; };
const PTO = pz([[27.2, -1.75], [32.2, -1.75], [32.2, -2.4], [31.5, -2.9], [30.6, -4.3], [29.8, -4.6], [29.0, -4.0], [27.6, -2.5]], 0.25);
const tope = (x, y, z) => { let d = extrude(PTO(x, y), z, 0.95, 0.25); for (let i = 0; i < 5; i++) { const t = (x - 27.8) * 0.72 + (y + 2.4) * -0.69; d = hunde(d, max(abs(t - 0.3 - i * 0.42) - 0.08, (x - 29.2) - (y + 3) * -0.2), 0.1); } for (const c of [28.4, 31.3]) d = smax(d, -max(hypot(x - c, z) - 0.2, y + 2.6), 0.02); return hunde(d, rect(x, y, 29.2, 30.6, -3.6, -2.4, 0.2), 0.05); };
function tapas(x, y, z) { const az = abs(z); let d = 99; for (const [a, b] of [[25.9, 29.5], [30.0, 33.5]]) { let q = smax(ranura(x, y, a - 0.1, b + 0.1, -0.14, 0.62), abs(az - 2.12) - 0.14, 0.08); for (const c of [0.28, 0.72]) for (const e of [0.14, -0.42]) q = smax(q, -max(ranura(x, y, a + (b - a) * c - 0.45, a + (b - a) * c + 0.45, e, 0.08), 2.17 - az), 0.02); d = min(d, q); } return d; }

const C = (id, sdf, b, cell, tris, mat, o = {}) => ({ id, sdf, b, cell, tris, mat, ...o }), P = 'polimero_negro', AN = 'aluminio_negro', A = 'acero_negro';
const plano = (x, r0, y0, z0, w, h, mat, o = {}) => ({ plano: { x, y: y0, z: z0, w, h, r: r0 }, mat, ...o });
const CANON = '<path d="M14 30 78 74M86 30 22 74" stroke="#fff" stroke-width="11" stroke-linecap="round"/><path d="M8 24l12 14M92 24 80 38" stroke="#fff" stroke-width="6"/><circle cx="50" cy="52" r="7" fill="none" stroke="#fff" stroke-width="4"/><path d="M30 14h40l-6 12H36z" fill="#fff"/>';
const BALA = '<rect x="3" y="16" width="94" height="38" rx="9" fill="none" stroke="#fff" stroke-width="6"/>';
export const PARTS = [
  C('cajon', cajon, [1, 34.3, -1.95, 4.95, -2.1, 2.1], 0.052, 105000, AN, { decals: [rot('', 5.2, 2.92, 2.3, 0.575, 1, 'grabado', KU), rot('', 5.2, 2.92, 2.3, 0.575, -1, 'grabado', KU), rot('SPRINGFIELD ARMORY', 17.0, -1.0, 2.7, 0.2, 1, 'grabado'), rot('GENESEO, IL', 17.0, -1.3, 1.45, 0.17, 1, 'grabado'), rot('HS PRODUKT  MADE IN CROATIA', 18.6, -1.0, 4.0, 0.2, -1, 'grabado'), rot('', 19.6, 1.05, 1.5, 1.2, -1, 'grabado', { svg: CANON, vb: [0, 6, 100, 76] })] }),
  C('armazon', armazon, [1, 24.9, -8.3, -0.8, -2.1, 2.1], 0.05, 62000, P, { rugoso: rugosoArmazon, decals: [1, -1].flatMap((s) => [rot('', 9.35, -1.62, 0.62, 0.3, s, 'rojo', { svg: `${BALA}<path d="M16 25h32a22 12 0 0 1 0 20H16z" fill="#fff"/><path d="M62 28 84 44M84 28 62 44" stroke="#fff" stroke-width="7"/>`, vb: [0, 12, 100, 46] }), rot('', 9.55, -2.3, 0.62, 0.3, s, 'pintura', { svg: `${BALA}<path d="M20 25h34a22 12 0 0 1 0 20H20z" fill="#fff"/>`, vb: [0, 12, 100, 46] }), rot('', 9.2, -2.98, 0.86, 0.3, s, 'rojo', { svg: '<rect x="3" y="16" width="134" height="38" rx="9" fill="none" stroke="#fff" stroke-width="6"/><path d="M14 27h18a14 9 0 0 1 0 16H14zM54 27h18a14 9 0 0 1 0 16H54zM94 27h18a14 9 0 0 1 0 16H94z" fill="#fff"/>', vb: [0, 12, 140, 46] })]) }),
  C('empunadura', empunadura, [1.2, 8.4, -15.3, -2.9, -1.9, 1.9], 0.045, 26000, P, { rugoso: rugosoGrip, decals: [1, -1].map((s) => rot('KUNA', 4.6, -14.5, 1.1, 0.22, s, 'grabado', { peso: 900 })) }),
  C('canon', canon, [14, 36, -1.1, 1.1, -1.1, 1.1], 0.038, 14000, A, { decals: [rot('9x19', 26, 0.45, 1.3, 0.34, 1, 'pintura', { cal: '9mm' }), rot('40 S&amp;W', 26, 0.45, 1.5, 0.34, 1, 'pintura', { cal: '40sw' })] }),
  C('freno', freno, [35.1, 39.9, -1.1, 1.1, -1.1, 1.1], 0.026, 14000, A),
  C('cerrojo', cerrojo, [6.4, 20.9, -0.9, 1.75, -1.55, 1.55], 0.036, 16000, 'acero_claro', { decals: [rot('9x19', 16.7, 1.05, 1.1, 0.3, 1, 'grabado', { cal: '9mm' }), rot('.40', 16.7, 1.05, 0.8, 0.3, 1, 'grabado', { cal: '40sw' })] }),
  C('muelle', muelle, [1.9, 14.2, 1.5, 2.55, -0.55, 0.55], 0.026, 16000, 'acero_claro'),
  C('nucleo', nucleo, [5.7, 13.8, -3.5, -1.2, -1.3, 1.3], 0.05, 4000, P),
  C('tirador', tirador, [21.4, 28.8, 2.2, 3.3, -2.75, 2.35], 0.034, 14000, A),
  C('gatillo', gatillo, [9.8, 11.6, -7.3, -3.3, -0.55, 0.55], 0.02, 8000, A),
  C('selector', (x, y, z) => cylX(z, x - 8.15, y + 2.1, -1.2, 1.2, 0, 0, 0.26, 0.04), [7.8, 8.5, -2.5, -1.7, -1.3, 1.3], 0.03, 1200, A, { extra: [1, -1].map((s) => ({ nodo: s > 0 ? 'giro_der' : 'giro_izq', pivote: [8.15, -2.1, 0], sdf: palanca(s), b: [-2.4, 0.7, -1.4, 0.7, s > 0 ? 1 : -2.4, s > 0 ? 2.4 : -1], cell: 0.026, tris: 6000, mat: A })) }),
  C('reten', reten, [13.8, 15.4, -3.75, -0.7, -2.3, 2.3], 0.03, 9000, A),
  C('boton', boton, [13.5, 15.7, -8.2, -4.1, -1.75, 1.75], 0.032, 9000, P),
  C('mira_delantera', miraDel, [28.5, 31.3, 3.95, 5.15, -1.4, 1.4], 0.026, 8000, AN, { extra: [{ nodo: 'hoja_del', pivote: [29.6, 4.62, 0], sdf: hojaDel, b: [-0.3, 0.3, -0.45, 2.6, -1, 1], cell: 0.022, tris: 7000, mat: AN }] }),
  C('mira_trasera', miraTra, [2.05, 5.1, 3.95, 5.15, -1.4, 1.9], 0.026, 9000, AN, { extra: [{ nodo: 'hoja_tra', pivote: [4.15, 4.62, 0], sdf: hojaTra, b: [-0.3, 0.3, -0.45, 2.4, -0.9, 0.9], cell: 0.022, tris: 6000, mat: AN }] }),
  C('placa', placa, [-0.75, 1.25, -2.7, 3.85, -1.9, 1.9], 0.042, 9000, AN),
  C('pasadores', pasadores, [1.7, 24.4, -3.1, 3.6, -2, 2], 0.04, 6000, A),
  C('bisagra', bisagra, [-2.2, 0.45, -1.75, 2.55, -2.3, 1.6], 0.034, 11000, AN, { decals: [rot('', -1.35, 0.25, 0.9, 0.9, 1, 'pintura', { svg: '<path d="M80 22H36a16 16 0 0 0 0 30h28a16 16 0 0 1 0 30H18" fill="none" stroke="#fff" stroke-width="15"/>', vb: [0, 0, 100, 100] })] }),
  C('brazo', brazo, [-17.4, -1.75, -1.05, 1.85, -0.9, 0.9], 0.04, 13000, AN),
  C('apoyo', apoyo, [-22.8, -16.2, -11.5, 3.3, -1.55, 1.55], 0.048, 24000, P, { decals: [1, -1].map((s) => rot('STRIKE', -19.3, 0.5, 2.2, 0.42, s, 'grabado', { peso: 900 })) }),
  C('visor', acro, [10.3, 19, 4.0, 9.1, -2.15, 2.15], 0.038, 34000, AN, { extra: [...[-1, 1].map((s) => ({ nodo: s < 0 ? 'tapa_ojo' : 'tapa_frente', pivote: [s < 0 ? 11.53 : 17.47, 8.68, 0], giro: s * 2.7, sdf: tapa(s), b: s < 0 ? [-0.45, 0.35, -3.6, 0.3, -1.7, 1.7] : [-0.35, 0.45, -3.6, 0.3, -1.7, 1.7], cell: 0.024, tris: 12000, mat: P })), ...BRILLO.map((b, i) => ({ nodo: i ? 'brillo_mas' : 'brillo_menos', pivote: [13.15, b, -1.8], sdf: signo(!!i), b: [-0.36, 0.36, -0.36, 0.36, -0.25, 0.25], cell: 0.014, tris: 3500, mat: P })), plano(12.5, 0.3, 7.08, 0, 2.2, 2.2, 'vidrio'), plano(16.5, 0.3, 7.08, 0, 2.2, 2.2, 'vidrio'), plano(16.4, 0.5, 7.08, 0, 0.07, 0.07, 'reticula', { doble: true })], decals: [rot('ACRO', 14.9, 7.55, 1.5, 0.36, 1, 'pintura', { peso: 800 }), rot('AIMPOINT', 14.9, 7.0, 1.7, 0.22), rot('REPTILIA', 14.4, 4.72, 2.3, 0.26, -1, 'pintura', { peso: 800 })] }),
  C('aems', aems, [11.4, 18.9, 4.0, 10.4, -2.2, 2.2], 0.042, 24000, AN, { extra: [plano(12.4, 0.25, 8.32, 0, 2.8, 2.8, 'vidrio'), plano(17.5, 0.25, 8.32, 0, 2.8, 2.8, 'vidrio'), plano(17.4, 0.5, 8.32, 0, 0.08, 0.08, 'reticula', { doble: true })], decals: [1, -1].map((s) => rot('HOLOSUN', 15.0, 8.35, 2.8, 0.42, s, 'pintura', { peso: 900 })) }),
  C('silenciador', silenciador(34.6, 49.5, 1.9), [34.4, 49.7, -2.05, 2.05, -2.05, 2.05], 0.05, 42000, A),
  C('linterna', linterna(24.6, -3.55, -1.78), [23.6, 34.3, -5.2, -1.6, -1.65, 1.65], 0.04, 22000, AN, { extra: [{ ...plano(33.65, 1, -3.55, 0, 2.5, 2.5, 'lente'), }, plano(33.4, 1, -3.55, 0, 0.7, 0.7, 'led')] }),
  C('tope', tope, [27, 32.4, -4.8, -1.6, -1.1, 1.1], 0.036, 8000, P),
  C('tapas', tapas, [25.6, 33.8, -0.95, 0.65, -2.35, 2.35], 0.032, 12000, P),
];
export const MODELOS = modelosDe(CARGADORES);
export const ESCALA = 0.6;
export const FUENTE = 'Bahnschrift, Arial';
export const GRANO = { celda: 0.052, hueco: 0.3 };
export const MATERIALES = { polimero_rugoso: [0x212224, 0, 0.8, 'granulado', 1.2], grabado: [0x686b70, 0.3, 0.52, null, 0, { tinta: 0.85 }] };
