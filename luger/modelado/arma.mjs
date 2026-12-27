// Aspecto exterior de la Luger P08. Volúmenes visuales: el interior es macizo y simplificado, sin mecanismo.
import { abs, max, min, hypot, atan2, sin, cos, PI, span, cylX, extrude, smin, smax, clamp, pz, discoZ, capsula, rect, hunde, resorteX, rot } from '../../tools/util.mjs';
import { modelosDe } from '../../tools/cargador-curvo.mjs';
import { exterior } from '../../src/data/curvo.js';
import { CARGADORES, INCL, ORIGEN, RODILLA } from '../datos/arma.js';
// Contornos en puntos de la foto lateral izquierda, pasados a centímetros con el eje del cañón en y = 0.
const K = 0.047, X = (p) => (488 - p) * K, Y = (q) => (82 - q) * K, px = (l, r = 0.06) => pz(curva(l.map(([a, b, q = r]) => [X(a), Y(b), q])), r);
/** Une con una curva suave los tramos entre puntos de radio grande (0,3 o más); los demás quedan como esquinas. */
function curva(l) {
  const n = l.length, out = [], en = (i) => l[(i + n) % n]; for (let i = 0; i < n; i++) { const [a, b, c, d] = [en(i - 1), en(i), en(i + 1), en(i + 2)], sb = b[2] >= 0.3, sc = c[2] >= 0.3; out.push([b[0], b[1], sb ? 0.05 : b[2]]); if (!sb && !sc) continue;
    const m = (p, q, r) => [(r[0] - p[0]) / 2, (r[1] - p[1]) / 2], L = [c[0] - b[0], c[1] - b[1]], t0 = sb ? m(a, b, c) : L, t1 = sc ? m(b, c, d) : L, lim = (t) => { const k = Math.min(1, (1.2 * hypot(...L)) / (hypot(...t) || 1)); return [t[0] * k, t[1] * k]; }, [u, v] = [lim(t0), lim(t1)];
    for (const t of [0.25, 0.5, 0.75]) { const t2 = t * t, t3 = t2 * t; out.push([0, 1].map((k) => (2 * t3 - 3 * t2 + 1) * b[k] + (t3 - 2 * t2 + t) * u[k] + (3 * t2 - 2 * t3) * c[k] + (t3 - t2) * v[k]).concat(0.05)); } } return out;
}
const CI = cos(INCL), SI = sin(INCL), ZU = exterior('9mm_uno') + 0.05, enMag = (x, y) => { const a = x - ORIGEN[0], b = y - ORIGEN[1]; return [a * CI - b * SI, -a * SI - b * CI]; };
const [AX, AY] = RODILLA.atras, [BX, BY] = RODILLA.medio, [CX, CY] = RODILLA.delante;
const cuadro = (a, b, p = 0.18) => { const f = (q) => 1 - 2 * abs(q / p - Math.round(q / p)); return clamp(min(f(a), f(b)) * 1.7, 0, 1); };
/** Moleteado de la cara y del canto de un botón redondo. */
const moleta = (a, b, p = 0.115) => 0.035 * (1 - cuadro((a + b) * 0.707, (a - b) * 0.707, p));

// ---- Cañón y mira delantera ----
const FIN = X(31.5), CUL = 11.0;
function canon(x, y, z) {
  const r = hypot(y, z), rc = x > X(61) ? 0.685 : x > X(190) ? 0.775 - 0.15 * (x - X(190)) / (X(61) - X(190)) : 0.8, th = atan2(z, y);
  let d = max(r - rc, CUL - x, x - FIN); d = smin(d, max(r - 0.95 + 0.5 * max(0, x - X(192)), X(197) - x, x - X(184)), 0.06); d = smax(d, (r + (x - FIN) * 0.9 - 0.6) * 0.74, 0.03);
  d = smax(d, -(r - 0.45 + (FIN - x) * 1.4) * 0.6, 0.015);
  return smax(d, -max(r - 0.45 - 0.03 * clamp(cos(6 * (th + x * 0.25)) * 2.5, -1, 1), CUL + 3 - x), 0.012); // seis estrías a la vista en la boca
}
const MB = px([[36.5, 70, 0.02], [38, 61, 0.05], [44, 60, 0.02], [62, 60, 0.05], [66.5, 70, 0.02]]), MH = px([[38.5, 62, 0.02], [41, 56, 0.1], [46, 51.5, 0.12], [50.5, 50, 0.08], [54, 52, 0.05], [62.5, 62, 0.02]]);
function miraDel(x, y, z) {
  const az = abs(z); let d = max(smax(extrude(MB(x, y), z, 0.27, 0.03), -(hypot(y, z) - 0.67), 0.01), -9); d = min(d, smax(extrude(MH(x, y), z, 0.2, 0.02), az * 0.94 + (y - 1.52) * 0.34 - 0.045, 0.015));
  const s = y - 0.075 * Math.round(y / 0.075); return x < X(50.5) ? hunde(d, max(abs(s) - 0.016, 1.02 - y), 0.012, 0.004) : d;
}

