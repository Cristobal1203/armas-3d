// Aspecto exterior de la Glock 18C de tercera generación. Volúmenes visuales: el interior es macizo y simplificado, sin mecanismo.
import { abs, max, min, hypot, atan2, sin, cos, PI, span, cylX, extrude, smin, smax, clamp, pz, discoZ, capsula, rect, hunde, alza, resorteX, rot } from '../../tools/util.mjs';
import { smoothstep } from '../../tools/sdf.mjs';
import { modelosDe } from '../../tools/cargador-curvo.mjs';
import { exterior } from '../../src/data/curvo.js';
import { CARGADORES, INCL, ORIGEN, LOGO } from '../datos/arma.js';
// Contornos en puntos de la foto del lado izquierdo; el cañón queda en y = 0 y la trasera de la corredera en x = 0.
export const X = (p) => (1828 - p) / 94, Y = (p) => (177 - p) / 94, px = (l, r = 0.06) => pz(l.map(([a, b, q = r]) => [X(a), Y(b), q]), r);
const CI = cos(INCL), SI = sin(INCL), Z9 = exterior('9mm') + 0.05, enMag = (x, y) => { const a = x - ORIGEN[0], b = y - ORIGEN[1]; return [a * CI - b * SI, -a * SI - b * CI]; };
export const cada = (v, p) => abs(v - p * Math.round(v / p));

