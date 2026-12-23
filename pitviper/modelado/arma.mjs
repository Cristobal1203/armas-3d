// Aspecto exterior de la TTI Pit Viper. Volúmenes visuales: el interior es macizo y simplificado, sin mecanismo.
import { abs, max, min, hypot, atan2, sin, cos, PI, span, cylX, extrude, smin, smax, clamp, pz, discoZ, discoY, capsula, rect, hunde, alza, tornillo, resorteX, rot } from '../../tools/util.mjs';
import { modelosDe } from '../../tools/cargador-curvo.mjs';
import { exterior } from '../../src/data/curvo.js';
import { CARGADORES, INCL, ORIGEN } from '../datos/arma.js';
// Los contornos están en los puntos de la foto lateral; K los pasa a centímetros, con el eje del cañón en y = 0.
const K = 0.0512, X = (p) => (p - 70) * K, Y = (p) => (53 - p) * K, U = (x) => x / K + 70, V = (y) => 53 - y / K, px = (l, r = 0.06) => pz(l.map(([a, b, q = r]) => [X(a), Y(b), q]), r);
const CI = cos(INCL), SI = sin(INCL), Z9 = exterior('9mm') + 0.06, enMag = (x, y) => { const a = x - ORIGEN[0], b = y - ORIGEN[1]; return [a * CI - b * SI, -a * SI - b * CI]; };
/** Hueco del cargador: se estrecha arriba, como los labios. */
const hueco = (x, y, z) => { const [u, s] = enMag(x, y), h = s < 1.7 ? Z9 - (1.7 - s) * 0.42 : Z9; return max(rect(u, z, -1.93, 1.93, -h, h, 0.2), 0.35 - s); };
/** Cantos superiores en bisel de la corredera y el compensador. */
const bisel = (y, z) => abs(z) * 0.789 + y * 0.614 - 1.321;

