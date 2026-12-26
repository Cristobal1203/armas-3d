// Aspecto exterior de la CZ Shadow 2 Carry. Volúmenes visuales: el interior es macizo y simplificado, sin mecanismo.
import { abs, max, min, hypot, atan2, sin, cos, PI, span, cylX, extrude, smin, smax, clamp, pz, discoZ, capsula, rect, hunde, alza, resorteX, rot } from '../../tools/util.mjs';
import { modelosDe } from '../../tools/cargador-curvo.mjs';
import { exterior } from '../../src/data/curvo.js';
import { CARGADORES, INCL, ORIGEN } from '../datos/arma.js';
import { texto, trazo, grabado, emblema, letrero, DOS, suave } from './letras.mjs';
// Contornos en puntos de la foto oficial del lado derecho, con el eje del cañón en y = 0. Los del lado izquierdo salen de otra foto con perspectiva: H los lleva a los mismos puntos.
const K = 0.010397, X = (p) => (p - 130) * K, Y = (q) => (279 - q) * K, px = (l, r = 0.05) => pz(l.map(([a, b, q = r]) => [X(a), Y(b), q]), r);
const H = [-0.9396146, 0.02840417, 1804.557, -0.001894906, 0.9749613, 114.1487, 0.00003109115, -0.00002349046], izq = (x, y) => { const w = H[6] * x + H[7] * y + 1; return [(H[0] * x + H[1] * y + H[2]) / w, (H[3] * x + H[4] * y + H[5]) / w]; }, pl = (l, r = 0.05) => px(l.map(([a, b, q = r]) => [...izq(a, b), q]), r), PL = (a, b) => { const [u, v] = izq(a, b); return [X(u), Y(v)]; };
const CI = cos(INCL), SI = sin(INCL), Z9 = exterior('9mm') + 0.05, enMag = (x, y) => { const a = x - ORIGEN[0], b = y - ORIGEN[1]; return [a * CI - b * SI, -a * SI - b * CI]; };
const hueco = (x, y, z) => { const [u, s] = enMag(x, y), h = s < 1.7 ? Z9 - (1.7 - s) * 0.17 : Z9; return max(rect(u, z, -1.92, 1.92, -h, h, 0.22), -0.2 - s); };
const torx = (a, b, r) => hypot(a, b) - r - r * 0.16 * cos(6 * atan2(b, a)), sub = (t) => { const k = clamp(t, 0, 1); return k * k * (3 - 2 * k); }, pir = (t, q) => abs(t / q - Math.floor(t / q) - 0.5) * 2;
const interp = (l, v) => { if (v <= l[0][0]) return l[0][1]; for (let i = 1; i < l.length; i++) if (v <= l[i][0]) { const [a, b] = l[i - 1], [c, d] = l[i]; return b + ((d - b) * (v - a)) / (c - a); } return l.at(-1)[1]; };
function curva(p, n = 6) { const N = p.length, q = (i) => p[(i + N) % N], out = []; for (let i = 0; i < N; i++) for (let k = 0; k < n; k++) { const t = k / n, [a, b, c, d] = [-1, 0, 1, 2].map((j) => q(i + j)); out.push([0, 1].map((e) => 0.5 * (2 * b[e] + (c[e] - a[e]) * t + (2 * a[e] - 5 * b[e] + 4 * c[e] - d[e]) * t * t + (3 * b[e] - a[e] - 3 * c[e] + d[e]) * t ** 3)).concat(0.006)); } return out; }
const recta = (a, b, e, f, s) => { const x0 = X(a), y0 = Y(b), ex = X(e) - x0, ey = Y(f) - y0, l = hypot(ex, ey); return (x, y) => (s * ((x - x0) * ey - (y - y0) * ex)) / l; };