// ---- Corredera ----
export const PS = px([[1828, 283, 0.03], [1828, 75, 0.24], [78, 75, 0.2], [78, 283, 0.04]]), CX = X(1667), CY = Y(195);
export const hombro = (y, z) => (abs(z) + y - 2.02) * 0.7071, lobulo = (y, z) => smin(hypot(y + 1.36, z) - 0.62, max(-1.02 - y, abs(z) - 1.1), 0.25);
function corredera(x, y, z) {
  const az = abs(z); let d = smax(extrude(PS(x, y), z, 1.275, 0.05), hombro(y, z), 0.09); d = smax(d, (az * 0.94 + (x - 18.62) * 0.5 - 1.0) * 0.94, 0.08);
  if (x > 16) d = min(d, smax(lobulo(y, z), max(17.95 - x, x - 18.6, y + 0.9), 0.04)); if (d > 0.4) return d;
  // Estrías traseras: en la izquierda dejan un claro liso para el selector y sus puntos
  if (x > 0.7 && x < 4.6 && !(z < 0 && x > X(1645) && x < X(1528))) d = hunde(d, max(cada(x - 1.05, 0.49) - 0.125, 0.8 - x, x - 4.35, 0.95 - az, y - 0.83), 0.06, 0.012);
  if (z < 0) {
    d = smax(d, -max(hypot(x - CX, y - CY) - 0.675, z + 1.19), 0.012);
    for (const [a, b] of [[1580, 107], [1531, 253], [1556, 253]]) d = alza(d, max(hypot(x - X(a), y - Y(b)) - 0.05, 1 - az), 0.035, 0.02);
  }
  // 18C: ventana larga sobre el cañón, con repisa rebajada atrás, y vaciado entre la expulsión y la mira
  d = hunde(d, max(rect(x, z, 11.75, 16.75, -0.53, 0.53, 0.2), 0.6 - y), 0.15, 0.02); d = smax(d, -max(rect(x, z, 13.2, 16.62, -0.42, 0.42, 0.17), 0.3 - y), 0.025);
  d = hunde(d, max(rect(x, z, 2.45, 6.95, -0.66, 0.66, 0.3), 0.7 - y), 0.14, 0.03); d = hunde(d, max(abs(rect(x, z, 2.45, 6.95, -0.66, 0.66, 0.3) + 0.09) - 0.015, 0.7 - y), 0.155, 0.008);
  d = smax(d, -max(rect(x, y, 7.6, 10.42, 0.04, 3, 0.1), -0.6 - z), 0.015); d = hunde(d, max(rect(x, y, 7.45, 10.56, -0.08, 3, 0.14), 0.9 - z), 0.025, 0.012);    // ventana de expulsión
  d = smax(d, -max(cylX(x, y, z, 7.6, 20, 0, 0, 0.7)), 0.02); d = smax(d, -span(x, y, z, 7.62, 17.7, -2, 0.42, -0.94, 0.94, 0.08), 0.03);                              // paso del cañón e interior
  d = smax(d, -cylX(x, y, z, 16, 20, -1.36, 0, 0.36), 0.015); d = smax(d, -max(rect(x, y, 5.62, 7.72, 0.29, 0.62, 0.03), 1.1 - z), 0.01);                               // guía y asiento del extractor
  d = smax(d, -span(x, y, z, -0.5, 0.13, -1.3, 0.8, -0.78, 0.78, 0.06), 0.01);                                                                                         // asiento de la placa trasera
  if (y < -0.9) { d = smax(d, -max(rect(x, y, X(955), X(868), -2, Y(271), 0.03), 0.98 - az), 0.02); d = smax(d, -max((Y(283) + clamp((x - X(868)) * -0.075 + 0.12, 0, 0.12)) - y, X(868) - x, x - X(700), 0.98 - az), 0.02); }
  return d;
}
/** Placa trasera: cara abombada con filete, resalte inferior, marca circular de molde y muesca. */
function tapa(x, y, z) {
  const az = abs(z), q = rect(z, y, -0.74, 0.74, -1.08, 0.76, 0.14); let d = smax(q, abs(x - 0.045) - 0.075, 0.035); d = smax(d, -(x + 0.03) + max(0, (q + 0.16)) * 0.45, 0.03);
  d = hunde(d, max(abs(q + 0.13) - 0.014, x - 0.03), 0.022, 0.006); const r = hypot(y - 0.22, z); d = hunde(d, max(abs(r - 0.25) - 0.014, x - 0.03), 0.025, 0.006); d = hunde(d, max(r - 0.075, x - 0.03), 0.02, 0.01);
  d = alza(d, max(rect(z, y, -0.34, 0.34, -0.86, -0.56, 0.06), x - 0.02), 0.028, 0.012); for (const c of [-0.78, -0.71, -0.64]) d = hunde(d, max(abs(y - c) - 0.014, az - 0.26, x - 0.02), 0.022, 0.005);
  for (const s of [-1, 1]) d = hunde(d, max(hypot(y - 0.52, z - s * 0.47) - 0.045, x - 0.03), 0.018, 0.006); return smax(d, -max(rect(z, y, -0.13, 0.13, -1.3, -1.0, 0.03), x - 0.06), 0.008);
}
export const extractor = (x, y, z) => { let d = span(x, y, z, 5.68, 7.66, 0.33, 0.58, 0.95, 1.27, 0.03); d = hunde(d, max(abs(x - 5.98) - 0.03, 1 - z), 0.05, 0.01); d = hunde(d, max(rect(x, y, 6.15, 7.1, 0.41, 0.5, 0.03), 1 - z), 0.03, 0.01); return smax(d, (x - 7.66) * 0.7 + (z - 1.2) * 0.7, 0.02); };
// ---- Cañón: cuatro ranuras arriba, las dos traseras más estrechas ----
const RAN = [[13.75, 0.075], [14.45, 0.09], [15.3, 0.15], [16.1, 0.17]];
function canon(x, y, z) {
  const r = hypot(y, z); let d = cylX(x, y, z, 8, 18.8, 0, 0, 0.662, 0.06);
  let b = smax(span(x, y, z, 7.64, 10.38, -0.75, 1.075, -0.84, 1.16, 0.05), hombro(y, z), 0.05); b = smax(b, -max(rect(x, y, 7, 7.9, 0.5, 2, 0.05), abs(z) - 0.08), 0.02); b = hunde(b, max(abs(x - 10.12) - 0.018, 0.6 - y), 0.02, 0.006); d = smin(d, b, 0.06);
  for (const [c, w] of RAN) d = smax(d, -max(abs(x - c - abs(z) * 0.22) - w, abs(z) - 0.4, 0.28 - y), 0.02);
  const th = atan2(z, y); d = smax(d, -max(r - 0.44 - 0.018 * cos(6 * (th + x * 0.25)), 12.6 - x), 0.012); return smax(d, -(r - 0.5 + (18.8 - x) * 0.9) * 0.74, 0.02);
}
export const muelle = (x, y, z) => { const q = y + 1.36; return min(cylX(x, q, z, 9.8, 18.5, 0, 0, 0.14, 0.03), resorteX(x, q, z, 10.2, 17.9, 0.29, 0.055, 0.33), cylX(x, q, z, 17.9, 18.5, 0, 0, 0.33, 0.06), cylX(x, q, z, 9.8, 10.15, 0, 0, 0.38, 0.04)); };
export const nucleo = (x, y, z) => { let d = span(x, y, z, 0.9, 5.2, -1.75, -1.2, -0.75, 0.75, 0.1); for (let i = 0; i < 5; i++) d = hunde(d, max(abs(x - 1.4 - i * 0.75) - 0.14, abs(z) - 0.5), 0.12); return smax(d, -hueco(x, y, z), 0.04); };

