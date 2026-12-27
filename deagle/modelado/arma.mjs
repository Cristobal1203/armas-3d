// Aspecto exterior de la Desert Eagle Mark XIX. Volúmenes visuales: el interior es macizo y simplificado, sin mecanismo.
import { abs, max, min, hypot, cos, sin, span, cylX, extrude, smin, smax, clamp, pz, discoZ, capsula, rect, hunde, alza, carril, resorteX, rot } from '../../tools/util.mjs';
import { modelosDe } from '../../tools/cargador-curvo.mjs';
import { exterior, hu } from '../../src/data/curvo.js';
import { PARTS as PV } from '../../pitviper/modelado/arma.mjs';
import { PARTS as ST } from '../../staccato/modelado/arma.mjs';
import { CARGADORES, INCL, ORIGEN } from '../datos/arma.js';
// Contornos en puntos de la foto lateral izquierda (boca a la izquierda), pasados a centímetros con el eje del cañón en y = 0.
const K = 0.0471, X = (p) => (572 - p) * K, Y = (q) => (108 - q) * K, px = (l, r = 0.06) => pz(l.map(([a, b, q = r]) => [X(a), Y(b), q]), r);
const CI = cos(INCL), SI = sin(INCL), ZM = exterior('50ae') + 0.05, HM = hu('50ae') + 0.07, enMag = (x, y) => { const a = x - ORIGEN[0], b = y - ORIGEN[1]; return [a * CI - b * SI, -a * SI - b * CI]; };
const hueco = (x, y, z) => { const [u, s] = enMag(x, y); return max(rect(u, z, -HM, HM, -ZM, ZM, 0.16), -0.9 - s); };

// ---- Cañón: pieza alta de costados inclinados, con el carril tallado arriba y la recámara redonda detrás ----
const SEC = pz([[-1.44, -0.74], [1.44, -0.74], [1.44, -0.42, 0.1], [1.12, 0.36, 0.12], [0.86, 0.96, 0.08], [-0.86, 0.96, 0.08], [-1.12, 0.36, 0.12], [-1.44, -0.42, 0.1]], 0.02), NARIZ = px([[50, 80], [50, 131, 0.25], [68, 176, 0.12], [90, 179, 0.05], [90, 170, 0.05], [112.4, 169.5, 0.02], [112.4, 80]], 0.02), SN = pz([[-1.1, 0.4], [1.1, 0.4], [1.45, -0.42, 0.1], [1.49, -1.2, 0.8], [1.3, -2.5, 0.5], [0.8, -3.3, 0.35], [-0.8, -3.3, 0.35], [-1.3, -2.5, 0.5], [-1.49, -1.2, 0.8], [-1.45, -0.42, 0.1]], 0.02);
const FL = px([[112, 101, 0.05], [288, 101, 0.3], [302, 108, 0.3], [286, 119, 0.3], [112, 119, 0.05]]);
function macizo(x, y, z) { // sin los rebajes de los costados
  let d = max(SEC(z, y), X(386) - x, x - X(50));
  if (x < X(284)) { const c = hypot(max(y + 0.25, 0), z) - 1.19, t = clamp((X(284) - x) / 1.05, 0, 1); d = max(d, c - (1 - t * t * (3 - 2 * t)) * 0.36); }                        // el lomo pasa a redondo en la recámara
  d = smin(d, max(extrude(NARIZ(x, y), z, 1.6, 0.02), SN(z, y)), 0.02); d = max(d, y - 0.96);
  const i = clamp(Math.round((X(123) - x) / 1.09), 0, 7); d = smax(d, -max(abs(x - X(123) + i * 1.09) - 0.25, 0.75 - y), 0.03);                                                             // muescas del carril
  const r = hypot(y, z); d = smax(d, -(r - 0.71 + (X(50) - 0.02 - x) * 1.1), 0.02);                                                                                                          // boca avellanada
  return smax(d, -max(r - 0.64, 17 - x), 0.01);
}
const rebaje = (x, y, z) => max(FL(x, y), 0.6 - abs(z));
const canon = (x, y, z) => { let d = hunde(macizo(x, y, z), rebaje(x, y, z), 0.13, 0.05); d = min(d, cylX(x, y + 1.18, z, X(330), X(108), 0, 0, 0.5, 0.05)); return min(d, span(x, y, z, X(386), X(345), -1.6, -0.6, -0.8, 0.8, 0.08)); };
const relleno = (x, y, z) => max(macizo(x, y, z) , FL(x, y) - 0.05, 0.75 - abs(z));                                                                                                          // el .50 lleva los costados lisos
const manga = (q) => (x, y, z) => { const r = hypot(y, z); return smax(max(r - 0.655, X(50) - 0.62 - x, x - X(50) + 0.1), -(r - q), 0.02); };                                                      // la boca, según el calibre

