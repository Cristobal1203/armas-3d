// Aspecto exterior de la Beretta 93R. Volúmenes visuales: el interior es macizo y simplificado, sin mecanismo de ráfaga.
import { abs, max, min, hypot, atan2, cos, sin, PI, span, cylX, extrude, smin, smax, clamp, pz, discoZ, capsula, rect, hunde as rebaje, resorteX, rot } from '../../tools/util.mjs';
import { modelosDe } from '../../tools/cargador-curvo.mjs';
import { exterior } from '../../src/data/curvo.js';
import { CARGADORES, INCL, ORIGEN } from '../datos/arma.js';
/** Rebajes con el canto algo redondeado: más fino que la malla, el borde sale dentado. */
const hunde = (d, p, h, k = 0.025) => rebaje(d, p, h, max(k, 0.035));
// Contornos en puntos del dibujo lateral, pasados a centímetros: x = 0 en el dorso de la corredera, y = 0 en el eje del cañón.
const K = 0.0467, X = (p) => (490 - p) * K, Y = (q) => (33.5 - q) * K, px = (l, r = 0.06) => pz(l.map(([a, b, q = r]) => [X(a), Y(b), q]), r);
const CI = cos(INCL), SI = sin(INCL), Z9 = exterior('9mm') + 0.06, enMag = (x, y) => { const a = x - ORIGEN[0], b = y - ORIGEN[1]; return [a * CI - b * SI, -a * SI - b * CI]; };
const hueco = (x, y, z) => { const [u, s] = enMag(x, y), h = s < 1.7 ? Z9 - (1.7 - s) * 0.42 : Z9; return max(rect(u, z, -1.93, 1.93, -h, h, 0.2), 0.35 - s); };
const NC = -2.03;                                                                                     // eje del muelle

// ---- Corredera, abierta por arriba ----
const PS = px([[92, 26, 0.25], [96, 17, 0.25], [124, 17, 0.3], [132, 26, 0.2], [146, 31, 0.4], [280, 32, 0.4], [292, 35.5, 0.2], [331, 35.5, 0.05], [333, 17, 0.06], [446, 17, 0.5], [466, 24, 0.6], [482, 43, 0.6], [490, 64, 0.03], [128, 64, 0.02], [128, 90, 0.05], [95, 90, 0.12], [92, 84, 0.12]]);
const LOMO = px([[362, 15], [448, 15], [462, 42.5], [375, 42.5]], 0.03), EXT = px([[334, 38, 0.05], [362, 38, 0.05], [362, 46, 0.05], [334, 46, 0.05]], 0.05);
function corredera(x, y, z) {
  const az = abs(z); let d = smax(PS(x, y), az - 1.29, 0.05); d = smax(d, az * 0.913 + y * 0.408 - 1.044, 0.05);
  if (y < Y(63)) d = smax(d, hypot(max(0, NC - y), z) - 1.06, 0.08);                                  // el morro bajo es más estrecho y redondo
  { const a = x * 0.9 + y * 0.42; d = hunde(d, max(LOMO(x, y), abs(a - 0.17 * Math.round(a / 0.17)) - 0.042, 0.35 - az), 0.05, 0.02); }
  d = hunde(d, max(abs(y - Y(42.5)) - 0.028, X(486) - x, x - X(131), 0.8 - az), 0.045, 0.02);          // línea larga del costado
  d = hunde(d, max(abs(x - X(129)) - 0.028, Y(64) - y, 0.7 - az), 0.05, 0.02); d = hunde(d, max(abs(x - X(112)) - 0.022, Y(64) - y, y - Y(28), 0.7 - az), 0.03, 0.02);
  d = smax(d, -max(az - 0.73, X(332.5) - x, x - X(126), -0.76 - y), 0.03);                             // canal del cañón
  d = smax(d, -cylX(x, y, z, 7.3, 20, 0, 0, 0.63, 0.02), 0.02); d = smax(d, -max(hypot(y - NC, z) - 0.57, x - 18.35), 0.02); d = smax(d, -max(hypot(y - NC, z) - 0.27, 18 - x), 0.015);
  d = smax(d, -span(x, y, z, 1.7, X(131), -1.7, -0.74, -0.96, 0.96, 0.1), 0.03);
  d = smax(d, -max(EXT(x, y) - 0.012, 0.95 - z), 0.008); return smax(d, -span(x, y, z, -1, 1.45, -1.7, 1.2, -0.35, 0.35, 0.08), 0.03);
}
const extractor = (x, y, z) => hunde(extrude(EXT(x, y), z - 1.12, 0.13, 0.03), max(abs(x - X(352)) - 0.04, 1 - z), 0.03);

