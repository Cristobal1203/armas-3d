// Aspecto exterior de la FN FNX-45 Tactical. Volúmenes visuales: el interior es macizo y simplificado, sin mecanismo.
import { abs, max, min, hypot, atan2, sin, cos, PI, span, cylX, extrude, smin, smax, clamp, pz, discoZ, capsula, rect, hunde, alza, resorteX, rot } from '../../tools/util.mjs';
import { modelosDe } from '../../tools/cargador-curvo.mjs';
import { exterior } from '../../src/data/curvo.js';
import { PARTS as DE_STACCATO } from '../../staccato/modelado/arma.mjs';
import LOGO from '../../src/escenarios/logos/fn.js';
import { CARGADORES, INCL, ORIGEN } from '../datos/arma.js';
// Contornos en puntos de la foto de perfil derecha (519 × 385), con el eje del cañón en y = 0. XI y YI pasan a esos puntos la foto del lado izquierdo.
const K = 0.0443, X = (p) => (p - 55) * K, Y = (q) => (60 - q) * K, px = (l, r = 0.05) => pz(l.map(([a, b, q = r]) => [X(a), Y(b), q]), r);
const pI = (p) => 449 - (p - 79) * 0.995, qI = (p, q) => 35 + (q - 118 + (p - 80) * 0.019) * 1.02, XI = (p) => X(pI(p)), YI = (p, q) => Y(qI(p, q)), pi = (l, r = 0.05) => px(l.map(([a, b, q]) => [pI(a), qI(a, b), q ?? r]), r);
const CI = cos(INCL), SI = sin(INCL), Z9 = exterior('45acp_dos') + 0.05, enMag = (x, y) => { const a = x - ORIGEN[0], b = y - ORIGEN[1]; return [a * CI - b * SI, -a * SI - b * CI]; };
const hueco = (x, y, z) => { const [u, s] = enMag(x, y), h = s < 1.7 ? Z9 - (1.7 - s) * 0.42 : Z9; return max(rect(u, z, -1.92, 1.92, -h, h, 0.22), 0.3 - s); };
const torx = (a, b, r) => hypot(a, b) - r - r * 0.16 * cos(6 * atan2(b, a)), interp = (l, x) => { if (x <= l[0][0]) return l[0][1]; for (let i = 1; i < l.length; i++) if (x <= l[i][0]) { const [a, b] = l[i - 1], [c, d] = l[i], t = (x - a) / (c - a); return b + (d - b) * t * t * (3 - 2 * t); } return l.at(-1)[1]; };

/** Curva suave que pasa por los puntos dados; con `cierra`, da la vuelta entera. */
function curva(p, n = 7, cierra) { const N = p.length, q = (i) => (cierra ? p[(i + N) % N] : p[clamp(i, 0, N - 1)]), out = []; for (let i = 0; i < (cierra ? N : N - 1); i++) for (let k = 0; k < n; k++) { const t = k / n, [a, b, c, d] = [-1, 0, 1, 2].map((j) => q(i + j)); out.push([0, 1].map((e) => 0.5 * (2 * b[e] + (c[e] - a[e]) * t + (2 * a[e] - 5 * b[e] + 4 * c[e] - d[e]) * t * t + (3 * b[e] - a[e] - 3 * c[e] + d[e]) * t ** 3)).concat(0.008)); } if (!cierra) out.push([...p.at(-1), 0.02]); return out; }