// ---- Receptor: anillo del cañón y horquilla con dos carriles ----
const HQ = px([[195, 90, 0.05], [195, 103, 0.04], [246, 103, 0.02], [247, 91.6, 0.02], [472, 91.6, 0.1], [472, 88.5, 0.1], [392, 88.5, 0.5], [378, 80, 0.5], [360, 66.5, 0.3], [340, 61.5, 0.1], [238, 61.5, 0.05], [195, 80, 0.05]], 0.03);
const VT = px([[303, 75.5], [356, 75.5], [362, 91], [303, 91]], 0.04), COL = px([[200, 91], [245, 91], [245, 93], [200, 93]], 0.02);
function recamara(x, y, z) {
  const az = abs(z), r = hypot(y - 0.02, z); let d = max(smin(r - 1.08, max(az - 1.03, y - 0.2, -1 - y), 0.05), X(239) - x, x - X(195.5)); d = smax(d, (r + (x - X(195.5)) * 0.9 - 0.98) * 0.74, 0.04);
  d = smin(d, smax(extrude(HQ(x, y), z, 1.0, 0.04), az * 0.74 + y * 0.67 - 1.27, 0.04), 0.02);
  d = smax(d, -max(az - 0.63, x - 11.75, -1.3 - y), 0.02);                                                // canal del cierre, abierto por arriba
  d = hunde(d, max(COL(x, y), 0.8 - az), 0.05, 0.015); d = hunde(d, max(VT(x, y), z + 0.7), 0.2, 0.012);   // surco y ventana de la barra
  d = hunde(d, max(rect(x, y, X(400), X(312), -0.3, 0.08, 0.04), 0.7 - z), 0.12, 0.012);                    // asiento del expulsor, a la derecha
  return smax(d, -cylX(x, y, z, 11, 14.2, 0, 0, 0.79, 0.01), 0.01);
}
const BARRA = px([[326, 77.5], [349, 77.5], [359, 90.5], [334, 90.5]], 0.02), barra = (x, y, z) => { let d = extrude(BARRA(x, y), z + 0.93, 0.13, 0.015); return min(d, extrude(rect(x, y, X(327), X(305), -0.28, -0.02, 0.03), z + 0.85, 0.07, 0.01), discoZ(x, y, z, X(309), Y(83), 0.1, -0.98, -0.8, 0.01)); };
const expulsor = (x, y, z) => { let d = extrude(rect(x, y, X(399), X(313), -0.28, 0.06, 0.05), z - 0.93, 0.09, 0.02); return hunde(d, max(hypot(x - X(392), y + 0.11) - 0.06, 0.9 - z), 0.04, 0.008); };