// ---- Corredera: cuerpo lleno detrás; delante, costados rebajados en plano inclinado, con el arco de salida que lleva la real ----
const TOPE = Y(165), BAJO = Y(317), FRENTE = 17.62, XB = X(870), XT = X(812), RB = [X(772), X(704)];
/** Estrías a lo largo del lomo. */
const lomo = (x, z) => { const l = x > X(805) ? 0.6 : 0.46, a = abs(z); return a > l || (x > X(1688) && x < X(1750)) ? 0 : 0.026 * clamp(pir(z, 0.082) * 1.8 - 0.55, 0, 1) * min(1, (l - a) * 40); };
function piel(x, y, z) {
  const az = abs(z), s = clamp((y + 0.2) / 1.02, 0, 1), xs = XT + (XB - XT) * (1 - Math.sqrt(1 - (1 - s) ** 2)), t1 = sub((x - xs) / 0.2 + 0.5), t2 = sub((x - RB[1]) / (RB[0] - RB[1]));
  let d = max(az - 1.335 + 0.045 * (y + 0.395), y - TOPE + lomo(x, z));
  d = smax(d, ((az - 1.28) * 0.365 + (y - 0.82) * 0.46) / 0.587, 0.02); if (t2 > 0) d = smax(d, ((az - 1.035) * 0.365 + (y - 0.82) * 0.405) / 0.545 - (1 - t2) * 0.22, 0.02);
  if (t1 > 0) d = smax(d, ((az - 1.335) * 0.94 + (y + 0.19) * 0.3) / 0.987 - (1 - t1) * 0.3, 0.025);
  d = smax(d, x - FRENTE, 0.02); return smax(d, (x - FRENTE + (hypot(max(0, y), z) - 0.97) * 0.95) * 0.725, 0.04);
}
const PS = px([[195, 317, 0.02], [222, 160, 0.02], [1900, 160], [1900, 317]]), xR = (y) => X(195) + (y - BAJO) * 0.18, PASO = 43 * K;
const PUERTA = px([[857, 60], [1136, 60], [1136, 200, 0.4], [1108, 293, 0.3], [857, 293, 0.05]], 0.02), EXT = px([[584, 257, 0.03], [842, 257, 0.03], [842, 295, 0.03], [584, 295, 0.03]]), CONCHA = px([[624, 190, 0.02], [815, 190, 0.05], [842, 262, 0.05], [690, 262, 0.35], [650, 252, 0.3], [624, 205, 0.1]], 0.02), ASIENTO = px([[400, 60], [806, 60], [800, 217, 0.03], [400, 217, 0.03]], 0.02);
const TOR = [X(524), 0.66], TIR = PL(1421, 150), puerta = (x, y, z) => max(PUERTA(x, y), rect(x, z, X(857) - 0.02, X(1137), 0.02, 3, 0.42));
const LOBULO = (y, z) => hypot(z, y - clamp(y, -1.64, 0)) - 0.9;
function corredera(x, y, z) {
  const az = abs(z), p = piel(x, y, z); let d = smax(PS(x, y), p, 0.02); d = smax(d, (xR(y) - x + az - 1.03) * 0.707, 0.015); d = smax(d, (xR(y) - x + y - TOPE + 0.12) * 0.707, 0.015);
  // Escamas: siete detrás y cinco delante, con la pared viva y el fondo en rampa
  if (az > 0.8 && y < Y(196)) {
    if (x < X(605)) { const u = x - X(277) - (y - BAJO) * 0.24, n = Math.floor(u / PASO), t = u / PASO - n; if (n >= 0 && n < 7) d = smax(d, -max((abs(t - 0.35) - 0.33) * PASO, y - Y(198), -(p + 0.075 * (1 - t * 0.55))), 0.014); }
    if (x > X(1385)) { const u = x - X(1392) - (y - Y(312)) * 0.4, q = 45.5 * K, n = Math.floor(u / q), t = u / q - n; if (n >= 0 && n < 5) d = smax(d, -max((abs(t - 0.36) - 0.34) * q * 0.93, y - Y(200), Y(313) - y, -(p + 0.03 + 0.075 * t)), 0.014); }
  }
  d = smax(d, -puerta(x, y, z), 0.02); d = smax(d, -max(ASIENTO(x, y), -9), 0.006); if (z > 0) { d = smax(d, -max(CONCHA(x, y), 1.1 - z + max(0, Y(250) - y) * 0.6), 0.02); d = smax(d, -max(EXT(x, y) - 0.012, 1.1 - z), 0.008); }
  for (const s of [-1, 1]) d = smax(d, -max(hypot(x - TOR[0], z - s * TOR[1]) - 0.12, Y(300) - y), 0.01);
  d = smax(d, -max(hypot(x - TIR[0], y - TIR[1]) - 0.15, 1.0 - az), 0.012);                                                  // taladro lateral del tornillo
  d = smax(d, -max(hypot(x - X(1767), y - Y(188)) - 0.1, 0.35 - az), 0.012); d = smax(d, -max(hypot(x - X(1772), y - Y(186)) - 0.2, 0.68 - az), 0.03);   // pasador de la mira
  d = smax(d, -max(rect(x, y, X(1690), X(1748), Y(183), 2, 0.02), -9), 0.006); d = smax(d, -max(rect(x, y, X(302), X(358), Y(182), 2, 0.02), -9), 0.006);
  // Frente: aro del cañón y alojamiento de la guía, en forma de ocho
  let f = max(LOBULO(y, z), 16.2 - x, x - FRENTE); f = smax(f, (x - FRENTE + (LOBULO(y, z) + 0.12) * 0.9) * 0.74, 0.02); d = smin(d, f, 0.03); d = min(d, cylX(x, y, z, 17.2, FRENTE + 0.05, 0, 0, 0.9, 0.03)); d = smax(d, -max(abs(hypot(y, z) - 0.8) - 0.02, FRENTE - x), 0.012);
  d = smax(d, -max(hypot(y + 1.64, z) - 0.55, FRENTE - 0.16 - x), 0.02); d = smax(d, -max(hypot(y + 1.64, z) - 0.4, 9 - x), 0.01);
  d = smax(d, -span(x, y, z, 1.6, 16.6, -1.2, 0.2, -0.86, 0.86, 0.1), 0.02); d = smax(d, -cylX(x, y, z, 7.4, 20, 0, 0, 0.715, 0.02), 0.012);
  d = smax(d, -span(x, y, z, -2, 1.5, -1, 0.82, -0.46, 0.46, 0.1), 0.02); if (z < 0) d = hunde(d, max(abs(x - PL(1268, 205)[0] - (y + 0.3) * 0.3) - 0.018, y + 0.12, 1 + z), 0.035, 0.008); return d;
}
const cierre = (x, y, z) => { let d = span(x, y, z, 1.36, 1.8, -0.36, 0.82, -0.44, 0.44, 0.03); return smax(d, -max(hypot(y + 0.02, z) - 0.17, x - 1.55), 0.01); }, aguja = (x, y, z) => cylX(x, y + 0.02, z, 1.4, 1.7, 0, 0, 0.12, 0.03);
/** Extractor: barra larga con el pasador detrás y la uña bajo la concha. */
const extractor = (x, y, z) => { const a = EXT(x, y); let d = max(UNA(x, y), abs(z - 1.14) - 0.11 - 0.05 * sub((x - X(640)) / 0.8)); d = smin(d, max(capsula(x, y, X(600), Y(278), X(668), Y(278), 0.09), abs(z - 1.18) - 0.08), 0.03); return max(d, a); };
const UNA = px([[640, 262, 0.05], [842, 262, 0.02], [842, 292, 0.02], [655, 292, 0.05], [640, 285, 0.05]], 0.02);

// ---- Cañón negro, con la recámara a la vista por la ventana ----
const BOCA = X(1848);
function canon(x, y, z) {
  const r = hypot(y, z); let d = smax(max(r - 1.02, X(858) - x, x - X(1150), -0.75 - y), piel(x, y, z) + 0.05, 0.05); d = smin(d, cylX(x, y, z, 10, BOCA, 0, 0, 0.69, 0.07), 0.06); d = smin(d, span(x, y, z, 8.1, 9.9, -1.25, -0.4, -0.42, 0.42, 0.06), 0.03);
  d = smax(d, -max(r - 0.4515, 13.2 - x), 0.012); /* fondo ciego: la aplicación prolonga el hueco */ return smax(d, -max(r - 0.4515 - 0.1 + (BOCA - x) * 1.2, BOCA - 0.2 - x), 0.02);
}
const NC = -1.64, muelle = (x, y, z) => { const q = y - NC; let d = min(cylX(x, q, z, 9.6, 17.3, 0, 0, 0.2, 0.04), resorteX(x, q, z, 9.8, 16.4, 0.33, 0.055, 0.32), cylX(x, q, z, 9.5, 9.8, 0, 0, 0.42, 0.04)); return min(d, cylX(x, q, z, 16.5, FRENTE - 0.03, 0, 0, 0.375, 0.05)); };
const nucleo = (x, y, z) => { let d = span(x, y, z, 7.4, 8.9, -2.6, -1.5, -0.8, 0.8, 0.12); for (let i = 0; i < 2; i++) d = hunde(d, max(abs(y + 1.85 + i * 0.4) - 0.08, 0.5 - abs(z)), 0.08); return d; };

