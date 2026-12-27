// Aspecto exterior de la Taurus TX22. Volúmenes visuales sacados de fotos: el interior es macizo y simplificado, sin mecanismo.
import { abs, max, min, hypot, atan2, sin, cos, PI, span, cylX, extrude, smin, smax, pz, discoZ, discoY, capsula, rect, hunde, alza, resorteX, rot } from '../../tools/util.mjs';
import { modelosDe } from '../../tools/cargador-curvo.mjs';
import { exterior } from '../../src/data/curvo.js';
import { CARGADORES, INCL, ORIGEN } from '../datos/arma.js';
/** «TAURUS» en letra ancha de contorno, como en el armazón real. */
const TAU = { svg: '<text x="8" y="82" font-family="Arial" font-weight="800" font-size="94" fill="none" stroke="#fff" stroke-width="7">TAURUS</text>', vb: [0, 0, 437, 100] };
const CI = cos(INCL), SI = sin(INCL), Z22 = exterior('22lr') + 0.05;
const enMag = (x, y) => { const a = x - ORIGEN[0], b = y - ORIGEN[1]; return [a * CI - b * SI, -a * SI - b * CI]; };
/** Estrías inclinadas: `t` es la posición a lo largo de la corredera. */
const estrias = (d, t, y, az, l, w, y0, y1, h) => { for (const a of l) d = hunde(d, max(abs(t - a) - w, y - y1, y0 - y, 0.75 - az), h, 0.02); return d; };