// ---- Cierre articulado ----
const BLO = px([[254, 62.5, 0.05], [276, 62.5, 0.05], [283, 72, 0.15], [330, 74, 0.05], [330, 92.5, 0.05], [254, 92.5, 0.04]], 0.04);
function cierre(x, y, z) {
  const az = abs(z); let d = smax(extrude(BLO(x, y), z, 0.6, 0.05), hypot(y, z) - 0.98, 0.04); d = min(d, max(hypot(x - CX, y - CY) - 0.52, az - 0.24)); d = min(d, max(span(x, y, z, 8.1, 9.3, -0.2, 0.5, -0.24, 0.24, 0.05), hypot(x - CX, y - CY) - 0.8));
  d = smax(d, -span(x, y, z, 9.6, 12, 0.62, 2, -0.19, 0.19, 0.02), 0.01); d = smax(d, -cylX(x, y, z, 10.9, 12, 0, 0, 0.5, 0.01), 0.01); return hunde(d, max(abs(y + 0.18) - 0.05, 0.5 - az), 0.05, 0.015);
}
const EX = pz([[9.7, 0.62, 0.02], [9.75, 0.86, 0.08], [10.6, 0.9, 0.1], [11.7, 0.98, 0.05], [11.85, 0.84, 0.03], [10.9, 0.8, 0.05], [10.7, 0.62, 0.03]], 0.02), extractor = (x, y, z) => { let d = extrude(EX(x, y), z, 0.165, 0.025); d = min(d, max(span(x, y, z, 11.35, 11.8, 0.82, 0.97, -0.3, 0.3, 0.05))); return hunde(d, max(rect(x, z, 9.9, 10.3, -0.09, 0.09, 0.05), 0.7 - y), 0.03, 0.01); };
const ED = px([[284, 66, 0.4], [288, 56, 0.35], [299, 51.8, 0.3], [313, 52.3, 0.1], [324, 55.8, 0.1], [385, 56.5, 0.05], [404, 57, 0.4], [406, 82, 0.4], [385, 80, 0.1], [326, 74.5, 0.1], [308, 82, 0.4], [288, 78, 0.4]], 0.05);
function eslabonDel(x, y, z) {
  const az = abs(z); let d = smax(extrude(ED(x, y), z, 0.58, 0.04), az * 0.7 + y * 0.71 - 1.3, 0.04); d = smax(d, -max(az - 0.27, 7.95 - x), 0.015); d = smax(d, max(az - 0.27, -9) * (x < 4.95 ? 1 : 0) - (x < 4.95 ? 0 : 9), 0.02);
  d = hunde(d, max(rect(x, z, 5.35, 7.6, -0.34, 0.34, 0.1), 0.8 - y), 0.03, 0.015); const p = hypot(x - CX, y - CY); return hunde(d, max(abs(p - 0.2) - 0.018, 0.5 - az), 0.03, 0.006);
}
const ET = px([[384, 60, 0.3], [394, 54, 0.2], [420, 54, 0.1], [452, 54.5, 0.1], [463, 51.5, 0.05], [472, 51.5, 0.1], [481, 58, 0.3], [486.5, 72, 0.08], [481, 76, 0.1], [476, 86, 0.3], [440, 84, 0.3], [425, 78, 0.2], [400, 78, 0.4], [386, 74, 0.4]], 0.05), BOT = [X(400), Y(66)];
function eslabonTra(x, y, z) {
  const az = abs(z), a = x - BOT[0], b = y - BOT[1], r = hypot(a, b); let d = smax(extrude(ET(x, y), z, 0.62 + 0.28 * clamp((X(425) - x) / 0.3, 0, 1), 0.05), az * 0.6 + y * 0.8 - 1.52, 0.04);
  d = smin(d, max(r - 0.62, az - 0.75), 0.05); d = smax(d, -max(az - 0.3, 4.05 - x), 0.015);                // hueco donde entra el eslabón delantero
  if (x < X(424) && x > X(458)) d = hunde(d, max(abs(az - 0.5) - 0.06, y < 0.9 ? 1 : -1), 0.07, 0.02);
  let k = smax(max(r - 0.94, abs(az - 1.08) - 0.4), r + abs(az - 1.08) - 1.24, 0.04); if (r > 0.42 && az > 1.4) k += moleta(a, b, 0.12); else if (r > 0.88) k += 0.03 * (1 - clamp(1.8 * (1 - 2 * abs(((atan2(b, a) * 9) % 1 + 1) % 1 - 0.5)), 0, 1)); // botones moleteados
  k = smax(k, -max(r - 0.36, 1.18 - az), 0.05); d = min(d, k);
  d = smin(d, extrude(rect(x, y, X(471), X(464), 0.9, 1.63, 0.05), z, 0.33, 0.03), 0.04); return smax(d, -max((abs(z) * 0.86 - (y - 1.4) * 0.72), 1.38 - y, abs(x - X(467)) - 0.5), 0.006); // muesca de la mira trasera
}