// ---- Armazón de aluminio ----
const BODY = px([[195, 320, 0.02], [1815, 320, 0.02], [1815, 532, 0.05], [1312, 532, 0.05], [1262, 575, 0.4], [1230, 640, 0.3], [1100, 660], [800, 700], [735, 818, 0.3], [690, 818, 0.4], [656, 865, 0.5], [645, 930, 0.4], [566, 1205, 0.5], [550, 1245, 0.4], [558, 1336, 0.04], [420, 1357, 0.02], [155, 1342, 0.02], [100, 1325, 0.12], [72, 1290, 0.25], [65, 1232, 0.3], [70, 1180, 0.25], [163, 860, 0.35], [246, 700, 0.8], [250, 612, 0.7], [208, 552, 0.6], [150, 525, 0.5], [90, 525, 0.7], [38, 507, 0.25], [18, 492, 0.03], [24, 472, 0.04], [80, 478, 0.7], [130, 465, 0.6], [172, 432, 0.45], [190, 390, 0.4]]);
const GI = px(curva([[772, 730], [779, 672], [806, 622], [850, 592], [905, 583], [960, 584], [1008, 563], [1050, 557], [1095, 566], [1135, 595], [1160, 640], [1171, 700], [1168, 790], [1150, 832], [1118, 850], [1000, 851], [870, 847], [815, 822], [784, 780]])), GE = px([[1262, 540], [1240, 610, 0.5], [1224, 655, 0.2], [1224, 806, 0.3], [1200, 846, 0.5], [1160, 872, 0.5], [1100, 885, 0.7], [930, 879, 1], [830, 851, 1], [760, 822, 0.8], [700, 815, 0.4], [650, 850], [650, 540]]);
const RZ = px([[735, 498, 0.05], [768, 478, 0.4], [805, 462, 0.6], [860, 455, 1.2], [1190, 455, 1.2], [1245, 470, 0.8], [1310, 500, 0.2], [1310, 660], [1250, 920], [560, 920], [585, 830, 0.8], [612, 720, 1.4], [655, 600, 1.4]]), PAN = px([[596, 562, 0.07], [445, 560, 0.12], [345, 608, 0.12], [289, 616, 0.05], [274, 700, 0.8], [165, 920, 0.8], [70, 1190, 0.7], [72, 1275, 0.5], [100, 1322, 0.2], [155, 1340, 0.05], [405, 1354, 0.05], [412, 1290, 0.6], [440, 1100, 1.5], [525, 850, 1.5], [560, 770, 0.3]], 0.05);
const perfilRail = pz([[-1.3, Y(522)], [1.3, Y(522)], [1.3, Y(541), 0.05], [1.06, Y(553), 0.04], [1.06, Y(564), 0.05], [0.9, Y(576), 0.03], [-0.9, Y(576), 0.03], [-1.06, Y(564), 0.05], [-1.06, Y(553), 0.04], [-1.3, Y(541), 0.05]]), RAN = [1429, 1532, 1633].map(X);
const FL = recta(645, 930, 566, 1205, -1), DL = recta(163, 860, 70, 1180, 1), FOSO = [X(842), Y(407)], PG = [X(877), Y(497)], ARCO = [X(130), Y(610)], TAPON = px(curva([[600, 772], [606, 742], [640, 728], [672, 742], [681, 772], [672, 803], [640, 816], [610, 803]])), LOB = [X(578), Y(752)];
const tapon = (x, y) => smin(TAPON(x, y), hypot(x - LOB[0], y - LOB[1]) - 0.22, 0.12);
function armazon(x, y, z) {
  const az = abs(z), P = BODY(x, y); let lim = 1.4 - 0.06 * sub((Y(487) - y) / 0.08) - 0.13 * sub((Y(700) - y) / 1.6), k = 0.07 + 0.45 * sub((Y(640) - y) / 1.5);
  if (y > Y(720) && x < X(345)) { const r = hypot(x - ARCO[0], y - ARCO[1]) / K; const t = sub((Y(600) - y) / 1.15); lim = min(lim, 1.1 + 0.3 * sub((r - 152) / 58) + 0.35 * t); k = max(k, (0.12 + 0.2 * sub((X(180) - x) / 0.8)) * (1 - t)); }
  if (x < X(150)) lim = min(lim, 1.02 * Math.sqrt(max(0.0004, 1 - (clamp((X(150) - x) / 1.42, 0, 1)) ** 2.4)));
  if (y < Y(480) && x > X(1090)) lim = min(lim, 1.4 - 0.2 * sub((Y(505) - y) / 0.25) * sub((x - X(1090)) / 1.1));
  let d = smax(P, az - lim, k); if (y < Y(440) && y > Y(930)) d = smax(d, -max(RZ(x, y), 1.07 + 0.15 * sub((Y(500) - y) / 0.7) + 0.25 * sub((Y(760) - y) / 1.2) - az), 0.09);
  // Guardamonte, con el frente estriado
  if (y < Y(520)) { let e = smax(smax(GE(x, y), az - 0.55, 0.16), -GI(x, y), 0.1); if (y < Y(652) && y > Y(808) && x > X(1185)) e += 0.05 * clamp(pir(y, 0.123) * 1.6 - 0.4, 0, 1) * clamp((0.52 - az) * 12, 0, 1); d = smin(d, e, 0.12); d = smax(d, -GI(x, y), 0.06); }
  // Delante: canto achaflanado, media caña y carril de tres ranuras
  if (x > X(1200)) { const c = clamp((x - X(1238)) / 1.1, 0, 1); d = smax(d, -max(hypot(y - Y(516), (az - 1.48) * 0.8) - 0.285 * Math.sqrt(c), X(1238) - x), 0.02); let r = smax(smax(perfilRail(z, y), x - 17.5, 0.02), X(1306) - x + (Y(540) - y) * -0.6, 0.04); d = smin(d, r, 0.02); for (const q of RAN) d = smax(d, -max(abs(x - q) - 0.262, y - Y(552)), 0.015); d = smax(d, ((x - 16.75) * 0.58 + (az - 1.4)) * 0.865, 0.03); d = smax(d, x - 17.5, 0.03); d = smax(d, (x - 17.5 + Y(560) - y) * 0.707, 0.03); }
  // Picado del frente y del dorso de la empuñadura
  if (y < Y(903) && y > Y(1232) && az < 0.95) { const f = FL(x, y); if (abs(f) < 0.4) { const [, s] = enMag(x, y); d += 0.06 * clamp((0.8 - az) * 8, 0, 1) * clamp((0.36 - abs(f)) * 12, 0, 1) * clamp(min(Y(905) - y, y - Y(1230)) * 14, 0, 1) * clamp(max(pir(s, 0.127), pir(z, 0.127)) * 1.8 - 0.7, 0, 1); } }
  if (y < Y(850) && y > Y(1182) && az < 1.05) { const f = DL(x, y); if (abs(f) < 0.4) { const [, s] = enMag(x, y); d += 0.06 * clamp((0.86 - az) * 8, 0, 1) * clamp((0.36 - abs(f)) * 12, 0, 1) * clamp(min(Y(852) - y, y - Y(1180)) * 14, 0, 1) * clamp(max(pir(s, 0.127), pir(z, 0.127)) * 1.8 - 0.7, 0, 1); } }
  d = smax(d, -max(PAN(x, y) - 0.012, 0.98 - az), 0.012);                                                                      // asiento de las cachas
  d = hunde(d, max(rect(x, y, X(300), X(738), Y(496.5), Y(487.5), 0.04), 1 - az), 0.05, 0.015);
  { const q = min(hypot(x - PG[0], y - PG[1]) - 0.225, max(abs(x - PG[0]) - 0.225, PG[1] - y - 0.19, y - PG[1])); d = hunde(d, max(q, 0.9 - az), 0.07, 0.015); }
  if (z > 0) { const a = (x - FOSO[0]) / 0.71, b = (y - FOSO[1]) / 0.42, r = hypot(a, b); d = smax(d, -max((r - 1) * 0.42, 1.18 + 0.2 * r * r - z), 0.03); for (const [a2, b2, r2] of [[722, 390, 0.055], [985, 397, 0.13]]) d = hunde(d, max(hypot(x - X(a2), y - Y(b2)) - r2, 1 - z), 0.05, 0.008); d = hunde(d, max(tapon(x, y) - 0.02, 0.9 - z), 0.12, 0.02); }
  else { const [a, b] = PL(1328, 248); d = hunde(d, max(abs(x - a - (y - b) * 0.3) - 0.02, abs(y - b) - 0.12, 1 + z), 0.04, 0.01); }
  d = smax(d, -max(hypot(x - PL(1245, 690)[0], y - PL(1245, 690)[1]) - 0.47, 0.9 + z), 0.02);
  // Interior despejado: raíles, alojamiento de la guía, hueco del cargador y canal del martillo
  d = smax(d, -hueco(x, y, z), 0.02); d = smax(d, -span(x, y, z, 1.5, 17.8, -1.3, 0, -0.93, 0.93, 0.06), 0.02); d = smax(d, -max(LOBULO(y, z) - 0.03, 8.9 - x), 0.02); d = smax(d, -max(rect(x, y, X(850), X(1000), Y(640), Y(400), 0.05), az - 0.45), 0.02);
  d = smax(d, -span(x, y, z, -3, X(305), Y(462), 0.3, -0.45, 0.45, 0.06), 0.03); d = smax(d, -max(hypot(x - X(230), y - Y(477)) - 0.16, 0.95 - az), 0.02);
  return smax(d, -max(rect(x, y, 16.95, 18, Y(372), Y(345), 0.02), 0.85 - az, az - 1.14), 0.02);
}

