// Aspecto exterior de la Staccato HD P4.5. Volúmenes visuales: el interior es macizo y simplificado, sin mecanismo.
import { abs, max, min, hypot, atan2, sin, cos, PI, span, cylX, extrude, smin, smax, clamp, pz, discoZ, discoY, capsula, rect, hunde as rebaje, alza, tornillo, resorteX, rot } from '../../tools/util.mjs';
import { modelosDe } from '../../tools/cargador-curvo.mjs';
import { exterior } from '../../src/data/curvo.js';
import { CARGADORES, INCL, ORIGEN, ESTRELLA } from '../datos/arma.js';
/** Rebajes con el canto algo redondeado: más fino que la malla, el borde sale dentado. */
const hunde = (d, p, h, k = 0.025) => rebaje(d, p, h, max(k, 0.04));
// Contornos en puntos de la foto lateral izquierda, pasados a centímetros con el eje del cañón en y = 0.
const K = 0.0395, X = (p) => (492 - p) * K, Y = (q) => (205 - q) * K, px = (l, r = 0.06) => pz(l.map(([a, b, q = r]) => [X(a), Y(b), q]), r);
const CI = cos(INCL), SI = sin(INCL), Z9 = exterior('9mm') + 0.06, enMag = (x, y) => { const a = x - ORIGEN[0], b = y - ORIGEN[1]; return [a * CI - b * SI, -a * SI - b * CI]; };
const hueco = (x, y, z) => { const [u, s] = enMag(x, y), h = s < 1.7 ? Z9 - (1.7 - s) * 0.42 : Z9; return max(rect(u, z, -1.93, 1.93, -h, h, 0.2), 0.35 - s); };
/** Grano irregular de la empuñadura, de 0 a 1. */
const azar = (i, j) => { const h = sin(i * 127.1 + j * 311.7) * 43758.5453; return h - Math.floor(h); };
const grano = (a, b, p = 0.088) => { const u = a / p, v = b / p, i = Math.floor(u), j = Math.floor(v); let m = 9; for (let n = -1; n < 2; n++) for (let k = -1; k < 2; k++) m = min(m, hypot(i + n + 0.2 + azar(i + n, j + k) * 0.6 - u, j + k + 0.2 + azar(j + k + 40, i + n) * 0.6 - v)); return clamp(1.12 - m * 1.75, 0, 1) ** 1.3; };

// ---- Corredera ----
const bisel = (y, z) => abs(z) * 0.674 + y * 0.738 - 1.283, SPLIT = X(60), SUELO = Y(236);
const PS = px([[60.4, 175, 0.01], [468, 175, 0.2], [481, 186, 0.3], [488, 206, 0.4], [491.5, 236, 0.03], [60.4, 236, 0.01]]);
const SURCOS = [...[0, 20.3, 40.6, 60.9].map((d) => [X(130 + d), Y(215.5), X(114.5 + d), Y(172)]), ...[0, 20.6, 41.2, 61.8].map((d) => [X(387 + d), Y(215.5), X(371.5 + d), Y(172)])];
const MARCO = [px([[98, 160], [198, 160], [212, 226, 0.1], [114, 226, 0.1]]), px([[348, 160], [460, 160], [471, 226, 0.1], [366, 226, 0.1]])];
const PUERTA = px([[222, 150], [299, 150], [299, 204, 0.1], [292, 209.5, 0.15], [229, 209.5, 0.18], [222, 202, 0.15]]), RAMPA = px([[299, 172], [326, 172, 0.02], [318, 186, 0.1], [299, 190, 0.02]]), ASIENTO = px([[340, 160], [450.5, 160], [450.5, 187, 0.02], [340, 187, 0.02]], 0.02), EXT = px([[352, 196, 0.08], [396, 194.5, 0.12], [396, 209, 0.12], [381, 210, 0.06], [378, 206, 0.05], [352, 206, 0.08]]);
const NC = -1.42;
function corredera(x, y, z) {
  const az = abs(z); let d = smax(extrude(PS(x, y), z, 1.17, 0.03), bisel(y, z), 0.018);
  for (const m of MARCO) d = hunde(d, max(m(x, y), 0.5 - az), 0.045, 0.02);
  for (const [a, b, e, f] of SURCOS) d = smax(d, -max(capsula(x, y, a, b, e, f, 0.25), -(max(az - 1.17, bisel(y, z)) + 0.15)), 0.03);
  d = smax(d, -max(PUERTA(x, y), -0.45 - z), 0.02); d = hunde(d, max(PUERTA(x, y) - 0.05, 0.8 - z), 0.03, 0.02); d = hunde(d, max(RAMPA(x, y), -z), 0.12, 0.02);
  d = smax(d, -max(ASIENTO(x, y), -9), 0.006); d = smax(d, -max(EXT(x, y) - 0.012, 0.95 - z), 0.008);
  d = smax(d, -max(hypot(x - X(304), y - Y(183)) - 0.09, 0.6 - az), 0.01);
  d = smax(d, -span(x, y, z, 1.45, 20, -1.6, -0.45, -0.92, 0.92, 0.1), 0.02); d = smax(d, -cylX(x, y, z, 6.9, 20, 0, 0, 0.8, 0.02), 0.02);
  if (x < 1) { const q = X(491) - x + (y - SUELO) * 0.1; d = smax(d, -max(abs(hypot(y - 0.15, z) - 0.19) - 0.018, abs(q) - 0.4, 0.4 + x - 1), 0.006); }
  return smax(d, -span(x, y, z, -1, 1.35, -1.5, 0.55, -0.33, 0.33, 0.08), 0.02);
}
const extractor = (x, y, z) => { let d = extrude(EXT(x, y), z - 1.05, 0.115, 0.02); return hunde(d, max(abs(x - X(372)) - 0.05, 1 - z), 0.03, 0.01); };

