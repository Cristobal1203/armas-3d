// Aspecto exterior de la Kimber 2K11 Target OI. Volúmenes visuales: el interior es macizo y simplificado, sin mecanismo.
import { abs, max, min, hypot, atan2, sin, cos, PI, span, cylX, extrude, smin, smax, clamp, pz, discoZ, capsula, rect, hunde, tornillo, resorteX, rot } from '../../tools/util.mjs';
import { modelosDe } from '../../tools/cargador-curvo.mjs';
import { exterior } from '../../src/data/curvo.js';
import { CARGADORES, INCL, ORIGEN } from '../datos/arma.js';
// Contornos en puntos de tres fotos laterales, pasados a centímetros con el eje del cañón en y = 0.
const K = 0.0238, X = (p) => (p - 262) * K, Y = (q) => (143 - q) * K, px = (l, r = 0.06) => pz(l.map(([a, b, q = r]) => [X(a), Y(b), q]), r); // lado derecho
const KI = 0.02485, XI = (p) => (935 - p) * KI, YI = (q) => (172.9 - q) * KI, pi = (l, r = 0.06) => pz(l.map(([a, b, q = r]) => [XI(a), YI(b), q]), r); // lado izquierdo
const KC = 0.0565, XC = (p) => (397 - p) * KC, YC = (q) => (112.56 - q) * KC, pc = (l, r = 0.03) => pz(l.map(([a, b, q = r]) => [XC(a), YC(b), q]), r); // foto del dibujo en «S»
const CI = cos(INCL), SI = sin(INCL), Z9 = exterior('9mm') + 0.06, enMag = (x, y) => { const a = x - ORIGEN[0], b = y - ORIGEN[1]; return [a * CI - b * SI, -a * SI - b * CI]; };
/** Hueco del cargador: se estrecha arriba, como los labios. */
const hueco = (x, y, z) => { const [u, s] = enMag(x, y), h = s < 1.7 ? Z9 - (1.7 - s) * 0.42 : Z9; return max(rect(u, z, -1.93, 1.93, -h, h, 0.2), 0.35 - s); };
/** Cuadriculado de pirámides truncadas, de 0 a 1. */
const cuadro = (a, b, p = 0.18) => { const f = (q) => 1 - 2 * abs(q / p - Math.round(q / p)); return clamp(min(f(a), f(b)) * 1.7, 0, 1); };

// ---- Dibujo en «S» de Kimber: dos hexágonos encadenados ----
const TRAS = [[295, 96], [290.5, 105], [294, 112.5], [303, 112.8], [308.5, 125], [306, 131.5], [321, 131.5], [324.5, 125], [322, 118.5], [313, 118.5], [306.5, 105], [311, 96]];
const DEL = [[108, 88], [98.5, 105], [101.5, 112], [110.5, 112], [115.5, 124.2], [112.5, 131], [127, 131], [130.5, 124.2], [127, 117], [119, 117], [112.7, 106], [122, 88]];
const mueve = (l, d) => pc(l.map(([a, b]) => [a + d, b])), CELDAS = [...[0, 21.4, 42.8].map((d) => mueve(TRAS, d)), ...[0, 21.2, 42.4].map((d) => mueve(DEL, d))];
const celdas = (x, y) => (x < 6.4 ? min(CELDAS[0](x, y), CELDAS[1](x, y), CELDAS[2](x, y)) : x > 12 ? min(CELDAS[3](x, y), CELDAS[4](x, y), CELDAS[5](x, y)) : 9);
/** Zonas mates de la corredera: el fondo del dibujo. */
export const mate = (x, y, z) => max(celdas(x, y) + 0.012, 0.45 - abs(z), x < 6.4 ? y - 0.78 : -9);