// ---- Cachas de aluminio: escamas curvas talladas, tres costillas detrás y los rótulos en relieve ----
const RT = [[1345, 150], [1290, 125], [1230, 125], [1060, 160], [960, 205], [870, 235], [690, 325], [610, 343], [555, 440]].map(([b, a]) => [Y(b), X(a)]), CX = 0.95, G = 0.132;
const NOM = (() => { const [l, w] = texto('CZ SHADOW', 1, 0.42, 0, 1.08); return { d: trazo(l), w }; })(), LARGO = hypot(98, 353) * K, ALTO = LARGO / NOM.w, DIR = [98 / hypot(98, 353), 353 / hypot(98, 353)], ARR = [-DIR[1], DIR[0]], OR = [X(452), Y(962)];
const DOSR = trazo([suave([[186, 1162], [205, 1138], [238, 1127], [260, 1140], [252, 1168], [222, 1210], [178, 1262], [180, 1275], [205, 1270], [285, 1226], [378, 1193]].map(([a, b]) => [X(a), Y(b)]), 5)]), EJE2 = 2 * X(288), TC = [X(202), Y(993)];
const ZC = (t) => 1.5 - 0.055 * ((t - 1.5) / 1.4) ** 2;
function cachas(x, y, z) {
  const az = abs(z), P = PAN(x, y), t = (x - interp(RT, y)) * CX; let zs, u = 0;
  if (t > 0) zs = ZC(t); else { const q = -t / 0.165, n = min(3, Math.floor(q)), f = q - n; zs = ZC(0) - 0.012 - 0.085 * n - 0.055 * clamp((f - 0.55) * 4, 0, 1); }
  let d = smax(P, az - zs, 0.045); d = max(d, 0.985 - az);
  if (t > 0.03 && az > 1.3 && P < 0) {
    const [, s] = enMag(x, y), g = t + 0.3, w = (g * g) / 5.4, L = Math.sqrt(1 + (g / 2.7) ** 2), m = max(pir(s - w, G * L), pir(s + w, G * L)); let mask = clamp(-P * 14 - 0.5, 0, 1) * clamp(t * 14 - 0.4, 0, 1) * clamp((hypot(x - TC[0], y - TC[1]) - 0.42) * 14, 0, 1), rel = 0;
    let a = (x - OR[0]) * DIR[0] + (y - OR[1]) * DIR[1], b = (x - OR[0]) * ARR[0] + (y - OR[1]) * ARR[1]; if (z < 0) a = LARGO - a;
    if (z < 0) b = ALTO - b; if (a > -0.15 && a < LARGO + 0.15 && b > -0.15 && b < ALTO + 0.15) { const e = NOM.d(a / ALTO, b / ALTO) * ALTO; u = max(u, 1 - clamp((e - 0.075) * 40, 0, 1)); rel = max(rel, 1 - clamp((abs(e - 0.045) - 0.014) * 60, 0, 1)); }
    if (y < Y(1105)) { const e = DOSR(z < 0 ? EJE2 - x : x, y); u = max(u, 1 - clamp((e - 0.09) * 40, 0, 1)); rel = max(rel, 1 - clamp((abs(e - 0.05) - 0.018) * 60, 0, 1)); }
    d += 0.062 * mask * (1 - u) * clamp(m * 1.25 - 0.22, 0, 1) + mask * u * 0.03 - rel * 0.05;
  }
  d = smax(d, -max(hypot(x - TC[0], y - TC[1]) - 0.345, 1.12 - az), 0.015); return z < 0 ? smax(d, -max(hypot(x - PL(1290, 668)[0], y - PL(1290, 668)[1]) - 0.27, 0.9 + z), 0.02) : smax(d, -max(tapon(x, y) - 0.03, 0.9 - z), 0.02);
}
/** Tornillo avellanado de cada cacha, con hueco de estrella y su aro. */
const tornillos = (x, y, z) => { const a = x - TC[0], b = y - TC[1], r = hypot(a, b), az = abs(z); let d = max(r - 0.33, abs(az - 1.27) - 0.13); d = smax(d, (r - 0.33 + az - 1.36) * 0.707, 0.015); d = hunde(d, max(abs(r - 0.262) - 0.012, 1.2 - az), 0.02, 0.005); return smax(d, -max(torx(a, b, 0.13), 1.25 - az), 0.01); };