// ---- Cañón, con el bloque de la mira en el morro ----
const PB = px([[59.6, 175, 0.01], [34, 175, 0.06], [27, 182, 0.12], [24, 197, 0.2], [27, 236, 0.03], [59.6, 236, 0.01]]), chaflan = (x, y, z) => (x - X(25) + (Y(195) - y) * -0.298) * 0.66 + (abs(z) - 1.17) * 0.75;
function bloque(x, y, z) {
  const r = hypot(y, z); let d = smax(extrude(PB(x, y), z, 1.17, 0.03), bisel(y, z), 0.018); d = smax(d, chaflan(x, y, z), 0.02); d = smax(d, (r - 0.62) * 0.5 + (x - 18.75), 0.02);
  d = smax(d, -max(abs(x - X(46)) - 0.17, abs(z) - 0.62, 1.09 - y), 0.01);                                     // ventanita bajo la mira
  d = smax(d, -max(r - 0.45 - 0.016 * clamp(cos(6 * (atan2(z, y) + x * 0.5)) * 2.5, -1, 1), 15.6 - x), 0.012); return smax(d, -max(hypot(y - NC, z) - 0.62, 9 - x), 0.015);
}
function canon(x, y, z) {
  const r = hypot(y, z); let d = cylX(x, y, z, 6.9, 10.75, 0, 0, 0.78, 0.03); d = smin(d, cylX(x, y, z, 10.5, SPLIT + 0.1, 0, 0, 0.66, 0.03), 0.06);
  d = max(d, y - 0.735); d = hunde(d, max(abs(x - 7.35) - 0.03, 0.2 - y), 0.04, 0.01); d = min(d, span(x, y, z, 7.2, 9.9, -1.0, -0.3, -0.42, 0.42, 0.06));
  return smax(d, -max(r - 0.45, 15.6 - x), 0.012);
}
const muelle = (x, y, z) => { const q = y - NC; let d = min(cylX(x, q, z, 10.4, 18.0, 0, 0, 0.2, 0.03), resorteX(x, q, z, 10.7, 16.4, 0.4, 0.06, 0.34), cylX(x, q, z, 16.3, 18.05, 0, 0, 0.55, 0.05), cylX(x, q, z, 10.35, 10.7, 0, 0, 0.5, 0.04)); return smax(d, -max(hypot(q, z) - 0.3, 17.85 - x), 0.02); };
const nucleo = (x, y, z) => { let d = span(x, y, z, 7.4, 9.2, -2.3, -1.4, -0.8, 0.8, 0.12); for (let i = 0; i < 2; i++) d = hunde(d, max(abs(y + 1.65 + i * 0.4) - 0.08, 0.5 - abs(z)), 0.08); return d; };