// ---- Corredera ----
const PS = px([[262, 197.3, 0.03], [274.5, 93, 0.05], [1060, 93, 0.03], [1068, 101, 0.03], [1068, 174, 0.04], [986, 174, 0.06], [968, 197.3, 0.05]]), bisel = (y, z) => abs(z) * 0.747 + y * 0.665 - 1.24;
const RANURAS = [0, 21.2, 42.4].map((d) => [XC(108.6 + d), YC(101.6), XC(119.6 + d), YC(87)]), PUERTA = px([[553, 60], [682, 60], [680, 104, 0.1], [668, 161, 0.16], [561, 161, 0.12], [553, 152, 0.1]]), CHAPA = px([[200, 60], [560, 60], [547, 109.6, 0.02], [524, 112, 0.02], [200, 114]], 0.03);
const NC = -1.45, NR = 0.98, morro = (x, y, z) => smax(max(y > NC ? abs(z) - NR : hypot(y - NC, z) - NR, y + 0.5), max(14.9 - x, x - X(1066)), 0.05);
const MUE = pc([[370.5, 138], [375, 128.5], [379, 129.5], [387, 138]]);
function corredera(x, y, z) {
  const az = abs(z); let d = smax(extrude(PS(x, y), z, 1.17, 0.03), bisel(y, z), 0.018); d = smin(d, morro(x, y, z), 0.03);
  d = smax(d, (x + az * 0.5 - 19.62) * 0.894, 0.03);                                                     // canto del frente
  d = hunde(d, max(celdas(x, y), 0.45 - az), 0.05, 0.008);                                                // dibujo en «S»
  if (x > 12.5) for (const [a, b, e, f] of RANURAS) d = smax(d, -max(capsula(x, y, a, b, e, f, 0.215), 0.42 - az), 0.02); // aligeramientos
  d = smax(d, -max(CHAPA(x, y), 0), 0.006);                                                              // asiento de la chapa de la mira
  d = smax(d, -max(PUERTA(x, y), -0.42 - z), 0.02); d = hunde(d, max(PUERTA(x, y) - 0.05, 0.8 - z), 0.03, 0.02);  // ventana de expulsión
  d = smax(d, -max(capsula(x, y, X(415.5), Y(141.4), X(575), Y(141.4), 0.262), 0.95 - z), 0.008);         // alojamiento del extractor
  for (const [p, q, r] of [[514, 222, 0.17], [607, 223, 0.2]]) d = smax(d, -max(hypot(x - XI(p), y - YI(q)) - r, z + 0.9), 0.012); d = smax(d, -max(MUE(x, y), z + 0.8), 0.015);
  d = smax(d, -max(rect(x, z, X(1021), X(1041), -2, 2, 0.01), 1.03 - y, abs(x - X(1031)) - 0.24 - (1.19 - y) * 0.5), 0.008); // cola de milano delantera
  d = smax(d, -span(x, y, z, 1.45, 14.8, -1.6, -0.5, -0.92, 0.92, 0.1), 0.02); d = smax(d, -cylX(x, y, z, 6.9, 20, 0, 0, 0.8, 0.02), 0.02); d = smax(d, -cylX(x, y - NC, z, 14, 20, 0, 0, 0.6, 0.02), 0.02);
  if (x < 1) { const q = X(262 + (197 - V(y)) * 0.12) - x; for (const w of [0.44, 0.92]) d = smax(d, -max(abs(az - w) - 0.018, abs(q) - 0.05, y - 0.55), 0.006); d = smax(d, -max(abs(hypot(y - 0.2, z) - 0.2) - 0.018, abs(q) - 0.05), 0.006); }
  return smax(d, -span(x, y, z, -1, 1.35, -1.5, 0.6, -0.33, 0.33, 0.08), 0.02);                           // paso del martillo
}
const V = (y) => 143 - y / K;
const extractor = (x, y, z) => { let d = extrude(capsula(x, y, X(415.5), Y(141.4), X(562), Y(141.4), 0.245), z - 1.045, 0.115, 0.025); d = max(d, x - X(553)); return hunde(d, max(hypot(x - X(470), y - Y(141.4)) - 0.07, 1 - z), 0.03, 0.01); };