// ---- Correderas ----
const PS = pz([[0.45, -1.0, 0.04], [0.52, -0.3, 0.1], [0.96, 0.66, 0.12], [1.32, 1.02, 0.12], [17.58, 1.02, 0.1], [17.83, 0.5, 0.12], [17.83, -1.0, 0.06]], 0.06);
const FACETA = pz([[11.6, 1.4], [13.6, 0.52], [18.4, 0.52], [18.4, 1.6], [11.6, 1.6]], 0.03), BAJO = pz([[6.6, -0.62], [12.9, -0.62], [13.5, -0.3], [18.4, -0.3], [18.4, -1.4], [6.2, -1.4]], 0.03);
function bloque(x, y, z) {
  const az = abs(z); let d = extrude(PS(x, y), z, 1.27, 0.05); d = smax(d, az * 0.82 + y * 0.572 - 1.2, 0.03);
  d = hunde(d, max(FACETA(x, y), 0.6 - az), 0.05, 0.03); d = hunde(d, max(BAJO(x, y), 0.9 - az), 0.035, 0.02);            // facetas del morro y bajo corrido
  const t = x - (y + 0.95) * 0.36; d = estrias(d, t, y, az, [1.62, 2.08, 2.54, 3.0, 3.46, 3.92], 0.135, -0.86, 0.55, 0.075); d = estrias(d, t, y, az, [13.72, 14.18, 14.64, 15.1, 15.56, 16.02], 0.135, -0.86, 0.42, 0.075);
  d = smax(d, -span(x, y, z, 1.35, 17.2, -1.5, -0.42, -0.97, 0.97, 0.12), 0.03); d = smax(d, -cylX(x, y, z, 7.5, 17.4, 0, 0, 0.76, 0.03), 0.03); if (x > 16.8) d = smax(d, 0.61 - hypot(y, z), 0.03);
  d = hunde(d, max(rect(x, y, 6.15, 7.35, 0.02, 0.24, 0.05), 0.9 - z), 0.05, 0.02);                                            // extractor
  return smax(d, -max(hypot(x - 2.75, y + 0.72) - 0.1, 1.05 - az), 0.01);
}
const corredera = (x, y, z) => { let d = bloque(x, y, z); d = smax(d, -max(rect(x, y, 7.44, 10.62, -0.52, 0.5, 0.3), 0.3 - z), 0.02); return hunde(d, max(abs(rect(x, y, 7.44, 10.62, -0.52, 0.5, 0.3) - 0.07) - 0.05, 0.9 - z), 0.03, 0.02); };
function competicion(x, y, z) { // corredera aligerada: recámara al aire, ranura superior y ventanas a los lados
  const az = abs(z); let d = bloque(x, y, z); d = smax(d, -max(rect(x, y, 7.44, 10.9, -0.46, 3, 0.25), 0.62 - z - 9 * max(0, y - 0.25)), 0.03); d = smax(d, -max(rect(x, y, 7.44, 10.9, 0.1, 3, 0.25), abs(z) - 9), 0.03);
  d = smax(d, -max(rect(x, z, 11.9, 15.75, -0.56, 0.56, 0.35), 0.1 - y), 0.03); d = smax(d, -max(rect(x, y, 11.6, 13.1, -0.32, 0.42, 0.3), 0.4 - az), 0.03); return smax(d, -span(x, y, z, 2.62, 7.16, 0.66, 2, -2, 2, 0.05), 0.02);
}
const placa = (x, y, z) => { const az = abs(z); let d = span(x, y, z, 2.65, 7.13, 0.64, 1.14, -0.98, 0.98, 0.05); d = smax(d, az * 0.82 + y * 0.572 - 1.27, 0.03); for (let i = 0; i < 5; i++) d = hunde(d, abs(x - 3.2 - i * 0.84) - 0.14, 0.1, 0.03); for (const s of [-1, 1]) { const r = hypot(x - 4.05, z - s * 0.48); d = smax(d, -max(r - 0.24, 0.98 - y), 0.01); d = min(d, max(discoY(x, y, z, 4.05, s * 0.48, 0.2, 0.8, 1.07, 0.02), -max(r - 0.09, 0.98 - y))); } return d; };
// ---- Armazón ----
const PU = pz([[0.0, -1.32, 0.08], [0.42, -1.03, 0.05], [17.77, -1.03, 0.04], [17.62, -2.5, 0.08], [17.35, -2.62, 0.06], [13.05, -2.8, 0.15], [12.6, -3.25, 0.1], [7.3, -3.25, 0.2], [2.4, -3.6, 0.2], [1.25, -2.42, 0.3], [0.12, -2.0, 0.25]], 0.05);
const PG = pz([[1.0, -2.2, 0.1], [1.9, -2.95, 0.4], [2.3, -3.7, 0.5], [2.1, -4.35, 0.7], [1.4, -5.4, 1.1], [0.5, -7.4, 1.4], [0.08, -8.7, 1.0], [0.0, -9.7, 0.8], [0.2, -10.8, 0.6], [0.72, -11.62, 0.1], [5.1, -11.3, 0.1], [5.24, -10.9, 0.1], [5.72, -9.73, 0.4], [6.25, -7.75, 0.6], [6.8, -5.5, 0.4], [7.05, -4.9, 0.2], [7.7, -3.4, 0.2], [7.9, -2.4, 0.1]], 0.05);
const GD = pz([[6.7, -4.9, 0.1], [7.44, -4.88, 0.15], [8.6, -5.32, 0.2], [12.52, -5.78, 0.12], [12.72, -5.4, 0.12], [12.5, -4.3, 0.3], [12.72, -3.3, 0.2], [13.2, -2.76, 0.1], [13.2, -2.4], [6.8, -2.4]], 0.05);
const HG = pz([[7.85, -2.86, 0.25], [11.75, -2.98, 0.2], [11.98, -3.3, 0.2], [11.76, -5.02, 0.15], [11.42, -5.35, 0.12], [8.8, -5.0, 0.3], [7.86, -4.3, 0.4], [7.62, -3.4, 0.4]], 0.05);
const PANEL = pz([[2.75, -4.15, 0.12], [5.55, -5.32, 0.2], [5.82, -5.85, 0.2], [4.75, -10.2, 0.2], [4.5, -10.72, 0.15], [1.05, -10.95, 0.2], [0.72, -9.9, 0.3], [0.86, -8.4, 0.5], [2.1, -5.55, 0.4]], 0.05);
const RESALTE = pz([[1.6, -4.0], [3.1, -3.6, 0.2], [6.0, -4.75, 0.2], [6.35, -5.9, 0.2], [5.25, -10.4, 0.2], [5.0, -13], [-1, -13], [-1, -8]], 0.04);
/** Cabeza de toro de la empuñadura: cuerno, oreja, hocico y cuerno bajo en un solo trazo, calcada de una foto lateral. */
const TORO = pz([[1.89, -8.82], [1.99, -8.89], [2.10, -8.99], [2.23, -9.06], [2.38, -9.15], [2.52, -9.21], [2.59, -9.31], [2.62, -9.48], [2.57, -9.65], [2.54, -9.78], [2.62, -9.84], [2.75, -9.95], [3.04, -10.13], [2.88, -10.19], [2.62, -10.21], [2.29, -10.19], [2.20, -10.25], [2.10, -10.34], [2.02, -10.47], [1.97, -10.61], [1.84, -10.67], [1.68, -10.59], [1.55, -10.47], [1.47, -10.38], [1.43, -10.19], [1.42, -10.04], [1.35, -9.83], [1.31, -9.65], [1.35, -9.44], [1.43, -9.62], [1.47, -9.72], [1.56, -9.83], [1.60, -9.93], [1.56, -10.09], [1.57, -10.27], [1.65, -10.39], [1.78, -10.43], [1.93, -10.42], [2.04, -10.27], [2.12, -10.16], [2.08, -10.05], [2.01, -9.96], [2.15, -10.02], [2.31, -10.08], [2.49, -10.10], [2.74, -10.10], [2.59, -10.01], [2.49, -9.92], [2.33, -9.75], [2.20, -9.58], [2.11, -9.48], [2.02, -9.42], [1.84, -9.45], [1.94, -9.32], [2.07, -9.31], [2.20, -9.38], [2.33, -9.52], [2.40, -9.66], [2.44, -9.54], [2.37, -9.38], [2.24, -9.24], [2.11, -9.11], [1.99, -8.99]], 0.008, 0.004);
export const rugosoArmazon = (x, y, z) => max(PANEL(x, y) + 0.03, 0.03 - TORO(x, y), 0.95 - abs(z));
const PINES = [[6.95, -1.5], [10.7, -1.42], [2.62, -2.55]], BM = (x, y) => { const c = cos(0.14), s = sin(0.14), a = (x - 6.2) * c - (y + 4.42) * s, b = (x - 6.2) * s + (y + 4.42) * c; return rect(a, b, -0.58, 0.58, -0.32, 0.32, 0.08); };
function grip(x, y, z) { const az = abs(z), palma = 0.13 * max(0, 1 - ((y + 8.1) / 4.2) ** 2); let d = smax(PG(x, y), az - 1.33 - palma, 0.52); if (y < -4.4) d = hunde(d, max(-RESALTE(x, y) + 0.0, RESALTE(x, y) - 0.09, 0.8 - az), 0.05, 0.03); const m = (y + 6 + x * 0.12) / 0.3, f = m - Math.round(m); if (y < -5.3 && y > -10.9 && az < 0.95) d = hunde(d, max(abs(f) * 0.3 - 0.05, az - 0.72), 0.045, 0.02); return d; }
function armazon(x, y, z) {
  const az = abs(z); let d = smin(extrude(PU(x, y), z, 1.32, 0.1), extrude(GD(x, y), z, 0.62, 0.14), 0.2); d = smin(d, grip(x, y, z), 0.14); d = smax(d, -HG(x, y), 0.07);
  let r = span(x, y, z, 13.3, 17.4, -2.98, -2.2, -1.03, 1.03, 0.06); for (const c of [14.4, 15.4, 16.4]) r = smax(r, -max(abs(x - c) - 0.22, y + 2.7), 0.02); r = smax(r, (az + abs(y + 2.66) * 0.9 - 1.24) * 0.74, 0.02); d = smin(d, r, 0.05);
  d = hunde(d, max(rect(x, y, 13.2, 17.25, -2.3, -2.16, 0.05), 1.0 - az), 0.06, 0.03); d = hunde(d, max(abs(y + 1.26 + max(0, x - 8.6) * 0.03) - 0.03, 3.8 - x, x - 17.2, 1.1 - az), 0.035, 0.02); // canto corrido bajo la corredera
  d = hunde(d, max(rect(x, y, 0.75, 4.35, -2.02, -1.0, 0.25), 1.1 - az), 0.08, 0.04);                                              // cajeado de la palanca
  d = hunde(d, max(PANEL(x, y), 0.95 - az), 0.045, 0.025); if (az > 0.95) { const q = max(PANEL(x, y), -TORO(x, y)); if (q < -0.05) d -= 0.01 * min(1, (-q - 0.05) * 12); } d = alza(d, max(TORO(x, y), 0.95 - az), 0.03, 0.01);
  d = alza(d, max(BM(x, y) - 0.13, 1.1 - az), 0.05, 0.06); d = smin(d, extrude(rect(x, y, 9.45, 10.75, -2.95, -2.25, 0.15), az - 1.28, 0.08, 0.04), 0.06);
  const [u, s] = enMag(x, y); d = smax(d, -max(rect(u, z, -1.93, 1.93, -Z22, Z22, 0.2), 0.4 - s), 0.03); d = smax(d, -span(x, y, z, 1.4, 12.4, -2.3, 0, -0.98, 0.98, 0.12), 0.03); d = smax(d, -span(x, y, z, 12.2, 17.1, -1.75, 0, -0.62, 0.62, 0.2), 0.03);
  d = smax(d, -span(x, y, z, 8.1, 9.5, -3.6, -2, -0.46, 0.46, 0.08), 0.03); d = smax(d, -max(BM(x, y) - 0.03, 0.45 - az), 0.02); d = smax(d, -max(rect(x, y, 9.68, 10.52, -2.78, -2.4, 0.06), 0.8 - az), 0.02);
  for (const [a, b] of PINES) d = smax(d, -max(hypot(x - a, y - b) - 0.14, 1.0 - az), 0.02); return d;
}
// ---- Cañones e interior simplificado ----
const tubo = (fin) => (x, y, z) => { let d = cylX(x, y, z, 7.5, 10.95, 0, 0, 0.72, 0.05); d = smin(d, cylX(x, y, z, 10.6, fin, 0, 0, 0.56, 0.05), 0.12); d = min(d, span(x, y, z, 7.5, 10.8, -0.95, -0.3, -0.5, 0.5, 0.08)); return smax(d, -max(hypot(y, z) - 0.285, 14 - x), 0.03); };
const canon = tubo(17.86);
function canonC(x, y, z) { let d = tubo(17.95)(x, y, z); d = min(d, cylX(x, y, z, 17.86, 19.0, 0, 0, 0.72, 0.1)); d = hunde(d, abs(x - 18.08) - 0.05, 0.05, 0.02); if (x > 17.9) { const a = atan2(z, y); d = hunde(d, max(abs(((a * 22) / (2 * PI)) % 1) - 0.2, abs(x - 18.45) - 0.26), 0.035, 0.02); } return smax(d, -max(hypot(y, z) - 0.285 - max(0, x - 18.75) * 0.9, 14 - x), 0.03); }
const muelle = (x, y, z) => { const Y = y + 1.0; return min(cylX(x, Y, z, 11.3, 17.0, 0, 0, 0.15, 0.04), resorteX(x, Y, z, 11.5, 16.7, 0.31, 0.06, 0.36), cylX(x, Y, z, 16.65, 17.05, 0, 0, 0.4, 0.05), cylX(x, Y, z, 11.25, 11.6, 0, 0, 0.4, 0.05)); };
const nucleo = (x, y, z) => { let d = span(x, y, z, 1.5, 2.7, -2.25, -1.2, -0.92, 0.92, 0.15); for (let i = 0; i < 2; i++) d = hunde(d, max(abs(y + 1.55 + i * 0.4) - 0.08, 0.6 - abs(z)), 0.08); return d; };
/** Módulo decorativo del FRT: una caja con placa de color y dos discos. Es una silueta abstracta, sin piezas móviles ni encajes. */
function frt(x, y, z) { const az = abs(z); let d = span(x, y, z, 7.95, 9.65, -2.28, -1.32, -0.6, 0.6, 0.12); d = hunde(d, max(abs(x - 8.8) - 0.6, abs(y + 1.8) - 0.3, 0.4 - az), 0.05, 0.03); for (const a of [8.42, 9.18]) d = min(d, discoZ(x, y, az, a, -1.8, 0.18, 0.4, 0.64, 0.03)); return d; }
// ---- Mandos ----
const PT = pz([[8.35, -2.55, 0.1], [9.35, -2.55, 0.1], [9.32, -3.5, 0.5], [9.55, -4.25, 0.4], [10.02, -4.82, 0.08], [9.92, -5.0, 0.06], [9.3, -4.85, 0.3], [8.72, -4.2, 0.5], [8.5, -3.4, 0.4]], 0.06, 0.02);
const LEN = pz([[8.95, -3.05, 0.1], [9.42, -3.05, 0.1], [9.42, -3.5, 0.4], [9.62, -4.2, 0.4], [9.9, -4.62, 0.05], [9.4, -4.5, 0.2], [9.05, -3.8, 0.3]], 0.05, 0.02);
const gatillo = (x, y, z) => { let d = extrude(PT(x, y), z, 0.4, 0.1); d = smin(d, discoZ(x, y, z, 8.85, -2.7, 0.36, -0.42, 0.42, 0.05), 0.1); return smax(d, -max(LEN(x, y) - 0.04, abs(z) - 0.15), 0.01); };
const lengueta = (x, y, z) => extrude(LEN(x, y), z, 0.12, 0.05), pasadorG = (x, y, z) => discoZ(x, y, z, 8.8, -3.12, 0.1, -0.425, 0.425, 0.02);
const ejeS = [3.75, -1.45];
const nucleoSel = (x, y, z) => { const az = abs(z); return min(discoZ(x, y, z, ...ejeS, 0.17, -1.32, 1.32, 0.03), extrude(hypot(x - ejeS[0], y - ejeS[1]) - 0.3, az - 1.27, 0.06, 0.02)); };
const PAL = pz([[0.34, 0.1, 0.12], [0.18, 0.34, 0.15], [-1.9, 0.4, 0.15], [-2.72, 0.34, 0.06], [-2.86, 0.1, 0.1], [-2.6, -0.12, 0.12], [-1.2, -0.42, 0.25], [0.1, -0.3, 0.15]], 0.05);
const paleta = (s) => (x, y, z) => { const w = z * s; let d = extrude(PAL(x, y), w - 1.42, 0.1, 0.04); d = smin(d, extrude(capsula(x, y, -2.45, 0.2, -0.6, 0.16, 0.13, 0.12), w - 1.58, 0.15, 0.07), 0.06); for (let i = 0; i < 7; i++) d = hunde(d, max(abs(x + 2.35 - i * 0.22) - 0.04, 1.66 - w), 0.05, 0.012); return d; };
function reten(x, y, z) { let d = extrude(rect(x, y, 4.95, 7.6, -1.62, -1.28, 0.12), z + 1.42, 0.1, 0.05); d = smin(d, extrude(rect(x, y, 5.0, 6.0, -1.6, -1.12, 0.12), z + 1.54, 0.15, 0.06), 0.05); for (let i = 0; i < 5; i++) d = hunde(d, max(abs(x - 5.17 - i * 0.16) - 0.035, z + 1.62), 0.05, 0.012); return min(d, span(x, y, z, 5.4, 5.95, -1.6, -1.2, -1.4, -0.85, 0.05)); }
const desmontaje = (x, y, z) => { const az = abs(z); let d = extrude(rect(x, y, 9.72, 10.48, -2.75, -2.43, 0.05), z, 1.42, 0.05); return hunde(d, max(abs(y + 2.6) - 0.05, 1.3 - az), 0.06, 0.02); };
function boton(x, y, z) { const az = abs(z); let d = extrude(BM(x, y), z, 1.44, 0.07); const a = (x - 6.2) * cos(0.14) - (y + 4.42) * sin(0.14); if (z < 0) for (let i = 0; i < 6; i++) d = hunde(d, max(abs(a + 0.42 - i * 0.17) - 0.04, 1.3 - az), 0.07, 0.012); return smax(d, 1.08 - az, 0.02); }
// ---- Miras, visor y boca ----
const PD = pz([[16.1, 0.98, 0.03], [16.28, 1.5, 0.08], [16.5, 1.56, 0.05], [17.25, 1.32, 0.1], [17.35, 0.98, 0.03]]), miraDel = (x, y, z) => extrude(PD(x, y), z, 0.17, 0.04);
const PR = pz([[0.95, 0.72, 0.05], [1.0, 1.18, 0.05], [1.2, 1.5, 0.06], [1.72, 1.5, 0.06], [1.9, 1.24, 0.1], [2.95, 1.12, 0.1], [3.0, 0.96, 0.04], [1.3, 0.96, 0.04]]);
function miraTra(x, y, z) { let d = extrude(PR(x, y), z, x < 1.95 ? 0.78 : 0.5, 0.05); d = smax(d, -max(abs(z) - 0.17, 1.2 - y, x - 2), 0.02); d = min(d, cylX(z, y - 1.2, x - 1.5, 0.74, 0.92, 0, 0, 0.16, 0.02)); d = smax(d, -max(abs(y - 1.2) - 0.03, 0.88 - z), 0.01); const r = hypot(x - 2.5, z); d = min(d, discoY(x, y, z, 2.5, 0, 0.22, 0.95, 1.24, 0.03)); return smax(d, -max(abs(z) - 0.03, r - 0.3, 1.19 - y), 0.01); }
const PVE = pz([[-1.02, 1.55, 0.2], [-1.02, 2.5, 0.35], [-0.6, 3.12, 0.3], [0.6, 3.12, 0.3], [1.02, 2.5, 0.35], [1.02, 1.55, 0.2]]), MAR = pz([[-1.32, 1.2, 0.1], [-1.32, 2.6, 0.45], [-0.75, 3.42, 0.35], [0.75, 3.42, 0.35], [1.32, 2.6, 0.45], [1.32, 1.2, 0.1]]), LAD = pz([[5.1, 1.2, 0.05], [5.55, 2.6, 0.4], [5.95, 3.5, 0.15], [6.75, 3.5, 0.2], [6.95, 1.2, 0.05]]);
function visor(x, y, z) { const az = abs(z); let d = smin(span(x, y, z, 2.78, 6.7, 1.14, 1.72, -1.27, 1.27, 0.14), max(LAD(x, y), MAR(z, y)), 0.14); d = smax(d, -max(PVE(z, y), 5.0 - x), 0.05); d = smax(d, -span(x, y, z, 3.3, 5.5, 1.62, 3, -0.85, 0.85, 0.2), 0.05); d = hunde(d, max(rect(x, y, 2.95, 5.0, 1.27, 1.33, 0.02), 1.15 - az), 0.04, 0.02); const r = hypot(x - 4.0, y - 1.48); return min(d, max(discoZ(x, y, z, 4.0, 1.48, 0.24, 1.2, 1.36, 0.03), -max(abs(x - 4.0) - 0.035, 1.3 - z))); }
const goma = (s) => (x, y, z) => { const w = z * s; let d = extrude(rect(x, y, -0.42, 0.42, -0.2, 0.2, 0.18), w, 0.1, 0.05); if (s > 0) d = alza(d, max(abs(x) - 0.035, abs(y) - 0.12), 0.03, 0.01); return alza(d, max(abs(y) - 0.035, abs(x) - 0.12), 0.03, 0.01); };
function compensador(x, y, z) { const az = abs(z), r = hypot(y, z); let d = cylX(x, y, z, 17.9, 21.4, 0, 0, 0.98, 0.1); d = smax(d, abs(y) - 0.9, 0.03); d = smax(d, -max(r - 0.32, 9 - x), 0.03); d = smax(d, -max(r - 0.75, x - 19.05), 0.02); for (const a of [19.7, 20.55]) { d = smax(d, -max(rect(x, y, a - 0.26, a + 0.26, 0.1, 2, 0.15), az - 0.5), 0.02); d = smax(d, -max(rect(x, y, a - 0.22, a + 0.22, -0.42, 0.42, 0.2), 0.4 - az), 0.02); } return hunde(d, abs(x - 19.1) - 0.04, 0.05, 0.02); }
function silenciador(x, y, z) { const r = hypot(y, z), a = atan2(z, y); let d = cylX(x, y, z, 17.9, 31.4, 0, 0, 1.27, 0.12); if (x > 18.2 && x < 20) d = hunde(d, max(abs(((((a * 18) / (2 * PI)) % 1) + 1) % 1 - 0.5) - 0.22, 1.05 - r), 0.06, 0.02); for (const c of [20.3, 30.7]) d = hunde(d, abs(x - c) - 0.05, 0.06, 0.02); d = smax(d, -max(r - 0.75, x - 19.05), 0.02); return smax(d, -max(r - 0.33, -9), 0.04); }
const LX = -3.98; function linterna(x, y, z) { const Y = y - LX, r = hypot(Y, z), a = atan2(z, Y); let d = cylX(x, Y, z, 13.9, 18.3, 0, 0, 0.92, 0.12); d = smin(d, cylX(x, Y, z, 16.9, 18.4, 0, 0, 1.12, 0.1), 0.1); d = smin(d, span(x, y, z, 13.8, 17.2, LX, -3.0, -0.95, 0.95, 0.15), 0.1); d = smax(d, -cylX(x, Y, z, 18.05, 19, 0, 0, 0.97, 0), 0.02); if (x > 17.1 && x < 18.1) d = hunde(d, max(abs(((((a * 14) / (2 * PI)) % 1) + 1) % 1 - 0.5) - 0.22, 0.95 - r), 0.05, 0.02); for (const s of [-1, 1]) d = smin(d, extrude(capsula(x, y, 13.7, LX + 0.4, 14.0, LX + 0.05, 0.28, 0.36), z - s * 0.6, 0.36, 0.1), 0.08); return d; }
const pasadores = (x, y, z) => { let d = 99; for (const [a, b] of PINES) d = min(d, discoZ(x, y, z, a, b, 0.125, -1.34, 1.34, 0.04)); return max(d, 1.08 - abs(z)); };
const plano = (x, _, y, z, w, h, mat, o = {}) => ({ mat, plano: { x, y, z, w, h, r: o.r ?? 0.2 } });