// ---- Mandos ----
const TR = px([[878, 560, 0.03], [975, 560, 0.03], [972, 604, 0.05], [966, 645, 0.4], [977, 692, 0.5], [1002, 740, 0.6], [1034, 774, 0.6], [1069, 789, 0.02], [1065, 798, 0.03], [1030, 802, 0.3], [985, 781, 0.7], [942, 732, 0.7], [919, 678, 0.6], [914, 632, 0.3], [899, 604, 0.1]]);
const gatillo = (x, y, z) => { const az = abs(z), h = 0.27 + 0.13 * sub((Y(625) - y) / 0.4) - 0.1 * sub((Y(770) - y) / 0.3); let d = smax(TR(x, y), az - h, 0.09); d = hunde(d, max(hypot(x - X(921), y - Y(602)) - 0.055, 0.15 - az), 0.03, 0.008); return hunde(d, max(hypot(x - X(930), y - Y(662)) - 0.035, 0.2 - az), 0.02, 0.006); };
const EJE = [X(337), Y(408)], ejeD = (x, y, z) => discoZ(x, y, z, ...EJE, 0.19, -1.45, 1.45, 0.03), rel = (l, f, r) => pz(l.map(([a, b, q = r]) => { const [u, v] = f(a, b); return [u - EJE[0], v - EJE[1], q]; }), r), xy = (a, b) => [X(a), Y(b)];
/** Desamartillador: placa con forma de gota y repisa estriada para el pulgar. Distinto a cada lado, como en las fotos. */
const DD = rel([[212, 348, 0.1], [290, 344, 0.1], [312, 359, 0.15], [396, 361, 0.1], [409, 385, 0.12], [383, 474, 0.12], [312, 481, 0.12], [288, 458, 0.2], [252, 414, 0.3], [214, 396, 0.12], [202, 370, 0.1]], xy, 0.1), RD = rel([[204, 346, 0.06], [290, 345, 0.08], [304, 358, 0.08], [298, 384, 0.12], [215, 392, 0.1]], xy, 0.08);
const DI = rel([[1477, 262, 0.1], [1490, 253, 0.1], [1566, 263, 0.3], [1602, 252, 0.08], [1691, 254, 0.05], [1692, 276, 0.08], [1652, 312, 0.3], [1594, 376, 0.3], [1562, 392, 0.12], [1506, 389, 0.12], [1480, 350, 0.12]], PL, 0.1), RI = rel([[1598, 251, 0.05], [1692, 253, 0.05], [1693, 278, 0.08], [1645, 312, 0.2], [1604, 306, 0.2]], PL, 0.08);
const pala = (s) => (x, y, z) => {
  const w = z * s, C = s > 0 ? DD : DI, R = s > 0 ? RD : RI, tapa = s > 0 ? 1.68 : 1.6; let d = smax(C(x, y), abs(w - 1.52) - (tapa - 1.52), 0.07); d = max(d, 1.405 - w); const top = s > 0 ? 1.8 : 1.84, alt = EJE[1] + y; d = smin(d, smax(max(R(x, y), 1.45 - w), w - top - (alt - Y(355)) * 0.12, 0.05), 0.08);
  if (w > 1.5) for (let i = 0; i < 4; i++) d = hunde(d, max(abs(alt - (s > 0 ? Y(349) : PL(1645, 256)[1]) + i * 0.085) - 0.018, R(x, y) - 0.02), 0.035, 0.012);
  if (s > 0) { d = smin(d, smax(max(hypot(x, y) - 0.2, abs(w - 1.62) - 0.15), x - 0.15, 0.03), 0.015); d = hunde(d, max(abs(hypot(x, y) - 0.215) - 0.012, 1.5 - w), 0.02, 0.006); const a = x - X(300) + EJE[0], b = y - Y(443) + EJE[1]; d = hunde(d, max(abs(hypot(a, b) - 0.075) - 0.012, 1.5 - w), 0.025, 0.006); d = hunde(d, max(hypot(a, b) - 0.03, 1.5 - w), 0.05, 0.006); }
  else d = hunde(d, max(hypot(x - PL(1533, 313)[0] + EJE[0], y - PL(1533, 313)[1] + EJE[1]) - 0.045, 1.4 - w), 0.09, 0.008); return d;
};
const RA = pl([[946, 275, 0.08], [958, 263, 0.1], [1070, 257, 0.03], [1104, 251, 0.05], [1280, 252, 0.08], [1291, 264, 0.08], [1291, 330, 0.12], [1268, 359, 0.12], [1178, 362, 0.2], [1075, 359, 0.05], [962, 353, 0.12], [947, 340, 0.1]]), RP = pl([[1150, 254, 0.08], [1284, 253, 0.08], [1290, 268, 0.05], [1288, 312, 0.08], [1262, 326, 0.1], [1196, 326, 0.12], [1138, 300, 0.12]]);
const JU = PL(1075, 308);
/** Retén: tope liso delante, brazo de fundición y repisa con dos surcos. A la derecha asoma la punta de su eje, en el foso ovalado. */
function reten(x, y, z) {
  const w = -z; let d = smax(RA(x, y), abs(w - 1.52) - 0.13 - (x > JU[0] ? 0.045 : 0), 0.06); d = max(d, 1.405 - w); d = hunde(d, max(abs(x - JU[0] - (y - JU[1]) * 0.12) - 0.02, 1.5 - w), 0.05, 0.015); d = smin(d, smax(max(RP(x, y), 1.4 - w), w - 1.81 - (y - PL(1220, 290)[1]) * 0.18, 0.05), 0.09);
  if (w > 1.55) for (const q of [272, 291, 308]) { const [a, b] = PL(1225, q); d = hunde(d, max(abs(y - b - (x - a) * 0.02) - 0.035, abs(x - a) - 0.62), 0.06, 0.02); }
  const r = hypot(x - FOSO[0], y - FOSO[1]); d = min(d, max(r - 0.2, abs(z) - 1.4)); return smax(d, (r * 0.9 + z - 1.5) * 0.74, 0.03);
}
const BO = PL(1245, 690), BL = PL(1290, 668), boton = (x, y, z) => {
  let d = smax(tapon(x, y), abs(z - 1.09) - 0.13 + 0.05 * sub((Y(740) - y) / 0.6), 0.03); d = min(d, max(hypot(x - BO[0], y - BO[1]) - 0.36, abs(z) - 1.0)); const w = -z, q = smin(hypot(x - BO[0], y - BO[1]) - 0.4, capsula(x, y, BO[0], BO[1], BL[0], BL[1], 0.2, 0.235), 0.08);
  let e = smax(q, abs(w - 1.35) - 0.32 + 0.14 * hypot(x - BO[0], y - BO[1]) ** 2, 0.06); if (w > 1.4) { const a = (y - BO[1]) * 0.96 + (x - BO[0]) * 0.28, m = a / 0.13; if (hypot(x - BO[0], y - BO[1]) < 0.33) e = smax(e, -max((abs(m - Math.round(m)) - 0.24) * 0.13, 1.55 - w), 0.015); } return min(d, e);
};
const MP = [X(230), Y(477)], pasadores = (x, y, z) => { const az = abs(z), r = hypot(x - MP[0], y - MP[1]); let d = max(r - 0.15, az - 1.19); d = smax(d, -max(abs((y - MP[1]) * 0.97 + (x - MP[0]) * 0.2) - 0.022, 1.13 - az, z), 0.006); const a = x - PG[0], b = y - PG[1], q = hypot(a, b); d = min(d, max(q - 0.145, az - 1.06)); d = smax(d, -max(torx(a, b, 0.07), 1.0 - az), 0.006); return d; };
/** Martillo de anillo, plano y con el canto dentado. Sus puntos van a lo largo del brazo y a lo ancho. */
const TH = 1.72, mr = (l, r) => pz(l.map(([u, v, q = r]) => [u * cos(TH) + v * sin(TH), u * sin(TH) - v * cos(TH), q]), r), MA = mr([[-0.3, 0.26, 0.2], [1.0, 0.2, 0.4], [2.0, 0.57, 0.15], [2.4, 0.54, 0.12], [2.64, 0.44, 0.06], [2.78, -0.4, 0.06], [2.48, -0.5, 0.2], [2.1, -0.42, 0.3], [1.66, -0.22, 0.4], [1.0, -0.28, 0.4], [-0.3, -0.32, 0.2]], 0.1), MH = mr([[1.8, 0.1], [2.14, 0.36], [2.4, 0.28], [2.49, -0.14], [2.32, -0.25], [1.88, -0.06]], 0.09);
const martillo = (x, y, z) => { let d = smax(smax(MA(x, y), abs(z) - 0.375, 0.05), -MH(x, y), 0.05); const u = x * cos(TH) + y * sin(TH), v = x * sin(TH) - y * cos(TH), t = u - 2.71 + 0.16 * (v - 0.02); if (abs(t) < 0.12 && v < 0.42) d += 0.05 * clamp(pir(v, 0.15) * 1.7 - 0.5, 0, 1); return d; }, ejeM = (x, y, z) => discoZ(x, y, z, ...MP, 0.13, -0.95, 0.95, 0.03);
const tornilloC = (x, y, z) => { const a = x - TIR[0], b = y - TIR[1], az = abs(z); return smax(max(hypot(a, b) - 0.14, abs(az - 1.08) - 0.1), -max(torx(a, b, 0.065), 1.1 - az), 0.006); };