// ---- Corredera: bloque trasero y dos brazos bajo el cañón ----
const PS = px([[113.2, 123.6, 0.02], [372, 123.6, 0.1], [383, 117, 0.35], [386.5, 104, 0.05], [386.5, 84, 0.04], [472, 84, 0.1], [486, 87, 0.1], [535, 87, 0.1], [553, 103, 0.12], [572, 166, 0.04], [113.2, 166, 0.02]], 0.02), SB = pz([[-1.56, -2.8], [1.56, -2.8], [1.56, 0.2, 0.15], [1.08, 1.14, 0.12], [-1.08, 1.14, 0.12], [-1.56, 0.2, 0.15]], 0.02);
const PIV = [X(524), Y(113)];
function corredera(x, y, z) {
  const az = abs(z); let d = smax(extrude(PS(x, y), z, 1.56, 0.04), SB(z, y), 0.02);
  const a = (572 - x / K) - 0.3 * (108 - y / K - 112), m = (a - 404) / 11.7, f = abs(m - Math.round(m)) * 11.7 * K; if (a > 398 && a < 552) d = hunde(d, max(f - 0.15, y - Y(113), Y(166) - y, 1.2 - az, 0.3 - capsula(x, y, X(482), Y(120), X(498), Y(120), 0)), 0.1, 0.03);                  // estrías inclinadas
  d = hunde(d, max(abs(y - Y(161.5)) - 0.02, 1.3 - az, X(372) - x), 0.03, 0.01);
  d = smax(d, -span(x, y, z, 1.4, 24, -3.2, -0.95, -0.97, 0.97, 0.06), 0.02); d = smax(d, -span(x, y, z, X(384), 24, -1.5, 0.5, -0.97, 0.97, 0.05), 0.02); d = smax(d, -max(hypot(y, z) - 0.9, 3.2 - x, x - 9), 0.02); d = smax(d, -span(x, y, z, 2.4, 9, -1.1, 0, -0.9, 0.9, 0.05), 0.02);
  d = smax(d, -span(x, y, z, -1, 1.6, -3.2, Y(100), -0.44, 0.44, 0.05), 0.02);                                                                                                                 // paso del martillo
  d = smax(d, -max(rect(x, z, X(532), X(502), -0.62, 0.62, 0.05), 0.92 - y), 0.01);
  for (const s of [482, 498]) d = hunde(d, max(hypot(x - X(s), y - Y(120)) - 0.13, 1.2 - az), 0.03, 0.01);
  return smax(d, -max(hypot(x - X(389), y - Y(158)) - 0.09, 1.4 - z), 0.01);
}
// Cerrojo de cabeza redonda con cuatro resaltes y la uña del extractor
const cerrojo = (x, y, z) => { const r = hypot(y, z), a = Math.atan2(z, y); let d = cylX(x, y, z, 3.4, X(388), 0, 0, 0.72, 0.03); d = smin(d, max(r - 0.86, abs(x - 8.05) - 0.38, 0.3 - abs(cos(2 * a))), 0.03); d = smax(d, -max(r - 0.69 * 0.99 + 0.02, X(388) - 0.1 - x), 0.01); d = smax(d, -max(r - 0.1, 8.3 - x), 0.01); return min(d, span(x, y, z, 6.6, X(388) - 0.01, -0.16, 0.16, 0.62, 0.84, 0.04)); };