// ---- Armazón de acero ----
const FR = px([[262, 198, 0.03], [981, 198, 0.03], [935, 262, 0.05], [700, 262, 0.06], [690, 268, 0.08], [518, 268, 0.05], [500, 262, 0.2], [468, 246, 0.2], [400, 240, 0.2], [335, 262, 0.3], [308, 322, 0.1], [264, 322, 0.1], [259, 280, 0.3], [262, 230, 0.1]]);
const PANEL = px([[667, 211, 0.08], [990, 211], [950, 275], [634, 275]], 0.03), SURCO = px([[682, 236, 0.02], [697, 227.5, 0.04], [975, 227.5], [955, 245], [697, 245, 0.04]], 0.03);
const CAJA = pi([[578, 224], [745, 224], [745, 262], [575, 262]], 0.12);
function armazon(x, y, z) {
  const az = abs(z); let d = extrude(FR(x, y), z, 1.17, 0.05); d = smax(d, az * 0.8 - y * 0.6 - 2.5, 0.05); d = hunde(d, max(PANEL(x, y), 0.8 - az), 0.05, 0.02); d = hunde(d, max(SURCO(x, y), 0.7 - az), 0.2, 0.02);
  for (const p of [793, 834, 877]) d = smax(d, -max(abs(x - X(p)) - 0.265, y - Y(249.5)), 0.03);         // ranuras del carril
  d = hunde(d, max(CAJA(x, y), z + 0.9), 0.06, 0.03); // rebaje del retén
  d = smax(d, -max(y > NC ? az - NR - 0.025 : hypot(y - NC, z) - NR - 0.025, 11 - x), 0.02);               // canal donde entra el morro
  d = smax(d, -hueco(x, y, z), 0.02); d = smax(d, -span(x, y, z, 1.45, 9.6, -2.35, 0, -0.9, 0.9, 0.1), 0.03); d = smax(d, -span(x, y, z, -1, 1.9, -2.4, 0, -0.34, 0.34, 0.05), 0.02);
  return hunde(d, max(hypot(x - X(601), y - Y(222)) - 0.39, 0.9 - z), 0.05, 0.02);
}

// ---- Módulo de la empuñadura, de aluminio, con el guardamonte ----
const GP = px([[300, 330, 0.2], [326, 242, 0.5], [355, 208, 0.5], [445, 206, 0.6], [474, 226, 0.4], [520, 250, 0.3], [560, 268, 0.1], [560, 376, 0.4], [512, 378, 0.5], [482, 392, 0.7], [464, 425, 0.7], [459, 456, 0.1], [452, 468, 0.1], [405, 624, 0.05], [174, 576, 0.05], [238, 425, 0.1], [262, 382, 0.4], [290, 345, 0.2]]);
const GD = px([[518, 262], [692, 262, 0.08], [676, 290, 0.3], [673, 352, 0.25], [645, 379, 0.25], [520, 379, 0.2]]), HG = px([[522, 284, 0.4], [560, 271, 0.3], [640, 271, 0.3], [655.5, 292, 0.3], [655.5, 349, 0.25], [638, 368, 0.25], [545, 368, 0.3], [522, 358, 0.5], [510, 330, 0.6], [512, 302, 0.5]]);
const PUNT = px([[366, 234, 0.4], [430, 226, 0.4], [453, 242, 0.35], [457, 266, 0.3], [453, 351, 0.1], [402, 375, 0.15], [387, 400, 0.4], [390, 427, 0.4], [410, 446, 0.3], [470, 462], [420, 640], [232, 600], [350, 262, 0.5]]), HOYO = px([[470, 352, 0.2], [408, 382, 0.3], [396, 402, 0.4], [398, 424, 0.4], [414, 439, 0.3], [470, 452, 0.2]]), TOR = [X(401), Y(262)];
const frente = (x, y) => { const a = X(452), b = Y(470); return y < Y(464) && y > Y(622) ? ((x - a) * 152 - (y - b) * 47) / 159.1 : -9; };
export const rugoso = (x, y, z) => min(max(PUNT(x, y) + 0.05, 1.0 - abs(z), 0.5 - hypot(x - TOR[0], y - TOR[1])), max(-0.13 - frente(x, y), abs(z) - 1.05));
function empunadura(x, y, z) {
  const az = abs(z), [u, s] = enMag(x, y), palma = 0.08 * max(0, 1 - ((y + 7) / 4.5) ** 2), w = 1.5 + palma - 0.62 * clamp((x - 5) / 1.5, 0, 1); let d = smax(GP(x, y), az - w, 0.42); d = smin(d, extrude(GD(x, y), z, 0.6, 0.13), 0.18); d = smax(d, -HG(x, y), 0.05);
  d = hunde(d, max(HOYO(x, y), 0.5 - az), 0.13, 0.16);                                                    // hueco para el pulgar
  const q = PUNT(x, y); d = hunde(d, max(abs(q) - 0.03, 0.95 - az), 0.055, 0.02); if (az > 0.9 && q < -0.05 && hypot(x - TOR[0], y - TOR[1]) > 0.48) d += 0.045 * min(1, (-q - 0.05) * 9) * (1 - cuadro(u, s));
  d = hunde(d, max(hypot(x - TOR[0], y - TOR[1]) - 0.47, 0.9 - az), 0.08, 0.02);
  const f = frente(x, y); if (f > -0.2 && az < 1.1) d += 0.045 * min(1, (1.1 - az) * 8) * (1 - cuadro(z, s));
  d = smax(d, -hueco(x, y, z), 0.02); d = smax(d, -max(hypot(x - XI(726), y - YI(363)) - 0.47, z + 1.0), 0.02);
  return smax(d, -max(min(hypot(x - X(478), y - Y(349)) - 0.4, capsula(x, y, X(452), Y(343.5), X(476), Y(348), 0.31)), 1.0 - z), 0.02);
}
// Dorso cuadriculado (alojamiento del muelle real)
const DS = px([[233, 416, 0.1], [252, 420, 0.05], [208, 582, 0.05], [174, 575, 0.1]]);
export const dorsoRug = (x, y, z) => -DS(x, y) - 0.14;
function dorso(x, y, z) { const [, s] = enMag(x, y); let d = extrude(DS(x, y), z, 1.05, 0.34); if (d > -0.09) d += 0.045 * (1 - cuadro(z, s)); return d; }

