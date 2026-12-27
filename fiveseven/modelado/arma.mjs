// Aspecto exterior de la FN Five-seveN Mk3 MRD coyote. Volúmenes visuales: el interior es macizo y simplificado, sin mecanismo.
import { abs, max, min, hypot, atan2, sin, cos, PI, box, span, cylX, extrude, smin, smax, pz, discoZ, discoY, capsula, rect, hunde, alza, tornillo, resorteX, rot } from '../../tools/util.mjs';
import { modelosDe } from '../../tools/cargador-curvo.mjs';
import { exterior } from '../../src/data/curvo.js';
import { CARGADORES, INCL, ORIGEN } from '../datos/arma.js';
const CI = cos(INCL), SI = sin(INCL), Z57 = exterior('57') + 0.05;
/** Ejes del cargador: `u` hacia delante, `s` hacia abajo. */
import LOGO_FN from '../../src/escenarios/logos/fn.js';
const enMag = (x, y) => { const a = x - ORIGEN[0], b = y - ORIGEN[1]; return [a * CI - b * SI, -a * SI - b * CI]; };

// ---- Corredera ----
const PS = pz([[0.2, -1.105, 0.05], [0.3, -0.18, 0.1], [0.35, 0.48, 0.1], [0.72, 1.06, 0.12], [20.5, 1.06, 0.12], [20.76, 0.54, 0.12], [20.58, -1.105, 0.06]], 0.06);
const FACETA = pz([[10.4, 1.4], [13.1, 0.55], [15.2, 0.12], [16.1, 0.32], [21, 0.32], [21, 1.6]], 0.03);
function corredera(x, y, z) {
  const az = abs(z); let d = extrude(PS(x, y), z, 1.34, 0.05); d = smax(d, az * 0.8415 + y * 0.54 - 1.262, 0.03);
  d = hunde(d, max(FACETA(x, y), 0.9 - az), 0.07, 0.03);                                             // plano rebajado del morro
  const t = x - (y + 1.05) * 0.25; for (const a of [15.33, 16.4, 17.47, 18.53]) d = hunde(d, max(abs(t - a - 0.385) - 0.385, y - 0.3, 0.9 - az), 0.075, 0.015); // estrías delanteras
  if (t > 2.45 && t < 6.85) { const m = (t - 2.45) % 1.1; d = hunde(d, max(abs(t - 4.65) - 2.2, 0.8 - az), 0.085 * (1 - m / 1.1) * min(1, m / 0.09) + 0.001, 0.012); }        // estrías traseras en diente de sierra
  d = hunde(d, max(abs(x - 1.05 - (y + 0.3) * 0.12) - 0.16, abs(y - 0.25) - 0.62, 0.8 - az), 0.1, 0.03); d = hunde(d, max(rect(x, y, 1.2, 2.05, -0.55, -0.35, 0.06), 0.8 - az), 0.07, 0.03);
  d = smax(d, -max(rect(x, y, 8.9, 12.8, -0.18, 2, 0.14), -0.55 - z), 0.02);                             // ventana de expulsión, abierta también por arriba
  d = hunde(d, max(rect(x, y, 8.62, 13.2, -0.36, 2, 0.2), 1 - z), 0.035, 0.03);
  d = smax(d, -span(x, y, z, 3.28, 8.24, 0.7, 2, -2, 2, 0.05), 0.02);                                  // asiento de la placa del visor
  d = smax(d, -span(x, y, z, 1.4, 20.05, -1.6, -0.5, -1.0, 1.0, 0.12), 0.03); d = smax(d, -cylX(x, y, z, 8.9, 19.8, 0, 0, 0.78, 0.03), 0.03); if (x > 19) d = smax(d, 0.6 - hypot(y, z), 0.03);
  for (const [a, b, r] of [[2.3, 0.82, 0.12], [4.17, 0.34, 0.16]]) d = min(smax(d, -max(hypot(x - a, y - b) - r, 1.0 - az), 0.01), r > 0.13 ? discoZ(x, y, az, a, b, r - 0.03, 0.9, 1.22, 0.02) : 9);
  return d;
}
// ---- Armazón ----
const PU = pz([[0.06, -2.34, 0.05], [0.1, -1.125, 0.03], [20.56, -1.125, 0.03], [20.36, -2.18, 0.06], [19.35, -2.22, 0.08], [14.0, -2.22, 0.12], [13.8, -3.3, 0.08], [7.5, -3.36, 0.2], [2.4, -3.5, 0.2]], 0.05);
const PG = pz([[0.0, -2.4, 0.08], [0.04, -3.13, 0.25], [1.72, -3.73, 0.45], [2.12, -4.35, 0.6], [2.1, -4.95, 0.8], [1.6, -6.0, 0.8], [0.95, -8.4, 1], [0.16, -11.05, 0.4], [0.01, -12.37, 0.1], [0.28, -12.52, 0.08], [2.4, -12.45, 0.12], [3.23, -11.8, 0.15], [5.96, -11.65, 0.1], [5.86, -10.96, 0.2], [6.32, -9.2, 1], [6.84, -6.93, 0.3], [7.4, -5.9, 0.5], [7.5, -4.6, 0.6], [7.7, -3.9, 0.4], [8.3, -3.2, 0.2], [2, -2.2, 0.1]], 0.05);
const GD = pz([[6.6, -6.27, 0.1], [8.95, -6.27, 0.4], [12.63, -5.87, 0.1], [12.77, -4.88, 0.2], [13.17, -3.67, 0.2], [13.7, -3.3, 0.15], [13.7, -2.9, 0.1], [7, -2.9, 0.1], [6.6, -4, 0.1]], 0.05);
const HG = pz([[8.15, -3.36, 0.3], [12.08, -3.34, 0.25], [12.62, -3.85, 0.2], [12.45, -4.9, 0.2], [11.96, -5.52, 0.3], [8.95, -5.84, 0.5], [7.45, -5.14, 0.3], [7.65, -3.95, 0.5]], 0.05);
const LOMO = pz([[-1, -2.4], [1.0, -2.44, 0.2], [2.3, -2.62, 0.3], [3.4, -3.6, 0.1], [3.1, -5.06, 0.6], [2.08, -7.4, 0.8], [0.94, -12.3], [0.9, -13], [-1, -13]], 0.03);
const PUNTA_A = pz([[3.0, -2.86, 0.1], [7.1, -3.1, 0.12], [6.5, -4.25, 0.15], [3.5, -4.5, 0.12]]), PUNTA_B = pz([[2.98, -6.1, 0.12], [5.62, -6.75, 0.12], [4.62, -11.3, 0.12], [2.3, -11.5, 0.2], [1.6, -12.1, 0.1], [1.3, -12.05, 0.1]]);
const LOGO = (x, y) => (hypot((x - 3.86) / 0.68, (y + 7.95) / 0.52) - 1) * 0.52;
export const rugosoArmazon = (x, y, z) => max(min(PUNTA_A(x, y), max(PUNTA_B(x, y), -LOGO(x, y) - 0.02)) + 0.03, 1.1 - abs(z));
/** Volumen completo de la empuñadura, antes de separar el dorso. */
function grip(x, y, z) {
  const az = abs(z), p = PG(x, y), palma = 0.13 * max(0, 1 - ((y + 7.6) / 4) ** 2); let d = smax(p, az - 1.4 - palma, 0.55);
  if (y < -5.9 && y > -11.35) { const m = (y + 6 + x * 0.1) / 0.236, f = m - Math.round(m), s = 0.055 * cos(f * 2 * PI) + 0.02; const fr = max(0, min(1, (1.35 - az) * 2)); if (p > -0.35) d -= s * fr; }  // estrías de la mano
  return d;
}
/** Puntos en relieve a los lados de las estrías. */
const puntos = (x, y, z, x0) => { const m = (y + 6) / 0.236, j = Math.round(m), b = (y + 6 - j * 0.236), u = x - x0 - (y + 6) * 0.235, i = Math.round((u - (j & 1) * 0.12) / 0.26), a = u - (j & 1) * 0.12 - i * 0.26; return y > -6.5 || y < -11.1 || abs(i) > 1 ? 9 : hypot(a, b) - 0.062; };
function armazon(x, y, z) {
  const az = abs(z); let g = extrude(GD(x, y), z, 0.62, 0.16); if (x > 12) for (let i = 0; i < 9; i++) g = hunde(g, max(abs(y + 3.95 + i * 0.22) - 0.055, HG(x, y) < 0.2 ? 1 : -1), 0.07, 0.015);
  let d = smin(extrude(PU(x, y), z, 1.44, 0.1), g, 0.22); d = smin(d, grip(x, y, z), 0.12); d = smax(d, -max(HG(x, y), -9), 0.07);
  d = smax(d, -max(LOMO(x, y) - 0.025, y + 2.38), 0.015);
  let r = span(x, y, z, 13.9, 19.32, -3.3, -2.1, -1.06, 1.06, 0.06); for (const c of [14.43, 15.41, 16.39, 17.37, 18.35]) r = smax(r, -max(abs(x - c) - 0.17, y + 3.02), 0.02); r = smax(r, (az + abs(y + 2.95) * 0.9 - 1.27) * 0.74, 0.02); d = smin(d, r, 0.05);
  d = hunde(d, max(abs(max(rect(x, y, 4.4, 8.4, -2.24, -1.0, 0.15), -(x - 4.55 - (y + 2) * 0.25))) - 0.022, 1.2 - az), 0.05, 0.015); d = alza(d, max(pz1(x, y), 1.2 - az), 0.11, 0.03); if (z > 0) d = hunde(d, max(rect(x, y, 5.38, 5.85, -2.74, -2.6, 0.04), 1), 0.3);
  d = hunde(d, max(rect(x, y, 14.85, 18.1, -2.76, -2.3, 0.04), 0.9 - z), 0.05, 0.015);                  // hueco de la chapa del número
  d = hunde(d, max(PUNTA_A(x, y), 1.1 - az), 0.05, 0.02); d = hunde(d, max(PUNTA_B(x, y), 1.1 - az), 0.05, 0.02); if (az > 1) { const q = min(PUNTA_A(x, y), max(PUNTA_B(x, y), -LOGO(x, y) - 0.05)); if (q < -0.05) d -= 0.012 * min(1, (-q - 0.05) * 12); } d = alza(d, max(abs(LOGO(x, y)) - 0.035, 1.1 - az), 0.05, 0.015);
  d = alza(d, max(puntos(x, y, z, 6.35), 0.9 - az, az - 1.55), 0.05, 0.02);
  d = smin(d, extrude(capsula(x, y, 3.3, -5.2, 6.6, -4.75, 0.12, 0.3), az - 1.36, 0.1, 0.05), 0.22);       // reposadedos
  const [u, s] = enMag(x, y); d = smax(d, -max(rect(u, z, -2.42, 2.42, -Z57, Z57, 0.2), 0.4 - s), 0.03); d = smax(d, -span(x, y, z, 1.0, 13.3, -2.95, 0, -1.02, 1.02, 0.12), 0.03); d = smax(d, -span(x, y, z, 12.9, 20.0, -1.75, 0, -0.62, 0.62, 0.2), 0.03);
  d = smax(d, -span(x, y, z, 8.5, 9.8, -4, -2.5, -0.46, 0.46, 0.08), 0.03); d = smax(d, -max(BM(x, y) - 0.03, 0.5 - az), 0.02);
  for (const [a, b] of PINES) d = smax(d, -max(hypot(x - a, y - b) - 0.17, 1.1 - az), 0.02); return d;
}
const pz1 = pz([[10.65, -1.2, 0.05], [11.5, -1.2, 0.05], [11.5, -2.45, 0.08], [10.7, -2.5, 0.05], [10.85, -2.3, 0.05]]);
const PINES = [[0.58, -1.69], [2.65, -1.69], [8.83, -2.75], [13.07, -2.52], [11.14, -1.72]];
function lomo(x, y, z) { let d = smax(grip(x, y, z), max(LOMO(x, y), y + 2.42), 0.02); d = alza(d, max(puntos(x, y, z, 1.95), 0.9 - abs(z), abs(z) - 1.5), 0.05, 0.02); const [u, s] = enMag(x, y); return smax(d, -max(rect(u, z, -2.42, 2.42, -Z57, Z57, 0.2), 0.4 - s), 0.03); }
// ---- Cañón e interior simplificado ----
function canon(x, y, z) { let d = cylX(x, y, z, 8.92, 12.75, 0, 0, 0.72, 0.05); d = smin(d, cylX(x, y, z, 12.5, 20.95, 0, 0, 0.5, 0.05), 0.12); d = min(d, span(x, y, z, 8.92, 12.4, -1.05, -0.3, -0.5, 0.5, 0.08)); d = smax(d, -max(rect(x, y, 10.8, 12.9, -0.05, 0.05, 0.02), 0.6 - z), 0.02); return smax(d, -max(hypot(y, z) - 0.285, 17 - x), 0.03); }
const protector = (x, y, z) => { let d = cylX(x, y, z, 20.72, 21.75, 0, 0, 0.66, 0.05); const a = atan2(z, y); d = hunde(d, max(abs(((a * 24) / (2 * PI)) % 1) - 0.2, abs(x - 21.25) - 0.33), 0.04, 0.02); return smax(d, -max(hypot(y, z) - 0.32, -9), 0.03); };
const muelle = (x, y, z) => { const Y = y + 0.98; return min(cylX(x, Y, z, 13.0, 19.9, 0, 0, 0.16, 0.04), resorteX(x, Y, z, 13.2, 19.6, 0.33, 0.065, 0.36), cylX(x, Y, z, 19.55, 19.95, 0, 0, 0.42, 0.05), cylX(x, Y, z, 12.95, 13.3, 0, 0, 0.42, 0.05)); };
const nucleo = (x, y, z) => { let d = span(x, y, z, 1.1, 2.85, -2.85, -1.25, -0.95, 0.95, 0.15); for (let i = 0; i < 2; i++) d = hunde(d, max(abs(y + 1.75 + i * 0.55) - 0.1, 0.6 - abs(z)), 0.1); return d; };
// ---- Mandos ----
const PT = pz([[8.72, -3.05, 0.1], [9.5, -3.05, 0.1], [9.45, -4.3, 0.5], [9.62, -4.95, 0.4], [10.0, -5.45, 0.06], [9.95, -5.58, 0.05], [9.6, -5.55, 0.3], [9.12, -5.0, 0.5], [8.93, -4.2, 0.5]], 0.06, 0.02);
const gatillo = (x, y, z) => { let d = extrude(PT(x, y), z, 0.4, 0.1); return smin(d, discoZ(x, y, z, 9.1, -3.0, 0.32, -0.4, 0.4, 0.05), 0.1); };
const nucleoSel = (x, y, z) => { const az = abs(z); let d = discoZ(x, y, z, 9.37, -1.8, 0.2, -1.5, 1.5, 0.03); return min(d, max(hypot(x - 9.37, y + 1.8) - 0.52, abs(az - 1.5) - 0.1)); };
/** Paleta del seguro, centrada en su eje; `s`: lado. */
const paleta = (s) => (x, y, z) => { const w = z * s; let d = extrude(hypot(x, y) - 0.5, w - 1.66, 0.12, 0.05); d = smin(d, extrude(capsula(x, y, 0.3, -0.33, 1.05, -0.3, 0.32, 0.3), w - 1.74, 0.22, 0.09), 0.05); for (let i = 0; i < 4; i++) d = hunde(d, max(abs(y + 0.09 + i * 0.145) - 0.035, abs(x - 0.68) - 0.62, 1.8 - w), 0.07, 0.012); return d; };
function reten(x, y, z) { let d = extrude(rect(x, y, 4.45, 6.1, -2.36, -1.88, 0.14), z + 1.62, 0.2, 0.08); d = smin(d, extrude(rect(x, y, 4.95, 5.9, -1.98, -1.42, 0.1), z + 1.5, 0.12, 0.04), 0.05); for (let i = 0; i < 6; i++) d = hunde(d, max(abs(x - 4.75 - i * 0.2) - 0.04, z + 1.72), 0.06, 0.012); return min(d, span(x, y, z, 5.1, 5.7, -1.9, -1.45, -1.5, -0.9, 0.05)); }
function desmontaje(x, y, z) { let d = extrude(capsula(x, y, 12.55, -1.5, 13.3, -1.5, 0.27, 0.27), z + 1.5, 0.1, 0.04); d = smin(d, extrude(rect(x, y, 13.05, 13.8, -1.98, -1.1, 0.22), z + 1.64, 0.2, 0.08), 0.05); const p = (x + y) / 0.16, q = (x - y) / 0.16; if (x > 13) d = hunde(d, max((abs(p - Math.round(p)) < 0.16 || abs(q - Math.round(q)) < 0.16 ? -0.02 : 0.03), z + 1.78), 0.03, 0.01); return min(d, cylX(z, x - 12.6, y + 1.5, -1.5, 0.9, 0, 0, 0.18, 0.02)); }
const BM = (x, y) => { const c = cos(0.2), s = sin(0.2), a = (x - 6.98) * c - (y + 5.68) * s, b = (x - 6.98) * s + (y + 5.68) * c; return rect(a, b, -0.64, 0.64, -0.38, 0.38, 0.08); };
function boton(x, y, z) { const az = abs(z); let d = extrude(BM(x, y), z, 1.0, 0.06); if (z < 0) { d = extrude(BM(x, y), z + 0.6, 1.1, 0.1); const a = (x - 6.98) * cos(0.2) - (y + 5.68) * sin(0.2); for (let i = 0; i < 6; i++) d = hunde(d, max(abs(a + 0.45 - i * 0.17) - 0.04, 1.55 - az), 0.07, 0.012); } return d; }
// ---- Miras y visor ----
const PD = pz([[18.72, 1.0, 0.04], [18.95, 1.93, 0.1], [19.15, 1.95, 0.08], [19.92, 1.75, 0.12], [19.95, 1.0, 0.04]]), miraDel = (x, y, z) => { let d = extrude(PD(x, y), z, 0.2, 0.05); return smin(d, span(x, y, z, 18.75, 19.93, 0.96, 1.18, -0.42, 0.42, 0.05), 0.05); };
const PR = pz([[1.6, 1.0, 0.03], [3.1, 1.0, 0.04], [2.98, 1.42, 0.15], [1.6, 1.78, 0.05]]), PR2 = pz([[0.9, 1.38, 0.05], [1.12, 1.98, 0.05], [1.7, 1.93, 0.05], [1.66, 1.3, 0.05]]);
function miraTra(x, y, z) { let d = min(extrude(PR(x, y), z, 0.62, 0.08), extrude(PR2(x, y), z, 1.05, 0.06)); d = smax(d, -max(abs(z) - 0.19, 1.56 - y), 0.02); d = min(d, cylX(z, y - 1.62, x - 1.36, 0.95, 1.2, 0, 0, 0.17, 0.02)); return smax(d, -max(abs(y - 1.62) - 0.03, 1.13 - z), 0.01); }
const placa = (x, y, z) => { let d = span(x, y, z, 3.3, 8.22, 0.68, 0.98, -0.98, 0.98, 0.04); d = smin(d, span(x, y, z, 3.3, 3.75, 0.9, 1.22, -0.8, 0.8, 0.06), 0.04); for (const s of [-1, 1]) d = smax(d, -discoY(x, y, z, 7.4, s * 0.62, 0.14, 0.8, 2), 0.01); return d; };
const PH = pz([[5.75, 1.5, 0.3], [6.4, 3.6, 0.25], [7.85, 3.72, 0.2], [8.06, 1.0, 0.05], [5.5, 1.0, 0.05]]), PZH = pz([[-1.42, 0.9, 0.05], [-1.42, 2.3, 0.3], [-0.95, 3.75, 0.35], [0.95, 3.75, 0.35], [1.42, 2.3, 0.3], [1.42, 0.9, 0.05]]), VEN = pz([[-1.02, 1.5, 0.25], [-1.02, 2.35, 0.3], [-0.68, 3.4, 0.32], [0.68, 3.4, 0.32], [1.02, 2.35, 0.3], [1.02, 1.5, 0.25]]);
function visor(x, y, z) {
  const az = abs(z); let d = smin(span(x, y, z, 3.55, 6.6, 1.0, 1.66, -1.36, 1.36, 0.12), max(PH(x, y), PZH(z, y)), 0.12); d = smax(d, -max(VEN(z, y), 5.6 - x), 0.05); d = smax(d, -span(x, y, z, 4.2, 6.2, 1.52, 3, -0.95, 0.95, 0.2), 0.05);
  d = hunde(d, max(rect(x, y, 6.12, 7.72, 1.12, 3.05, 0.45), 1.2 - az), 0.05, 0.02); d = min(d, max(discoZ(x, y, az, 4.45, 1.33, 0.31, 1.2, 1.42, 0.04), -max(abs((x - 4.45) * 0.8 - (y - 1.33) * 0.6) - 0.045, 1.36 - az))); return smax(d, -max(hypot(x - 5.12, y - 1.33) - 0.13, 1.25 - az), 0.02);
}
/** Botón de goma del visor, centrado en su eje. */
const goma = (s) => (x, y, z) => { const w = z * s; let d = extrude(max(pzB(x, y), -9), w, 0.12, 0.05); d = hunde(d, abs(hypot(x, y - 0.02) - 0.36) - 0.03, 0.05, 0.015); if (s > 0) d = alza(d, max(abs(x) - 0.045, abs(y) - 0.2), 0.03, 0.01); return alza(d, max(abs(y - 0.02) - 0.045, abs(x) - 0.2), 0.03, 0.01); };
const pzB = pz([[-0.72, -0.82, 0.2], [0.72, -0.82, 0.2], [0.72, 0, 0.3], [0.42, 0.85, 0.35], [-0.35, 0.85, 0.35], [-0.72, 0, 0.3]]);
const plano = (x, _, y, z, w, h, mat, o = {}) => ({ mat, plano: { x, y, z, w, h, r: o.r ?? 0.2 } });
// ---- Pasadores y accesorios ----
const pasadores = (x, y, z) => { let d = 99; for (const [a, b] of PINES) { d = min(d, discoZ(x, y, z, a, b, 0.15, -1.47, 1.47, 0.05)); } return smax(d, -max(min(...PINES.map(([a, b]) => max(abs(x - a) - 0.018, hypot(x - a, y - b) - 0.1))), 1.44 - abs(z)), 0.005); };
const chapa = (x, y, z) => span(x, y, z, 14.88, 18.07, -2.73, -2.33, 0.95, 1.1, 0.03);
const LX = -4.72; function linterna(x, y, z) {
  const Y = y - LX, r = hypot(Y, z), a = atan2(z, Y); let d = cylX(x, Y, z, 14.6, 19.9, 0, 0, 1.12, 0.12); d = smin(d, cylX(x, Y, z, 18.2, 19.95, 0, 0, 1.32, 0.1), 0.1); d = smin(d, span(x, y, z, 14.5, 18.0, LX, -3.36, -0.98, 0.98, 0.15), 0.1); d = smax(d, -cylX(x, Y, z, 19.55, 21, 0, 0, 1.16, 0), 0.02);
  if (x > 18.4 && x < 19.7) d = hunde(d, max(abs(((((a * 14) / (2 * PI)) % 1) + 1) % 1 - 0.5) - 0.22, 1.1 - r), 0.06, 0.02); for (const s of [-1, 1]) d = smin(d, extrude(capsula(x, y, 14.35, LX + 0.55, 14.75, LX + 0.1, 0.3, 0.42), z - s * 0.72, 0.42, 0.1), 0.08); return hunde(d, max(abs(Y) - 0.42, abs(x - 16.5) - 1.1, 0.9 - abs(z)), 0.05, 0.03);
}
function silenciador(x, y, z) { const r = hypot(y, z), a = atan2(z, y); let d = cylX(x, y, z, 21, 36.5, 0, 0, 1.6, 0.12); d = smin(d, cylX(x, y, z, 20.75, 21.3, 0, 0, 0.75, 0.05), 0.1); for (const c of [22.2, 35.4]) d = hunde(d, abs(x - c) - 0.05, 0.06, 0.02); if (x > 22.6 && x < 25) d = hunde(d, max(abs(((((a * 20) / (2 * PI)) % 1) + 1) % 1 - 0.5) - 0.2, 1.4 - r), 0.06, 0.02); for (let i = 0; i < 6; i++) { const q = (i * PI) / 3; d = smax(d, -max(hypot(y - cos(q) * 1.05, z - sin(q) * 1.05) - 0.16, 36.2 - x), 0.02); } return smax(d, -max(r - 0.36, -9), 0.04); }