// ---- Armazón de acero ----
const FR = px([[27.5, 236.6, 0.02], [31, 262, 0.06], [42, 274, 0.08], [200, 274, 0.2], [212, 277, 0.1], [334, 277, 0.1], [336, 262, 0.2], [350, 249.5, 0.2], [438, 249.5, 0.2], [450, 262, 0.3], [470, 262, 0.1], [472, 236.6, 0.03]]);
const PANEL = px([[20, 252, 0.03], [174, 252, 0.5], [204, 243, 0.5], [272, 243, 0.1], [272, 262.5, 0.1], [255, 267.5, 0.4], [204, 267.5, 0.2], [20, 267.5]], 0.03), SURCO = px([[44, 256, 0.05], [190, 256, 0.2], [206, 263.5, 0.05], [190, 265, 0.1], [44, 265, 0.05]], 0.03);
function armazon(x, y, z) {
  const az = abs(z); let d = extrude(FR(x, y), z, 1.17, 0.05); d = smax(d, chaflan(x, y, z), 0.02); d = smax(d, az * 0.7 - y * 0.714 - 2.62, 0.05);
  d = hunde(d, max(PANEL(x, y), 0.8 - az), 0.06, 0.03); d = hunde(d, max(SURCO(x, y), 0.7 - az), 0.2, 0.03);
  for (const p of [80, 105, 130, 155]) d = smax(d, -max(abs(x - X(p)) - 0.18, y - Y(269.5)), 0.02);
  d = smax(d, -max(hypot(y - NC, z) - 0.6, 9 - x), 0.02); d = smax(d, -span(x, y, z, 10, 20, NC, 0, -0.6, 0.6, 0.02), 0.02);
  d = smax(d, -hueco(x, y, z), 0.02); d = smax(d, -span(x, y, z, 1.45, 9.6, -2.35, 0, -0.9, 0.9, 0.1), 0.03); return smax(d, -span(x, y, z, -1, 1.9, -2.6, 0, -0.34, 0.34, 0.05), 0.02);
}
const CT = px([[449, 262, 0.05], [452, 280, 0.2], [459, 290, 0.15], [480, 291, 0.1], [484, 283, 0.4], [499, 273, 0.8], [520, 267.5, 0.8], [545, 258, 0.05], [545, 254.5, 0.05], [520, 252, 0.6], [505, 247, 0.5], [493, 236.6, 0.1], [471, 236.6, 0.03], [469, 262, 0.05]]);
function cola(x, y, z) { const p = 492 - x / K; let d = smax(CT(x, y), abs(z) - 1.16 + 0.4 * clamp((p - 490) / 55, 0, 1), 0.16); d = hunde(d, max(abs(y - Y(272) + (x - X(470)) * 0.2) - 0.02, 0.9 - abs(z), x - X(451)), 0.02, 0.01); return smax(d, -max(abs(z) - 0.36, Y(251) - y, X(512) - x), 0.05); }