// ---- Armazón ----
const FR = px([[85, 167], [585, 167, 0.1], [604, 171, 0.6], [630, 182, 0.12], [630, 188, 0.12], [612, 190, 0.5], [588, 197, 1], [566, 212, 1], [553, 240, 0.4], [555, 262, 0.4], [591, 368, 0.2], [598, 378, 0.1], [597, 384, 0.15], [577, 398, 0.08], [442, 398, 0.08], [444, 384, 0.4], [453, 350, 1.4], [452, 316, 1.4], [436, 262, 0.6], [424, 240], [424, 193, 0.2], [322, 181, 0.6], [96, 181, 0.15]], 0.04);
const GD = px([[318, 176], [331, 196, 0.6], [334, 216, 0.6], [330, 248, 0.12], [333, 258, 0.2], [402, 258, 0.6], [440, 268, 0.4], [440, 176]], 0.05), HG = px([[341.5, 194, 0.12], [421, 193, 0.1], [421, 226, 0.7], [404, 250, 0.7], [346, 250, 0.3], [341, 243, 0.2], [343, 216, 0.6]], 0.05);
const PN = px([[441, 185, 0.1], [495, 185, 0.12], [532, 206, 0.5], [552, 243, 0.4], [562, 268, 0.5], [592, 330, 1], [597, 377, 0.12], [471, 377, 0.12], [466, 345, 1.4], [444, 262, 1]], 0.04);
function armazon(x, y, z) {
  const az = abs(z), base = clamp((Y(372) - y) / 0.9, 0, 1), w = 1.46 - 0.2 * clamp((-3.8 - y) / 1.5, 0, 1) + 0.24 * base; let d = extrude(FR(x, y), z, w, 0.06);
  if (y < -7.2) { const [u] = enMag(x, y); if (u > 0) d = smax(d, hypot(max(FR(x, y) + 1.05, 0), az) - 1.3 - 0.45 * base, 0.12); }                                                                     // frente redondeado
  d = smax(d, az - 0.95 - max(0, x + 0.7) * 0.6, 0.15); if (x > 10.4) d = smax(d, (az - y - 4.72) * 0.707, 0.12);
  d = smin(d, extrude(GD(x, y), z, 0.72, 0.16), 0.14); d = smax(d, -HG(x, y), 0.07);
  d = smax(d, -hueco(x, y, z), 0.02); d = smax(d, -span(x, y, z, X(330), X(98), -3.05, -2, -0.95, 0.95, 0.15), 0.03); d = smax(d, -span(x, y, z, -0.9, 1.9, -4.1, 0, -0.44, 0.44, 0.05), 0.02);
  d = hunde(d, max(hypot(x - X(428), y - Y(237)) - 0.48, 0.7 - az), 0.05, 0.02); d = hunde(d, max(rect(x, y, X(494), X(414), Y(189), Y(173), 0.1), 0.9 + z), 0.07, 0.02);
  for (const [a, b, r] of [[337, 176, 0.44], [337, 192, 0.38]]) d = hunde(d, max(hypot(x - X(a), y - Y(b)) - r, 0.9 - az), 0.04, 0.01);
  return d;
}

// ---- Cachas: goma granulada con una banda lisa en diagonal, o nogal liso ----
const MED = [X(504), Y(281)], TOR = [X(569), Y(323)], BANDA = (x, y) => capsula(x, y, X(436), Y(222), X(505), Y(281), 0.5, 0.42), BANDB = (x, y) => capsula(x, y, X(505), Y(281), X(590), Y(332), 0.42, 0.75);
function placa(x, y, z, Z) { const az = abs(z), q = PN(x, y); let d = smax(max(q, -max(FR(x, y) + 0.06, az - 1.05)), az - Z + 0.35 * clamp(1 + q / 0.75, 0, 1) ** 2, 0.1); d = smax(d, -hueco(x, y, z), 0.02); return smax(d, -max(hypot(x - TOR[0], y - TOR[1]) - 0.3, 1.2 - az), 0.02); }
/** Águila del medallón, a trazos: ala, garras y cabeza, como en la foto. */
const AGUILA = [[-0.6, -0.55, -0.55, -0.1], [-0.55, -0.1, -0.35, 0.3], [-0.35, 0.3, 0.62, 0.36], [0.62, 0.36, 0.62, 0.16], [0.62, 0.16, 0.3, 0.16], [0.3, 0.16, 0.02, -0.12], [0.08, 0.24, -0.2, -0.08], [-0.12, 0.24, -0.38, -0.02], [-0.38, -0.02, -0.42, -0.5], [-0.42, -0.5, -0.6, -0.55]];
const lisa = (x, y) => min(-PN(x, y) - 0.2, BANDA(x, y), BANDB(x, y), hypot(x - MED[0], y - MED[1]) - 0.98, hypot(x - TOR[0], y - TOR[1]) - 0.5);
function cachas(x, y, z) { let d = placa(x, y, z, 1.72); if (abs(z) < 1.1 || abs(d) > 0.15) return d; const m = lisa(x, y), r = hypot(x - MED[0], y - MED[1]); d = hunde(d, abs(r - 0.9) - 0.03, 0.05, 0.012); if (m > 0) d -= 0.014 * min(1, m * 10);
  if (r < 0.9) { const a = (x - MED[0]) * (z < 0 ? -1 : 1) / 0.9, b = (y - MED[1]) / 0.9; let e = 9; for (const [p, q, t, w] of AGUILA) e = min(e, capsula(a, b, p, q, t, w, 0.035)); d = hunde(d, e * 0.9, 0.04, 0.012); } return d; }