// ---- Embudo de recarga, con el mismo dibujo grabado en línea ----
const BR = px([[173, 573, 0.1], [408, 623, 0.12], [417, 632, 0.2], [428, 690, 0.3], [424, 704, 0.2], [408, 708, 0.15], [240, 673, 0.5], [160, 655, 0.3], [145, 634, 0.4], [149, 608, 0.4]]);
const CEL = pz(TRAS.map(([a, b]) => [XC(a) - XC(307.5), (YC(b === 96 ? 98 : b) - YC(115)) * 1.12, 0.03]), 0.03);
function brocal(x, y, z) {
  const [u, s] = enMag(x, y), az = abs(z), t0 = clamp((s - 10.3) / 1.7, 0, 1), t = t0 * t0 * (3 - 2 * t0), w = 1.6 + 0.34 * t; let d = smax(BR(x, y), az - w, 0.16);
  d = smax(d, hypot(max(u - 1.0, 0), az) - 1.8 - 0.42 * t, 0.12); d = smax(d, hypot(max(-u - 1.5, 0), az) - 1.72 - 0.4 * t, 0.12);      // esquinas redondas
  const v = -(s - 11.3 + (u + 1) * 0.07); for (const c of [-1.45, -0.2]) d = hunde(d, max(abs(CEL(u - c, v)) - 0.02, 1.2 - az), 0.035, 0.008);
  d = hunde(d, max(hypot(x - X(191), y - Y(620)) - 0.19, 1.2 - az), 0.13, 0.02);
  const g = 0.42 * clamp((s - 10.9) / 1.5, 0, 1) ** 1.4; d = smax(d, -rect(u, z, -1.95 - g, 1.98 + g, -Z9 - g, Z9 + g, 0.22 + g * 0.8), 0.06); return d;
}
// ---- Cola de castor (seguro de empuñadura en el arma real) ----
const CT = px([[155, 221, 0.05], [166, 218, 0.1], [188, 230, 0.4], [215, 235.5, 0.5], [243, 228, 0.4], [262, 206, 0.1], [300, 214, 0.1], [322, 262, 0.2], [306, 324, 0.1], [288, 345, 0.3], [268, 385, 0.3], [253, 416, 0.05], [217, 414, 0.05], [222, 403, 0.2], [240, 378, 0.15], [243, 360, 0.2], [256, 340, 0.4], [259, 316, 0.6], [252, 291, 0.6], [232, 268, 0.5], [205, 252, 0.4], [172, 240, 0.4], [158, 231, 0.1]]);
function cola(x, y, z) { const a = V(y), p = x / K + 262; let d = smax(CT(x, y), abs(z) - 1.1 + 0.42 * clamp((250 - p) / 90, 0, 1) + 0.1 * clamp((a - 330) / 60, 0, 1), 0.2); d = hunde(d, max(hypot((x - X(200)) / 1.8, z) - 0.4, Y(238) - y), 0.06, 0.05); return smax(d, -max(abs(z) - 0.36, X(228) - x, Y(240) - y), 0.05); }