// ---- Cañón con compensador ----
const VENT = [33.5, 50, 66.5].map(X);
function canon(x, y, z) {
  const r = hypot(y, z), az = abs(z); let d = cylX(x, y, z, 7.35, 10.1, 0, 0, 0.7, 0.04); d = smin(d, cylX(x, y, z, 9.9, 18.9, 0, 0, 0.555, 0.03), 0.08); d = smin(d, cylX(x, y, z, 18.75, X(8), 0, 0, 0.6, 0.1), 0.03);
  d = min(d, span(x, y, z, 7.6, 10.6, -1.15, -0.3, -0.45, 0.45, 0.08));
  for (const v of VENT) { d = smax(d, -max(rect(x, y, v - 0.17, v + 0.17, -0.14, 0.3, 0.05), 0.3 - az), 0.015); d = hunde(d, max(rect(x, y, v - 0.11, v + 0.11, -0.4, -0.25, 0.03), 0.25 - az), 0.1); }
  d = hunde(d, max(abs(x - 18.98) - 0.03, 0), 0.03, 0.01);
  return smax(d, -max(r - 0.45 - 0.016 * clamp(cos(6 * (atan2(z, y) + x * 0.5)) * 2.5, -1, 1), 15.6 - x), 0.012);
}
const muelle = (x, y, z) => { const q = y - NC; let d = min(cylX(x, q, z, 10.0, 18.5, 0, 0, 0.21, 0.03), resorteX(x, q, z, 10.4, 18.2, 0.42, 0.065, 0.36), cylX(x, q, z, 9.95, 10.4, 0, 0, 0.52, 0.05)); return smax(d, -max(hypot(q, z) - 0.1, 18.2 - x), 0.02); };
const nucleo = (x, y, z) => { let d = span(x, y, z, 7.5, 9.4, -2.85, -1.75, -0.78, 0.78, 0.12); for (let i = 0; i < 2; i++) d = hunde(d, max(abs(y + 2.05 + i * 0.4) - 0.08, 0.5 - abs(z)), 0.08); return d; };