const sinLiso = (x, y, z) => max(0.02 - lisa(x, y), 1.2 - abs(z));
function nogal(x, y, z) { let d = placa(x, y, z, 1.74); if (abs(z) < 1.1 || abs(d) > 0.15) return d; const [u, s] = enMag(x, y), g = (q) => 1 - 2 * abs(q / 0.27 - Math.round(q / 0.27)), R = -PN(x, y) - 0.42, m = min(R, hypot(x - MED[0], y - MED[1]) - 0.8, hypot(x - TOR[0], y - TOR[1]) - 0.5); d = hunde(d, abs(R) - 0.02, 0.03, 0.01); d = hunde(d, abs(hypot(x - MED[0], y - MED[1]) - 0.62) - 0.02, 0.03, 0.01); return m > 0 ? d + 0.05 * min(1, m * 12) * (1 - clamp(min(g(u * 0.86 + s * 0.51), g(u * 0.86 - s * 0.51)) * 1.8, 0, 1)) : d; }

// ---- Mandos ----
const TR = px([[397, 184, 0.05], [411, 200, 0.7], [410, 224, 0.8], [394, 243, 0.12], [396, 249, 0.1], [406, 247, 0.2], [420, 226, 0.8], [423, 206, 0.3], [422, 184, 0.05]]), gatillo = (x, y, z) => smax(extrude(TR(x, y), z, 0.42, 0.12), -hueco(x, y, z), 0.02);
const pl = (l, r) => pz(l.map(([a, b, q = r]) => [X(a) - PIV[0], Y(b) - PIV[1], q]), r), LV = pl([[478, 101, 0.2], [500, 99, 0.3], [524, 97, 0.7], [540, 100, 0.7], [541, 122, 0.7], [524, 130, 0.7], [504, 119, 0.5], [478, 111, 0.15]], 0.2), DD = pl([[476, 100, 0.1], [497, 97, 0.15], [505, 106, 0.2], [492, 112, 0.15], [477, 109, 0.1]], 0.1);
const palanca = (x, y, z) => { const az = abs(z), r = hypot(x, y); let d = extrude(min(LV(x, y), r - 0.76), az - 1.66, 0.12, 0.05); d = smin(d, extrude(DD(x, y), az - 1.92, 0.27, 0.08), 0.06); const k = (x - 1.25) / 0.17; d = hunde(d, max(abs(k - Math.round(k)) * 0.17 - 0.035, 1.25 - x, x - 2.3, 2.12 - az), 0.05, 0.012); d = smin(d, extrude(r - 0.36, az - 1.72, 0.12, 0.03), 0.02); return smax(d, -max(abs(x * 0.5 + y * 0.866) - 0.05, 1.75 - az), 0.01); };
const ejeSeguro = (x, y, z) => discoZ(x, y, z, ...PIV, 0.2, -1.6, 1.6, 0.03);
const RT = px([[418, 177, 0.1], [483, 176, 0.05], [484, 167, 0.05], [491, 167, 0.05], [492, 187, 0.08], [418, 186, 0.1]], 0.05);
const reten = (x, y, z) => { let d = extrude(min(RT(x, y), hypot(x - X(410), y - Y(180)) - 0.36), z + 1.55, 0.14, 0.05); for (let i = 0; i < 5; i++) d = hunde(d, max(abs(x - X(488) - i * 0.17) - 0.03, z + 1.64), 0.05, 0.01); d = hunde(d, max(abs(y - Y(181.5)) - 0.03, X(470) - x, x - X(420), z + 1.6), 0.05, 0.01); return smax(min(d, discoZ(x, y, z, X(410), Y(180), 0.2, -1.5, 1.5, 0.03)), -hueco(x, y, z), 0.02); };
const boton = (x, y, z) => { const a = x - X(428), b = y - Y(237), r = hypot(a, b); let d = extrude(r - 0.4, z + 1.3, 0.34, 0.06); d = hunde(d, max(r - 0.27, z + 1.4), 0.04, 0.03); let q = extrude(r - 0.33, z - 1.26, 0.2, 0.03); q = smax(q, -max(abs(a * 0.7 + b * 0.7) - 0.05, 1.36 - z), 0.008); return min(d, q); };
const cierre = (x, y, z) => { let d = min(discoZ(x, y, z, X(337), Y(176), 0.4, -1.62, 1.55, 0.06), discoZ(x, y, z, X(337), Y(192), 0.34, -1.58, 1.52, 0.05)); d = min(d, extrude(px2(x, y), z - 1.62, 0.13, 0.05)); return hunde(d, max(abs(hypot(x - X(337), y - Y(176)) - 0.24) - 0.02, 1.5 - abs(z)), 0.03, 0.01); };
const px2 = px([[327, 170, 0.2], [340, 168, 0.3], [349, 178, 0.3], [340, 187, 0.3], [330, 181, 0.2], [318, 180, 0.1], [318, 175, 0.1]]);
const MP = [X(553), Y(179)], MA = pz([[558, 109, 0.1], [566, 118, 0.3], [580, 107, 0.06], [587, 112, 0.08], [580, 121, 0.2], [577, 134, 0.6], [568, 150, 0.6], [566, 176, 0.3], [553, 187, 0.3], [543, 178, 0.3], [549, 150, 0.6], [556, 128, 0.4]].map(([a, b, r]) => [X(a) - MP[0], Y(b) - MP[1], r]), 0.1);
const martillo = (x, y, z) => { let d = extrude(MA(x, y), z, 0.38, 0.05); const k = (y * 0.8 + x * 0.6) / 0.11; return hunde(d, max(abs(k - Math.round(k)) * 0.11 - 0.022, x + 1.1, 2.55 - y), 0.035, 0.01); }, ejeMartillo = (x, y, z) => discoZ(x, y, z, ...MP, 0.16, -1.47, 1.47, 0.03);
const pasadores = (x, y, z) => { const w = abs(z), r = hypot(x - TOR[0], y - TOR[1]); let d = extrude(r - 0.27, w - 1.42, 0.2, 0.04); d = smax(d, -max(abs((x - TOR[0]) * 0.6 + (y - TOR[1]) * 0.8) - 0.045, 1.52 - w), 0.01); return min(d, discoZ(x, y, z, X(402), Y(188) , 0.12, -1.47, 1.47, 0.02)); };