// ---- Corredera: costado recto hasta una línea y, por encima, una cara inclinada hacia el techo ----
const W = 1.36, TOPE = Y(35), FIN = X(449), LR = [[X(207), Y(51.5)], [X(214), Y(64)]], LL = [[X(216), Y(48.5)], [X(268), Y(63.5)]], NC = -1.52;
function piel(x, y, z) {
  const az = abs(z), yl = interp(z > 0 ? LR : LL, x), a = TOPE - yl, b = W - 0.05 - 0.98, pl = ((az - W + 0.05) * a + (y - yl) * b) / hypot(a, b); let d = max(az - W, -max(-pl, yl - y));
  d = smax(d, (az * 0.6 + y * 0.8) - (0.93 * 0.6 + TOPE * 0.8), 0.12); d = smax(d, (x - FIN + az - W + 0.3) * 0.707, 0.02); return smax(d, (x - FIN + y - TOPE + 0.16) * 0.707, 0.02);
}
const PS = px([[52.5, 35, 0.06], [40, 87.5, 0.03], [449, 87.5, 0.02], [449, 35, 0.02]]), PUERTA = px([[208, 10], [276.5, 10], [276.5, 67, 0.42], [208, 67, 0.02]], 0.02), EXT = px([[176, 59.5, 0.03], [209, 59.5, 0.02], [209, 66.5, 0.02], [176, 66.5, 0.03]]), ASIENTO = px([[88, 20], [205, 20], [205, 41, 0.03], [88, 41, 0.03]], 0.02);
const PT = 9.15 * K, PD = 7.25 * K, ranExt = (x, y) => min(EXT(x, y), hypot(x - X(170), y - Y(63)) - 5.4 * K);
function corredera(x, y, z) {
  const az = abs(z), p = piel(x, y, z); let d = smax(PS(x, y), p, 0.025);
  // Escamas de atrás: diez, inclinadas como el canto trasero, con una pared viva y el fondo en rampa
  if (y < Y(52.5) && y > Y(86.5) && az > 0.9) { const u = x - X(48.5) - (y - Y(86)) * 0.235, n = Math.floor(u / PT), t = u / PT - n; if (n >= 0 && n < 10) d = smax(d, -max((abs(t - 0.45) - 0.43) * PT, y - Y(53), Y(86) - y, -(p + 0.078 * (1 - t / 0.72))), 0.03); }
  // Once cortes finos delante, en la cara inclinada
  if (x > X(312) && x < X(404) && az > 0.8) { const u = x - X(317.5) - (y - Y(63)) * 0.235, n = clamp(Math.round(u / PD), 0, 10), v = u - n * PD, e = max(abs(v) - 0.075, y - Y(43.5), Y(62) - y); d = smax(d, -max(e, -(p + 0.055 + v * 0.35)), 0.025); }
  d = smax(d, -max(PUERTA(x, y), -0.6 - z), 0.02); d = smax(d, -max(ASIENTO(x, y), -9), 0.008); d = smax(d, -max(ranExt(x, y) - 0.012, 1.08 - z), 0.008);
  d = smax(d, -max(rect(x, y, X(234), X(262), -1.6, Y(83), 0.05), 0.9 - az), 0.012); d = smax(d, -max(hypot(x - X(374), y - Y(96)) - 0.5, 0.9 + z), 0.02);       // muescas de abajo
  d = smax(d, -span(x, y, z, 1.6, 16.9, -1.7, -0.4, -1.02, 1.02, 0.1), 0.02); d = smax(d, -cylX(x, y, z, 6.9, 20, 0, 0, 0.785, 0.02), 0.02); d = smax(d, -max(hypot(y - NC, z) - 0.42, -9), 0.02);
  d = smax(d, -span(x, y, z, -2, 0.75, -1.6, 0.42, -0.42, 0.42, 0.16), 0.02); return smax(d, -max(rect(x, y, X(60), X(82.5), Y(36.8), 2, 0.02), -9), 0.006);
}
/** Lo que se ve por detrás: el cierre negro y la cabeza de la aguja. */
const cierre = (x, y, z) => { let d = span(x, y, z, 0.42, 0.9, -1.15, 0.5, -0.5, 0.5, 0.04); d = hunde(d, max(rect(z, y, -0.3, 0.3, -0.35, 0.3, 0.06), x - 0.5), 0.06, 0.015); return smax(d, -max(hypot(y + 0.03, z) - 0.15, x - 0.7), 0.01); }, aguja = (x, y, z) => cylX(x, y + 0.03, z, 0.5, 0.8, 0, 0, 0.12, 0.03);
const extractor = (x, y, z) => { let d = extrude(ranExt(x, y), z - 1.18, 0.12, 0.03); return hunde(d, max(abs(hypot(x - X(170), y - Y(63)) - 0.13) - 0.018, 1.1 - z), 0.03, 0.01); };

// ---- Cañón negro, con la recámara a la vista, y la rosca de la boca ----
const BOCA = X(505), R45 = 0.578;
function canon(x, y, z) {
  const r = hypot(y, z); let d = smax(span(x, y, z, X(208.8), X(275.6), -0.68, Y(38.6), -1.02, 1.4, 0.2), hypot(y + 0.25, z) - 1.42, 0.05); if (x < X(279)) d = smax(d, piel(x, y, z) + 0.045, 0.03);
  d = smin(d, cylX(x, y, z, X(270), X(476), 0, 0, 0.75, 0.03), 0.06); d = min(d, cylX(x, y, z, X(470), BOCA, 0, 0, 0.71 - (x > X(477) ? 0.035 * (0.5 + 0.5 * cos((2 * PI * x) / 0.0907)) : 0), 0.04));
  d = hunde(d, max(abs(x - X(267)) - 0.035, 0.2 - y), 0.045, 0.02); d = min(d, span(x, y, z, 7.3, 9.6, -1.1, -0.4, -0.45, 0.45, 0.06)); d = smax(d, -max(r - R45, 12.5 - x), 0.012); return smax(d, -max(r - R45 - 0.05 + (BOCA - x) * 0.8, BOCA - 0.15 - x), 0.01);
}
/** Protector de rosca: moleteado en rombos, con el canto liso delante. */
function protector(x, y, z) { const r = hypot(y, z), a = atan2(z, y); let d = cylX(x, y, z, X(475.6), X(508), 0, 0, 0.825, 0.05); if (x > X(477.5) && x < X(505.5)) { const m = (t) => abs(t / 0.135 - Math.floor(t / 0.135) - 0.5) * 2, u = (a / (2 * PI)) * 38 * 0.135; d += 0.042 * max(1 - m(u + x * 0.9) * 2.4, 1 - m(u - x * 0.9) * 2.4, 0); } d = smax(d, -max(r - 0.7, x - BOCA - 0.02), 0.01); return smax(d, -max(r - 0.6 - max(0, x - X(505)) * 0.7, -9), 0.012); }
const muelle = (x, y, z) => { const q = y - NC; let d = min(cylX(x, q, z, 9.4, 17.5, 0, 0, 0.21, 0.04), resorteX(x, q, z, 9.7, 16.7, 0.33, 0.055, 0.32), cylX(x, q, z, 16.6, 16.85, 0, 0, 0.4, 0.04), cylX(x, q, z, 9.35, 9.7, 0, 0, 0.42, 0.04)); return smax(d, -max(hypot(q, z) - 0.09, 17.35 - x), 0.01); };
const nucleo = (x, y, z) => { let d = span(x, y, z, 7.3, 8.9, -2.5, -1.5, -0.8, 0.8, 0.12); for (let i = 0; i < 2; i++) d = hunde(d, max(abs(y + 1.8 + i * 0.4) - 0.08, 0.5 - abs(z)), 0.08); return d; };