// ---- Armazón ----
export const FR = px([[1826, 285, 0.02], [87, 285, 0.03], [86, 330, 0.5], [97, 390, 0.4], [135, 416, 0.25], [330, 419, 0.3], [600, 430, 0.5], [695, 432, 0.5], [735, 455, 0.4], [753, 495, 0.4], [753, 640, 0.4], [738, 682, 0.12], [747, 700, 0.1], [1092, 708, 0.5], [1160, 684, 0.6], [1215, 671, 0.5], [1250, 700, 0.4], [1268, 738, 0.2], [1290, 800, 0.15], [1277, 840, 0.12], [1300, 862, 0.15], [1326, 890, 0.2], [1346, 958, 0.15], [1336, 986, 0.12], [1360, 1012, 0.15], [1388, 1036, 0.2], [1422, 1112, 0.3], [1412, 1155, 0.3], [1426, 1192, 0.3], [1470, 1240, 0.1], [1880, 1238, 0.5], [1943, 1185, 0.4], [1937, 1108, 0.6], [1850, 900, 3], [1752, 715, 2], [1704, 590, 1], [1688, 490, 0.8], [1702, 420, 0.8], [1765, 364, 0.6], [1818, 354, 0.2], [1842, 325, 0.2], [1840, 290, 0.08]]);
export const HU = px([[806, 530, 0.4], [812, 462, 0.4], [852, 436, 0.3], [910, 436, 0.3], [1070, 460, 0.3], [1165, 490, 0.3], [1188, 552, 0.5], [1160, 622, 0.6], [1105, 658, 0.5], [880, 660, 0.5], [828, 625, 0.5]]);
export const PAN = px([[1350, 616, 0.12], [1480, 614, 0.6], [1616, 594, 0.1], [1660, 690, 0.5], [1846, 1117, 0.08], [1542, 1117, 0.1]], 0.1), PUL = px([[830, 291, 0.1], [945, 291, 0.2], [982, 408, 0.25], [905, 412, 0.4], [862, 392, 0.4]]), LG = [X(1699), Y(1016)];
const agarre = (x, y) => smoothstep(-2.6, -3.9, y) * smoothstep(7.2, 6.0, x), logoP = (x, y) => rect(x, y, LG[0] - 0.56, LG[0] + 0.56, LG[1] - 0.46, LG[1] + 0.46, 0.16);
export const rugoso = (x, y, z) => max(PAN(x, y) + 0.03, 1.05 - abs(z), z < 0 ? 0.03 - logoP(x, y) : -9);
const azar = (i, j, k) => { const s = sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const grano = (x, y) => { const u = x / 0.078, v = y / 0.078, i = Math.floor(u), j = Math.floor(v); let m = 9; for (let p = -1; p < 2; p++) for (let q = -1; q < 2; q++) m = min(m, hypot(i + p + azar(i + p, j + q, 1) - u, j + q + azar(i + p, j + q, 2) - v)); return 1 - min(1, m * 1.25) * 2; };
export const CUADROS = [[735, 808], [892, 966], [1038, 1118]], RTN = px([[1274, 288, 0.04], [1374, 288, 0.04], [1374, 336, 0.12], [1352, 351, 0.08], [1290, 351, 0.08], [1276, 336, 0.08]]);
export const PAL = (x, y) => [x - X(904) + (y - Y(362)) * 0.18, y - Y(362)];
export const BT = (x, y) => { const a = x - X(1285), b = y - Y(621); return [a * 0.978 - b * -0.208, a * -0.208 + b * 0.978]; };
export const EJES = [[1080, 320, 0.135], [1063, 390, 0.215], [1653, 536, 0.125]].map(([a, b, r]) => [X(a), Y(b), r]);
export const hueco = (x, y, z) => { const [u, s] = enMag(x, y), h = s < 1.7 ? Z9 - (1.7 - s) * 0.42 : Z9; return max(rect(u, z, -1.93, 1.93, -h, h, 0.2), 0.2 - s); };
export const TR = px([[1078, 440, 0.05], [1160, 440, 0.05], [1158, 500, 0.1], [1168, 520, 0.06], [1164, 548, 0.2], [1132, 614, 0.6], [1100, 652, 0.1], [1075, 648, 0.1], [1069, 630, 0.08], [1094, 566, 0.8], [1096, 505, 0.6]]);
function armazon(x, y, z) {
  const az = abs(z), f = FR(x, y); if (f > 0.7) return f; const t = agarre(x, y), g = smoothstep(6.5, 7.3, x) * smoothstep(-2.75, -3.2, y), w = 1.27 + 0.24 * t - 0.45 * g + 0.04 * smoothstep(-10.1, -10.35, y);
  let d = extrude(f, z, w, 0.09 + 0.4 * t * smoothstep(-2.9, -4.4, y)); d = smax(d, -(HU(x, y) - 0.05 * smoothstep(0.5, 0.82, az)), 0.05); if (d > 0.5) return d;
  // Guardapolvo: costado rebajado con escalón, ranura del carril y muesca inferior
  if (x > 11.5) { d = hunde(d, max(X(590) - x, Y(399) - y, 0.7 - az), 0.075, 0.03); d = hunde(d, max(X(588) - x, abs(y - Y(352)) - 0.015, 0.7 - az), 0.115, 0.01); d = hunde(d, max(X(584) - x, x - X(112), abs(y - Y(384)) - 0.13, 0.6 - az), 0.24, 0.02); d = smax(d, -max(abs(x - X(306)) - 0.17, y - Y(400)), 0.015); }
  d = alza(d, max(PUL(x, y), 0.9 - az), 0.045, 0.04);                                                                                                           // resalte de la palanca
  d = smax(d, -(hypot((x - X(1450)) / 1.55, (y - Y(528)) / 0.5, (az - 1.6) / 0.32) - 1) * 0.28, 0.2);                                                                // apoyo del pulgar
  d = alza(d, max(rect(x, y, X(1404), X(1243), Y(389), Y(347), 0.05), z + 0.9), 0.1, 0.05); d = smax(d, -max(RTN(x, y) - 0.035, z + 1.14), 0.015);                     // repisa y alojamiento del retén
  const p = max(PAN(x, y), 0.95 - az); if (p < 0.2) { d = hunde(d, max(abs(PAN(x, y)) - 0.02, 0.95 - az), 0.03, 0.02); const l = z < 0 ? logoP(x, y) : 9; if (l < 0.02) d = hunde(d, max(abs(l) - 0.018, 0.9 - az), 0.035, 0.012); else if (p < -0.03) d -= 0.014 * grano(x, y) * smoothstep(-0.03, -0.09, p); }
  if (z > 0.8) d = hunde(d, max(abs(rect(x, y, 3.7, 6.3, -2.0, -1.46, 0.12)) - 0.016, 0.8 - z), 0.03, 0.01);                                                             // recuadro del rótulo
  // Cuadrícula en los tres surcos de los dedos, y dorso con estrías
  if (x > 3 && x < 6.6) for (const [a, b] of CUADROS) { const k = max(Y(b) - y, y - Y(a)); if (k > 0.1) continue; const yy = y + x * 0.3, lado = f > -0.3 ? cada(z, 0.2) : cada(f, 0.2); d = hunde(d, max(k, -f - 0.72, min(cada(yy, 0.2), lado) - 0.036), 0.06, 0.012); }
  if (y < Y(600) && x < 1.8 && y > Y(1112)) { if (y < Y(727)) d = hunde(d, max(cada(y + x * 0.35, 0.215) - 0.045, -f - 0.27, az - 1.16), 0.085, 0.01); else d = hunde(d, max(cada(z, 0.2) - 0.035, -f - 0.24, az - 1.0), 0.06, 0.012); }
  if (x > 10.7 && y < -3.2) d = hunde(d, max(cada(y, 0.165) - 0.03, X(778) - x, -5.45 - y, az - 0.66), 0.05, 0.01);                                                  // estrías del guardamonte
  d = hunde(d, max(abs(hypot(x - X(790), y - Y(648)) - 0.23) - 0.012, 0.6 - az), 0.012, 0.006);                                                                     // marca de molde
  // Huecos: canal superior, morro, cargador y mandos
  d = smax(d, -span(x, y, z, 0.7, 17.4, -1.95, 0, -0.86, 0.86, 0.1), 0.02); if (x > 16) { d = smax(d, -max(lobulo(y, z) - 0.03, 17.9 - x), 0.015); d = smax(d, -cylX(x, y, z, 15, 20, -1.36, 0, 0.42), 0.015); }
  d = smax(d, -hueco(x, y, z), 0.02); { const [u, s] = enMag(x, y); if (s > 10.6) d = smax(d, -(rect(u, z, -1.93, 1.93, -Z9, Z9, 0.2) - (s - 10.7) * 0.28) * 0.95, 0.03); }
  { const [a, b] = PAL(x, y); d = smax(d, -max(rect(a, b, -0.17, 0.17, -0.46, 0.46, 0.04)), 0.012); } { const [a, b] = BT(x, y); d = smax(d, -max(rect(a, b, -0.31, 0.31, -0.43, 0.43, 0.05), z + 0.9), 0.012); }
  d = smax(d, -max(rect(x, y, X(1312), X(1205), Y(663), Y(578), 0.05), 1.18 - z), 0.012); d = smax(d, -extrude(TR(x, y) - 0.05, z, 0.42, 0.04), 0.012);
  for (const [a, b, r] of EJES) d = smax(d, -max(abs(hypot(x - a, y - b)) - r - 0.02, 1.0 - az), 0.02);
  d = min(d, max(rect(x, y, 8.3, 17.3, -1.5, -1.0, 0.02), abs(az - 0.885) - 0.04));   // labio interior: tapa la rendija bajo la corredera
  return d;
}
// ---- Mandos ----
export const EJE = [7.55, -3.55], frente = (x, y) => TR(x, y);
export function gatillo(x, y, z) {
  const az = abs(z), p = TR(x, y); let d = extrude(p, z, 0.36, 0.06); d = smax(d, (az + (p + 0.34) * 0.5 - 0.42) * 0.88, 0.03); d = smax(d, -max(az - 0.15, -2.98 - 0 < y ? 1 : -1, -0.46 - p, x < 7.62 + (y + 3.5) * -0.1 ? 0.2 : -1), 0.012);
  d = smax(d, -max(p + 0.13, 0.325 - az, y + 3.15), 0.02); d = smax(d, -max(hypot(x - EJE[0], y - EJE[1]) - 0.1, 0.29 - az), 0.012); return d;
}
/** Lengüeta del seguro, en torno a su pasador: sobresale por delante del gatillo y lleva estrías finas. */
export const seguro = (X0, Y0, z) => { const x = X0 + EJE[0], y = Y0 + EJE[1], az = abs(z), q = TR(x - 0.13, y + 0.03); let d = extrude(max(q, y + 3.05, -4.72 - y, 7.62 - x - (y + 3.5) * 0.1), z, 0.11, 0.04); return hunde(d, max(cada(y, 0.1) - 0.016, -0.06 - q), 0.02, 0.006); };
const LEV = [[0.5, 1.0], [-0.27, -0.5]];
/** Selector: disco con resalte, palanca que lo cruza y punta indicadora. Gira entero sobre su centro. */
function disco(x, y, z) {
  const w = -z, r = hypot(x, y); let d = extrude(r - 0.635, w - 1.32, 0.13, 0.03); d = hunde(d, max(abs(r - 0.55) - 0.02, 1.3 - w), 0.025, 0.008);
  const [ax, ay] = LEV[0], [bx, by] = LEV[1], L = hypot(ax - bx, ay - by), ux = (ax - bx) / L, uy = (ay - by) / L, s = (x - bx) * ux + (y - by) * uy, t = -(x - bx) * uy + (y - by) * ux, at = abs(t), alto = 1.46 + 0.17 * smoothstep(0.2, 1.3, s);
  // barra fina que asoma por arriba y remata dentro del disco en punta de flecha
  const barra = max(at - 0.125, 0.4 - s, s - L, (at + s - L - 0.04) * 0.7071), flecha = max((at - s * 0.5) * 0.894, s - 0.56); let p = smax(min(barra, flecha), w - alto + at * 0.22, 0.035); p = max(p, 1.36 - w); d = smin(d, p, 0.02);
  d = hunde(d, max(at - 0.018, 0.75 - s, s - L + 0.2, 1.4 - w), 0.03, 0.008); return d;
}
const ejeSel = (x, y, z) => extrude(hypot(x - CX, y - CY) - 0.3, z + 1.17, 0.06, 0.01);
const reten = (x, y, z) => { let d = extrude(RTN(x, y), z + 1.32, 0.13, 0.03); d = smin(d, max(RTN(x, y) + 0.04, abs(z + 1.45) - 0.07), 0.03); return hunde(d, max(cada(y - Y(309), 0.125) - 0.022, z + 1.4, -0.09 - 0 - 9), 0.045, 0.008); };
export const palanca = (x, y, z) => { const [a, b] = PAL(x, y); let d = extrude(rect(a, b, -0.13, 0.13, -0.4, 0.4, 0.03), z, 1.33, 0.03); return hunde(d, max(cada(b, 0.14) - 0.03, 1.2 - abs(z)), 0.05, 0.01); };
function boton(x, y, z) { const [a, b] = BT(x, y); let d = extrude(rect(a, b, -0.27, 0.27, -0.39, 0.39, 0.04), z + 1.3, 0.3, 0.04); d = hunde(d, max(cada(a, 0.108) - 0.022, z + 1.45, abs(b) - 0.35), 0.05, 0.008); return min(d, extrude(rect(x, y, X(1308), X(1209), Y(659), Y(582), 0.05), z - 1.36, 0.14, 0.03)); }
const pasadores = (x, y, z) => { let d = 9; for (const [a, b, r] of EJES) { const h = hypot(x - a, y - b), W = b < -3.5 ? 1.47 : 1.3; d = min(d, smax(extrude(h - r, z, W - 0.02, 0.03), -max(h - r * 0.62, W - 0.07 - abs(z)), 0.01)); } return d; };
export const MD = px([[125, 78], [150, 43, 0.05], [181, 43, 0.05], [193, 78]], 0.02), MT = px([[1655, 78], [1678, 34, 0.06], [1728, 34, 0.06], [1749, 78]], 0.02), miraDel = (x, y, z) => extrude(MD(x, y), z, 0.2, 0.03);
export const miraTra = (x, y, z) => { let d = extrude(MT(x, y), z, 0.82, 0.04); d = smax(d, (abs(z) + y - 2.2) * 0.7071, 0.03); return smax(d, -max(rect(z, y, -0.19, 0.19, 1.2, 3, 0.03)), 0.012); };

const C = (id, sdf, b, cell, tris, mat, o = {}) => ({ id, sdf, b, cell, tris, mat, ...o }), T = 'acero_negro', N = 'polimero_negro', S = 'tenifer', g = 'grabado_fino', plano = (x, y, z, w, h, r) => ({ mat: 'punto_blanco', plano: { x, y, z, w, h, r } });
const fina = (t, a, b, p, q, s = -1, o = {}) => rot(t, (X(a) + X(b)) / 2, (Y(p) + Y(q)) / 2, X(a) - X(b), Y(p) - Y(q), s, g, { peso: 400, ...o });
export const PARTS = [
  C('armazon', armazon, [-1.4, 18.7, -11.5, -0.9, -1.75, 1.75], 0.032, 300000, N, { rugoso, matRugoso: 'polimero_rugoso', decals: [rot('', ...LG, 0.86, 0.71, -1, g, { svg: LOGO, vb: [0, 0, 104, 86] }), rot('MADE IN AUSTRIA', 5.0, -1.73, 2.1, 0.2, 1, g, { peso: 400 })] }),
  C('corredera', corredera, [-0.1, 18.75, -2.1, 1.2, -1.4, 1.4], 0.025, 190000, S, { decals: [rot('', (X(185) + X(289)) / 2, Y(193), 1.11, 0.92, -1, g, { svg: LOGO, vb: [0, 0, 104, 86] }), fina('18C', 354, 437, 174, 219), fina('AUSTRIA', 505, 643, 183, 211), fina('9x19', 857, 932, 181, 215), rot('GVS 018', 8.9, -0.42, 1.5, 0.24, 1, g, { peso: 400 }), rot('', 5.1, -0.35, 0.44, 0.36, 1, g, { svg: LOGO, vb: [0, 0, 104, 86] })] }),
  C('canon', canon, [7.5, 19, -0.9, 1.2, -0.95, 1.25], 0.022, 60000, T, { decals: [rot('GVS 018', 9, 0.68, 1.3, 0.2, 1, g, { peso: 400 }), rot('9x19', 9, 0.3, 0.62, 0.22, 1, g, { peso: 400 })] }),
  C('muelle', muelle, [9.6, 18.7, -1.85, -0.85, -0.5, 0.5], 0.022, 16000, 'acero_claro'), C('nucleo', nucleo, [0.8, 5.3, -1.85, -1.1, -0.85, 0.85], 0.03, 5000, N),
  C('gatillo', gatillo, [6.8, 8.25, -5.25, -2.7, -0.45, 0.45], 0.015, 22000, 'polimero_liso', { extra: [{ nodo: 'gatillo_seguro', pivote: [...EJE, 0], sdf: seguro, b: [-0.2, 0.75, -1.3, 0.6, -0.16, 0.16], cell: 0.012, tris: 12000, mat: 'polimero_liso' }] }),
  C('selector', ejeSel, [CX - 0.4, CX + 0.4, CY - 0.4, CY + 0.4, -1.3, -1.05], 0.02, 1500, T, { extra: [{ nodo: 'giro_izq', pivote: [CX, CY, 0], sdf: disco, b: [-0.75, 0.75, -0.75, 1.15, -1.85, -1.1], cell: 0.013, tris: 26000, mat: T }] }),
  C('tapa', tapa, [-0.12, 0.2, -1.2, 0.9, -0.85, 0.85], 0.013, 22000, S), C('extractor', extractor, [5.55, 7.8, 0.2, 0.7, 0.85, 1.35], 0.016, 5000, T),
  C('reten', reten, [4.6, 6.1, -2.0, -1.05, -1.65, -1.1], 0.018, 9000, T), C('palanca', palanca, [9.4, 10.3, -2.6, -1.4, -1.45, 1.45], 0.02, 8000, T), C('boton', boton, [5.3, 6.8, -5.3, -4.1, -1.7, 1.6], 0.018, 12000, N), C('pasadores', pasadores, [1.6, 8.5, -4.1, -1.2, -1.55, 1.55], 0.022, 7000, T),
  C('mira_delantera', miraDel, [17.2, 18.3, 0.95, 1.55, -0.3, 0.3], 0.015, 4000, T, { extra: [plano(17.45, 1.24, 0, 0.2, 0.2, 1)] }),
  C('mira_trasera', miraTra, [0.7, 2, 0.95, 1.65, -0.95, 0.95], 0.016, 8000, T, { extra: [plano(0.99, 1.165, 0, 0.5, 0.045, 0), plano(0.985, 1.32, 0.225, 0.045, 0.3, 0), plano(0.985, 1.32, -0.225, 0.045, 0.3, 0)] }),
];
export const MODELOS = modelosDe(CARGADORES);
export const ESCALA = 1;