// ---- Armazón ----
const FB = px([[128, 65.2, 0.02], [491, 65.2, 0.1], [499, 80, 0.2], [490, 90, 0.2], [386, 92, 0.1], [384, 107, 0.2], [252, 107, 0.2], [206, 104, 0.2], [196, 98.5, 0.2], [128, 97.5, 0.08]]);
const FG = px([[386, 82, 0.1], [494, 78, 0.2], [500, 82, 0.4], [511, 87, 0.5], [521, 87.5, 0.08], [521, 92, 0.08], [508, 95.5, 0.4], [494, 99, 0.5], [483, 113, 0.6], [481, 134, 0.6], [491, 165, 0.8], [511, 207, 0.8], [527, 240, 0.7], [533, 258, 0.5], [530, 278, 0.12], [429, 281, 0.1], [423, 268, 0.2], [408, 214, 0.5], [397, 183, 0.5], [386, 165, 0.4]]);
const GD = px([[249, 104, 0.2], [392, 100, 0.1], [398, 168, 0.4], [383, 164, 0.4], [345, 170.5, 0.4], [278, 170.5, 0.35], [262, 160, 0.3], [250, 151, 0.2], [243, 140, 0.2], [236, 118, 0.3], [240, 106, 0.2]]);
const HG = px([[258.5, 135, 0.4], [262, 121, 0.4], [277, 111, 0.4], [302, 105.5, 0.3], [350, 105.5, 0.2], [372, 109, 0.3], [383, 122, 0.3], [385, 137, 0.3], [381, 151, 0.2], [350, 163.5, 0.4], [280, 164.5, 0.35], [264, 153, 0.35]]);
const REC = px([[110, 82], [178, 82, 0.6], [196, 88, 0.5], [207, 105, 0.2], [207, 112], [110, 112]], 0.1), BLOQ = px([[270, 66], [325, 66], [325, 99], [270, 99]], 0.05);
const frente = (x, y) => (y < Y(186) && y > Y(276) ? ((x - X(400)) * 0.956 - (y - Y(190)) * 0.292) : -9);
function armazon(x, y, z) {
  const az = abs(z); let d = smax(FB(x, y), az - 1.3, 0.06); d = hunde(d, max(REC(x, y), 0.6 - az), 0.4, 0.06);
  const w = y < Y(262) ? 1.33 : 1.28; let g = smax(FG(x, y), az - w, y < Y(262) ? 0.1 : 0.2); if (y < Y(94) && x < X(494)) g = smax(g, az - 0.95 + 0.35 * clamp((X(494) - x) / 1.2, 0, 1), 0.1);
  d = smin(d, g, 0.06); d = smin(d, smax(GD(x, y), az - 0.56, 0.14), 0.1); d = smax(d, -HG(x, y), 0.05);
  { const f = frente(x, y), [, s] = enMag(x, y); if (f > -0.2 && az < 0.72) d = hunde(d, max(abs(z - 0.17 * Math.round(z / 0.17)) - 0.035, az - 0.66), 0.03, 0.02); if (y < Y(262)) d = hunde(d, max(abs(s - 11.05) - 0.025, 0.9 - az), 0.03); }
  d = smax(d, -hueco(x, y, z), 0.02); d = smax(d, -span(x, y, z, 1.7, 9.8, -2.75, 0, -0.92, 0.92, 0.1), 0.03); d = smax(d, -max(hypot(y - NC, z) - 0.62, 9 - x), 0.02); d = smax(d, -span(x, y, z, 9.5, 20, NC, 0, -0.62, 0.62, 0.02), 0.02);
  return smax(d, -span(x, y, z, -1, 2.2, -2.7, 0, -0.36, 0.36, 0.05), 0.02);
}

// ---- Cachas, con la zona de abajo cuadriculada ----
const CP = px([[391, 83, 0.1], [480, 84, 0.15], [487, 92, 0.25], [486, 101, 0.3], [477.5, 117, 0.6], [482, 142, 0.6], [499, 179, 0.8], [517, 221, 0.8], [526, 250, 0.4], [525, 260.5, 0.1], [442, 260.5, 0.15], [425, 212, 0.4], [408, 160, 0.2], [396, 118, 0.4]]), CU = px([[418, 172], [482, 160, 0.3], [496, 184, 0.6], [513, 224, 0.6], [519, 249, 0.2], [446, 249]], 0.12);
const BOT = [X(407), Y(150)], TS = [[X(431), Y(96)], [X(474), Y(243)]];
const arco = (x, y) => hypot(x - X(436), (y - Y(66)) * 0.75) - 2.25;
export const rugoso = (x, y, z) => max(CU(x, y), 1.1 - abs(z));
function cachas(x, y, z) {
  const az = abs(z), [u, s] = enMag(x, y), palma = 0.1 * max(0, 1 - ((y + 6.6) / 4.4) ** 2), dorso = 0.32 * clamp((-u - 1.3) / 1.1, 0, 1) ** 2; let d = smax(CP(x, y), az - 1.72 - palma + dorso, 0.24); d = smax(d, 1.035 - az, 0.01);
  d = smax(d, -(hypot(x - BOT[0], y - BOT[1]) - 0.66), 0.05); d = hunde(d, max(abs(arco(x, y)) - 0.03, y - Y(84), Y(150) - y, 1.1 - az), 0.05, 0.05);
  const q = CU(x, y); d = hunde(d, max(abs(q) - 0.03, 1.1 - az), 0.05, 0.02);
  if (az > 1.1 && q < -0.05 && hypot(x - TS[1][0], y - TS[1][1]) > 0.5) { const a = (u + s * 0.62) / 0.125, b = (u - s * 0.62) / 0.125, m = max(abs(a - Math.round(a)), abs(b - Math.round(b))) * 2; d += 0.045 * min(1, (-q - 0.05) * 9) * clamp((m - 0.45) * 2.2, 0, 1); }
  for (const [a, b] of TS) d = hunde(d, max(hypot(x - a, y - b) - 0.46, 1.1 - az), 0.1, 0.02); return d;
}
const tornillos = (x, y, z) => { const w = abs(z); let d = 9; TS.forEach(([a, b], i) => { const p = x - a, q = y - b, r = hypot(p, q), t = i ? 0.75 : -0.75; let c = smax(max(r - 0.42, 1.2 - w), abs(w - 1.52) - 0.2 + r * r * 0.12, 0.03); c = smax(c, -max(abs(p * sin(t) + q * cos(t)) - 0.055, 1.58 - w), 0.01); d = min(d, c); }); return d; };
const anilla = (x, y, z) => { const r = hypot(x - X(524), y - Y(292)); let d = smax(r - 0.52, abs(z) - 0.46, 0.08); d = smin(d, span(x, y, z, X(528), X(514), Y(287), Y(277), -0.46, 0.46, 0.05), 0.08); return smax(d, -(r - 0.24), 0.04); };