// ---- Armazón de polímero: parte alta con el carril, guardamonte y empuñadura picada ----
const FR = px([[31, 88, 0.05], [448, 88, 0.03], [448, 111, 0.05], [316, 111, 0.1], [300, 118.5, 0.2], [216, 119.5, 0.3], [199, 128, 0.3], [182, 132, 0.2], [120, 136, 0.4], [66, 140, 0.05], ...curva([[59, 137.5], [51, 131.5], [42, 128], [32, 125.2], [22, 120], [15.8, 113.5], [15.6, 108.5], [20.5, 101.5], [26, 94.5]], 6)]);
const GR = px([[60, 112, 0.1], [182, 116, 0.2], [184, 135, 0.4], [180, 163, 0.4], [190, 188.6, 0.02], ...curva([[185, 188.6], [177, 189.6], [170.5, 193], [166, 199], [163, 207]], 6), [123, 330, 0.12], [122.5, 341, 0.05], [113, 350, 0.05], [24, 322, 0.05], [70, 167, 0.05], ...curva([[63, 163.5], [63.4, 156], [62, 147.5], [58, 139.5], [51, 132.5]], 6)]);
const GE = px([[172, 114], [316, 114], ...curva([[322, 125.5], [315, 127], [309, 131.5], [306, 139], [306.3, 152], [305.5, 165], [301, 176], [292.5, 185], [280, 191], [262, 194.6], [245, 196.8], [228, 197.8], [212, 196.6], [198, 193.4], [186, 189]], 6), [168, 189, 0.05]]), GI = px(curva([[184, 142], [190, 134.5], [198, 129.3], [208, 127.5], [238, 127.5], [268, 127.5], [280, 129.2], [290, 135], [296, 144.5], [298, 156], [296.5, 168], [290.5, 178.5], [280, 185.5], [264, 188.6], [246, 190.4], [228, 191.3], [211, 189.2], [197, 184.5], [186.5, 175.5], [180.5, 164], [180.3, 152]], 5, true));
const RAIL = px([[314, 106], [447, 106], [447.5, 118, 0.06], [431, 128, 0.06], [322, 128, 0.06], [316, 120, 0.06]]), BLOQ = [[334, 345.5], [357.5, 368.5], [380.5, 391], [402.5, 414.5]].map(([a, b]) => [X((a + b) / 2), ((b - a) / 2) * K]);
const perfilRail = pz([[-1.42, Y(100), 0.02], [1.42, Y(100), 0.02], [1.42, Y(109), 0.05], [0.86, Y(115.5), 0.04], [0.78, Y(120.5), 0.03], [1.06, Y(123.5), 0.03], [1.06, Y(125.5), 0.03], [0.93, Y(128.2), 0.03], [-0.93, Y(128.2), 0.03], [-1.06, Y(125.5), 0.03], [-1.06, Y(123.5), 0.03], [-0.78, Y(120.5), 0.03], [-0.86, Y(115.5), 0.04], [-1.42, Y(109), 0.05]]);
const recta = (a, b, e, f, s) => { const x0 = X(a), y0 = Y(b), ex = X(e) - x0, ey = Y(f) - y0, l = hypot(ex, ey); return (x, y) => s * ((x - x0) * ey - (y - y0) * ex) / l; }, FL = recta(165, 200, 123, 330, -1);
const PIC = px([[101, 185, 0.05], [149, 199, 0.08], [111, 329, 0.08], [37, 304, 0.08], [66, 208, 0.12]]), FN = [X(90), Y(248)], ovalo = (x, y, a, b) => { const u = (x - FN[0]) / a, v = (y - FN[1]) / b, k = hypot(u, v); return (k - 1) * k / max(1e-4, hypot(u / a, v / b)); }, BOT = [X(155), Y(174.5)];
const NICHO = px([[114, 86, 0.02], [153, 86, 0.02], [151, 109, 0.08], [116, 111, 0.08]]), FRANJA = px([[318, 91.5, 0.06], [441, 91.5, 0.06], [441, 106, 0.08], [311, 106, 0.06]]), PANEL = px([[158, 91.5, 0.06], [218, 91.5, 0.06], [214, 113, 0.06], [165, 113, 0.06]]);
function armazon(x, y, z) {
  const az = abs(z), p = 55 + x / K, [u, s] = enMag(x, y); let d = smax(FR(x, y), az - (1.42 - 0.75 * clamp((52 - p) / 38, 0, 1) ** 1.3), 0.13);
  d = smin(d, smax(smax(RAIL(x, y), perfilRail(z, y), 0.03), x - X(447.5), 0.01), 0.02); for (const [c, w] of BLOQ) d = smax(d, -max(abs(x - c) - w, y - Y(123)), 0.015);
  let g = smax(GR(x, y), az - 1.66 + 0.24 * clamp((y - Y(178)) / 3, 0, 1) ** 2, 0.42);                                                               // la empuñadura engorda hacia abajo
  let e = smax(smax(GE(x, y), az - 0.66, 0.14), -GI(x, y), 0.09); if (y < Y(139) && y > Y(172) && x > X(300)) { const v = (y - Y(139)) / 0.148; e += 0.045 * abs(v - Math.floor(v) - 0.5) * 2 * min(1, max(0, (0.6 - az) * 9)); }
  d = smin(d, e, 0.12); d = smin(d, g, 0.16); d = smax(d, -GI(x, y), 0.05);
  // Picado de puntas de diamante, tres surcos junto a la cara delantera y óvalo de FN en relieve
  const P = PIC(x, y), o = ovalo(x, y, 0.86, 0.665);
  if (az > 1.0 && P < 0.06) { if (o > 0.05) { const m = (t) => abs(t / 0.222 - Math.floor(t / 0.222) - 0.5) * 2; d += min(1, max(0, -P * 9)) * 0.085 * clamp(max(m(u), m(s)) * 1.7 - 0.62, 0, 1); } else d = hunde(d, abs(o + 0.03) - 0.022, 0.05, 0.012); }
  if (y < Y(203) && y > Y(329) && az > 0.8) { const f = FL(x, y); for (const q of [0.36, 0.52, 0.68]) d = hunde(d, max(abs(f + q) - 0.035, 0.8 - az), 0.05, 0.02); }
  if (az > 0.8) { const c = clamp(-capsula(x, y, X(116), Y(172), BOT[0], BOT[1], 0.25, 0.78) / 0.42, 0, 1); d += 0.14 * c * c * (3 - 2 * c); }
  d = hunde(d, max(NICHO(x, y), 0.8 - az), 0.05, 0.02); d = hunde(d, max(FRANJA(x, y), 0.8 - az), 0.035, 0.02); d = hunde(d, max(PANEL(x, y), 0.8 - az), 0.03, 0.02); if (z < 0) d = hunde(d, max(rect(x, y, X(218), X(280), Y(116), 0, 0.08), 0.8 + z), 0.045, 0.02);
  d = smax(d, -hueco(x, y, z), 0.02); d = smax(d, -span(x, y, z, 1.35, 16.9, -2.35, 0, -0.98, 0.98, 0.1), 0.03); d = smax(d, -max(hypot(y - NC, z) - 0.44, 9 - x), 0.02); d = smax(d, -max(rect(x, y, X(196), X(241), Y(134), Y(100), 0.05), az - 0.46), 0.02);
  return smax(d, -span(x, y, z, -3, X(66), Y(113), 0, -0.45, 0.45, 0.06), 0.03);
}
/** Puntos rojos que asoman cuando el seguro está bajado. */
const RO = [X(85), Y(94.5)], puntosR = (x, y, z) => max(hypot(x - RO[0], y - RO[1]) - 0.125, abs(abs(z) - 1.41) - 0.035);
// Dorso intercambiable, con púas y ojal para el cordón
const DO = px([[62.5, 164.5, 0.04], [70, 167.5, 0.03], [24, 322, 0.03], [25, 327.5, 0.05], [21, 328, 0.05], [14, 323, 0.06], [11, 318, 0.1], [14.5, 288, 0.2], [51, 184, 0.15]]), DL = recta(51, 184, 14.5, 288, 1);
function dorso(x, y, z) {
  const az = abs(z); let d = smax(DO(x, y), az - 1.3 - 0.12 * clamp((x + 2) / 2, 0, 1), 0.42); if (y < Y(183) && y > Y(289) && DL(x, y) > -0.35) { const m = (t, q) => abs(t / q - Math.floor(t / q) - 0.5) * 2, [, s] = enMag(x, y); d += 0.085 * min(1, max(0, (1.02 - az) * 8)) * clamp(max(m(s, 0.175), m(z, 0.21)) * 1.8 - 0.7, 0, 1); }
  d = smax(d, -max(hypot(x - X(19.5), y - Y(307)) - 0.18, -9), 0.02); return smax(d, -max(abs(z) - 0.62, -(x - X(24)), y - Y(300)), 0.03);
}