// ---- Miras: dentadas por detrás, con puntos que brillan en la oscuridad ----
const MT = px([[289, 97, 0.02], [424, 97, 0.03], [439, 124, 0.02], [436, 157, 0.03], [297, 157, 0.02], [289, 150, 0.02]]), CT = px([[301, 155], [359, 155], [353, 182], [307, 182]], 0.01), MD = px([[1672, 110, 0.02], [1767, 110, 0.03], [1780, 131, 0.02], [1779, 164, 0.02], [1672, 164, 0.02]]), CD = px([[1688, 162], [1750, 162], [1744, 183], [1694, 183]], 0.01), PT = Y(121), PD = Y(133);
const miraTra = (x, y, z) => { const az = abs(z); let d = smax(MT(x, y), (az - 0.98 + max(0, y - Y(150)) * 0.62) * 0.85, 0.02); d = smax(d, -max(az - 0.17, Y(122) - y), 0.01); d = smax(d, -(hypot(y - Y(122), z) - 0.17), 0.01); if (x < X(300)) d = hunde(d, max(abs(y / 0.055 - Math.round(y / 0.055)) * 0.055 - 0.014, -9), 0.018, 0.004); d = min(d, max(CT(x, y), az - 0.99)); return smax(d, -max(hypot(y - PT, az - 0.42) - 0.095, x - X(296)), 0.006); };
const puntosT = (x, y, z) => max(hypot(y - PT, abs(z) - 0.42) - 0.088, abs(x - X(293)) - 0.05), puntoD = (x, y, z) => max(hypot(y - PD, z) - 0.092, abs(x - X(1676)) - 0.05);
const miraDel = (x, y, z) => { const az = abs(z); let d = smax(MD(x, y), az - 0.175, 0.02); if (x < X(1681)) d = hunde(d, abs(y / 0.055 - Math.round(y / 0.055)) * 0.055 - 0.014, 0.018, 0.004); d = min(d, max(CD(x, y), piel(x, y, z) - 0.01)); return smax(d, -max(hypot(y - PD, z) - 0.099, x - X(1679)), 0.006); };
/** Tapa del hueco del visor: sigue el lomo y sus estrías, con dos tornillos hundidos. */
const TP = px([[401.5, 60], [804, 60], [799, 215.5, 0.02], [401.5, 215.5, 0.02]], 0.02);
const tapaV = (x, y, z) => { let d = smax(TP(x, y), piel(x, y, z), 0.012); d = smax(d, -puerta(x, y, z), 0.01); if (z > 0) d = smax(d, -max(CONCHA(x, y), 1.1 - z), 0.02); d = smax(d, -max(hypot(x - X(712), z + 0.45) - 0.09, TOPE - 0.15 - y), 0.01); for (const s of [-1, 1]) d = smax(d, -max(hypot(x - TOR[0], z - s * TOR[1]) - 0.37 + max(0, TOPE - 0.06 - y) * 0.2, TOPE - 0.24 - y), 0.02); return d; };
const tornV = (x, y, z) => { let d = 9; for (const s of [-1, 1]) { const a = x - TOR[0], b = z - s * TOR[1], r = hypot(a, b); d = min(d, smax(max(r - 0.29, abs(y - TOPE + 0.12) - 0.085, (r - 0.3 + y - TOPE + 0.1) * 0.707), -max(torx(a, b, 0.12), TOPE - 0.13 - y), 0.01)); } return d; };

// ---- Visores: Burris FastFire C, el de las dos primeras fotos, y Holosun 507K ----
const VB = px([[401.5, 216, 0.02], [402, 152, 0.1], [468, 142, 0.3], [560, 112, 0.8], [608, 62, 0.8], [648, 0, 0.5], [676, -34, 0.25], [798, -35, 0.1], [812, -18, 0.08], [811, 216, 0.02]]), LB = [X(792), Y(48)], TRI = px([[735, 38, 0.05], [735, 132, 0.05], [590, 132, 0.05]]);
function burris(x, y, z) {
  const az = abs(z); let d = smax(VB(x, y), az - 1.17 + 0.03 * clamp(y - 2, 0, 2), 0.1); d = smax(d, (az * 0.72 + y * 0.69) - 2.9, 0.12); d = max(d, Y(215.5) - y); const v = rect(z, y, -0.89, 0.89, LB[1] - 0.72, LB[1] + 0.7, 0.32);
  d = smax(d, -max(v, X(640) - x), 0.03); d = smax(d, -max(az - 0.92, Y(136) - y + (x - X(560)) * 0.02, x - X(785)), 0.05); for (const s of [-1, 1]) d = smax(d, -max(hypot(x - TOR[0], z - s * TOR[1]) - 0.26, Y(170) - y), 0.015);
  if (x > X(790) && y > Y(140)) d = hunde(d, max(abs(y / 0.14 - Math.round(y / 0.14)) * 0.14 - 0.032, 0.98 - az), 0.05, 0.015); if (z < 0) d = smax(d, -max(TRI(x, y), 1.06 + z), 0.03); const a = x - X(436), b = y - Y(182), r = hypot(a, b); d = hunde(d, max(abs(r - 0.17) - 0.012, 1 - az), 0.02, 0.005); d = smax(d, -max(torx(a, b, 0.08), 1.08 - az), 0.008);
  d = smax(d, -max(hypot(x - X(760), z) - 0.13, Y(-24) - y), 0.01); return d;
}
const VH = px([[400, 216, 0.02], [405, 134, 0.1], [490, 133, 0.15], [582, 48, 0.4], [609, -14, 0.15], [611, -29, 0.04], [736, -29, 0.06], [743, -8, 0.05], [778, 134, 0.1], [779, 216, 0.02]]), LH = [X(742), Y(52)], BAT = px([[598, 122, 0.04], [606, 116, 0.04], [748, 116, 0.04], [760, 128, 0.05], [760, 184, 0.06], [596, 184, 0.06], [596, 140, 0.04]]), BOTH = [[640, 108], [714, 108]].map(([a, b]) => [X(a), Y(b)]);
function holosun(x, y, z) {
  const az = abs(z); let d = smax(VH(x, y), az - 1.15, 0.07); d = smax(d, (az * 0.7 + y * 0.714) - 3.0, 0.08); d = max(d, Y(215.5) - y); const v = rect(z, y, -0.9, 0.9, LH[1] - 0.68, LH[1] + 0.66, 0.22); d = smax(d, -max(v, X(596) - x), 0.03); d = smax(d, -max(az - 0.92, Y(128) - y, x - X(735)), 0.05);
  for (const s of [-1, 1]) d = smax(d, -max(hypot(x - TOR[0], z - s * TOR[1]) - 0.24, Y(150) - y), 0.015);
  if (z > 0) { const b = BAT(x, y), r = hypot(x - X(672), y - Y(122)), q = hypot(x - X(449), y - Y(171)); d = alza(d, max(b, 1 - z), 0.05, 0.02); d = hunde(d, max(rect(x, y, X(608), X(748), Y(178), Y(152), 0.05), 1 - z), 0.05, 0.015); d = smin(d, max(r - 0.25, abs(z - 1.17) - 0.09), 0.02); d = hunde(d, max(abs(r - 0.19) - 0.012, 1 - z), 0.02, 0.005); d = hunde(d, max(rect((x - X(672)) * 0.85 + (y - Y(122)) * 0.5, (y - Y(122)) * 0.85 - (x - X(672)) * 0.5, -0.13, 0.13, -0.025, 0.025, 0.01), 1 - z), 0.05, 0.006); d = hunde(d, max(abs(q - 0.31) - 0.014, 1 - z), 0.025, 0.006); d = hunde(d, max(rect(x - X(449), y - Y(171), -0.14, 0.14, -0.03, 0.03, 0.01), 1 - z), 0.05, 0.006); }
  else for (const [i, c] of BOTH.entries()) { const a = x - c[0], b = y - c[1], r = hypot(a, b); d = hunde(d, max(abs(r - 0.27) - 0.016, 1 + z), 0.035, 0.008); d = alza(d, max(r - 0.24, 1 + z), 0.025, 0.015); d = hunde(d, max(abs(b) - 0.022, abs(a) - 0.11, 1 + z), 0.03, 0.006); if (!i) d = hunde(d, max(abs(a) - 0.022, abs(b) - 0.11, 1 + z), 0.03, 0.006); }
  return d;
}