// ---- Cañón e interior simplificado ----
function canon(x, y, z) {
  const r = hypot(y, z), th = atan2(z, y), rep = (t, p) => t - p * Math.round(t / p); let d = cylX(x, y, z, 6.9, 10.35, 0, 0, 0.77, 0.03); d = smin(d, cylX(x, y, z, 10, 17, 0, 0, 0.6, 0.03), 0.05); d = smin(d, cylX(x, y, z, 16.6, 19.14, 0, 0, 0.775, 0.05), 0.1);
  d = smax(d, 0.16 - hypot(max(7.5 - x, x - 9.75, 0), rep(th - 0.28, 0.58) * 0.74, r - 0.83), 0.02);        // canales de la recámara, a la vista en la ventana
  for (const c of [11.0, 11.35, 11.7]) d = hunde(d, abs(x - c) - 0.09, 0.05, 0.02);
  d = min(d, span(x, y, z, 6.9, 9.8, -1.0, -0.3, -0.45, 0.45, 0.06)); d = smax(d, -(r - 0.6 + (19.2 - x) * 1.2), 0.02); return smax(d, -max(r - 0.45 - 0.035 * clamp(cos(5 * (th + x * 0.5)) * 2.5, -1, 1), 16.6 - x), 0.012); // corona rebajada y cinco estrías
}
const muelle = (x, y, z) => { const q = y - NC; let d = min(cylX(x, q, z, 10.6, 19, 0, 0, 0.2, 0.03), resorteX(x, q, z, 10.9, 15.6, 0.4, 0.06, 0.34), cylX(x, q, z, 15.4, 19.06, 0, 0, 0.56, 0.05), cylX(x, q, z, 10.55, 10.9, 0, 0, 0.5, 0.04)); return smax(d, -max(hypot(q, z) - 0.3, 18.85 - x), 0.02); };
const nucleo = (x, y, z) => { let d = span(x, y, z, 7, 8.6, -2.3, -1.4, -0.8, 0.8, 0.12); for (let i = 0; i < 2; i++) d = hunde(d, max(abs(y + 1.65 + i * 0.4) - 0.08, 0.5 - abs(z)), 0.08); return d; };