// ---- Mandos ----
const TR = px([[197, 131, 0.08], [200, 122, 0.05], [240, 122, 0.05], [233.5, 137, 0.3], [229.5, 148, 0.4], [230, 160, 0.4], [234.5, 172, 0.4], [246, 185.5, 0.02], [238, 184, 0.2], [231.5, 179.5, 0.05], [224, 180, 0.05], [225.5, 171.5, 0.15], [222, 159, 0.4], [220.5, 146, 0.12], [212, 143.5, 0.3], [203, 138, 0.3]]);
const gatillo = (x, y, z) => { let d = smax(extrude(TR(x, y), z, 0.38, 0.05), (abs(z) - 0.38 + (x - X(231)) * 0.6 * (y < Y(140) ? 1 : 0)) * 0.86, 0.05); const r = hypot(x - X(222), y - Y(131)); d = hunde(d, max(abs(r - 0.2) - 0.02, 0.3 - abs(z)), 0.03, 0.01); return hunde(d, max(torx(x - X(222), y - Y(131), 0.08), 0.3 - abs(z)), 0.05, 0.01); };
const EJE = [X(57), Y(108)], ejeSeguro = (x, y, z) => discoZ(x, y, z, ...EJE, 0.16, -1.5, 1.5, 0.02);
/** Palanca del seguro, en posición de fuego: lágrima con el apoyo del dedo levantado y el hueco del pulgar. */
const PALA = pz([[0.62, 0.27, 0.12], [1.5, 0.34, 0.25], [2.28, 0.24, 0.22], [2.32, -0.08, 0.2], [1.7, -0.27, 0.2], [0.75, -0.2, 0.15]]);
const palanca = (s) => (x, y, z) => { const w = z * s; let d = extrude(capsula(x, y, 0, 0, 2.02, 0.06, 0.42, 0.28), w - 1.56, 0.115, 0.04); d = smin(d, smax(extrude(PALA(x, y), w - 1.74, 0.2, 0.06), (w - 1.98 + (y + 0.05) * 0.35) * 0.94, 0.05), 0.06); d = hunde(d, max(capsula(x, y, 0.95, 0.02, 1.75, 0.09, 0.14, 0.05), 1.6 - w), 0.07, 0.05); d = hunde(d, max(abs(hypot(x, y) - 0.27) - 0.02, 1.5 - w), 0.03, 0.01); return hunde(d, max(torx(x, y, 0.09), 1.5 - w), 0.06, 0.01); };
const RT = px([[118.5, 89, 0.03], [149, 88.5, 0.04], [149, 104, 0.08], [146, 106.5, 0.08], [121, 106.5, 0.08], [118.5, 104, 0.08]]);
const reten = (x, y, z) => { const w = abs(z); let d = smax(extrude(RT(x, y), w - 1.52, 0.17, 0.04), (w - 1.62 - (y - Y(97)) * 0.32) * 0.95, 0.04); if (w > 1.45) for (let i = 0; i < 5; i++) d = hunde(d, max(abs(y - Y(91.5 + i * 2.9)) - 0.028, 1.4 - w), 0.045, 0.012); return d; };
const boton = (x, y, z) => { const a = x - BOT[0], b = y - BOT[1], w = abs(z), u = a * 0.98 - b * 0.2, v = b * 0.98 + a * 0.2, q = hypot(max(abs(u) - 0.28, 0), v) - 0.46; let d = smax(max(q, abs(w - 1.45) - 0.2), (w - 1.68 + abs(v) * 0.12) * 0.99, 0.04); const m = v / 0.135; if (w > 1.4 && q < -0.05) d = smax(d, -max((abs(m - Math.round(m)) - 0.2) * 0.135, q + 0.06, 1.6 - w), 0.015); return d; };
/** Palanca de desmontaje: eje a la derecha y aleta estriada a la izquierda. */
const DM = [X(269), Y(99)], DA = pi([[253, 163.5, 0.06], [303, 162.5, 0.15], [307, 174, 0.2], [303, 184.5, 0.15], [264, 186, 0.15], [256, 180, 0.25]]), DB = pi([[270, 164, 0.05], [303, 163.5, 0.12], [306, 174, 0.15], [303, 183.5, 0.12], [270, 184.5, 0.08]]);
const desmontaje = (x, y, z) => { const r = hypot(x - DM[0], y - DM[1]); let d = max(r - 0.44, abs(z - 0.02) - 1.47); d = smax(d, (r + z - 1.86) * 0.707, 0.02); if (z < 0) { d = min(d, extrude(DA(x, y), z + 1.51, 0.1, 0.04)); d = smin(d, extrude(DB(x, y), z + 1.66, 0.22, 0.05), 0.04); for (let i = 0; i < 7; i++) d = hunde(d, max(abs(y - YI(286, 166.3 + i * 2.75)) - 0.032, x - XI(271), 1.7 + z), 0.055, 0.012); d = smax(d, -max(rect(x, y, XI(306), XI(300), YI(303, 190), YI(303, 180), 0.03), 1.6 + z), 0.02); } return d; };
const pasadores = (x, y, z) => { const r = hypot(x - X(230), y - Y(104)); return smax(max(r - 0.2, abs(z) - 1.43), -max(r - 0.09, 1.36 - abs(z)), 0.02); };
const MP = [X(45), Y(100)], pm = (l, r) => pz(l.map(([a, b, q = r]) => [X(a) - MP[0], Y(b) - MP[1], q]), r), MA = pm([[33, 51, 0.1], [42, 50, 0.12], [46, 57, 0.1], [44, 68, 0.2], [42, 86, 0.2], [51, 100, 0.2], [46, 107, 0.2], [37, 101, 0.2], [35, 85, 0.3], [35, 72, 0.2], [30, 62, 0.1]], 0.1), AR = [X(27) - MP[0], Y(61) - MP[1]];
const martillo = (x, y, z) => { const r = hypot(x - AR[0], y - AR[1]), a = atan2(y - AR[1], x - AR[0]); let d = smin(extrude(MA(x, y), z, 0.34, 0.04), extrude(r - 0.5, z, 0.36, 0.05), 0.04); if (r > 0.4 && a > 0.6 && a < 2.9) d = hunde(d, max((abs((a / 0.2) - Math.round(a / 0.2)) - 0.22) * 0.1, 0.4 - r), 0.045, 0.012); return smax(d, -(r - 0.335), 0.025); }, ejeMartillo = (x, y, z) => discoZ(x, y, z, ...MP, 0.13, -1.0, 1.0, 0.03);