// ---- Linterna compacta TLR-7: cuerpo redondo con rebajes, cabeza torneada, mordaza al carril e interruptor de aletas detrás ----
const LY = Y(702), LX = [X(1262), X(1596), X(1668)], MOR = px([[1292, 541, 0.05], [1392, 541, 0.05], [1396, 598, 0.05], [1500, 600, 0.15], [1512, 640, 0.1], [1290, 640, 0.1]]);
function linterna(x, y, z) {
  const az = abs(z), q = y - LY, r = hypot(q, z); let d = smax(smax(r - 1.03, max(LX[0] - x, x - LX[1]), 0.05), az - 0.98, 0.12); if (x < LX[1] - 0.3) d = smax(d, (abs(q) * 0.5 + az * 0.866) - 1.06 + 0.1 * sub((LX[1] - 0.3 - x) / 1), 0.1);
  let c = cylX(x, q, z, LX[1] - 0.05, LX[2], 0, 0, 1.12, 0.06); c = hunde(c, abs(x - LX[1] - 0.12) - 0.022, 0.05, 0.012); c = hunde(c, max(abs(x - LX[1] - 0.4) - 0.09, abs(((atan2(q, z) * 14) / PI) % 1) - 0.5), 0.03, 0.02); d = min(d, c); d = smax(d, -max(r - 0.88 - (x - LX[2]) * 0.25, LX[2] - 0.42 - x), 0.02);
  d = smin(d, span(x, y, z, X(1290), X(1512), LY + 0.6, Y(578), -1.12, 1.12, 0.08), 0.06); d = smin(d, max(MOR(x, y), abs(az - 1.2) - 0.1), 0.04); { const a = x - X(1398), b = y - Y(618), p = hypot(a, b); d = min(d, max(p - 0.2, abs(z - 1.33) - 0.08)); d = smax(d, -max(torx(a, b, 0.09), 1.33 - z), 0.01); }
  let e = smax(span(x, y, z, X(1172), LX[0] + 0.05, LY - 0.8, LY + 0.86, -0.86, 0.86, 0.18), (LX[0] - x) * 0.35 + az - 0.95, 0.1); d = min(d, e); for (const s of [-1, 1]) d = min(d, smax(span(x, y, z, X(1128), X(1185), LY - 0.42, LY + 0.62, s > 0 ? 0.12 : -0.82, s > 0 ? 0.82 : -0.12, 0.08), -(x - X(1135)) - (y - LY) * 0.25, 0.05)); return hunde(d, max(abs(x - LX[0]) - 0.02, -9), 0.04, 0.012);
}

// ---- Rótulos grabados ----
const U = 'corr_sh', F = 'arm_sh', N = 'mando_sh', GR = 'grab_sh', lamina = (vb, svg, s) => { const [x0, y0, w, h] = vb, my = y0 + h / 2, a = PL(x0, my), b = PL(x0 + w, my), c = PL(x0 + w / 2, my), an = hypot(a[0] - b[0], a[1] - b[1]); return rot('', ...c, an, (an * h) / w, s, GR, { svg, vb, giro: atan2(a[1] - b[1], a[0] - b[0]) }); };
const NOMBRE = grabado([letrero('CZ', 474, 152, 30, 4.4, { sep: 0.3, ancho: 1.02, hueco: 0.9 }), letrero('SHADOW', 554, 152, 30, 6.6, { sep: 0.33, cursiva: 0.18, ancho: 1.14, hueco: 0.9 }), { l: [suave(DOS).map(([a, b]) => [a * 60, b * 40])], x: 824, y: 163, g: 6, hueco: 0.9 }, letrero('CARRY', 546, 174.5, 15.5, 2.6, { ancho: 1.1, sep: 0.34, hueco: 0.7 })]);
const PAIS = grabado([...emblema(167, 306, 24), { l: [[[0, 0], [0, 42]]], x: 203, y: 327, g: 2 }, letrero('MADE IN', 219, 300, 17.5, 4, { cursiva: 0.03, ancho: 1.16 }), letrero('CZECH REPUBLIC, CZ', 219, 334, 17.5, 4, { cursiva: 0.03, ancho: 1.05 })]), SELLO = grabado(emblema(109, 145, 24));
const derecho = (t, cx, cy, h, g, o = {}) => { const [, w] = texto(t, 100, o.sep ?? 0.36, 0, o.ancho ?? 1.1), vb = [-14, -112, w + 28, 132]; return rot('', X(cx), Y(cy), (h * vb[2]) / 100, (h * 132) / 100, 1, o.m ?? GR, { svg: grabado([letrero(t, 0, 0, 100, g, o)], 3), vb }); };
const letra = (t, w, h, o = {}) => ({ svg: `<text x="${w / 2}" y="${h * 0.76}" text-anchor="middle" font-family="${o.f ?? 'Arial, Helvetica, sans-serif'}" font-weight="${o.p ?? 700}" font-size="${h * (o.t ?? 0.86)}" ${o.f ? '' : `textLength="${w * 0.96}" lengthAdjust="spacingAndGlyphs"`} fill="#fff">${t}</text>`, vb: [0, 0, w, h] });