// ---- Corredera ----
const PS = px([[69, 86, 0.03], [77.5, 38, 0.06], [79, 26.4, 0.05], [466, 26.2, 0.03], [466, 86, 0.03]]);
const PANEL = px([[187, 40.5], [322, 40.5], [307, 69.5], [173, 69.5]], 0.12), MARCO = px([[333, 41], [392, 41], [380, 67], [322, 67]], 0.16);
const V1 = px([[338, 45, 0.18], [361, 45, 0.14], [355, 62, 0.14], [329, 62, 0.2], [330, 54, 0.2]]), V2 = px([[368, 46, 0.16], [380.5, 46, 0.14], [377, 61, 0.2], [362, 62.5, 0.1]]);
function corredera(x, y, z) {
  const az = abs(z), a = U(x), b = V(y), t = a - (78 - max(b, 41)) * 0.6; let d = smax(extrude(PS(x, y), z, 1.16, 0.03), bisel(y, z), 0.015);
  d = hunde(d, max((abs(a - 287) - 113) * K, 0.52 - y), 0.065, 0.012);                                    // techo central rebajado
  for (const [c, w] of [[171.5, 2.4], [403, 2.4]]) d = hunde(d, max((abs(a - c) - w) * K, 0.5 - y), 0.09, 0.012);
  // Estrías: verticales en el techo y el bisel, inclinadas en el costado. Los dientes de abajo quedan a ras y pulidos.
  const zona = min(max(a - (b < 41 ? 171 : 171 - (b - 41) * 0.6), 60 - a), max(a - 480, (b < 58 ? 394 : 396 - (78 - b) * 0.6) - a)) * K; d = hunde(d, max(zona, (b - 59.5) * K, -0.3 - y, 0.4 - az), 0.055, 0.006);
  const surco = (c, tope) => { d = hunde(d, max((abs(t - c) - 3.3) * K * 0.86, (tope - b) * K, tope > 20 && tope < 40 ? 0.5 - az : -9), 0.115, 0.008); };
  if (a < 200) for (let i = 0; i < 6; i++) surco(82 + 13.4 * i, 29); else if (a > 315) for (let i = 0; i < 7; i++) surco(334 + 15.5 * i, i < 3 ? 68.5 : 0);
  d = hunde(d, max(PANEL(x, y), 0.9 - az), 0.06, 0.008); d = hunde(d, max(abs(PANEL(x, y) + 0.06) - 0.02, 0.9 - az), 0.085, 0.006); d = hunde(d, max(MARCO(x, y), 0.9 - az), 0.09, 0.012); d = smax(d, -max(min(V1(x, y), V2(x, y)), 0.3 - az), 0.02);
  d = smax(d, -max(min(rect(x, z, X(331), X(361), -0.3, 0.3, 0.16), rect(x, z, X(365.5), X(379), -0.3, 0.3, 0.16)), 0.3 - y), 0.02); d = hunde(d, max(rect(x, z, X(328.5), X(381.5), -0.38, 0.38, 0.2), 1 - y), 0.025, 0.01);  // ventanas del techo
  d = smax(d, -max(min(rect(x, y, 7.5, 11.0, 0.08, 2, 0.12), pz2(x, y)), -0.4 - z), 0.012); d = hunde(d, max(rect(x, y, 7.3, 11.2, -0.06, 2, 0.16), 0.9 - z), 0.03, 0.012);  // ventana de expulsión
  d = smax(d, -max(hypot(x - X(284), y - Y(78.6)) - 0.2, z + 0.9), 0.01); d = smax(d, -max(hypot(x - X(246), y - Y(78.6)) - 0.16, z + 0.9), 0.01);     // muescas del retén
  d = smax(d, -span(x, y, z, -0.2, X(160.5), 0.94, 2, -2, 2, 0.02), 0.01);                               // asiento de la mira trasera
  d = smax(d, -span(x, y, z, X(411), 20, 0.86, 2, -0.47, 0.47, 0.03), 0.015);                            // ranura de la mira delantera fija
  d = smax(d, -span(x, y, z, 1.45, 20, -1.6, -0.5, -0.92, 0.92, 0.1), 0.02); d = smax(d, -cylX(x, y, z, 7.5, 20, 0, 0, 0.79, 0.02), 0.02);
  if (x < 0.8) { const q = X(70 + (78 - b) * 0.2) - x; for (const w of [0.44, 0.92]) d = smax(d, -max(abs(az - w) - 0.018, abs(q) - 0.05, y - 0.55), 0.006); d = smax(d, -max(abs(hypot(y - 0.32, az - 0.68) - 0.13) - 0.018, abs(q) - 0.05), 0.006); }  // tapa del extractor
  d = smax(d, max(a - 447.4, b - 78.4) * K, 0.015);                                                       // el corte final deja limpios los extremos de las estrías
  return smax(d, -span(x, y, z, -1, 1.35, -1.5, 0.72, -0.34, 0.34, 0.08), 0.02);                          // paso del martillo
}
const pz2 = px([[215.5, 20], [290, 20], [284, 40], [284, 51, 0.1], [217, 51, 0.1], [217, 36]]);
/** Caras a ras del costado: quedan pulidas, más claras que lo fresado. */
export const pulido = (x, y, z) => max(1.132 - abs(z), y - 0.62)
// ---- Compensador, fijo al cañón ----
const PC = px([[448.2, 78.4, 0.03], [448.2, 26.2, 0.03], [489, 25.6, 0.06], [489.5, 61, 0.06], [479.6, 78.4, 0.04]]), BOCA = px([[455, 10], [455, 30, 0.12], [460, 33.8, 0.12], [480, 33.8, 0.14], [485.5, 29, 0.12], [486, 10]]);
function compensador(x, y, z) {
  const az = abs(z); let d = smax(extrude(PC(x, y), z, 1.16, 0.045), bisel(y, z), 0.025); d = min(d, smax(span(x, y, z, X(412.5), 19.6, 0.9, 1.37, -0.43, 0.43, 0.03), bisel(y, z), 0.02));
  d = smax(d, (x * 0.62 + az * 0.78 - 14.02), 0.03);                                                    // morro en cuña
  d = smax(d, -max(BOCA(x, y), az - 0.66), 0.03); d = smax(d, -span(x, y, z, X(459.5), X(481), 0.1, 2, -0.43, 0.43, 0.12), 0.03);
  d = smax(d, -max(capsula(x, y, X(465.5), Y(46), X(460.5), Y(53), 0.105), 0.3 - az), 0.015); d = hunde(d, max(capsula(x, y, X(465.5), Y(46), X(460.5), Y(53), 0.17), 0.9 - az), 0.03, 0.02);
  d = smax(d, -cylX(x, y, z, 19, 19.7, 0, 0, 0.7, 0.02), 0.01); d = smax(d, -(hypot(y, z) - 0.5), 0.02); return smax(d, hypot(y, z) < 0.9 ? 0.62 - hypot(y, z) - (21.46 - x) : -9, 0.02);
}
// ---- Armazón metálico ----
const FR = px([[72, 78.9, 0.03], [479.4, 78.9, 0.03], [463.5, 106.5, 0.08], [458, 108.7, 0.1], [381, 108.7, 0.02], [381, 106.4, 0.02], [369, 106.4, 0.02], [369, 108.7, 0.02], [172, 108.7, 0.1], [160, 125, 0.2], [104, 142, 0.2], [82, 153, 0.2], [84, 121, 0.3], [72, 86, 0.2]]);
const FAJA = px([[287, 97, 0.1], [300, 90, 0.08], [451, 90, 0.08], [462, 98, 0.1], [460, 101, 0.05], [296, 102, 0.08]]);
function armazon(x, y, z) {
  const az = abs(z); let d = extrude(FR(x, y), z, 1.2, 0.06); d = smax(d, (az * 0.8 - max(y, -2.86) * 0.6 - 2.5), 0.05); d = smax(d, (x * 0.62 + az * 0.78 - 13.75), 0.03);
  d = hunde(d, max(FAJA(x, y), 0.8 - az), 0.17, 0.03); d = hunde(d, max(abs(V(y) - 97) * K - 0.05, FAJA(x, y) + 0.12, 0.7 - az), 0.24, 0.02);
  d = hunde(d, max(rect(x, y, X(172), X(252), Y(99.5), Y(70), 0.12), z + 0.9), 0.05, 0.02);                // rebaje del retén
  d = smax(d, -hueco(x, y, z), 0.02); d = smax(d, -span(x, y, z, 1.45, 9.6, -2.35, 0, -0.9, 0.9, 0.1), 0.03); d = smax(d, -cylX(x, y + 1.1, z, 9, 19.2, 0, 0, 0.5, 0.03), 0.02); d = smax(d, -span(x, y, z, 9, 19.2, -1.2, 0, -0.5, 0.5, 0.03), 0.02);
  d = smax(d, -span(x, y, z, -1, 1.9, -2.2, 0, -0.34, 0.34, 0.05), 0.02); return hunde(d, max(hypot(x - 8.86, y + 1.8) - 0.26, 0.9 - z), 0.06, 0.02);
}
// ---- Empuñadura con guardamonte ----
const GP = px([[104, 94, 0.35], [113, 84.5, 0.4], [152, 84, 0.55], [165, 91, 0.45], [171, 105, 0.2], [196, 106.5, 0.1], [196, 150, 0.6], [187, 162, 0.5], [174, 168, 0.35], [169, 180, 0.2], [138, 292, 0.08], [28, 268, 0.08], [61, 183, 0.3], [79, 150, 0.6], [95, 137, 0.25], [101, 118, 0.6]]);
const GD = px([[165, 104], [284, 106, 0.15], [275.5, 118, 0.35], [274.6, 156, 0.2], [266, 165.6, 0.3], [180, 166, 0.3], [165, 150]]), HG = px([[201, 110, 0.3], [250, 107.6, 0.3], [263, 118, 0.6], [266, 135, 0.6], [262, 149, 0.45], [250, 157.4, 0.35], [206, 158, 0.35], [195, 149, 0.6], [191, 133, 0.8], [194, 118, 0.4]]);
const PUNT = px([[115, 89, 0.3], [152, 88, 0.45], [162, 95, 0.35], [166, 116, 0.5], [157, 163, 0.4], [121, 286.5, 0.08], [36, 268, 0.08], [70, 183, 0.3], [94, 140, 0.4], [106, 108, 0.6]]), TORN = [[139, 109], [85, 262]].map(([a, b]) => [X(a), Y(b)]);
export const rugoso = (x, y, z) => min(max(-0.14 - frente(x, y), abs(z) - 1.0), panelRug(x, y, z)), panelRug = (x, y, z) => max(PUNT(x, y) + 0.03, 1.0 - abs(z), ...TORN.map(([a, b]) => 0.47 - hypot(x - a, y - b)));
/** Franja delantera de la empuñadura, también punteada. */
const frente = (x, y) => { const a = U(x), b = V(y); return b > 186 && b < 286 ? (((a - 169) * 112 + (b - 180) * 31) / 116.2) * K : -9; };
const azar = (i, j, k) => { const v = sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453; return v - Math.floor(v); };
/** Punteado hecho a mano: bultos irregulares, ninguno alineado con otro. Va de -1 a 1. */
const grano = (x, y) => { const u = x / 0.088, v = y / 0.088, i = Math.floor(u), j = Math.floor(v); let m = 9; for (let p = -1; p < 2; p++) for (let q = -1; q < 2; q++) m = min(m, hypot(i + p + azar(i + p, j + q, 1) - u, j + q + azar(i + p, j + q, 2) - v)); return 1 - min(1, m * 1.25) * 2; };
function empunadura(x, y, z) {
  const az = abs(z), palma = 0.1 * max(0, 1 - ((y + 7) / 4.5) ** 2), w = 1.5 + palma - 0.55 * clamp((x - 4.9) / 1.5, 0, 1); let d = smax(GP(x, y), az - w, 0.42); d = smin(d, extrude(GD(x, y), z, 0.62, 0.15), 0.2); d = smax(d, -HG(x, y), 0.06);
  const q = PUNT(x, y); d = hunde(d, max(abs(q) - 0.025, 1.0 - az), 0.05, 0.015); if (az > 0.95 && q < -0.05) d -= 0.027 * min(1, (-q - 0.05) * 10) * grano(x, y);
  for (const [a, b] of TORN) d = hunde(d, max(hypot(x - a, y - b) - 0.46, 0.9 - az), 0.14, 0.02);
  if (x > X(268)) d = hunde(d, max(abs(y - 0.15 * Math.round(y / 0.15)) - 0.035, Y(158) - y, y - Y(122)), 0.045, 0.01);
  const fr = frente(x, y); if (fr > -0.16 && az < 1.02) d -= 0.022 * min(1, (1.02 - az) * 8) * grano(z + 3, y);
  d = smax(d, -hueco(x, y, z), 0.02); return smax(d, -max(hypot(x - X(175), y - Y(151)) - 0.56, z + 1.1), 0.02);
}
// Dorso cuadriculado (alojamiento del muelle real, dorso de la empuñadura)
const DS = px([[58.5, 185, 0.12], [73, 182, 0.05], [44, 267, 0.05], [27, 266.5, 0.12]]);
function dorso(x, y, z) { const p = DS(x, y), s = (x * 0.37 + y * 0.93); let d = extrude(p, z, 1.02, 0.35); if (d > -0.08) { const f = (q) => abs(q / 0.15 - Math.round(q / 0.15)) * 2; d += 0.035 * (1 - min(f(s), f(z)) * 1.2); } return d; }
// ---- Brocal ----
const BR = px([[25, 267.5, 0.1], [139, 291.6, 0.1], [149, 302, 0.35], [151.5, 313, 0.3], [146, 320.4, 0.25], [132, 320.4, 0.2], [40, 298.5, 0.2], [17.5, 290.5, 0.12], [21, 277, 0.3]]);
/** Embudo de recarga: cintura cóncava bajo la empuñadura, labio ancho y redondeado, faceta en diagonal a los lados y escalones torneados delante. */
function brocal(x, y, z) {
  const [u, s] = enMag(x, y), az = abs(z), t0 = clamp((s - 10.7) / 1.6, 0, 1), t = t0 * t0 * (3 - 2 * t0), w = 1.6 + 0.47 * t; let d = smax(BR(x, y), az - w, 0.2);
  d = smax(d, hypot(max(u - 0.7, 0), az) - 1.74 - 0.52 * t, 0.1);                 // frente redondeado, como la proa de un barco
  d = hunde(d, max(-(s - 11.72 + (u - 0.2) * 0.17), 1.35 - az, u - 1.7), 0.085, 0.07);                          // faceta: bajo la diagonal queda el labio en relieve
  if (u > 1.7) for (const q of [11.22, 11.5]) d = hunde(d, abs(s - q - (u - 2.6) * 0.12) - 0.03, 0.04, 0.02);  // escalones de la proa
  const g = 0.5 * clamp((s - 11.0) / 1.9, 0, 1) ** 1.5; d = smax(d, -rect(u, z, -1.95 - g * 0.8, 1.98 + g, -Z9 - g, Z9 + g, 0.2 + g * 0.5), 0.07);
  d = hunde(d, max(abs(s - 10.98 + u * 0.02) - 0.022, 1.2 - az), 0.035, 0.012); return hunde(d, max(hypot(x - X(43), y - Y(282)) - 0.2, 1.2 - az), 0.1, 0.02);
}
// ---- Cola de castor ----
const CT = px([[16.6, 84, 0.03], [22, 87, 0.1], [36, 93, 0.3], [55, 94.5, 0.4], [69, 82, 0.15], [74, 78.9, 0.05], [101, 79, 0.05], [104, 93, 0.3], [101, 109, 0.5], [88, 121.5, 0.2], [83, 137, 0.1], [80, 152, 0.4], [64, 180.5, 0.08], [59, 180, 0.06], [71, 156, 0.6], [76.5, 141, 0.7], [76, 129, 0.8], [70, 117.5, 0.7], [61, 110, 0.5], [46, 103.5, 0.4], [28, 97, 0.3]]);
function cola(x, y, z) { const a = U(x); let d = smax(CT(x, y), abs(z) - 1.12 + 0.35 * clamp((62 - a) / 45, 0, 1) + 0.12 * clamp((V(y) - 120) / 30, 0, 1), 0.22); d = hunde(d, max(hypot((x - X(32)) / 1.7, z) - 0.42, Y(96) - y), 0.06, 0.05); return smax(d, -max(abs(z) - 0.36, X(56) - x, y - 3, Y(92) - y), 0.05); }
// ---- Cañón e interior simplificado ----
/** Estrías del cañón: diez canales rectos con los extremos redondeados, finas marcas de torno en la recámara y estriado interior a la vista en la boca. */
const CANALES = 10, PASO = (2 * Math.PI) / CANALES;
function canon(x, y, z) {
  const r = hypot(y, z), th = Math.atan2(z, y), rep = (t, p) => t - p * Math.round(t / p); let d = cylX(x, y, z, 7.46, 11.2, 0, 0, 0.75, 0.03); d = smin(d, cylX(x, y, z, 11, 19.55, 0, 0, 0.66, 0.03), 0.06);
  d = smax(d, 0.125 - hypot(max(11.95 - x, x - 18.75, 0), rep(th, PASO) * 0.66, r - 0.7), 0.018);
  if (r > 0.6 && y > -0.2) for (const [a, b] of [[7.62, 8.5], [10.05, 10.95]]) if (x > a - 0.1 && x < b + 0.1) d = hunde(d, max(abs(rep(x - a, 0.11)) - 0.02, a - x, x - b), 0.014, 0.012);
  for (const c of [11.55, 19.15]) d = hunde(d, abs(x - c) - 0.035, 0.03, 0.012);
  d = min(d, span(x, y, z, 7.46, 10.4, -1.0, -0.3, -0.45, 0.45, 0.06)); return smax(d, -max(r - 0.45 - 0.035 * clamp(Math.cos(6 * (th + x * 0.5)) * 2.5, -1, 1), 17 - x), 0.012);
}
const muelle = (x, y, z) => { const q = y + 1.1; return min(cylX(x, q, z, 10.6, 19.1, 0, 0, 0.14, 0.03), resorteX(x, q, z, 10.9, 18.8, 0.31, 0.06, 0.34), cylX(x, q, z, 18.8, 19.12, 0, 0, 0.4, 0.04), cylX(x, q, z, 10.55, 10.9, 0, 0, 0.4, 0.04)); };
const nucleo = (x, y, z) => { let d = span(x, y, z, 7.4, 8.9, -2.3, -1.4, -0.8, 0.8, 0.12); for (let i = 0; i < 2; i++) d = hunde(d, max(abs(y + 1.65 + i * 0.4) - 0.08, 0.5 - abs(z)), 0.08); return d; };
// ---- Mandos ----
const TR = px([[205, 106, 0.05], [221, 106, 0.05], [218.4, 124, 0.7], [218.2, 141, 0.7], [220.6, 158.4, 0.05], [206, 156.4, 0.1], [199.4, 146, 0.3], [197.6, 132, 0.5], [200, 116, 0.3]], 0.05), VT = [[[207, 113], [214.6, 113], [213.2, 122.4], [203.6, 122.4]], [[201.8, 127], [213, 127], [213, 139], [202, 139]], [[203.6, 143.6], [213.4, 143.6], [214.8, 153], [207.6, 152]]].map((l) => px(l, 0.08));
const gatillo = (x, y, z) => { let d = extrude(TR(x, y), z, 0.34, 0.06); for (const v of VT) d = smax(d, -v(x, y), 0.02); return d; };
const EJE = [X(90), Y(101)], PALA = pz([[-0.5, 0.42], [-0.12, 0.8], [0.55, 1.03], [2.1, 1.02], [2.1, 0.78], [0.68, 0.72], [0.1, 0.5], [-0.32, 0.27]], 0.05), PLACA = pz([[-0.42, 0.4], [0.62, 0.76], [0.66, 0.05], [0.25, -0.55], [-0.2, -0.55], [-0.42, -0.05]], 0.12);
const ejeSeguro = (x, y, z) => { let d = discoZ(x, y, z, ...EJE, 0.17, -1.3, 1.3, 0.02); return min(d, max(hypot(x - EJE[0], y - EJE[1]) - 0.3, abs(abs(z) - 1.24) - 0.08)); };
const palanca = (s) => (x, y, z) => { const w = z * s; let d = extrude(PLACA(x, y), w - 1.36, 0.1, 0.03); d = smin(d, extrude(PALA(x, y), w - 1.62, 0.36, 0.06), 0.05); for (let i = 0; i < 8; i++) d = hunde(d, max(abs(x - 0.75 - i * 0.16) - 0.035, 0.9 - y), 0.05, 0.01); return min(d, extrude(hypot(x, y) - 0.2, w - 1.44, 0.08, 0.02)); };
const RT = px([[176, 80, 0.05], [197, 80.6, 0.08], [201, 79.6, 0.05], [237, 80.6, 0.15], [246, 85, 0.2], [248, 91, 0.2], [243, 98.4, 0.15], [230, 98.4, 0.2], [206, 94.6, 0.1], [202, 97.6, 0.05], [176, 97.6, 0.05]]), DEDO = px([[174, 91.4], [205, 93.4], [205, 97.8], [175, 97.8]], 0.05);
const reten = (x, y, z) => { let d = extrude(RT(x, y), z + 1.31, 0.12, 0.04); d = smin(d, extrude(DEDO(x, y), z + 1.55, 0.3, 0.06), 0.05); for (let i = 0; i < 8; i++) d = hunde(d, max(abs(x - X(177.5) - i * 0.18) - 0.035, z + 1.4, Y(94) - y - 0.05), 0.05, 0.01); return min(d, discoZ(x, y, z, 8.86, -1.8, 0.19, -1.35, 1.26, 0.03)); };
function boton(x, y, z) { const a = x - X(175), b = y - Y(151); let d = extrude(hypot(a, b) - 0.5, z + 1.38, 0.24, 0.06); const f = (q) => abs(q / 0.17 - Math.round(q / 0.17)) * 0.17; if (hypot(a, b) < 0.42) d = hunde(d, max(0.03 - 0.0, z + 1.5) > 0 ? max(min(f(a + b), f(a - b)) - 0.02, z + 1.45) : min(f(a + b), f(a - b)) - 0.02, 0.05, 0.01); return min(d, placaDer(x, y, z)); }
const placaDer = (x, y, z) => { let d = extrude(min(capsula(x, y, X(171), Y(147), X(180), Y(150), 0.27), hypot(x - X(186), y - Y(151)) - 0.3), z - 1.33, 0.13, 0.03); const h = hypot(x - X(186), y - Y(151)); d = hunde(d, max(abs(h - 0.22) - 0.018, 1.3 - z), 0.03, 0.006); return hunde(d, max(abs(x - X(186)) - 0.035, h - 0.18, 1.3 - z), 0.07, 0.006); };
// Martillo de aro, centrado en su eje: gira cuando la corredera lo empuja
const MP = [X(89), Y(87)], mx = (l, r) => pz(l.map(([a, b, q = r]) => [X(a) - MP[0], Y(b) - MP[1], q]), r), ARO = mx([[58.5, 48, 0.3], [61, 40, 0.3], [70, 38.5, 0.2], [90, 41, 0.1], [86, 62, 0.1]], 0.1), TALLO = mx([[81, 41], [92, 42], [95, 86], [92, 91], [85, 91], [83, 86]], 0.08);
const martillo = (x, y, z) => { const o = ARO(x, y); let d = extrude(abs(o + 0.055) - 0.055, z, 0.3, 0.03); if (o > -0.03 && x < X(66) - MP[0]) { const g = atan2(y - 1.95, x + 1.15) * 5.2; d = max(d, o + 0.028 * (0.5 + 0.5 * cos(g * 2 * PI))); } d = smin(d, extrude(TALLO(x, y), z, 0.27, 0.03), 0.05); return smax(d, -max(rect(x, y, -0.1, 0.12, 0.45, 0.8, 0.05), -0.2 + abs(z) - 0.0), 0.02); }, ejeMartillo = (x, y, z) => discoZ(x, y, z, ...MP, 0.14, -1.24, 1.24, 0.03);
// ---- Miras ----
const PLT = px([[77.6, 35.6, 0.02], [77.6, 24, 0.06], [84, 19.8, 0.05], [151, 19.8, 0.05], [156.5, 26, 0.06], [160.2, 28, 0.04], [160.2, 35.6, 0.02]]), HOJA = px([[75, 14.4], [77.4, 14], [82.6, 15.4], [83.4, 35.6], [76.4, 35.6]], 0.03);
function miraTra(x, y, z) {
  const az = abs(z), a = U(x); let d = smax(extrude(PLT(x, y), z, 0.9, 0.03), az * 0.789 + y * 0.614 - 1.43, 0.015); d = min(d, extrude(HOJA(x, y), z, 0.86, 0.04)); d = smax(d, -max(az - 0.17, 1.52 - y, a - 86), 0.012);
  if (a < 79) d = hunde(d, max(abs(y - 0.1 * Math.round(y / 0.1)) - 0.022, a - 78.5), 0.03, 0.006);
  if (y > 1.4 && a > 90) { d = hunde(d, max(rect(x, z, X(107), X(149), -0.5, 0.5, 0.06), 1.5 - y), 0.035, 0.006); const p = x - X(119), h = hypot(p, z), g = atan2(z, p) * 24 / (2 * PI); d = hunde(d, max(abs(h - 0.37) - 0.02, 1.4 - y), 0.05, 0.006); d = hunde(d, max(abs(h - 0.31) - 0.03, abs(g - Math.round(g)) - 0.22, 1.4 - y), 0.035, 0.006); d = hunde(d, max(abs(p * 0.8 - z * 0.6) - 0.035, h - 0.27, 1.4 - y), 0.09, 0.006); }
  for (const c of [X(91)]) { const h = hypot(x - c, y - Y(26.5)); d = hunde(d, max(h - 0.21, 0.4 - az), 0.05, 0.01); d = hunde(d, max(abs(x - c - (y - Y(26.5)) * 0.5) - 0.03, h - 0.17, 0.4 - az), 0.09, 0.006); } d = hunde(d, max(hypot(x - X(84.5), y - Y(23)) - 0.06, 0.4 - az), 0.06, 0.006); return alza(d, max(hypot(x - X(148), y - Y(27)) - 0.07, 0.4 - az), 0.035, 0.02);
}
const P1 = px([[414.6, 16.4], [419.4, 16.4], [421.5, 27.4], [413, 27.4]], 0.03), P2 = px([[441.4, 17], [446.4, 16.6], [448, 27.4], [439.5, 27.4]], 0.03), miraDel = (x, y, z) => { let d = min(extrude(P1(x, y), z, 0.19, 0.04), extrude(P2(x, y), z, 0.19, 0.04)); d = min(d, span(x, y, z, X(413), X(448), 1.33, 1.46, -0.3, 0.3, 0.03)); return smax(d, -max(hypot(y - 1.68, z) - 0.085, -9), 0.005); }, fibra = (x, y, z) => cylX(x, y - 1.68, z, X(414.7), X(446.4), 0, 0, 0.095, 0.02);
const VY = 3.55; function visor(x, y, z) { const az = abs(z), r = hypot(y - VY, z); let d = span(x, y, z, 0.95, 5.9, 1.71, 2.75, -1.35, 1.35, 0.18); d = smin(d, extrude(r - 1.68, x - 4.95, 0.62, 0.12), 0.15); d = smax(d, -max(r - 1.36, 4.2 - x), 0.03); d = smax(d, -span(x, y, z, 1.7, 4.4, 2.35, 4, -0.95, 0.95, 0.2), 0.06); d = smax(d, -(r - 1.36), 0.05); d = hunde(d, max(hypot(x - 2.4, y - 2.2) - 0.36, 1 - az), 0.05, 0.02); return alza(d, max(hypot(x - 4.95, z) - 0.62, 4.6 - y), 0.09, 0.03); }
const tornillos = (x, y, z) => { let d = 9; const w = abs(z); for (const [a, b] of TORN) d = min(d, tornillo(x, y, w, a, b, 0.4, 1.62, 0.36)); return min(d, tornillo(x, y, w, X(43), Y(282), 0.17, 1.98, 0.2)); };
const pasadores = (x, y, z) => { let d = discoZ(x, y, z, X(268), Y(115), 0.24, -0.67, 0.67, 0.03); return smax(d, -max(hypot(x - X(268), y - Y(115)) - 0.1, 0.55 - abs(z)), 0.01); };