const C = (id, sdf, b, cell, tris, mat, o = {}) => ({ id, sdf, b, cell, tris, mat, ...o }), CM = 'coyote_metal', CP = 'coyote', A = 'acero_negro', P = 'polimero_negro', cv = 'tinta_oscura';
const EST = 1.36, FNO = { svg: `<g transform="scale(${EST} 1) translate(-459.5 -1.5)">${LOGO_FN.replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>`, vb: [0, 0, 138.5 * EST, 138.5] };
export const PARTS = [
  C('armazon', armazon, [-0.1, 20.7, -12.7, -1.05, -1.75, 1.75], 0.042, 190000, CP, { rugoso: rugosoArmazon, matRugoso: 'coyote_rugoso', decals: [1, -1].map((s) => rot('', 3.86, -7.95, 1.1, 0.82, s, cv, FNO)) }),
  C('lomo', lomo, [-0.1, 3.6, -12.7, -2.35, -1.75, 1.75], 0.042, 26000, CP),
  C('corredera', corredera, [0.1, 20.9, -1.15, 1.15, -1.45, 1.45], 0.034, 90000, CM, { decals: [rot('Five-seveN', 9.35, -0.76, 2.9, 0.42, 1, cv, { peso: 600 }), rot('Mk3', 11.2, -0.66, 0.5, 0.2, 1, cv, { peso: 600 }), rot('cal. 5.7x28', 12.95, -0.76, 2.2, 0.36, 1, cv, { peso: 600 }), rot('FN HERSTAL BELGIUM', 11.25, -0.74, 5.0, 0.32, -1, cv, { peso: 500 })] }),
  C('canon', canon, [8.8, 21.1, -1.15, 0.85, -0.85, 0.85], 0.03, 16000, A, { decals: [rot('5.7x28', 9.95, 0.2, 1.35, 0.3, 1, 'pintura'), rot('', 11.6, 0.36, 0.44, 0.324, 1, 'pintura', FNO)] }),
  C('protector', protector, [20.6, 21.9, -0.8, 0.8, -0.8, 0.8], 0.022, 7000, A),
  C('muelle', muelle, [12.8, 20.1, -1.5, -0.4, -0.55, 0.55], 0.024, 14000, 'acero_claro'),
  C('nucleo', nucleo, [1, 3, -3, -1.1, -1.05, 1.05], 0.04, 3000, P),
  C('gatillo', gatillo, [8.5, 10.2, -5.75, -2.6, -0.5, 0.5], 0.018, 9000, P),
  C('selector', nucleoSel, [8.75, 10, -2.45, -1.15, -1.7, 1.7], 0.028, 4000, P, { extra: [1, -1].map((s) => ({ nodo: s > 0 ? 'giro_der' : 'giro_izq', pivote: [9.37, -1.8, 0], sdf: paleta(s), b: [-0.6, 1.5, -0.8, 0.6, s > 0 ? 1.4 : -2.1, s > 0 ? 2.1 : -1.4], cell: 0.018, tris: 7000, mat: P })) }),
  C('reten', reten, [4.3, 6.2, -2.5, -1.3, -1.95, -0.8], 0.02, 7000, A), C('desmontaje', desmontaje, [12.2, 13.95, -2.1, -1.0, -1.95, 1.0], 0.02, 9000, P), C('boton', boton, [6.1, 7.85, -6.4, -4.95, -1.8, 1.1], 0.022, 8000, P),
  C('mira_delantera', miraDel, [18.6, 20.1, 0.9, 2.05, -0.5, 0.5], 0.018, 5000, A, { extra: [{ mat: 'punto_blanco', plano: { x: 18.86, y: 1.62, z: 0, w: 0.2, h: 0.2, r: 1 } }] }),
  C('mira_trasera', miraTra, [0.8, 3.2, 0.9, 2.1, -1.15, 1.3], 0.02, 9000, A, { extra: [-0.55, 0.55].map((z) => ({ mat: 'punto_blanco', plano: { x: 0.93, y: 1.66, z, w: 0.2, h: 0.2, r: 1 } })) }),
  C('placa', placa, [3.2, 8.35, 0.6, 1.3, -1.05, 1.05], 0.025, 5000, A),
  C('visor', visor, [3.45, 8.15, 0.9, 3.85, -1.5, 1.5], 0.026, 38000, CM, { extra: [{ nodo: 'brillo_mas', pivote: [6.92, 2.05, 1.42], sdf: goma(1), b: [-0.8, 0.8, -0.9, 0.95, -0.2, 0.25], cell: 0.018, tris: 5000, mat: 'goma' }, { nodo: 'brillo_menos', pivote: [6.92, 2.05, -1.42], sdf: goma(-1), b: [-0.8, 0.8, -0.9, 0.95, -0.25, 0.2], cell: 0.018, tris: 5000, mat: 'goma' }, plano(7.0, 0, 2.45, 0, 1.96, 1.8, 'vidrio', { r: 0.6 }), plano(6.95, 0, 2.5, 0, 0.05, 0.05, 'reticula', { r: 1 })], decals: [rot('RMR', 5.65, 1.33, 0.62, 0.3, 1, 'pintura', { peso: 800 })] }),
  C('pasadores', pasadores, [0.3, 13.4, -3, -1.4, -1.55, 1.55], 0.03, 5000, A), C('chapa', chapa, [14.7, 18.2, -2.9, -2.2, 0.85, 1.2], 0.025, 1200, 'acero_claro'),
  C('linterna', linterna, [13.9, 20.1, -6.2, -3.25, -1.5, 1.5], 0.036, 26000, 'aluminio_negro', { extra: [plano(19.72, 1, LX, 0, 2.26, 2.26, 'lente', { r: 1 }), plano(19.6, 1, LX, 0, 0.6, 0.6, 'led', { r: 1 })].map((q) => ({ ...q, plano: { ...q.plano, al: 1 } })), decals: [rot('TLR-7 A', 16.5, LX, 1.7, 0.36, 1, 'pintura'), rot('STREAMLIGHT', 16.5, LX, 1.9, 0.24, -1, 'pintura')] }),
  C('silenciador', silenciador, [20.6, 36.7, -1.75, 1.75, -1.75, 1.75], 0.045, 34000, A, { decals: [rot('5.7x28', 29.5, 0.2, 2, 0.44, 1, 'grabado')] }),
];
export const MODELOS = modelosDe(CARGADORES);
export const ESCALA = 1;
export const FUENTE = 'Bahnschrift, Arial';
export const GRANO = { celda: 0.1, hueco: 0.35 };
/** Polímero arena con granulado moldeado y rótulos hundidos en tono tierra. */
export const MATERIALES = { coyote_rugoso: [0x957651, 0, 0.78, 'granulado', 1.35], tinta_oscura: [0x5b4630, 0, 0.66, null, 0, { tinta: 0.85 }] };