// ---- Empuñadura con guardamonte ----
const GP = px([[318, 278, 0.1], [334, 277, 0.1], [337, 262, 0.2], [350, 250, 0.3], [437, 250, 0.3], [448, 262, 0.3], [452, 284, 0.3], [460, 291.5, 0.2], [481, 292, 0.15], [478, 306, 0.5], [482, 320, 0.8], [545, 473, 0.3], [541, 488, 0.15], [402, 488, 0.05], [397, 470, 0.4], [363, 354, 0.7], [350, 342, 0.5], [318, 339, 0.2]]);
const GD = px([[196, 274.5, 0.1], [345, 277.5], [345, 344], [313, 347.5, 0.5], [228, 347.5, 0.25], [222, 343, 0.2], [224, 306, 0.8], [216, 287, 0.6]]), HG = px([[231.5, 309, 0.6], [232.8, 298, 0.4], [237, 288, 0.3], [244, 282, 0.3], [254, 279.5, 0.3], [330, 279, 0.1], [337, 298, 0.4], [337.5, 316, 0.4], [330, 338, 0.1], [264, 339.5, 0.3], [252, 337, 0.3], [242, 331, 0.3], [235, 321, 0.3]]);
const PTX = px([[353, 254, 0.2], [434, 254, 0.2], [443, 266, 0.2], [447, 290, 0.3], [458, 300, 0.3], [474, 330, 0.3], [530, 470, 0.15], [524, 482, 0.1], [410, 482, 0.1], [373, 358, 0.3], [386, 342, 0.4], [390, 322, 0.4], [378, 300, 0.4], [366, 286, 0.3], [346, 276, 0.2]]);
const frente = (x, y) => (y < Y(362) && y > Y(466) ? ((x - X(363)) * 116 - (y - Y(354)) * 34) / 120.9 : -9), dorsoL = (x, y) => (y < Y(330) && y > Y(466) ? -((x - X(482)) * 153 - (y - Y(320)) * 63) / 165.5 : -9);
const TOR = [X(383), Y(262)], EST = [X(462), Y(452)];
export const rugoso = (x, y, z) => min(max(PTX(x, y) + 0.05, 0.9 - abs(z), 0.55 - hypot(x - TOR[0], y - TOR[1])), max(-0.14 - max(frente(x, y), dorsoL(x, y)), abs(z) - 1.0));
function empunadura(x, y, z) {
  const az = abs(z), [u, s] = enMag(x, y), palma = 0.1 * max(0, 1 - ((y + 5.6) / 4.2) ** 2), w = 1.45 + palma - 0.5 * clamp((x - 5.4) / 1.4, 0, 1); let d = smax(GP(x, y), az - w, 0.4); d = smin(d, extrude(GD(x, y), z, 0.58, 0.12), 0.15); d = smax(d, -HG(x, y), 0.05);
  d = hunde(d, max(hypot(x - X(362), y - Y(318)) - 0.75, 0.6 - az), 0.12, 0.12);                                  // rebaje del botón
  const q = PTX(x, y); d = hunde(d, max(abs(q) - 0.03, 0.95 - az), 0.05, 0.02);
  if (az > 0.85 && q < -0.05 && hypot(x - TOR[0], y - TOR[1]) > 0.5) d += 0.055 * min(1, (-q - 0.05) * 9) * (1 - grano(u, s));
  const f = max(frente(x, y), dorsoL(x, y)); if (f > -0.25 && az < 1.05) d += 0.04 * min(1, (1.05 - az) * 8) * (1 - grano(z, s));
  d = hunde(d, max(hypot(x - TOR[0], y - TOR[1]) - 0.46, 0.9 - az), 0.07, 0.02); d = smax(d, -hueco(x, y, z), 0.02);
  d = smax(d, -max(hypot(x - X(352), y - Y(318)) - 0.36, z + 1.0), 0.02); return smax(d, -max(hypot(x - X(352), y - Y(318)) - 0.36, 1.0 - z), 0.02);
}
// ---- Embudo ----
const BR = px([[399, 470, 0.05], [410, 482, 0.4], [430, 489, 0.6], [524, 491, 0.1], [545, 474, 0.1], [545, 487, 0.2], [532, 509, 0.12], [524, 512, 0.1], [514, 500, 0.1], [418, 500, 0.3], [408, 503, 0.2], [391, 498, 0.2], [387, 493, 0.2]]);
function brocal(x, y, z) {
  const [u, s] = enMag(x, y), az = abs(z), t = clamp((Y(474) - y) / 1.1, 0, 1), w = 1.52 + 0.24 * t * t * (3 - 2 * t); let d = smax(BR(x, y), az - w, 0.12); d = smax(d, hypot(max(u - 1.3, 0), az) - 1.75 - 0.2 * t, 0.1);
  d = smax(d, -max(rect(u, z, -1.95, 1.97, -Z9 - 0.02, Z9 + 0.02, 0.22), -9), 0.03); const g = 0.32 * clamp((s - 11) / 0.9, 0, 1); d = smax(d, -rect(u, z, -1.95 - g * 0.5, 1.98 + g, -Z9 - g, Z9 + g, 0.25), 0.05);
  return smax(d, -max(az - 0.45, X(518) - x, x - X(540), y - Y(500)), 0.06);
}