const C = (id, sdf, b, cell, tris, mat, o = {}) => ({ id, sdf, b, cell, tris, mat, ...o }), CM = 'aluminio_negro', P = 'polimero_negro', A = 'acero_negro';
const TX = '<path d="M4 6H78L70 24H49L30 74H8L27 24H-3Z" fill="#fff"/><path d="M84 6H108L116 28 138 6H166L128 42 146 74H120L111 55 91 74H62L101 39Z" fill="#fff"/>', rotTX = (y) => [1, -1].map((s) => rot('', 16.95, y, 0.92, 0.44, s, 'pintura', { svg: TX, vb: [-6, 0, 176, 80] }));
/** El toro va aparte, con malla fina: liso y apenas por encima del punteado. */
function toro(x, y, z) { return max(armazon(x, y, z) - 0.014, -armazon(x, y, z) - 0.05, TORO(x, y), 0.9 - abs(z)); }
export const PARTS = [
  C('armazon', armazon, [-0.1, 17.9, -11.8, -0.95, -1.6, 1.6], 0.038, 170000, P, { rugoso: rugosoArmazon, matRugoso: 'polimero_rugoso', extra: [{ sdf: toro, b: [1.2, 3.2, -10.75, -8.7, -1.65, 1.65], cell: 0.017, tris: 16000, mat: 'toro_tx' }], decals: [rot('', 13.5, -1.72, 1.75, 0.4, 1, 'grabado', TAU), rot('MIAMI, FL', 15.9, -1.74, 1.75, 0.28, 1, 'grabado', { peso: 500 }), rot('', 14.6, -1.72, 1.75, 0.4, -1, 'grabado', TAU)] }),
  C('corredera', corredera, [0.35, 17.95, -1.1, 1.1, -1.35, 1.35], 0.031, 90000, CM, { decals: [...rotTX(0.76), rot('TX22', 5.2, -0.5, 1.0, 0.3, -1, 'grabado', { peso: 700 })] }),
  C('corredera_comp', competicion, [0.35, 17.95, -1.1, 1.1, -1.35, 1.35], 0.031, 95000, CM, { decals: rotTX(0.76) }),
  C('canon', canon, [7.4, 18, -1.05, 0.85, -0.85, 0.85], 0.03, 14000, A, { decals: [rot('.22 LR', 8.9, 0.12, 1.1, 0.26, 1, 'pintura')] }),
  C('canon_comp', canonC, [7.4, 19.1, -1.05, 0.85, -0.85, 0.85], 0.028, 20000, A, { decals: [rot('.22 LR', 8.9, 0.12, 1.1, 0.26, 1, 'pintura')] }),
  C('muelle', muelle, [11.1, 17.2, -1.5, -0.5, -0.5, 0.5], 0.024, 13000, 'acero_claro'), C('nucleo', nucleo, [1.4, 2.8, -2.35, -1.1, -1.0, 1.0], 0.035, 3000, P),
  C('frt', frt, [7.85, 9.75, -2.4, -1.2, -0.72, 0.72], 0.022, 6000, 'naranja', { decals: [rot('FRT', 8.8, -1.52, 0.6, 0.18, 1, 'pintura', { peso: 800 })] }),
  C('gatillo', gatillo, [8.2, 10.15, -5.1, -2.2, -0.5, 0.5], 0.017, 10000, P, { extra: [{ nodo: 'gatillo_seguro', pivote: [0, 0, 0], sdf: lengueta, b: [8.8, 10, -4.75, -2.95, -0.2, 0.2], cell: 0.014, tris: 3000, mat: P }, { sdf: pasadorG, b: [8.65, 8.95, -3.27, -2.97, -0.46, 0.46], cell: 0.016, tris: 600, mat: 'acero_claro' }] }),
  C('selector', nucleoSel, [3.3, 4.2, -1.9, -1.0, -1.4, 1.4], 0.026, 3000, P, { extra: [1, -1].map((s) => ({ nodo: s > 0 ? 'giro_der' : 'giro_izq', pivote: [...ejeS, 0], sdf: paleta(s), b: [-3, 0.45, -0.6, 0.55, s > 0 ? 1.25 : -1.8, s > 0 ? 1.8 : -1.25], cell: 0.018, tris: 8000, mat: P })) }),
  C('reten', reten, [4.85, 7.7, -1.75, -1.0, -1.75, -0.8], 0.019, 6000, A), C('desmontaje', desmontaje, [9.6, 10.6, -2.85, -2.3, -1.5, 1.5], 0.02, 4000, A), C('boton', boton, [5.4, 7.0, -5.0, -3.85, -1.55, 1.55], 0.021, 7000, P),
  C('mira_delantera', miraDel, [16, 17.45, 0.9, 1.65, -0.25, 0.25], 0.015, 3500, P, { extra: [{ mat: 'punto_blanco', plano: { x: 16.22, y: 1.32, z: 0, w: 0.17, h: 0.17, r: 1 } }] }),
  C('mira_trasera', miraTra, [0.85, 3.1, 0.65, 1.6, -0.9, 1.0], 0.018, 9000, P, { extra: [-0.42, 0.42].map((z) => ({ mat: 'punto_blanco', plano: { x: 1.03, y: 1.32, z, w: 0.17, h: 0.17, r: 1 } })) }),
  C('placa', placa, [2.55, 7.25, 0.55, 1.25, -1.1, 1.1], 0.024, 9000, A),
  C('visor', visor, [2.7, 7.05, 1.05, 3.6, -1.42, 1.42], 0.025, 34000, 'aluminio_negro', { extra: [{ nodo: 'brillo_mas', pivote: [6.0, 1.95, 1.34], sdf: goma(1), b: [-0.5, 0.5, -0.3, 0.3, -0.2, 0.2], cell: 0.016, tris: 3000, mat: 'goma' }, { nodo: 'brillo_menos', pivote: [6.0, 1.95, -1.34], sdf: goma(-1), b: [-0.5, 0.5, -0.3, 0.3, -0.2, 0.2], cell: 0.016, tris: 3000, mat: 'goma' }, plano(6.3, 0, 2.34, 0, 1.96, 1.5, 'vidrio', { r: 0.5 }), plano(6.25, 0, 2.4, 0, 0.05, 0.05, 'reticula', { r: 1 })], decals: [rot('CRIMSON TRACE', 4.2, 1.5, 1.7, 0.16, -1, 'pintura', { peso: 700 })] }),
  C('compensador', compensador, [17.8, 21.5, -1.1, 1.1, -1.1, 1.1], 0.028, 18000, A), C('silenciador', silenciador, [17.8, 31.5, -1.4, 1.4, -1.4, 1.4], 0.04, 26000, A, { decals: [rot('.22 LR', 25.5, 0.15, 1.7, 0.4, 1, 'grabado')] }),
  C('pasadores', pasadores, [2.4, 10.95, -2.75, -1.2, -1.42, 1.42], 0.026, 4000, A),
  C('linterna', linterna, [13.2, 18.5, -5.2, -2.9, -1.25, 1.25], 0.034, 22000, 'aluminio_negro', { extra: [plano(18.18, 1, LX, 0, 1.88, 1.88, 'lente', { r: 1 }), plano(18.08, 1, LX, 0, 0.5, 0.5, 'led', { r: 1 })].map((q) => ({ ...q, plano: { ...q.plano, al: 1 } })) }),
];
export const MODELOS = modelosDe(CARGADORES);
export const ESCALA = 1;
export const FUENTE = 'Bahnschrift, Arial';
export const GRANO = { celda: 0.056, hueco: 0.3 };
export const MATERIALES = { polimero_rugoso: [0x212224, 0, 0.8, 'granulado', 1.2], grabado: [0x777a7f, 0.2, 0.55, null, 0, { tinta: 0.85 }] };