// ---- Armazón ----
const FR = px([[197, 103.5, 0.03], [248, 103.5, 0.02], [249, 92.2, 0.02], [410, 92.2, 0.3], [424, 87, 0.4], [434, 70, 0.4], [443, 58, 0.3], [453, 53.5, 0.3], [468, 53.5, 0.4], [480, 60, 0.4], [486, 78, 0.3], [483, 108, 0.3], [474, 118, 0.3], [455, 126, 0.4], [440, 136, 0.5], [431, 152, 0.7], [431, 174, 0.7], [440, 194, 0.7], [466, 234, 0.6], [488, 266, 0.3], [496, 280, 0.3], [497, 306, 0.06], [489, 309, 0.06], [482, 318, 0.1], [472, 331, 0.1], [463, 339, 0.1], [440, 338, 0.2], [414, 330, 0.3], [402, 316, 0.4], [394, 291, 0.5], [366, 240, 0.7], [334, 188, 0.7], [312, 179, 0.4], [270, 180, 0.2], [250, 132, 0.3], [222, 141, 0.15], [217, 134.5, 0.2], [207, 134, 0.2], [199, 126, 0.3], [197, 114, 0.1]]);
const GD = px([[222, 136, 0.1], [224, 150, 0.4], [227, 166, 0.5], [236, 178, 0.5], [249, 186, 0.5], [263, 187.5, 0.5], [278, 184, 0.4], [300, 178, 0.2], [312, 160, 0.2], [300, 125, 0.1], [235, 125, 0.1]]), HG = px([[229.5, 153, 0.3], [233, 141, 0.4], [241, 132.5, 0.4], [256, 130, 0.3], [286, 131, 0.2], [293.5, 139, 0.4], [297.5, 152, 0.4], [295, 166, 0.4], [285, 177, 0.4], [270, 183, 0.4], [251, 181, 0.4], [238, 172, 0.5], [231, 162, 0.4]]);
const OREJA = px([[407, 124, 0.1], [408, 111, 0.4], [418, 103, 0.4], [428, 90, 0.4], [434, 71, 0.4], [444, 59, 0.3], [455, 56, 0.3], [468, 56, 0.4], [478, 63, 0.3], [483, 79, 0.3], [480, 104, 0.3], [470, 114, 0.3], [450, 122, 0.3], [432, 130, 0.2], [414, 134, 0.2]]), CARA = px([[411.5, 124, 0.1], [412.5, 113, 0.4], [422, 105, 0.4], [432.5, 91, 0.4], [438, 74, 0.4], [446, 63.5, 0.3], [456, 60.5, 0.3], [470, 62, 0.3], [474.5, 78, 0.3], [472.5, 101, 0.3], [462, 109, 0.3], [444, 116, 0.3], [430, 124, 0.2], [418, 129, 0.2]]);
const PES = px([[202, 109, 0.08], [240, 109, 0.05], [240, 126, 0.05], [212, 126, 0.3], [202, 118, 0.3]]);
export const hueco = (x, y, z) => { const [u, s] = enMag(x, y); return max(rect(u, z, -1.79, 1.79, -ZU, ZU, 0.15), 0.2 - s); };
function armazon(x, y, z) {
  const az = abs(z), t = clamp((Y(122) - y) / 0.4, 0, 1), w = 1.12 - 0.16 * t; let d = smax(FR(x, y), az - w, 0.1); d = smin(d, extrude(GD(x, y), z, 0.46, 0.1), 0.1); d = smax(d, -HG(x, y), 0.05);
  d = smin(d, extrude(OREJA(x, y), z, 1.3, 0.07), 0.03); d = hunde(d, max(CARA(x, y), 0.9 - az), 0.07, 0.06);
  d = smax(d, -max(az - 0.95, Y(104) - y, x - X(408)), 0.03);                                             // hueco entre las orejas, abierto por detrás
  d = smax(d, -max(hypot(x - AX, y - AY) - 1.75, az - 0.95, Y(116) - y), 0.03); d = smax(d, -span(x, y, z, 3.6, 10.6, -1.5, 0, -0.66, 0.66, 0.1), 0.03);
  d = hunde(d, max(PES(x, y), z + 0.8), 0.1, 0.02); d = hunde(d, max(hypot(x - X(308), y - Y(164)) - 0.52, z + 0.5), 0.06, 0.02);
  d = smax(d, -hueco(x, y, z), 0.02); const [u, s] = enMag(x, y); d = smax(d, -max(hypot(u - 0.62, s - 12.47) - 0.8, 0.9 - az), 0.03);  // apoyo del botón de la base
  for (const [p, q, r] of [[215, 123, 0.18], [283, 126, 0.1]]) d = hunde(d, max(abs(hypot(x - X(p), y - Y(q)) - r) - 0.018, 0.8 - z), 0.03, 0.006);
  d = hunde(d, max(abs(y - Y(101)) - 0.02, X(400) - x, x - X(250), 0.8 - z), 0.03, 0.01); return d;
}
const CUB = px([[245.5, 71.5, 0.04], [303, 71.5, 0.03], [303, 121, 0.03], [245.5, 121, 0.06]]), NERV = px([[247, 74, 0.04], [262, 85, 0.03], [262, 118, 0.04], [247, 118, 0.04]], 0.03);
const cubierta = (x, y, z) => { let d = smax(extrude(CUB(x, y), z + 1.24, 0.2, 0.05), -z - 1.44 + max(0, x - X(249)) * 0.4, 0.02); d = smin(d, extrude(rect(x, y, X(261), X(248), Y(118), Y(76), 0.05), z + 1.36, 0.17, 0.05), 0.03); return hunde(d, max(rect(x, y, X(259), X(250), Y(106), Y(82), 0.04), z + 1.4), 0.04, 0.02); };