// ---- Mandos ----
/** De la foto del gatillo, girada y ampliada, a la lateral. */
const G = ([x, y, r = 0.07]) => { const a = x - 655, b = y - 205; return [569 + (a * 0.967 - b * 0.257) * 0.444, 270 + (a * 0.257 + b * 0.967) * 0.444, r]; };
const TR = px([[569.5, 269, 0.03], [569.5, 366, 0.03], [547, 364, 0.3], [525, 352, 0.4], [512, 330, 0.6], [510, 307, 0.6], [518, 287, 0.5], [540, 272, 0.3]]), KV = [[[612, 238], [633, 241], [626, 284], [609, 316], [597, 296], [599, 262]], [[568, 300], [581, 299], [588, 346], [600, 388], [584, 386], [569, 352]], [[641, 293], [655, 302], [660, 342], [642, 345], [631, 328]], [[624, 358], [637, 360], [676, 404], [640, 415], [627, 398]]].map((l) => px(l.map(G))), BORDE = px([[564, 274], [564, 361], [548, 359, 0.3], [529, 349, 0.4], [517, 328, 0.6], [515, 308, 0.6], [522, 291, 0.5], [541, 277, 0.3]]);
const gatillo = (x, y, z) => { let d = extrude(TR(x, y), z, 0.33, 0.04); d = hunde(d, max(BORDE(x, y), 0.2 - abs(z)), 0.03, 0.008); for (const v of KV) d = smax(d, -v(x, y), 0.015); return smax(d, -max(hypot(y - Y(352), z) - 0.06, X(563) - x), 0.006); };
const EJE = [X(318), Y(250)], pe = (l, r) => pz(l.map(([a, b, q = r]) => [X(a) - EJE[0], Y(b) - EJE[1], q]), r), PALA = pe([[202, 252, 0.05], [212, 242, 0.1], [288, 213, 0.5], [340, 199, 0.3], [386, 196, 0.08], [398, 203, 0.08], [396, 212, 0.05], [345, 218, 0.4], [300, 238, 0.4], [262, 253, 0.3], [222, 259, 0.1]], 0.05), PLACA = pe([[262, 246], [292, 226], [330, 214], [340, 236], [330, 262], [306, 276], [276, 272]], 0.14);
const ejeSeguro = (x, y, z) => { const d = discoZ(x, y, z, ...EJE, 0.15, -1.4, 1.4, 0.02); return smax(d, -max(hypot(x - EJE[0], y - EJE[1]) - 0.07, 1.34 - abs(z)), 0.01); };
const palanca = (s) => (x, y, z) => { const w = z * s; let d = extrude(PLACA(x, y), w - 1.28, 0.11, 0.03); d = smin(d, extrude(PALA(x, y), w - 1.53, 0.31, 0.07), 0.05); for (let i = 0; i < 9; i++) d = hunde(d, max(abs(x - 0.25 - i * 0.165) - 0.035, 0.45 + x * 0.42 - y, 1.36 - w), 0.045, 0.01); return min(d, extrude(hypot(x, y) - 0.17, w - 1.36, 0.08, 0.02)); };
const RT = pi([[582, 233, 0.12], [594, 226, 0.12], [672, 226, 0.06], [688, 222, 0.06], [733, 221, 0.05], [736, 239, 0.05], [692, 243, 0.12], [684, 254, 0.12], [597, 255, 0.15], [584, 248, 0.15]]), DEDO = pi([[684, 221.5], [734, 220.5], [736, 238], [690, 241]], 0.05);
const reten = (x, y, z) => { let d = extrude(RT(x, y), z + 1.25, 0.12, 0.035); d = smin(d, extrude(DEDO(x, y), z + 1.45, 0.26, 0.05), 0.05); for (let i = 0; i < 7; i++) d = hunde(d, max(abs(x - XI(732) - i * 0.17) - 0.035, z + 1.32, YI(231) - y), 0.05, 0.01); d = min(d, discoZ(x, y, z, X(601), Y(222), 0.33, -1.25, 1.19, 0.05)); return smax(d, -max(hypot(x - X(601), y - Y(222)) - 0.17, 1.06 - z), 0.03); };
const boton = (x, y, z) => { const a = x - XI(726), b = y - YI(363), h = hypot(a, b); let d = extrude(h - 0.42, z + 1.38, 0.26, 0.06); if (h < 0.4 && z < -1.5) d += 0.04 * (1 - cuadro((a + b) * 0.707, (a - b) * 0.707, 0.15)); const p = hypot(x - X(478), y - Y(349)); let q = extrude(min(p - 0.37, capsula(x, y, X(452), Y(343.5), X(476), Y(348), 0.28)), z - 1.32, 0.16, 0.03); q = smax(q, -max(p - 0.17, 1.3 - z), 0.015); return min(d, q); };
// Martillo calado: gira sobre su eje cuando la corredera lo empuja
const MP = [X(290), Y(232)], mx = (l, r) => pz(l.map(([a, b, q = r]) => [X(a) - MP[0], Y(b) - MP[1], q]), r), MA = mx([[226, 124, 0.1], [236, 115.5, 0.12], [257, 118, 0.1], [273, 128, 0.15], [282, 150, 0.4], [302, 222, 0.2], [300, 244, 0.2], [282, 244, 0.2], [276, 222, 0.3], [264, 169, 0.2], [230, 149, 0.12], [225.5, 137, 0.12]], 0.1), MH = mx([[237.5, 128, 0.06], [251, 127.5, 0.08], [263, 135, 0.12], [267, 157, 0.06], [238, 140.5, 0.06]], 0.06);
const martillo = (x, y, z) => { let d = extrude(MA(x, y), z, 0.29, 0.035); d = smax(d, -MH(x, y), 0.02); if (y > Y(122) - MP[1]) d = hunde(d, abs(x - 0.11 * Math.round(x / 0.11)) - 0.022, 0.03, 0.008); return d; }, ejeMartillo = (x, y, z) => discoZ(x, y, z, ...MP, 0.13, -1.2, 1.2, 0.03);