// ---- Mandos ----
const TR = px([[301.5, 281, 0.05], [324, 277, 0.1], [331, 284, 0.3], [335.5, 295, 0.3], [337.5, 307, 0.3], [335.5, 319, 0.3], [330, 330, 0.3], [322, 336.5, 0.2], [303, 335, 0.03], [308, 325, 0.3], [311.5, 314, 0.4], [312, 303, 0.4], [308, 291, 0.4]]), VT = [[[310, 284, 0.05], [322, 285, 0.12], [328, 298, 0.1], [314, 299, 0.05]], [[315, 303.5], [329.5, 303], [329.5, 314], [315, 313.5]], [[314.5, 318], [328, 318.5, 0.08], [322, 329, 0.15], [310, 331, 0.05]]].map((l) => px(l, 0.05));
const gatillo = (x, y, z) => { let d = extrude(TR(x, y), z, 0.33, 0.05); for (const v of VT) d = smax(d, -v(x, y), 0.015); return d; };
const EJE = [X(474), Y(254)], pe = (l, r) => pz(l.map(([a, b, q = r]) => [X(a) - EJE[0], Y(b) - EJE[1], q]), r), PALA = pe([[409, 238.5, 0.05], [420, 237, 0.1], [448, 239.5, 0.3], [474, 250, 0.3], [482, 259, 0.1], [477, 261, 0.1], [456, 250, 0.3], [440, 245, 0.4], [414, 245, 0.05]], 0.05), PLACA = pe([[445, 243], [470, 248], [484, 258, 0.15], [480, 266, 0.15], [462, 262, 0.2], [450, 252]], 0.1);
const ejeSeguro = (x, y, z) => discoZ(x, y, z, ...EJE, 0.14, -1.36, 1.36, 0.02);
const palanca = (s) => (x, y, z) => { const w = z * s; let d = extrude(PLACA(x, y), w - 1.27, 0.1, 0.03); d = smin(d, extrude(PALA(x, y), w - 1.5, 0.3, 0.07), 0.05); for (let i = 0; i < 4; i++) d = hunde(d, max(abs(w - 1.32 - i * 0.13) - 0.028, 0.2 + x * -0.0 - y), 0.04, 0.012); return d; };
const RT = px([[269, 252, 0.2], [273, 242, 0.2], [284, 240, 0.1], [336, 241, 0.2], [387, 238.5, 0.05], [382, 245, 0.05], [350, 246, 0.4], [334, 256, 0.3], [280, 262.5, 0.25]]), DEDO = px([[348, 238.5], [387, 238], [383, 245], [350, 246]], 0.04);
const reten = (x, y, z) => { const w = abs(z); let d = extrude(RT(x, y), w - 1.245, 0.11, 0.035); d = smin(d, extrude(DEDO(x, y), w - 1.42, 0.24, 0.05), 0.05); for (let i = 0; i < 4; i++) d = hunde(d, max(abs(w - 1.3 - i * 0.1) - 0.024, Y(241) - y, x - X(350)), 0.035, 0.01); d = min(d, discoZ(x, y, z, X(282), Y(251.5), 0.26, -1.2, 1.2, 0.03)); return hunde(d, max(abs(capsula(x, y, X(280), Y(251.5), X(284), Y(251.5), 0.08)) - 0.02, 1.2 - w), 0.02, 0.005); };
const BO = px([[346, 312, 0.2], [374, 307, 0.15], [380, 313, 0.15], [377, 321, 0.15], [356, 328, 0.2], [347, 324, 0.2]]);
const boton = (x, y, z) => { const h = hypot(x - X(352), y - Y(318)); let d = extrude(BO(x, y), z + 1.5, 0.22, 0.07); const a = (x - X(362)) * 0.97 + (y - Y(317)) * -0.22; d = hunde(d, max(abs(a - 0.11 * Math.round(a / 0.11)) - 0.024, z + 1.6, BO(x, y) + 0.05), 0.035, 0.01); d = min(d, extrude(h - 0.33, z, 1.38, 0.04)); return smax(d, -max(h - 0.13, 1.24 - z), 0.01); };
const MP = [X(487), Y(252)], mx = (l, r) => pz(l.map(([a, b, q = r]) => [X(a) - MP[0], Y(b) - MP[1], q]), r), MA = mx([[478, 246, 0.2], [497, 236, 0.4], [519, 221.5, 0.15], [530, 222, 0.12], [532, 230, 0.15], [536, 241, 0.2], [532, 250, 0.2], [523, 251.5, 0.2], [508, 247, 0.4], [496, 256, 0.3], [482, 260, 0.2]], 0.1), MH = mx([[511, 235, 0.12], [525, 228.5, 0.12], [531, 240, 0.15], [528, 246, 0.12], [520, 246, 0.12]], 0.1);
// El contorno de la foto está amartillado: aquí se dibuja caído, y la aplicación lo echa atrás
const GIRO = 0.85, CG = cos(GIRO), SG = sin(GIRO);
const martillo = (X0, Y0, z) => { const x = X0 * CG - Y0 * SG, y = X0 * SG + Y0 * CG; let d = extrude(MA(x, y), z, 0.29, 0.035); d = smax(d, -MH(x, y), 0.02); const a = x * 0.6 + y * 0.8; if (x < X(526) - MP[0]) d = hunde(d, abs(a - 0.11 * Math.round(a / 0.11)) - 0.022, 0.03, 0.008); return d; }, ejeMartillo = (x, y, z) => discoZ(x, y, z, ...MP, 0.13, -1.1, 1.1, 0.03);