// ---- Empuñadura delantera plegable ----
const PIV = [X(242), Y(118.5)], pe = (l, r = 0.06) => pz(l.map(([a, b, q = r]) => [X(a) - PIV[0], Y(b) - PIV[1], q]), r);
const ED = pe([[72, 98, 0.08], [193, 100.5, 0.2], [206, 107, 0.2], [246, 107, 0.3], [254, 118, 0.5], [247, 130, 0.35], [188, 132, 0.3], [164, 119.5, 0.3], [104, 119.5, 0.4], [86, 112, 0.5]]), EDI = pe([[60, 90], [230, 90], [230, 124, 0.3], [192, 127, 0.2], [168, 115, 0.2], [104, 115, 0.3], [88, 108, 0.2], [60, 98]], 0.1);
const plegable = (x, y, z) => { const az = abs(z); let d = smax(ED(x, y), az - 0.74, 0.07); d = smax(d, -max(EDI(x, y), az - 0.59), 0.02); d = smax(d, -max(az - 0.6, x - (X(222) - PIV[0])), 0.02); d = hunde(d, max(hypot(x - X(161) + PIV[0], y - Y(109) + PIV[1]) - 0.2, 0.6 - az), 0.05); d = smax(d, -(hypot(x, y) - 0.36), 0.01); return min(d, smax(capsula(x, y, X(196) - PIV[0], Y(132) - PIV[1], X(208) - PIV[0], Y(134) - PIV[1], 0.16), az - 0.42, 0.05)); };
const TRI = px([[219, 135, 0.1], [226, 133, 0.1], [251, 151, 0.12], [245, 158, 0.12], [238, 155, 0.15]], 0.1);
const ejeDel = (x, y, z) => { const r = hypot(x - PIV[0], y - PIV[1]); let d = smax(r - 0.35, abs(z) - 0.8, 0.04); d = hunde(d, max(abs(r - 0.24) - 0.02, 0.6 - abs(z)), 0.02); return min(d, smax(TRI(x, y), abs(z) - 0.42, 0.06)); };