// ---- Miras altas, tapa del hueco del visor y visor ----
const MT = px([[58, 11, 0.03], [79, 11, 0.05], [81.5, 15, 0.05], [86, 31, 0.03], [85.5, 33.5, 0.02], [54, 33.5, 0.02], [54.5, 31, 0.03]], 0.03), COLA = px([[61, 33], [81.5, 33], [79.5, 36.8], [63, 36.8]], 0.01), MD = px([[421.5, 13, 0.03], [439, 13, 0.03], [443.5, 31, 0.03], [444, 33.5, 0.02], [417, 33.5, 0.02], [417, 30.5, 0.03]], 0.03), COLA2 = px([[424, 33], [436, 33], [434, 36.8], [426, 36.8]], 0.01);
const PT1 = Y(18.6), PT2 = Y(17.5);
const miraTra = (x, y, z) => { const az = abs(z); let d = smax(MT(x, y), az - 0.8 + max(0, y - Y(29)) * 0.22, 0.03); d = smax(d, -max(az - 0.19, Y(22) - y), 0.01); if (x < X(62) && y < Y(21.5)) d = hunde(d, max(abs(y / 0.09 - Math.round(y / 0.09)) * 0.09 - 0.022, az - 0.66), 0.025, 0.006); d = smax(d, -max(hypot(y - PT1, az - 0.44) - 0.115, x - X(61)), 0.008); d = min(d, max(COLA(x, y), az - 0.78)); return smax(d, -max(hypot(x - X(76), z) - 0.1, Y(12.6) - y), 0.01); };
const puntosT = (n) => (x, y, z) => { const r = hypot(y - PT1, abs(z) - 0.44); return max(n ? abs(r - 0.085) - 0.028 : r - 0.056, abs(x - X(58.7)) - 0.05); };
const miraDel = (x, y, z) => { const az = abs(z); let d = smax(MD(x, y), az - 0.2 - 0.28 * clamp((Y(29) - y) / 0.12, 0, 1), 0.02); d = min(d, max(COLA2(x, y), az - 0.4)); return smax(d, -max(hypot(y - PT2, z) - 0.12, x - X(423)), 0.008); }, puntoD = (n) => (x, y, z) => { const r = hypot(y - PT2, z); return max(n ? abs(r - 0.09) - 0.03 : r - 0.058, abs(x - X(421.2)) - 0.05); };
const TP = px([[88.4, 41], [88.4, 34.9, 0.02], [204.6, 34.9, 0.02], [204.6, 41]], 0.02), TOR = X(118);
const tapaV = (x, y, z) => { let d = smax(TP(x, y), piel(x, y, z), 0.02); for (const s of [-1, 1]) { const a = x - TOR, b = z - s * 0.47, r = hypot(a, b); d = smax(d, -max(r - 0.27, TOPE - 0.12 - y), 0.012); d = min(d, smax(max(r - 0.24, abs(y - TOPE + 0.12) - 0.09), -max(torx(a, b, 0.11), TOPE - 0.09 - y), 0.01)); } return d; };
const VP = pi([[337, 119.5, 0.02], [338, 112, 0.1], [345, 90, 0.4], [349.5, 67, 0.15], [355, 62.5, 0.12], [373.5, 62.5, 0.1], [378, 69, 0.3], [396, 82, 0.4], [412, 91, 0.4], [439, 94, 0.12], [447, 99, 0.12], [447, 119.5, 0.02]]), VY = YI(362, 82), XV = XI(349), BX = XI(368.5), BY = YI(368, 97.5);
function visor(x, y, z) {
  const az = abs(z), p = 79 + (449 - 55 - x / K) / 0.995; let d = smax(VP(x, y), az - 1.4 + 0.1 * clamp(y - 2.4, 0, 1) + 0.12 * clamp((p - 405) / 30, 0, 1), 0.07); d = smax(d, (az * 0.7 + y * 0.72) - 3.22, 0.12);
  d = smax(d, -max(rect(z, y, -1.05, 1.05, YI(362, 101), YI(362, 67.5), 0.3), -9), 0.03); d = smax(d, -max(az - 1.08, x - XI(378), YI(400, 98.5) - y), 0.04);          // ventana y rampa de detrás
  d = smax(d, YI(400, 118.8) - y, 0.006);
  if (z < 0) { const q = rect(x, y, XI(396), XI(341), YI(368, 111), YI(368, 84), 0.22); d = hunde(d, max(q, 1.0 + z), 0.03, 0.01); d = alza(d, max(q + 0.06, 1.0 + z), 0.06, 0.02); for (const s of [-1, 1]) { const a = x - BX - s * 0.42, b = (y - BY) * s, r = hypot(a, b); d = hunde(d, max(abs(r - 0.36) - 0.016, 1.0 + z), 0.03, 0.008); d = hunde(d, max(abs(max(abs(a) * 0.87 + b * 0.5 - 0.09, -b - 0.1)) - 0.014, 1.0 + z), 0.03, 0.008); } d = hunde(d, max(abs(x - XI(418)) - 0.012, 1.0 + z), 0.02, 0.006); }
  else { const r = hypot(x - BX, y - BY); d = hunde(d, max(abs(r - 0.3) - 0.016, 1.0 - z), 0.03, 0.008); d = smax(d, -max(torx(x - BX, y - BY, 0.1), 1.25 - z), 0.01); }
  for (const s of [-1, 1]) { const r = hypot(x - TOR, z - s * 0.72); d = smax(d, -max(r - 0.24, YI(420, 102) - y), 0.015); } return d;
}
/** Silenciador descentrado, de caja alta: deja libres las miras. */
const S0 = X(477), S1 = S0 + 20.3;
function silenciador(x, y, z) {
  let d = smax(rect(z, y, -1.66, 1.66, -2.98, 1.16, 0.5), max(S0 - x, x - S1), 0.1); d = smax(d, (abs(z) * 0.707 + y * 0.707) - 1.62, 0.08); d = smax(d, abs(z) * 0.8 - y * 0.6 - 2.72, 0.1);
  for (const c of [S0 + 1.9, S1 - 1.1]) d = hunde(d, abs(x - c) - 0.04, 0.06, 0.02); d = hunde(d, max(rect(x, y, S0 + 2.6, S1 - 1.8, -2.1, 0.1, 0.4), 1 - abs(z)), 0.07, 0.05); for (let i = 0; i < 5; i++) d = hunde(d, max(abs(x - S0 - 0.45 - i * 0.26) - 0.06, 1.2 - abs(z)), 0.05, 0.02);
  const a = [[1.15, -2.45], [-1.15, -2.45], [1.0, 0.55], [-1.0, 0.55]]; for (const [b, c] of a) d = smax(d, -max(hypot(z - b, y - c) - 0.14, S1 - 0.14 - x), 0.012); d = smax(d, -max(hypot(y, z) - 0.63, S1 - 6 - x), 0.03); return smax(d, -max(hypot(y, z) - 0.77, x - X(508.5)), 0.01);
}