// ---- Miras, tapa del visor y visor ----
const MT = px([[324, 176, 0.01], [324.5, 158, 0.12], [328, 152, 0.05], [339, 152, 0.02], [339, 176, 0.01]]);
const miraTra = (x, y, z) => { const az = abs(z); let d = smax(extrude(MT(x, y), z, 0.72, 0.03), az * 0.86 + y * 0.5 - 1.52, 0.02); d = smax(d, -max(az - 0.16, Y(163) - y), 0.008); if (x < X(338)) d = hunde(d, max(abs(y - 0.09 * Math.round(y / 0.09)) - 0.022, x - X(338)), 0.025, 0.006); return smax(d, 1.12 - y, 0.005); };
const P1 = px([[31.5, 175.6, 0.02], [32.5, 160, 0.12], [38, 157.4, 0.1], [55, 157.4, 0.06], [61, 172, 0.03], [61, 175.6, 0.01]]), miraDel = (x, y, z) => { let d = extrude(P1(x, y), z, 0.19, 0.03); if (x < X(56)) d = hunde(d, max(abs(y - 0.09 * Math.round(y / 0.09)) - 0.022, 1.3 - y), 0.02, 0.006); return smax(d, -max(hypot(y - 1.66, z) - 0.1, x - X(54)), 0.01); }, punto = (x, y, z) => cylX(x, y - 1.66, z, X(56.5), X(50), 0, 0, 0.09, 0.01);
const TP = px([[340.4, 175], [450, 175], [450, 186.6], [340.4, 186.6]], 0.02), tapaV = (x, y, z) => { let d = smax(extrude(TP(x, y), z, 1.17, 0.02), bisel(y, z), 0.018); for (const p of [368, 368]) for (const s of [-1, 1]) { const r = hypot(x - X(p), z - s * 0.42); d = smax(d, -max(r - 0.24, 1.02 - y), 0.012); d = min(d, max(r - 0.21, abs(y - 1.0) - 0.1)); d = smax(d, -max(r - 0.09, 1.0 - y), 0.01); } return d; };
const OP = pz([[X(481), 0.72, 0.06], [X(481), 1.55, 0.12], [X(438), 1.6, 0.8], [X(416), 2.1, 0.7], [X(395), 3.45, 0.2], [X(351), 3.5, 0.2], [X(338), 1.62, 0.1], [X(340.5), 0.72, 0.04]], 0.06), VY = 2.45;
function visor(x, y, z) {
  const az = abs(z); let d = smax(extrude(OP(x, y), z, 1.42, 0.14), az * 0.8 + y * 0.6 - 2.98, 0.08); d = smax(d, -max(rect(z, y, -1.12, 1.12, 1.72, 3.22, 0.3), X(470) - x), 0.03); d = smax(d, -max(az - 1.12, x - X(404), 1.72 - y), 0.03);
  d = hunde(d, max(abs(hypot(x - X(384), y - 2.0) - 0.42) - 0.03, 1.2 - az), 0.03, 0.01); d = hunde(d, max(abs(x - X(384)) - 0.32, abs(y - 2.0) - 0.04, 1.2 - az), 0.05, 0.01); d = smax(d, -max(y - 0.72, az - 9), 0.004);
  for (const p of [462, 444]) d = alza(d, max(rect(x, y, X(p) - 0.27, X(p) + 0.27, 0.98, 1.36, 0.08), 1.2 - az), 0.05, 0.02); for (const p of [472, 430]) d = smax(d, -max(hypot(x - X(p), y - 1.0) - 0.09, 1.3 - az), 0.01); return d;
}
const LY = -4.35; function linterna(x, y, z) {
  const Y0 = y - LY, r = hypot(Y0, z); let d = span(x, y, z, 12.0, 17.2, LY - 1.15, -3.15, -1.22, 1.22, 0.22); d = smin(d, span(x, y, z, 12.9, 17.0, -3.4, -2.8, -1.32, 1.32, 0.1), 0.08); d = smin(d, cylX(x, Y0, z, 16.9, 20.4, 0, 0, 1.36, 0.08), 0.12); d = smin(d, cylX(x, Y0, z, 19.2, 21, 0, 0, 1.52, 0.1), 0.1);
  for (const q of [17.55, 17.95, 18.35, 18.75]) d = smax(d, -max(abs(x - q) - 0.09, 1.24 - r), 0.02); d = smax(d, -cylX(x, Y0, z, 20.6, 22, 0, 0, 1.34, 0), 0.02); d = hunde(d, max(rect(x, y, 12.9, 16.6, LY - 0.7, LY + 0.62, 0.15), 1 - abs(z)), 0.05, 0.02);
  d = min(d, tornillo(x, y, abs(z), 14.9, -3.12, 0.3, 1.5, 0.3)); for (const s of [-1, 1]) d = smin(d, extrude(capsula(x, y, 11.65, LY + 0.5, 12.0, LY + 0.1, 0.3, 0.42), z - s * 0.72, 0.42, 0.1), 0.08); return smax(d, -max(y + 2.8, -9, -(y + 2.8) - 9, 9), 0.01);
}
const tornillos = (x, y, z) => { const w = abs(z), r = hypot(x - TOR[0], y - TOR[1]); let d = smax(max(r - 0.43, 1.2 - w), abs(w - 1.35) - 0.14, 0.04); return smax(d, -max(r - 0.2 - 0.03 * cos(6 * atan2(y - TOR[1], x - TOR[0])), 1.4 - w), 0.01); };
const pasadores = (x, y, z) => { const w = abs(z), c = [X(228), Y(287)]; let d = discoZ(x, y, z, ...c, 0.2, -0.64, 0.64, 0.03); d = smax(d, -max(hypot(x - c[0], y - c[1]) - 0.1, 0.52 - w), 0.01); return min(d, tornillo(x, y, w, X(526), Y(488), 0.18, 1.72, 0.3)); };