// ---- Miras, muelles y relleno ----
const MD = px([[62, 92, 0.01], [63, 84, 0.04], [68, 75, 0.05], [74, 74, 0.06], [90, 88, 0.05], [92, 92, 0.01]], 0.03), MT = px([[505, 89, 0.01], [506, 82, 0.05], [519, 78, 0.12], [523, 72.5, 0.05], [530, 72.5, 0.04], [530, 89, 0.01]], 0.03);
const miraDel = (x, y, z) => { let d = extrude(MD(x, y), z, 0.17, 0.02); return min(d, span(x, y, z, X(93), X(61), 0.85, 1.1, -0.32, 0.32, 0.04)); };
const miraTra = (x, y, z) => { let d = smax(extrude(MT(x, y), z, 0.98, 0.04), abs(z) * 0.6 + y * 0.8 - 1.72, 0.03); d = smax(d, -max(abs(z) - 0.19, 1.3 - y), 0.01); return smax(d, -max(hypot(x - X(514), y - Y(84)) - 0.1, 0.9 - abs(z)), 0.01); };
const muelle = (x, y, z) => { let d = 9; for (const s of [-1, 1]) { const q = y + 2.22, w = z - s * 0.5; d = min(d, cylX(x, q, w, X(328), 17, 0, 0, 0.2, 0.04), resorteX(x, q, w, X(326), 21.1, 0.34, 0.05, 0.36)); } return min(d, span(x, y, z, X(330), X(324), -2.6, -1.75, -0.88, 0.88, 0.08)); };
const nucleo = (x, y, z) => span(x, y, z, 9.3, 10.9, -3.6, -1.9, -0.8, 0.8, 0.12);