/** Uso: los cantos del metal se aclaran un poco. Los materiales que cambian con el acabado van sin él. */
const uso = (m) => (/dlc/.test(m) ? 0.4 : undefined), C = (id, sdf, b, cell, tris, mat, o = {}) => ({ id, sdf, b, cell, tris, mat, desgaste: uso(mat), ...o, ...(o.extra && { extra: o.extra.map((e) => (e.plano ? e : { desgaste: uso(e.mat), ...e })) }) });
const plano = (x, y, w, h, mat, r = 0.2, o = {}) => ({ mat, plano: { x, y, z: 0, w, h, r, ...o } }), T = 'arena_corr', F = 'arena_pol', B = 'dlc', N = 'mando_fnx', G = 'grabado_fnx', luz = DE_STACCATO.find((p) => p.id === 'linterna'), DX = -0.75;
// Monograma de FN: el círculo del logotipo del proyecto, estirado hasta el óvalo que lleva la pistola
const EST = 1.36, FNO = { svg: `<g transform="scale(${EST} 1) translate(-459.5 -1.5)">${LOGO.replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>`, vb: [0, 0, 138.5 * EST, 138.5] };
export const PARTS = [
  C('armazon', armazon, [-1.9, 17.55, -13, -1.2, -1.8, 1.8], 0.0265, 300000, F, { extra: [{ sdf: puntosR, b: [RO[0] - 0.2, RO[0] + 0.2, RO[1] - 0.2, RO[1] + 0.2, -1.5, 1.5], cell: 0.014, tris: 2500, mat: 'rojo_fnx' }], decals: [...[1, -1].map((s) => rot('', FN[0], FN[1], 1.5, 1.14, s, 'relieve_fnx', FNO)),] }),
  C('dorso', dorso, [-2.1, 0.8, -12, -4.5, -1.5, 1.5], 0.0265, 70000, F),
  C('corredera', corredera, [-0.75, 17.55, -1.3, 1.2, -1.45, 1.45], 0.0215, 210000, T, { extra: [{ sdf: cierre, b: [0.35, 0.95, -1.2, 0.55, -0.55, 0.55], cell: 0.018, tris: 4000, mat: B }, { sdf: aguja, b: [0.45, 0.85, -0.2, 0.14, -0.17, 0.17], cell: 0.013, tris: 1500, mat: 'acero_claro' }], decals: [rot('FNX-45', XI(230.5), YI(230, 155.5), 2.35, 0.47, -1, G, { peso: 500 }), rot('TACTICAL', XI(284), YI(284, 151), 1.62, 0.2, -1, G, { peso: 500 }), rot('.45 ACP', XI(122), YI(122, 157), 1.06, 0.22, -1, G, { peso: 500 }), rot('', XI(354.5), YI(354, 144), 1.72, 1.265, -1, G, FNO),
    rot('STAINLESS STEEL', X(190.5), Y(78.5), 2.42, 0.19, 1, G, { peso: 500 }), rot('FNH USA, Fredericksburg, VA', X(316), Y(77.5), 4.05, 0.21, 1, G, { peso: 500 }), rot('MADE IN USA', X(401), Y(77.5), 1.85, 0.19, 1, G, { peso: 500 })] }),
  C('extractor', extractor, [4.7, 6.95, -0.45, 0.15, 1.04, 1.32], 0.016, 5000, B),
  C('canon', canon, [6.7, 20.1, -1.2, 1.05, -1.1, 1.4], 0.021, 60000, B, { decals: [rot('.45 ACP', X(243), Y(50), 1.35, 0.25, 1, 'grabado', { peso: 600 })] }),
  C('protector', protector, [18.55, 20.15, -0.9, 0.9, -0.9, 0.9], 0.0145, 34000, B), C('silenciador', silenciador, [S0 - 0.1, S1 + 0.1, -3.1, 1.3, -1.8, 1.8], 0.045, 44000, 'aluminio_negro', { alcance: 3.2, decals: [1, -1].map((s) => rot('OSPREY 45', S0 + 9, -1.0, 4.6, 0.62, s, 'grabado', { peso: 700 })) }),
  C('muelle', muelle, [9.3, 17.6, -2.0, -1.05, -0.5, 0.5], 0.022, 16000, B), C('nucleo', nucleo, [7.2, 9, -2.6, -1.4, -0.9, 0.9], 0.035, 2500, 'acero_claro'),
  C('gatillo', gatillo, [6.2, 8.55, -5.65, -2.65, -0.45, 0.45], 0.017, 16000, N),
  C('selector', ejeSeguro, [EJE[0] - 0.25, EJE[0] + 0.25, EJE[1] - 0.25, EJE[1] + 0.25, -1.55, 1.55], 0.022, 2500, N, { extra: [1, -1].map((s) => ({ nodo: s > 0 ? 'giro_der' : 'giro_izq', pivote: [...EJE, 0], sdf: palanca(s), b: [-0.55, 2.45, -0.55, 0.5, s > 0 ? 1.4 : -2.02, s > 0 ? 2.02 : -1.4], cell: 0.018, tris: 14000, mat: N })) }),
  C('reten', reten, [2.7, 4.3, -2.15, -1.15, -1.78, 1.78], 0.019, 16000, N), C('boton', boton, [3.5, 5.4, -5.7, -4.5, -1.75, 1.75], 0.0175, 18000, N),
  C('desmontaje', desmontaje, [XI(309), XI(251), -2.3, -1, -1.95, 1.55], 0.0195, 24000, N), C('pasadores', pasadores, [7.5, 8, -2.2, -1.7, -1.5, 1.5], 0.018, 3000, N),
  C('martillo', ejeMartillo, [MP[0] - 0.2, MP[0] + 0.2, MP[1] - 0.2, MP[1] + 0.2, -1.05, 1.05], 0.022, 1500, N, { extra: [{ nodo: 'martillo_eje', pivote: [...MP, 0], sdf: martillo, b: [-1.4, 0.4, -0.45, 2.35, -0.42, 0.42], cell: 0.0165, tris: 15000, mat: N }] }),
  C('mira_trasera', miraTra, [-0.1, 1.45, 0.98, 2.22, -0.85, 0.85], 0.0155, 16000, B, { extra: [{ sdf: puntosT(1), b: [X(56), X(61), PT1 - 0.15, PT1 + 0.15, -0.6, 0.6], cell: 0.0095, tris: 4000, mat: 'punto_blanco' }, { sdf: puntosT(0), b: [X(56), X(61), PT1 - 0.1, PT1 + 0.1, -0.52, 0.52], cell: 0.0095, tris: 2000, mat: 'tritio_fnx' }] }),
  C('mira_delantera', miraDel, [15.95, 17.3, 0.98, 2.15, -0.55, 0.55], 0.0135, 12000, B, { extra: [{ sdf: puntoD(1), b: [X(419), X(423.5), PT2 - 0.15, PT2 + 0.15, -0.15, 0.15], cell: 0.0085, tris: 2500, mat: 'punto_blanco' }, { sdf: puntoD(0), b: [X(419), X(423.5), PT2 - 0.1, PT2 + 0.1, -0.1, 0.1], cell: 0.0085, tris: 1500, mat: 'tritio_fnx' }] }),
  C('placa_optica', tapaV, [1.4, 6.7, 0.8, 1.2, -1.4, 1.4], 0.018, 18000, T),
  C('visor', visor, [XI(449), XI(335), 0.95, 3.5, -1.5, 1.5], 0.022, 60000, 'visor_fnx', { extra: [plano(XV, VY, 2.06, 1.5, 'vidrio', 0.3), plano(XV - 0.03, VY, 0.05, 0.05, 'reticula', 1)], decals: [rot('VIPER', XI(365), YI(365, 79.5), 1.25, 0.23, -1, 'pintura', { peso: 800 }), rot('VORTEX', XI(365), YI(365, 79.5), 1.35, 0.2, 1, 'pintura', { peso: 800 })], alcance: 3.4 }),
  { ...luz, mat: 'arena_luz', desgaste: undefined, sdf: (x, y, z) => luz.sdf(x - DX, y, z), b: luz.b.map((v, i) => (i < 2 ? v + DX : v)), extra: luz.extra.map((e) => ({ ...e, plano: { ...e.plano, x: e.plano.x + DX } })), decals: luz.decals.map((d) => ({ ...d, x: d.x + DX })) },
];
export const MODELOS = modelosDe(CARGADORES);
export const ESCALA = 1;
export const FUENTE = 'Bahnschrift, Arial';
/** Láser sobre la arena: marrón apagado, con el borde hundido. */
export const MATERIALES = { grabado_fnx: [0x5e4d33, 0, 0.62, null, 0, { tinta: 0.88 }] };