const C = (id, sdf, b, cell, tris, mat, o = {}) => ({ id, sdf, b, cell, tris, mat, ...o }), D = 'dlc', A = 'aluminio_negro', T = 'acero_negro', g = 'grabado_claro';
const TTI = '<path fill="#fff" d="M0 0H100L89 22H70L73 14H84L88 7H12L16 14H33L50 72 57 50H66L50 100 25 22H11Z"/><path fill="#fff" d="M57 22H80L76 30H66L64 36H75L71 44H62L59 53H52Z"/>', LEMA = (t) => `<text x="2" y="34" transform="scale(1.5 1)" font-family="Bahnschrift, Arial, sans-serif" font-weight="500" font-size="44" fill="#fff">${t}</text>`, plano = (x, y, z, w, h, mat, r) => ({ mat, plano: { x, y, z, w, h, r } });
const VIPER = '<g fill="#fff" transform="skewX(-14)"><path d="M40 4h52c20 0 24 12 20 27-4 16-14 24-34 24H60l-8 30H30L46 24H36Zm28 18-5 17h14c6 0 9-3 11-9s0-8-6-8Z"/><text x="112" y="85" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="46" textLength="42">IT</text><text x="170" y="85" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="50" textLength="180">VIPER</text></g>';
export const PARTS = [
  C('armazon', armazon, [0, 21.2, -5.25, -1.2, -1.3, 1.3], 0.03, 95000, D, { decals: [rot('2011', 6.0, -2.05, 1.05, 0.55, 1, 'pintura', { peso: 700 }), rot('TTI 000019', 15.2, -1.62, 2.2, 0.26, 1, g), rot('9x19', 11.6, -1.62, 0.9, 0.26, 1, g)] }),
  C('empunadura', empunadura, [-2.3, 11, -12.4, -1.5, -1.75, 1.75], 0.03, 300000, 'polimero_pv', { rugoso, matRugoso: 'polimero_punteado' }),
  C('dorso', dorso, [-2.4, 0.3, -11.1, -6.5, -1.15, 1.15], 0.03, 26000, T),
  C('brocal', brocal, [-2.9, 4.4, -13.9, -10.8, -2.25, 2.25], 0.028, 46000, D),
  C('cola', cola, [-2.9, 1.9, -6.7, -1.2, -1.2, 1.2], 0.03, 20000, T),
  C('corredera', corredera, [-0.1, 19.5, -1.4, 1.5, -1.25, 1.25], 0.0215, 230000, D, { rugoso: pulido, matRugoso: 'dlc_pulido', decals: [rot('', 10.8, -0.12, 1.15, 1.05, -1, g, { svg: TTI, vb: [0, 0, 100, 100] }), rot('', 8.35, 0.1, 3.7, 0.3, -1, g, { svg: LEMA('TARAN TACTICAL'), vb: [0, 0, 500, 40] }), rot('', 8.35, -0.32, 2.3, 0.21, -1, g, { svg: LEMA('INNOVATIONS'), vb: [0, 0, 420, 40] }), rot('', 7.4, -0.42, 3.3, 0.88, 1, g, { svg: VIPER, vb: [10, 0, 345, 92] }), rot(' ', 11.7, -0.05, 0.75, 0.7, 1, g, { svg: TTI, vb: [0, 0, 100, 100] }), rot('', 11.9, 0, 0.75, 0.75, 1, 'grabado', { cara: 'arriba', giro: -PI / 2, svg: TTI, vb: [0, 0, 100, 100] })] }),
  C('compensador', compensador, [17.4, 21.6, -1.4, 1.5, -1.25, 1.25], 0.022, 42000, D, { rugoso: pulido, matRugoso: 'dlc_pulido' }),
  C('canon', canon, [7.3, 19.7, -1.1, 0.85, -0.85, 0.85], 0.02, 60000, 'cobre_dlc', { decals: [rot('9 x 19', 9.2, 0, 1.3, 0.3, 1, 'tinta_oscura', { cara: 'arriba', peso: 400 })] }),
  C('muelle', muelle, [10.4, 19.3, -1.6, -0.6, -0.5, 0.5], 0.022, 14000, 'acero_claro'), C('nucleo', nucleo, [7.3, 9, -2.4, -1.3, -0.9, 0.9], 0.035, 2500, 'polimero_negro'),
  C('gatillo', gatillo, [6.3, 7.9, -5.6, -2.6, -0.42, 0.42], 0.018, 11000, 'dlc'),
  C('selector', ejeSeguro, [0.6, 1.5, -2.9, -2, -1.45, 1.45], 0.024, 3000, T, { extra: [1, -1].map((s) => ({ nodo: s > 0 ? 'giro_der' : 'giro_izq', pivote: [...EJE, 0], sdf: palanca(s), b: [-0.65, 2.3, -0.7, 1.2, s > 0 ? 1.15 : -2.1, s > 0 ? 2.1 : -1.15], cell: 0.02, tris: 8000, mat: T })) }),
  C('reten', reten, [5.2, 9.3, -2.4, -1.25, -1.95, 1.35], 0.022, 9000, T), C('boton', boton, [4.7, 6.5, -5.7, -4.3, -1.75, 1.6], 0.018, 11000, T),
  C('martillo', ejeMartillo, [0.7, 1.3, -2, -1.4, -1.35, 1.35], 0.022, 1500, T, { extra: [{ nodo: 'martillo_eje', pivote: [...MP, 0], sdf: martillo, b: [-1.8, 0.5, -0.4, 2.7, -0.36, 0.36], cell: 0.0145, tris: 18000, mat: 'cobre_dlc' }] }),
  C('mira_trasera', miraTra, [0.1, 4.8, 0.8, 2.1, -1.0, 1.0], 0.0165, 30000, T, { decals: [rot('UP', X(141), 0, 0.3, 0.16, 1, 'grabado', { cara: 'arriba', giro: -PI / 2 }), rot('', X(97), 0, 0.5, 0.5, 1, 'grabado', { cara: 'arriba', giro: -PI / 2, svg: TTI, vb: [0, 0, 100, 100] })] }),
  C('mira_delantera', miraDel, [17.4, 19.5, 1.25, 1.95, -0.4, 0.4], 0.016, 6000, T, { extra: [{ sdf: fibra, b: [17.5, 19.4, 1.55, 1.82, -0.13, 0.13], cell: 0.014, tris: 2500, mat: 'fibra_verde' }] }),
  C('tornillos', tornillos, [-1.9, 4.1, -12.2, -2.3, -2.1, 2.1], 0.026, 9000, T), C('pasadores', pasadores, [9.8, 10.5, -3.5, -2.8, -0.75, 0.75], 0.022, 1800, T),
  C('visor', visor, [0.8, 6.1, 1.6, 5.5, -1.85, 1.85], 0.032, 26000, A, { extra: [plano(5.3, VY, 0, 2.74, 2.74, 'vidrio', 1), plano(5.25, VY, 0, 0.05, 0.05, 'reticula', 1)], decals: [rot('SRO', 3.3, 2.2, 0.8, 0.32, 1, 'pintura', { peso: 800 }), rot('TRIJICON', 3.4, 2.2, 1.6, 0.24, -1, 'pintura')] }),
];
export const MODELOS = modelosDe(CARGADORES);
export const ESCALA = 1;