// ---- Mandos ----
const TR = px([[344, 103, 0.05], [361, 104, 0.1], [363.5, 120, 0.3], [361, 140, 0.4], [351, 155, 0.4], [341, 162.5, 0.08], [337.5, 158, 0.06], [347, 147, 0.4], [353, 132, 0.5], [352.5, 118, 0.4], [345, 109, 0.2]]);
const gatillo = (x, y, z) => { let d = smax(TR(x, y), abs(z) - 0.36, 0.09); return hunde(d, max(abs(abs(z) - 0.12) - 0.035, x - X(352), 0), 0.02); };
const RT = px([[341, 68, 0.12], [368, 65, 0.4], [378, 61.5, 0.2], [412, 62.5, 0.1], [412, 70.5, 0.1], [390, 73, 0.2], [376, 77.5, 0.2], [343, 77.5, 0.12]]), DEDO = px([[390, 62], [412, 62.5], [412, 70.5], [391, 72.5]], 0.08);
const reten = (x, y, z) => { const w = -z; let d = smax(RT(x, y), abs(w - 1.38) - 0.11, 0.04); d = smin(d, smax(DEDO(x, y), abs(w - 1.6) - 0.2, 0.06), 0.05); for (let i = 0; i < 4; i++) d = hunde(d, max(abs(x - X(394 + i * 4.6)) - 0.03, 1.5 - w, Y(66) - y), 0.03); return min(d, discoZ(x, y, z, X(352), Y(71), 0.16, -1.36, -0.95, 0.02)); };
const DES = [X(292), Y(77.5)];
const desmontaje = (x, y, z) => { const w = -z, r = hypot(x - DES[0], y - DES[1]); let d = smax(r - 0.62, abs(w - 1.36) - 0.12, 0.05); d = smin(d, smax(capsula(x, y, X(284), Y(84), X(281), Y(91.5), 0.3, 0.27), abs(w - 1.4) - 0.14, 0.05), 0.06); d = hunde(d, max(hypot(x - X(281), y - Y(91.5)) - 0.11, 1.4 - w), 0.05); return min(d, discoZ(x, y, z, DES[0] + 0.5, DES[1] + 0.1, 0.28, 0.9, 1.42, 0.05)); };
const barra = (x, y, z) => { let d = smax(capsula(x, y, 6.65, -2.05, 7.75, -2.02, 0.4), abs(z - 1.34) - 0.09, 0.05); d = smin(d, smax(capsula(x, y, 5.75, -2.72, 6.9, -2.55, 0.23), abs(z - 1.36) - 0.1, 0.05), 0.05); return min(d, smax(capsula(x, y, 8.85, -2.62, 9.45, -2.62, 0.24), abs(z - 1.3) - 0.09, 0.03)); };
const boton = (x, y, z) => { const r = hypot(x - BOT[0], y - BOT[1]), az = abs(z); let d = smax(r - 0.5, az - 1.42, 0.08); d = hunde(d, max(abs(r - 0.36) - 0.025, 1.2 - az), 0.04); d = hunde(d, max(r - 0.14, 1.2 - az), 0.06); return smax(d, -hueco(x, y, z), 0.02); };
const EJE = [X(475), Y(77)], pe2 = (l, r = 0.06) => pz(l.map(([a, b, q = r]) => [X(a) - EJE[0], Y(b) - EJE[1], q]), r);
const PALA = pe2([[443, 57, 0.15], [447, 51, 0.15], [455, 50, 0.15], [471, 62, 0.2], [483, 71, 0.3], [482, 84, 0.3], [469, 84, 0.3], [463, 73, 0.3], [450, 63, 0.2]]);
const ejeSel = (x, y, z) => discoZ(x, y, z, ...EJE, 0.2, -1.62, -0.9, 0.03);
const selector = (x, y, z) => { const w = -z; let d = smax(PALA(x, y), abs(w - 1.44) - 0.1, 0.04); d = smin(d, smax(capsula(x, y, X(449) - EJE[0], Y(55) - EJE[1], X(458) - EJE[0], Y(61) - EJE[1], 0.24), abs(w - 1.62) - 0.14, 0.06), 0.05); const a = x * 0.8 + y * 0.6; if (hypot(x, y) > 0.7) d = hunde(d, max(abs(a - 0.13 * Math.round(a / 0.13)) - 0.03, 1.6 - w), 0.03); return hunde(d, max(abs(hypot(x, y) - 0.27) - 0.02, 1.4 - w), 0.02); };
const seguro = (x, y, z) => { const w = -z; let d = smax(capsula(x, y, 0, 0, X(490) - EJE[0], Y(76) - EJE[1], 0.2, 0.34), abs(w - 1.4) - 0.13, 0.05); d = smin(d, smax(hypot(x - X(491) + EJE[0], y - Y(76) + EJE[1]) - 0.34, abs(w - 1.55) - 0.17, 0.07), 0.05); if (x < -0.4) d = hunde(d, max(abs(y - 0.13 * Math.round(y / 0.13)) - 0.03, 1.6 - w), 0.03); return d; };
const MP = [X(480), Y(70)], CAB = [X(486.5) - X(480), Y(28) - Y(70)];
const martillo = (x, y, z) => { let d = smax(min(capsula(x, y, 0, 0, CAB[0], CAB[1], 0.42, 0.36), capsula(x, y, CAB[0], CAB[1], CAB[0] + 0.42, CAB[1] - 0.14, 0.4, 0.2)), abs(z) - 0.3, 0.05); d = smax(d, -(hypot(x - CAB[0], y - CAB[1]) - 0.17), 0.03); if (x < CAB[0] - 0.1 && y > CAB[1] - 0.3) d = hunde(d, abs(y - 0.12 * Math.round(y / 0.12)) - 0.025, 0.03); return d; }, ejeMart = (x, y, z) => discoZ(x, y, z, ...MP, 0.14, -0.98, 0.98, 0.03);
const pasadores = (x, y, z) => max(-hueco(x, y, z), min(discoZ(x, y, z, X(338), Y(95), 0.17, -1.34, 1.34, 0.03), discoZ(x, y, z, X(454), Y(267), 0.2, -1.33, 1.33, 0.04)));