// ---- Accesorios ----
const ranuras = (x, y, z) => { const az = abs(z); let c = 9; for (let i = 0; i < 4; i++) c = min(c, capsula(x, y, X(57 + i * 14.5), Y(89), X(61 + i * 14.5), Y(106), 0.17)); return max(c, macizo(x, y, z) - 0.006, -macizo(x, y, z) - 0.05, 0.5 - az); };
const riel = (x, y, z) => { let d = carril(x, -(y + 3.42), z, X(320), X(92), X(312), X(100), 1); return min(d, span(x, y, z, X(320), X(92), -3.6, -3.1, -0.9, 0.9, 0.05)); };
const SRO = PV.find((p) => p.id === 'visor'), TLR = ST.find((p) => p.id === 'linterna'), mueve = (P, vx, vy, extra) => ({ ...P, sdf: (x, y, z) => { const d = P.sdf(x - vx, y - vy, z); return extra ? min(d, extra(x, y, z)) : d; }, b: P.b.map((v, i) => v + (i < 2 ? vx : i < 4 ? vy : 0)), extra: P.extra.map((q) => ({ ...q, plano: { ...q.plano, x: q.plano.x + vx, y: q.plano.y + vy } })), decals: P.decals.map((q) => ({ ...q, x: q.x + vx, y: q.y + vy })) });
const VX = 11.6, VY = -0.55, pinza = (x, y, z) => { const az = abs(z); let d = span(x, y, z, 12.6, 17.4, 0.94, 1.3, -1.1, 1.1, 0.06); d = min(d, smax(span(x, y, z, 13.4, 16.6, 0.42, 1.3, -1.28, 1.28, 0.06), 0.98 - az, 0.02)); return min(d, discoZ(x, y, az, 15, 0.86, 0.26, 1.2, 1.4, 0.04)); };
const visor = mueve(SRO, VX, VY, pinza); visor.b = [12.4, 17.7, 0.38, SRO.b[3] + VY, -1.85, 1.85];