const uso = (m) => (/corr_sh|arm_sh|mando_sh|cacha_sh/.test(m) ? 0.35 : undefined), C = (id, sdf, b, cell, tris, mat, o = {}) => ({ id, sdf, b, cell, tris, mat, desgaste: uso(mat), ...o, ...(o.extra && { extra: o.extra.map((e) => (e.plano ? e : { desgaste: uso(e.mat), ...e })) }) });
const plano = (x, y, w, h, mat, r = 0.2, o = {}) => ({ mat, plano: { x, y, z: 0, w, h, r, ...o } });
export const PARTS = [
  C('armazon', armazon, [-1.25, 17.6, -11.3, -0.35, -1.5, 1.5], 0.0225, 270000, F, { decals: [lamina([138, 276, 410, 62], PAIS, -1), derecho('CZ-USA, HARTFORD CT', 1152, 366, 0.135, 11, { ancho: 1.0 })] }),
  C('cachas', cachas, [-0.75, 5.0, -11.3, -2.8, -1.62, 1.62], 0.0185, 250000, 'cacha_sh', { extra: [{ sdf: tornillos, b: [TC[0] - 0.4, TC[0] + 0.4, TC[1] - 0.4, TC[1] + 0.4, -1.45, 1.45], cell: 0.014, tris: 9000, mat: 'tornillo_sh' }] }),
  C('corredera', corredera, [0.6, 17.72, -2.6, 1.25, -1.4, 1.4], 0.0178, 270000, U, { extra: [{ sdf: cierre, b: [1.3, 1.85, -0.4, 0.86, -0.48, 0.48], cell: 0.018, tris: 4000, mat: N }, { sdf: aguja, b: [1.35, 1.75, -0.18, 0.14, -0.16, 0.16], cell: 0.013, tris: 1500, mat: 'acero_claro' }, { sdf: tornilloC, b: [TIR[0] - 0.2, TIR[0] + 0.2, TIR[1] - 0.2, TIR[1] + 0.2, -1.25, 1.25], cell: 0.013, tris: 4000, mat: 'tornillo_sh' }], decals: [lamina([465, 105, 440, 84], NOMBRE, -1), lamina([82, 118, 54, 54], SELLO, -1), derecho('9x19', 1702, 256, 0.3, 11, { sep: 0.2 })] }),
  C('extractor', extractor, [4.65, 7.5, -0.3, 0.3, 1.0, 1.36], 0.0145, 7000, N), C('canon', canon, [7.5, 17.95, -1.35, 1.1, -1.1, 1.1], 0.02, 60000, 'canon_sh', { decals: [derecho('9x19', 1052, 268, 0.26, 11, { sep: 0.2 })] }),
  C('muelle', muelle, [9.4, 17.65, -2.15, -1.1, -0.5, 0.5], 0.021, 18000, 'canon_sh'), C('nucleo', nucleo, [7.3, 9, -2.7, -1.4, -0.9, 0.9], 0.035, 2500, 'acero_claro'),
  C('gatillo', gatillo, [7.7, 9.85, -5.5, -2.85, -0.45, 0.45], 0.0155, 18000, 'pulido_sh'),
  C('selector', ejeD, [EJE[0] - 0.25, EJE[0] + 0.25, EJE[1] - 0.25, EJE[1] + 0.25, -1.5, 1.5], 0.022, 2500, N, { extra: [1, -1].map((s) => ({ nodo: s > 0 ? 'giro_der' : 'giro_izq', pivote: [...EJE, 0], sdf: pala(s), b: [-1.55, 0.95, -0.95, 0.85, s > 0 ? 1.38 : -1.98, s > 0 ? 1.98 : -1.38], cell: 0.0165, tris: 17000, mat: N })) }),
  C('reten', reten, [PL(1296, 300)[0], X(882), -2.1, -0.6, -1.98, 1.45], 0.0195, 26000, N), C('boton', boton, [4.2, 6.1, -5.8, -4.5, -1.75, 1.27], 0.0165, 18000, N),
  C('pasadores', pasadores, [0.8, 8.0, -2.55, -1.8, -1.22, 1.22], 0.0155, 12000, 'tornillo_sh'),
  C('martillo', ejeM, [MP[0] - 0.2, MP[0] + 0.2, MP[1] - 0.2, MP[1] + 0.2, -1, 1], 0.022, 1500, N, { extra: [{ nodo: 'martillo_eje', pivote: [...MP, 0], sdf: martillo, b: [-1.2, 0.75, -0.6, 2.95, -0.42, 0.42], cell: 0.0155, tris: 20000, mat: 'martillo_sh' }] }),
  C('mira_trasera', miraTra, [1.55, 3.3, 0.95, 1.98, -1.05, 1.05], 0.0135, 26000, N, { extra: [{ sdf: puntosT, b: [X(286), X(300), PT - 0.12, PT + 0.12, -0.55, 0.55], cell: 0.006, tris: 3500, mat: 'lumi_sh' }] }), C('mira_delantera', miraDel, [15.95, 17.25, 0.9, 1.85, -0.75, 0.75], 0.0125, 16000, N, { extra: [{ sdf: puntoD, b: [X(1668), X(1684), PD - 0.12, PD + 0.12, -0.12, 0.12], cell: 0.0055, tris: 2000, mat: 'lumi_sh' }] }),
  C('placa_optica', tapaV, [2.75, 7.1, 0.6, 1.25, -1.36, 1.36], 0.0155, 40000, U, { extra: [{ sdf: tornV, b: [TOR[0] - 0.35, TOR[0] + 0.35, 0.95, 1.2, -1, 1], cell: 0.0125, tris: 8000, mat: 'tornillo_sh' }] }),
  C('visor', burris, [2.75, 7.2, 0.6, 3.35, -1.25, 1.25], 0.0205, 70000, 'visor_sh', { alcance: 3.4, extra: [plano(LB[0], LB[1], 1.8, 1.44, 'lente_sh', 0.4, { cara: 1 }), plano(LB[0] + 0.03, LB[1], 1.8, 1.44, 'lente_sh', 0.4, { cara: 1, delante: true }), plano(LB[0] - 0.03, LB[1], 0.05, 0.05, 'reticula', 1)], decals: [rot('', X(706), Y(8), 1.0, 0.34, 1, 'grabado_fino', letra('Burris', 100, 34, { f: 'Brush Script MT, Segoe Script, cursive', t: 1.0, p: 400 })), rot('', X(706), Y(40), 1.15, 0.17, 1, 'grabado_fino', letra('FASTFIRE C', 230, 34))] }),
  C('visor_h', holosun, [2.7, 6.9, 0.6, 3.3, -1.32, 1.32], 0.02, 70000, 'visor_sh', { alcance: 3.4, extra: [plano(LH[0], LH[1], 1.82, 1.36, 'lente_sh', 0.3, { cara: 1 }), plano(LH[0] + 0.03, LH[1], 1.82, 1.36, 'lente_sh', 0.3, { cara: 1, delante: true }), plano(LH[0] - 0.03, LH[1], 0.05, 0.05, 'reticula', 1)], decals: [1, -1].map((s) => rot('', X(674), Y(38), 1.3, 0.24, s, 'pintura', letra('HOLOSUN', 260, 48, { p: 800 }))) }),
  C('linterna', linterna, [10.3, 16.1, -5.65, -2.65, -1.45, 1.45], 0.026, 56000, 'luz_sh', { alcance: 3, extra: [plano(LX[2] - 0.2, LY, 1.7, 1.7, 'lente', 1, { delante: true }), plano(LX[2] - 0.34, LY, 1.1, 1.1, 'led', 1, { delante: true })], decals: [rot('', X(1470), Y(690), 2.1, 0.32, 1, 'pintura', letra('STREAMLIGHT', 420, 64, { p: 900 })), rot('', X(1470), Y(690), 1.2, 0.34, -1, 'pintura', letra('TLR-7', 240, 68, { p: 900 }))] }),
];
export const MODELOS = modelosDe(CARGADORES);
export const ESCALA = 1;