// ---- Mandos ----
const pestillo = (x, y, z) => { const a = x - X(233), b = y - Y(117.5), r = hypot(a, b); let d = extrude(rect(x, y, X(238), X(203), Y(125), Y(110.5), 0.3), z + 1.13, 0.1, 0.03), k = extrude(r - 0.47, z + 1.27, 0.2, 0.05); if (r < 0.43 && z < -1.35) k += moleta(a, b); return min(d, k, discoZ(x, y, z, X(233), Y(117.5), 0.24, -1.2, 1.15, 0.03)); };
const TR = px([[269, 129, 0.05], [275, 137, 0.3], [279.5, 147, 0.4], [280, 159, 0.4], [274, 170, 0.5], [262, 177.5, 0.05], [263, 180.5, 0.06], [272, 180, 0.4], [283, 172, 0.5], [290, 160, 0.5], [291.5, 148, 0.4], [287, 136, 0.3], [286, 127, 0.05]]), gatillo = (x, y, z) => smax(extrude(TR(x, y), z, 0.36, 0.09), -max(hypot(x - X(283), y - Y(129)) - 0.05, 0.3 - abs(z)), 0.01);
const boton = (x, y, z) => { const a = x - X(308), b = y - Y(164), r = hypot(a, b); let d = extrude(r - 0.46, z + 1.12, 0.3, 0.05); if (r < 0.42 && z < -1.3) d += moleta(a, b); return min(d, discoZ(x, y, z, X(308), Y(164), 0.4, 0.7, 1.12, 0.04)); };
const EJE = [X(418), Y(126)], SA = 0.95, sa = (x, y) => [-(x * cos(SA) - y * sin(SA)) , x * sin(SA) + y * cos(SA)];
const ejeSeguro = (x, y, z) => discoZ(x, y, z, ...EJE, 0.2, -1.42, -0.9, 0.02);
const DIR = [-0.62, 0.785];
const palanca = (x, y, z) => { const s = x * DIR[0] + y * DIR[1], t = x * DIR[1] - y * DIR[0]; let d = extrude(rect(s, t, -0.36, 1.35, -0.3, 0.3, 0.27), z + 1.4, 0.13, 0.04), k = smax(extrude(rect(s, t, 1.1, 2.1, -0.4, 0.4, 0.2), z + 1.55, 0.3, 0.09), -9, 0.01); if (z < -1.6) for (let i = 0; i < 6; i++) k = hunde(k, abs(t + 0.31 - i * 0.125) - 0.028, 0.045, 0.012); return smin(d, k, 0.03); };
// Cachas de nogal, cuadriculadas en diagonal, con el borde liso
const CH = px([[288, 123.5, 0.05], [410, 123.5, 0.2], [416, 133, 0.2], [426, 133, 0.1], [429, 146, 0.4], [426, 168, 0.6], [434, 193, 0.7], [462, 238, 0.7], [483, 270, 0.4], [488.5, 288, 0.3], [488, 304, 0.06], [472, 307, 0.1], [463, 303, 0.15], [461, 296, 0.2], [453, 291.5, 0.3], [445, 295, 0.25], [441.5, 304, 0.2], [440, 315, 0.2], [430, 326, 0.2], [418, 331, 0.3], [406, 319, 0.4], [398, 292, 0.5], [370, 241, 0.7], [339, 191, 0.6], [325, 178, 0.3], [321.5, 165, 0.3], [315, 152.5, 0.3], [303, 149, 0.2], [298, 140, 0.4]]);
export const picado = (x, y, z) => max(CH(x, y) + 0.13, 1.1 - abs(z));
function cachas(x, y, z) {
  const az = abs(z), [u, s] = enMag(x, y), q = CH(x, y), g = 1.5 + 0.1 * cos((s - 6) * 0.35) - 0.05 * u * u * 0.5; let d = max(q, 0.93 - az); d = smax(d, hypot(max(abs(u + 0.15) - 0.7, 0) * 0.62, az) - g, 0.12); d = smax(d, (az - 1.36 + (q + 0.0) * 0.9) * 0.74, 0.04);
  if (q < -0.1 && az > 1.0) d += 0.05 * min(1, (-q - 0.1) * 14) * (1 - cuadro(u * 0.83 + s * 0.56, u * 0.83 - s * 0.56, 0.155)); return smax(d, -max(-0.02 - q + 0.0, 9), 0.01);
}
const TOR = [X(453), Y(304)], tornillos = (x, y, z) => { const w = abs(z), a = x - TOR[0], b = y - TOR[1], r = hypot(a, b); let d = smax(max(r - 0.35, 0.8 - w), hypot(r, max(w - 0.7, 0)) - 0.62, 0.03); return smax(d, -max(abs(a * 0.98 + b * 0.2) - 0.045, 1.08 - w), 0.01); };
const anilla = (x, y, z) => { const cx = X(481), cy = Y(119), a = (x - cx) * 0.8 - (y - cy) * 0.6, b = (x - cx) * 0.6 + (y - cy) * 0.8, q = rect(b, z, -0.42, 0.38, -0.78, 0.78, 0.3); return hypot(q, a) - 0.085; };
const enS = (f) => (x, y, z) => { const [u, s] = enMag(x, y); return f(s, u, z); };
const muelle = enS((s, u, z) => { const q = u + 1.84; return min(resorteX(s, q, z, 3.2, 9.6, 0.1, 0.035, 0.2), cylX(s, q, z, 3, 9.9, 0, 0, 0.06, 0.02), cylX(s, q, z, 9.6, 9.9, 0, 0, 0.13, 0.02)); });
const nucleo = (x, y, z) => { let d = span(x, y, z, 10.2, 12.6, -1.95, -1.15, -0.8, 0.8, 0.12); for (let i = 0; i < 2; i++) d = hunde(d, max(abs(x - 10.9 - i * 0.8) - 0.1, 0.5 - abs(z)), 0.08); return d; };