const C = (id, sdf, b, cell, tris, mat, o = {}) => ({ id, sdf, b, cell, tris, mat, ...o }), G = 'mando_de', I = 'inox_c', IM = 'inox_m';
const punto = (x, y, z, s) => ({ plano: { x, y, z, w: s, h: s, r: 1 }, mat: 'punto_blanco' }), tinta = (t, p, q, w, h, s = -1, o = {}) => rot(t, X(p), Y(q), w, h, s, 'grab_c', { peso: 500, ...o });
const CAL = { '50ae': ['50 AE', 1.35], '44mag': ['.44 MAG', 1.75], '429de': ['429DE', 1.55], '357mag': ['.357 MAG', 1.9] }, SOL = '<circle cx="5" cy="5" r="5" fill="#fff"/>';
const cal = (nodo, sdf, b, cell, tris, mat) => ({ nodo, pivote: [0, 0, 0], sdf, b, cell, tris, mat }), BC = [X(50) - 0.8, X(50) + 0.1, -0.75, 0.75, -0.75, 0.75];
export const PARTS = [
  C('armazon', armazon, [X(632), X(83), Y(400), Y(165), -1.75, 1.75], 0.031, 170000, I, { alcance: 2.6, rugoso: (x, y, z) => (abs(z) < 1.15 ? -1 : 1), matRugoso: IM, decals: [] }),
  C('corredera', corredera, [X(574), X(111), Y(167), 1.25, -1.62, 1.62], 0.029, 190000, I, { alcance: 2.6, rugoso: (x, y, z) => (abs(z) < 1.3 || y > 0.23 || (y > -0.78 && x > X(384)) ? -1 : 1), matRugoso: IM, decals: [tinta('DESERT EAGLE PISTOL ®', 291, 140, 5.6, 0.34), tinta('MADE IN USA', 291, 150, 2.9, 0.36), tinta('MAGNUM RESEARCH INC.', 291, 140, 5.1, 0.36, 1), tinta('PILLAGER, MN USA', 291, 150, 3.9, 0.36, 1), ...[1, -1].flatMap((s) => [rot('', X(498), Y(120), 0.22, 0.22, s, 'rojo', { svg: SOL, vb: [0, 0, 10, 10] }), rot('', X(482), Y(120), 0.2, 0.2, s, 'pintura', { svg: SOL, vb: [0, 0, 10, 10] })])] }),
  C('cerrojo', cerrojo, [3.3, X(387), -0.95, 0.95, -0.95, 0.95], 0.024, 16000, 'inox_p'),
  C('canon', canon, [X(388), X(49), -3.45, 1.05, -1.6, 1.6], 0.03, 150000, I, { alcance: 2.6, rugoso: (x, y, z) => (x < X(302) + 0.2 || y > 0.9 || x > X(50) - 0.1 ? -1 : 1), matRugoso: IM, decals: Object.entries(CAL).map(([c, [t, w]]) => tinta(t, 90, 150, w, 0.36, -1, { cal: c })),
    extra: [cal('cal_50ae', relleno, [X(304), X(111), -0.7, 0.5, -1.5, 1.5], 0.032, 14000, I), cal('cal_44mag_429de', manga(0.545), BC, 0.02, 5000, IM), cal('cal_357mag', manga(0.4534), BC, 0.02, 5000, IM)] }),
  C('muelle', muelle, [X(331), 21.3, -2.75, -1.7, -0.95, 0.95], 0.024, 30000, 'acero_claro'), C('nucleo', nucleo, [9.2, 11, -3.7, -1.8, -0.9, 0.9], 0.04, 2000, 'polimero_negro'),
  C('cachas', cachas, [X(600), X(439), Y(379), Y(183), -1.8, 1.8], 0.024, 200000, 'goma', { rugoso: sinLiso, matRugoso: 'goma_grano' }), C('cachas_nogal', nogal, [X(600), X(439), Y(379), Y(183), -1.8, 1.8], 0.028, 160000, 'palisandro'),
  C('gatillo', gatillo, [X(426), X(391), Y(251), Y(182), -0.5, 0.5], 0.019, 12000, G),
  C('selector', ejeSeguro, [PIV[0] - 0.3, PIV[0] + 0.3, PIV[1] - 0.3, PIV[1] + 0.3, -1.65, 1.65], 0.03, 1500, G, { extra: [{ nodo: 'giro_izq', pivote: [...PIV, 0], sdf: palanca, b: [-0.95, 2.45, -0.95, 0.95, -2.3, 2.3], cell: 0.024, tris: 24000, mat: G }] }),
  C('reten', reten, [X(494), X(400), Y(190), Y(165), -1.75, 1.55], 0.022, 14000, G), C('boton', boton, [X(438), X(418), Y(247), Y(227), -1.7, 1.5], 0.02, 9000, G), C('cierre', cierre, [X(351), X(316), Y(201), Y(166), -1.7, 1.8], 0.022, 12000, G),
  C('martillo', ejeMartillo, [MP[0] - 0.25, MP[0] + 0.25, MP[1] - 0.25, MP[1] + 0.25, -1.52, 1.52], 0.025, 1500, G, { extra: [{ nodo: 'martillo_eje', pivote: [...MP, 0], sdf: martillo, b: [-1.75, 0.6, -0.55, 3.6, -0.45, 0.45], cell: 0.019, tris: 16000, mat: G }] }),
  C('mira_trasera', miraTra, [X(532), X(503), 0.8, 1.75, -1.05, 1.05], 0.018, 9000, 'acero_negro', { extra: [punto(X(530) - 0.012, 1.4, 0.48, 0.17), punto(X(530) - 0.012, 1.4, -0.48, 0.17)] }), C('mira_delantera', miraDel, [X(94), X(60), 0.8, 1.7, -0.4, 0.4], 0.015, 7000, 'acero_negro'),
  C('pasadores', pasadores, [X(576), X(398), Y(330), Y(184), -1.68, 1.68], 0.024, 4000, 'acero_negro'),
  C('freno', ranuras, [X(108), X(52), -0.2, 1.05, -1.5, 1.5], 0.018, 9000, 'hueco_de'), C('riel', riel, [X(322), X(90), -4.45, -3.05, -1.15, 1.15], 0.03, 26000, 'aluminio_negro'),
  visor, mueve(TLR, 1.6, -1.18),
];
export const MODELOS = modelosDe(CARGADORES);
export const ESCALA = 1;
export const FUENTE = 'Century Gothic, Bahnschrift, Arial'; // la letra redonda y fina de la marca
export const GRANO = { celda: 0.09, hueco: 0.5 };
/** Acero cepillado, grabado gris hundido y goma negra con granulado redondo. */
export const MATERIALES = { grab_c: [0x3c3c3e, 0.7, 0.42, null, 0, { tinta: 0.85 }], goma: [0x1d1e20, 0, 0.78, 'polimero', 0.35], goma_grano: [0x1c1d1f, 0, 0.72, 'granulado', 1.3] };