// ---- Miras ----
const CH = px([[272.5, 113.8, 0.01], [274, 95, 0.02], [522, 95, 0.05], [546, 109.4, 0.02], [524, 111.8, 0.01]]), MT = px([[318, 104], [318, 78.5, 0.03], [433, 81, 0.05], [446, 96, 0.03], [446, 104]], 0.02), CU = px([[288, 104], [288, 77, 0.04], [320, 77, 0.04], [320, 104]], 0.03), HO = px([[277, 104], [276.5, 64, 0.02], [286, 64, 0.02], [289, 78, 0.05], [289, 104]], 0.02);
function miraTra(x, y, z) {
  const az = abs(z); let d = smax(extrude(CH(x, y), z, 1.1, 0.01), bisel(y, z) - 0.002, 0.012); d = min(d, smax(extrude(MT(x, y), z, 0.72, 0.03), az * 0.8 + y * 0.6 - 1.38, 0.02), extrude(CU(x, y), z, 0.8, 0.03), extrude(HO(x, y), z, 0.82, 0.02));
  d = smax(d, -max(az - 0.165, 1.4 - y, x - X(450)), 0.008); if (x < X(279.5)) d = hunde(d, max(abs(y - 0.09 * Math.round(y / 0.09)) - 0.02, x - X(279)), 0.025, 0.006);
  d = hunde(d, max(rect(x, z, X(330), X(420), -0.34, 0.34, 0.08), 1.3 - y), 0.05, 0.01); for (const p of [345, 405]) d = hunde(d, max(hypot(x - X(p), z) - 0.13, 1.2 - y), 0.1, 0.01);
  const c = hypot(x - X(304), y - Y(92.5)); d = hunde(d, max(abs(c - 0.31) - 0.02, 0.6 - z), 0.04, 0.006); d = hunde(d, max(abs((x - X(304)) * 0.7 + (y - Y(92.5)) * 0.72) - 0.035, c - 0.27, 0.6 - z), 0.08, 0.006);   // tornillo de deriva
  for (const [p, q, r] of [[368, 102.5, 0.13], [424, 88, 0.1]]) { const h = hypot(x - X(p), y - Y(q)); d = hunde(d, max(h - r, 0.5 - az), 0.08, 0.008); } return d;
}
const P1 = px([[986, 75, 0.02], [1050, 75, 0.02], [1053, 93.4, 0.02], [979, 93.4, 0.02]]), VI = [[994, 1013], [1018, 1034]];
const miraDel = (x, y, z) => { let d = extrude(P1(x, y), z, 0.18, 0.025); d = min(d, max(span(x, y, z, X(1016), X(1046), 1.04, 1.2, -0.72, 0.72, 0.01), abs(x - X(1031)) - 0.22 - (1.19 - y) * 0.45, bisel(y, z) - 0.02)); for (const [a, b] of VI) d = smax(d, -span(x, y, z, X(a), X(b), Y(85.5), 2, -1, 1, 0.02), 0.008); return smax(d, -(hypot(y - Y(81), z) - 0.08), 0.004); }, fibra = (x, y, z) => cylX(x, y - Y(81), z, X(986.5), X(1049), 0, 0, 0.088, 0.015);
const tornillos = (x, y, z) => { const w = abs(z), r = hypot(x - TOR[0], y - TOR[1]); let d = smax(max(r - 0.43, 1.3 - w), hypot(r, max(w - 1.08, 0)) - 0.71, 0.05); return smax(d, -max(max(abs(x - TOR[0]), abs(x - TOR[0]) * 0.5 + abs(y - TOR[1]) * 0.866) - 0.19, 1.5 - w), 0.01); };
const pasadores = (x, y, z) => { const w = abs(z), c = [X(664), Y(278)]; let d = discoZ(x, y, z, ...c, 0.2, -0.66, 0.66, 0.03); d = smax(d, -max(hypot(x - c[0], y - c[1]) - 0.1, 0.52 - w), 0.01); return min(d, tornillo(x, y, w, X(191), Y(620), 0.17, 1.53, 0.2)); };