/** Uso: los cantos del metal y del anodizado se aclaran más que los del polímero. */
const uso = (m) => (/gris_hd/.test(m) ? 0.5 : /polimero|goma|arena/.test(m) ? 0.13 : /negro|dlc|coyote/.test(m) ? 0.42 : undefined);
const C = (id, sdf, b, cell, tris, mat, o = {}) => ({ id, sdf, b, cell, tris, mat, desgaste: uso(mat), ...o, ...(o.extra && { extra: o.extra.map((e) => (e.plano ? e : { desgaste: uso(e.mat), ...e })) }) }), T = 'gris_hd', B = 'dlc';
const plano = (x, y, w, h, mat, r = 0.2) => ({ mat, plano: { x, y, z: 0, w, h, r } }), star = (x, y, w, s, m, o = {}) => rot('', x, y, w, w, s, m, { svg: ESTRELLA, vb: [0, 0, 100, 100], ...o });
const G = 'grabado', YL = Y(246.3);
export const PARTS = [
  C('armazon', armazon, [1, 18.5, -2.95, -1.2, -1.25, 1.25], 0.028, 95000, T, { alcance: 3.2, decals: [rot('20', X(91), YL, 0.44, 0.3, -1, G), star(X(103), YL, 0.42, -1, G), rot('11', X(113.5), YL, 0.3, 0.3, -1, G), rot('HD', X(131), YL, 0.5, 0.3, -1, G), rot('STACCATO', X(128), YL, 1.75, 0.27, 1, G), star(X(100), YL, 0.4, 1, G), rot('HD', X(88), YL, 0.46, 0.27, 1, G)] }),
  C('empunadura', empunadura, [-2.3, 11.8, -11.4, -1.6, -1.65, 1.65], 0.025, 380000, 'polimero_liso', { rugoso, matRugoso: 'polimero_punteado', decals: [star(...EST, 1.25, 1, G), star(...EST, 1.25, -1, G)] }),
  C('brocal', brocal, [-2.3, 4.3, -12.3, -10.3, -1.9, 1.9], 0.026, 36000, 'polimero_liso'),
  C('cola', cola, [-2.3, 1.8, -3.6, -1.15, -1.25, 1.25], 0.028, 20000, T),
  C('corredera', corredera, [-0.1, 17.2, -1.4, 1.35, -1.25, 1.25], 0.0215, 230000, T),
  C('extractor', extractor, [3.6, 5.7, -0.3, 0.5, 0.88, 1.22], 0.018, 4000, T),
  C('canon', canon, [6.8, 17.3, -1.1, 0.9, -0.9, 0.9], 0.021, 42000, 'inox', { decals: [rot('9mm', 8.6, 0, 0.7, 0.24, 1, 'tinta_oscura', { cara: 'arriba', peso: 400 })], extra: [{ sdf: bloque, b: [16.9, 18.8, -1.3, 1.3, -1.25, 1.25], cell: 0.0215, tris: 26000, mat: T }] }),
  C('muelle', muelle, [10.2, 18.2, -2.1, -0.8, -0.65, 0.65], 0.022, 14000, B), C('nucleo', nucleo, [7.3, 9.3, -2.4, -1.3, -0.9, 0.9], 0.035, 2500, 'acero_claro'),
  C('gatillo', gatillo, [6, 7.7, -5.4, -2.7, -0.4, 0.4], 0.016, 14000, 'aluminio_negro'),
  C('selector', ejeSeguro, [0.4, 1, -2.2, -1.7, -1.4, 1.4], 0.022, 2500, T, { extra: [1, -1].map((s) => ({ nodo: s > 0 ? 'giro_der' : 'giro_izq', pivote: [...EJE, 0], sdf: palanca(s), b: [-0.6, 2.75, -0.6, 0.8, s > 0 ? 1.1 : -1.9, s > 0 ? 1.9 : -1.1], cell: 0.022, tris: 11000, mat: T })) }),
  C('reten', reten, [4, 9, -2.4, -1.2, -1.75, 1.75], 0.022, 16000, T), C('boton', boton, [4.2, 6, -5, -3.9, -1.8, 1.45], 0.018, 11000, B),
  C('martillo', ejeMartillo, [0, 0.4, -2.1, -1.6, -1.2, 1.2], 0.022, 1500, B, { extra: [{ nodo: 'martillo_eje', pivote: [...MP, 0], sdf: martillo, b: [-1.4, 1.1, -0.5, 2.2, -0.35, 0.35], cell: 0.0155, tris: 14000, mat: B }] }),
  C('mira_trasera', miraTra, [5.9, 6.8, 1.1, 2.2, -0.8, 0.8], 0.016, 8000, B), C('mira_delantera', miraDel, [16.9, 18.3, 1.1, 1.95, -0.25, 0.25], 0.013, 7000, B, { extra: [{ sdf: punto, b: [17.1, 17.6, 1.52, 1.8, -0.13, 0.13], cell: 0.013, tris: 1500, mat: 'verde_hd' }] }),
  C('placa_optica', tapaV, [1.6, 6.1, 0.65, 1.3, -1.25, 1.25], 0.02, 14000, T),
  C('visor', visor, [0.3, 6.2, 0.65, 3.6, -1.5, 1.5], 0.026, 30000, 'aluminio_negro', { extra: [plano(X(350), VY, 2.24, 1.5, 'vidrio', 0.3), plano(X(352), VY, 0.05, 0.05, 'reticula', 1)], decals: [rot('+', X(444), 1.17, 0.22, 0.22, 1), rot('-', X(462), 1.17, 0.2, 0.1, 1), rot('-', X(444), 1.17, 0.2, 0.1, -1), rot('+', X(462), 1.17, 0.22, 0.22, -1)] }),
  C('linterna', linterna, [11.2, 21.1, -6.1, -2.75, -1.75, 1.75], 0.034, 30000, 'aluminio_negro', { extra: [{ mat: 'lente', plano: { x: 20.72, y: LY, z: 0, w: 2.66, h: 2.66, r: 1, al: 1 } }, { mat: 'led', plano: { x: 20.62, y: LY, z: 0, w: 0.6, h: 0.6, r: 1, al: 1 } }], decals: [1, -1].flatMap((s) => [rot('TLR-1 HL', 14.8, LY + 0.12, 2.1, 0.42, s), rot('STREAMLIGHT', 14.8, LY - 0.36, 1.9, 0.2, s)]) }),
  C('tornillos', tornillos, [3.7, 4.9, -2.8, -1.7, -1.55, 1.55], 0.02, 6000, B), C('pasadores', pasadores, [-1.6, 10.7, -11.5, -2.9, -1.8, 1.8], 0.03, 4000, B),
];
export const MODELOS = modelosDe(CARGADORES);
export const ESCALA = 1;