// ---- Miras ----
const MT = px([[433, 17.6, 0.02], [436, 9.5, 0.1], [440, 7.5, 0.06], [446, 7.5, 0.05], [449, 17.6, 0.02]]), miraTra = (x, y, z) => { let d = smax(MT(x, y), abs(z) - 0.68, 0.03); d = smax(d, -max(abs(z) - 0.165, Y(12.6) - y), 0.01); return max(d, 0.74 - y); };
const MD = px([[101, 18], [104, 11, 0.1], [110, 9.4, 0.08], [116, 9.4, 0.05], [122, 18]], 0.04), miraDel = (x, y, z) => smax(MD(x, y), abs(z) - 0.17, 0.02), punto = (x, y, z) => smax(hypot(y - 0.98, z) - 0.09, abs(x - X(116.3)) - 0.05, 0.01), puntosT = (x, y, z) => smax(hypot(y - 0.96, abs(z) - 0.4) - 0.09, abs(x - X(446.4)) - 0.05, 0.01);

const uso = (m) => (/pavon|aluminio/.test(m) ? 0.4 : /cacha/.test(m) ? 0.1 : undefined);
const C = (id, sdf, b, cell, tris, mat, o = {}) => ({ id, sdf, b, cell, tris, mat, desgaste: uso(mat), ...o, ...(o.extra && { extra: o.extra.map((e) => ({ desgaste: uso(e.mat), ...e })) }) }), P = 'pavon_b', A = 'aluminio_b', G = 'grabado_claro';
const dot = (p, q, m) => rot('', X(p), Y(q), 0.17, 0.17, -1, m, { svg: '<circle cx="50" cy="50" r="48" fill="#fff"/>', vb: [0, 0, 100, 100] });
export const PARTS = [
  C('armazon', armazon, [-2.3, 17.1, -11.7, -1.4, -1.36, 1.36], 0.03, 170000, A, { decals: [dot(437, 71, 'pintura'), dot(431, 78, 'pintura'), dot(436, 78, 'pintura'), dot(441, 78, 'pintura'), dot(492, 86, 'rojo'), rot('ITALY BERETTA', 11.6, -2.45, 2.0, 0.24, 1, G, { peso: 500 })] }),
  C('cachas', cachas, [-1.8, 5.2, -10.8, -2.1, -1.9, 1.9], 0.026, 210000, 'cacha_b'),
  C('anilla', anilla, [-2.3, -0.9, -12.7, -11.2, -0.5, 0.5], 0.026, 8000, P),
  C('corredera', corredera, [-0.1, 18.7, -2.8, 0.95, -1.34, 1.34], 0.0225, 230000, P, { decals: [rot('P.B.-MOD. 93R-POLIZIA', 13.2, -0.92, 4.2, 0.24, 1, G, { peso: 500 }), rot('PIETRO BERETTA GARDONE V.T.-MOD. 93R-CAL. 9 PARABELLUM', 11.4, -0.92, 8.6, 0.23, -1, G, { peso: 500 })] }),
  C('extractor', extractor, [5.8, 7.5, -0.7, -0.1, 0.9, 1.35], 0.018, 4000, P),
  C('canon', canon, [7.2, 22.7, -1.3, 0.8, -0.8, 0.8], 0.0225, 70000, P), C('muelle', muelle, [9.8, 18.6, -2.7, -1.4, -0.65, 0.65], 0.024, 16000, 'acero_negro'), C('nucleo', nucleo, [7.4, 9.5, -3, -1.6, -0.9, 0.9], 0.035, 2500, 'acero_claro'),
  C('empunadura_del', ejeDel, [10.9, 14, -6, -3.4, -0.9, 0.9], 0.022, 12000, P, { extra: [{ nodo: 'giro_emp', pivote: [...PIV, 0], sdf: plegable, b: [-0.8, 8.3, -1.05, 1.2, -0.8, 0.8], cell: 0.026, tris: 36000, mat: A }] }),
  C('gatillo', gatillo, [5.6, 7.3, -6.2, -3.1, -0.42, 0.42], 0.018, 11000, P),
  C('selector', ejeSel, [0.4, 1, -2.4, -1.7, -1.7, -0.85], 0.02, 2500, P, { extra: [{ nodo: 'giro_izq', pivote: [...EJE, 0], sdf: selector, b: [-0.6, 1.8, -0.6, 1.5, -1.85, -1.25], cell: 0.019, tris: 11000, mat: P }, { nodo: 'giro_seguro', pivote: [...EJE, 0], sdf: seguro, b: [-1.3, 0.4, -0.5, 0.6, -1.8, -1.2], cell: 0.019, tris: 7000, mat: P }] }),
  C('reten', reten, [3.4, 7.1, -2.2, -1.2, -1.9, -0.9], 0.02, 11000, P), C('desmontaje', desmontaje, [8.4, 10.4, -3.2, -1.3, -1.6, 1.5], 0.022, 9000, P), C('barra', barra, [5.3, 9.9, -3.1, -1.5, 1.15, 1.55], 0.02, 8000, P), C('boton', boton, [3.2, 4.6, -6.1, -4.8, -1.5, 1.5], 0.022, 9000, P),
  C('martillo', ejeMart, [0.2, 0.8, -2, -1.4, -1.05, 1.05], 0.022, 1500, P, { extra: [{ nodo: 'martillo_eje', pivote: [...MP, 0], sdf: martillo, b: [-0.95, 0.8, -0.5, 2.5, -0.35, 0.35], cell: 0.016, tris: 13000, mat: P }] }),
  C('mira_trasera', miraTra, [1.8, 2.8, 0.7, 1.3, -0.75, 0.75], 0.016, 7000, P, { extra: [{ sdf: puntosT, b: [1.9, 2.2, 0.8, 1.1, -0.55, 0.55], cell: 0.016, tris: 1500, mat: 'punto_blanco' }] }), C('mira_delantera', miraDel, [17, 18.3, 0.65, 1.25, -0.22, 0.22], 0.014, 6000, P, { extra: [{ sdf: punto, b: [17.3, 17.6, 0.84, 1.12, -0.13, 0.13], cell: 0.014, tris: 1200, mat: 'punto_blanco' }] }),
  C('tornillos', tornillos, [0, 3.4, -10.4, -2.3, -1.8, 1.8], 0.022, 9000, 'acero_negro'), C('pasadores', pasadores, [1.3, 7.5, -11.3, -2.6, -1.4, 1.4], 0.03, 5000, P),
];
export const MODELOS = modelosDe(CARGADORES);
export const ESCALA = 1;
export const FUENTE = 'Bahnschrift, Arial';
/** Rótulos grabados: gris apagado, sin blanco. */
export const MATERIALES = { grabado_claro: [0x85888d, 0.5, 0.42, null, 0, { tinta: 0.78 }] };