const C = (id, sdf, b, cell, tris, mat, o = {}) => ({ id, sdf, b, cell, tris, mat, ...o }), A = 'pavonado', g = (t, a, b, w, h, o = {}) => rot(t, a, b, w, h, o.s ?? -1, 'grabado_claro', { peso: 400, ...o });
export const PARTS = [
  C('armazon', armazon, [-0.6, 14, -12.3, 1.45, -1.4, 1.4], 0.027, 230000, A, { decals: [g('P.08', X(384), Y(108), 0.95, 0.3), g('GESICHERT', X(434.4), Y(103.6), 1.2, 0.19, { giro: -1.1 })] }),
  C('recamara', recamara, [0.6, 13.9, -1.1, 1.2, -1.15, 1.15], 0.024, 90000, A, { decals: [rot('1918', 12.75, 0, 0.95, 0.3, 1, 'grabado_claro', { cara: 'arriba', giro: -PI / 2, peso: 400 })] }),
  C('canon', canon, [10.9, 21.6, -1.05, 1.05, -1.05, 1.05], 0.024, 60000, 'pavonado_pulido'), C('mira_delantera', miraDel, [19.7, 21.5, 0.5, 1.6, -0.35, 0.35], 0.013, 14000, A),
  C('cierre', cierre, [7.3, 11.1, -0.65, 1.2, -0.7, 0.7], 0.018, 30000, 'pavonado_pulido'), C('extractor', extractor, [9.6, 11.95, 0.55, 1.05, -0.35, 0.35], 0.012, 9000, 'mando_l'),
  C('eslabon_del', eslabonDel, [3.7, 9.8, -0.1, 1.5, -0.65, 0.65], 0.02, 36000, A, { decals: [rot('DWM', 6.4, 0, 0.8, 0.32, 1, 'grabado_claro', { cara: 'arriba', giro: -PI / 2, peso: 700 })] }),
  C('eslabon_tra', eslabonTra, [-0.1, 5.2, -0.4, 1.75, -1.55, 1.55], 0.02, 110000, A),
  C('barra', barra, [5.9, 8.8, -0.55, 0.3, -1.1, -0.75], 0.015, 7000, 'acero_visto'), C('expulsor', expulsor, [4.1, 8.3, -0.35, 0.15, 0.8, 1.05], 0.015, 7000, 'mando_l'),
  C('cubierta', cubierta, [8.6, 11.5, -1.9, 0.6, -1.6, -1], 0.018, 26000, A),
  C('pestillo', pestillo, [11.6, 13.5, -2.2, -1.1, -1.55, 1.2], 0.015, 24000, 'mando_l'), C('gatillo', gatillo, [9.1, 10.7, -4.7, -2.1, -0.4, 0.4], 0.016, 14000, 'mando_l'), C('boton', boton, [7.9, 9, -4.4, -3.3, -1.5, 1.2], 0.014, 18000, 'mando_l'),
  C('selector', ejeSeguro, [3, 3.6, -2.4, -1.7, -1.5, -0.85], 0.018, 2000, 'mando_l', { extra: [{ nodo: 'giro_izq', pivote: [...EJE, 0], sdf: palanca, b: [-1.8, 0.6, -0.6, 2, -1.95, -1.2], cell: 0.016, tris: 16000, mat: 'mando_l' }] }),
  C('cachas', cachas, [-0.3, 9.7, -11.9, -1.8, -1.75, 1.75], 0.028, 330000, 'nogal', { rugoso: picado, matRugoso: 'nogal' }), C('tornillos', tornillos, [1.2, 2.1, -10.9, -10, -1.25, 1.25], 0.016, 7000, A), C('anilla', anilla, [-0.6, 1.1, -2.5, -1, -0.95, 0.95], 0.02, 6000, A),
  C('muelle', muelle, [-0.8, 5.2, -9.6, -2, -0.35, 0.35], 0.018, 16000, 'acero_visto'), C('nucleo', nucleo, [10.1, 12.7, -2.05, -1.05, -0.9, 0.9], 0.035, 2500, 'polimero_negro'),
];
export const MODELOS = modelosDe(CARGADORES);
export const ESCALA = 1;
export const FUENTE = 'Bahnschrift, Arial'; // DIN: la norma alemana de rotulación
/** Grabados hundidos en el pavonado y nogal aceitado, más oscuro. */
export const MATERIALES = { grabado_claro: [0x6d7076, 0.5, 0.45, null, 0, { tinta: 0.7 }], nogal: [0x74452c, 0, 0.46, 'polimero', 0.25, { color: 'nogal_color' }] };