const C = (id, sdf, b, cell, tris, mat, o = {}) => ({ id, sdf, b, cell, tris, mat, ...o }), T = 'negro_k', B = 'bronce_k';
const KIMBER = '<g fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="6.5" d="M52 20C44 40 36 62 24 88"/><path stroke-width="4.6" d="M96 22C76 28 56 44 42 58C52 60 58 74 70 82C78 86 86 80 92 72"/><path stroke-width="4.6" d="M100 52C94 64 88 78 94 82C100 84 108 70 114 56C110 68 106 76 104 84C110 70 120 56 126 56C130 57 124 72 122 84C128 70 138 56 144 56C149 58 141 74 143 81C146 86 154 78 158 70"/><path stroke-width="4" d="M182 10C172 34 162 60 158 80C164 88 180 82 182 68C183 58 170 58 162 70"/><path stroke-width="4.6" d="M182 78C196 76 208 64 204 56C196 52 184 66 188 78C194 88 208 80 216 68C220 62 222 58 224 54C224 62 230 60 236 58C230 68 226 78 230 82C234 86 242 78 246 72"/><path stroke-width="3.6" d="M4 74C10 50 40 14 98 10C120 10 118 22 104 26M34 96C70 112 150 116 196 96C214 86 208 30 182 10"/></g>';
export const PARTS = [
  C('armazon', armazon, [-0.2, 17.3, -4.4, -1.25, -1.25, 1.25], 0.028, 95000, T, { alcance: 3.2, decals: [rot('2K11', X(562), Y(209), 0.76, 0.27, 1, 'grabado', { peso: 400 }), ...['KIMBER', 'TROY AL', 'USA'].map((t, i) => rot(t, X(748) - i * 0.42, 0, [1.2, 1.25, 0.55][i], 0.24, 1, 'grabado', { cara: 'abajo', giro: PI / 2, peso: 400 }))] }),
  C('empunadura', empunadura, [-2.3, 10.4, -11.7, -1.4, -1.75, 1.75], 0.028, 330000, 'negro_modulo', { rugoso, matRugoso: 'negro_cuadro' }),
  C('dorso', dorso, [-2.3, 0, -10.6, -6.3, -1.15, 1.15], 0.028, 26000, 'negro_cuadro'),
  C('brocal', brocal, [-3.0, 4.2, -13.6, -10, -2.15, 2.15], 0.024, 70000, 'bronce_embudo'),
  C('cola', cola, [-2.7, 1.6, -6.7, -1.3, -1.2, 1.2], 0.028, 22000, T),
  C('corredera', corredera, [-0.1, 19.4, -2.55, 1.35, -1.25, 1.25], 0.0215, 230000, B, { rugoso: mate, matRugoso: 'bronce_mate', decals: [rot('', XI(571), YI(184), 1.72, 0.84, -1, 'tinta_oscura', { svg: KIMBER, vb: [0, 0, 250, 120] })] }),
  C('extractor', extractor, [3.2, 7.1, -0.3, 0.4, 0.88, 1.22], 0.018, 5000, T),
  C('canon', canon, [6.8, 19.3, -1.1, 0.9, -0.9, 0.9], 0.021, 52000, 'dlc_pulido', { decals: [rot('9MM', 8.6, 0, 0.7, 0.26, 1, 'grabado_claro', { cara: 'arriba', peso: 400 })] }),
  C('muelle', muelle, [10.4, 19.2, -2.1, -0.8, -0.65, 0.65], 0.022, 14000, T), C('nucleo', nucleo, [6.9, 8.7, -2.4, -1.3, -0.9, 0.9], 0.035, 2500, 'polimero_negro'),
  C('gatillo', gatillo, [5.8, 7.4, -5.4, -2.9, -0.4, 0.4], 0.016, 14000, 'bronce_gatillo'),
  C('selector', ejeSeguro, [1.1, 1.6, -2.8, -2.3, -1.5, 1.5], 0.022, 2500, T, { extra: [1, -1].map((s) => ({ nodo: s > 0 ? 'giro_der' : 'giro_izq', pivote: [...EJE, 0], sdf: palanca(s), b: [-2.9, 2.05, -0.75, 1.4, s > 0 ? 1.1 : -1.95, s > 0 ? 1.95 : -1.1], cell: 0.022, tris: 11000, mat: T })) }),
  C('reten', reten, [4.8, 8.9, -2.35, -1.05, -1.8, 1.3], 0.022, 11000, T), C('boton', boton, [4.3, 5.8, -5.3, -4.2, -1.75, 1.6], 0.018, 11000, T),
  C('martillo', ejeMartillo, [0.4, 0.95, -2.4, -1.8, -1.3, 1.3], 0.022, 1500, T, { extra: [{ nodo: 'martillo_eje', pivote: [...MP, 0], sdf: martillo, b: [-1.7, 0.5, -0.45, 2.9, -0.35, 0.35], cell: 0.0155, tris: 16000, mat: T }] }),
  C('mira_trasera', miraTra, [0.1, 6.9, 0.6, 2, -1.05, 1.05], 0.018, 30000, T), C('mira_delantera', miraDel, [16.9, 19, 0.95, 1.7, -0.8, 0.8], 0.015, 9000, T, { extra: [{ sdf: fibra, b: [17.1, 18.9, 1.34, 1.62, -0.13, 0.13], cell: 0.013, tris: 2500, mat: 'fibra_roja' }] }),
  C('tornillos', tornillos, [2.8, 3.8, -3.35, -2.3, -1.85, 1.85], 0.02, 6000, 'bronce_tornillo'), C('pasadores', pasadores, [-2, 9.9, -11.7, -2.9, -1.95, 1.95], 0.03, 4000, T),
];
export const MODELOS = modelosDe(CARGADORES);
export const ESCALA = 1;
export const FUENTE = 'Bahnschrift, Arial';
export const MATERIALES = { grabado: [0x55575b, 0.4, 0.5, null, 0, { tinta: 0.75 }], tinta_oscura: [0x4a3524, 0.4, 0.5, null, 0, { tinta: 0.9 }] };
