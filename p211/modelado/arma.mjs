// Aspecto exterior de la SIG Sauer P211-GTO. Volúmenes visuales: el interior es macizo y simplificado, sin mecanismo.
import { abs, max, min, hypot, atan2, sin, cos, PI, span, cylX, extrude, smin, smax, clamp, pz, discoZ, capsula, rect, hunde as rebaje, alza, resorteX, rot } from '../../tools/util.mjs';
import { modelosDe } from '../../tools/cargador-curvo.mjs';
import { exterior } from '../../src/data/curvo.js';
import { PARTS as DE_STACCATO } from '../../staccato/modelado/arma.mjs';
import { CARGADORES, INCL, ORIGEN } from '../datos/arma.js';
/** Rebajes con el canto algo redondeado: más fino que la malla, el borde sale dentado. */
const hunde = (d, p, h, k = 0.025) => rebaje(d, p, h, max(k, 0.035));
// Contornos en puntos de la foto de perfil derecha (1280 × 720), con el eje del cañón en y = 0. El visor sale de la izquierda.
const K = 0.0263, X = (p) => (p - 314) * K, Y = (q) => (112 - q) * K, px = (l, r = 0.05) => pz(l.map(([a, b, q = r]) => [X(a), Y(b), q]), r);
const KI = 0.02852, XI = (p) => 18.9 - (p - 255) * KI, YI = (q) => (158 - q) * KI, pi = (l, r = 0.05) => pz(l.map(([a, b, q = r]) => [XI(a), YI(b), q]), r);
const CI = cos(INCL), SI = sin(INCL), Z9 = exterior('9mm') + 0.06, enMag = (x, y) => { const a = x - ORIGEN[0], b = y - ORIGEN[1]; return [a * CI - b * SI, -a * SI - b * CI]; };
const hueco = (x, y, z) => { const [u, s] = enMag(x, y), h = s < 1.7 ? Z9 - (1.7 - s) * 0.42 : Z9; return max(rect(u, z, -1.93, 1.93, -h, h, 0.2), 0.35 - s); };
const torx = (a, b, r) => hypot(a, b) - r - r * 0.16 * cos(6 * atan2(b, a));

// ---- Corredera: el bisel de los costados baja hacia la boca y casi desaparece en la zona estriada de atrás ----
const TOPE = 1.183, W = 1.17, FIN = X(957), NC = -1.5;
const BORDE = [[312, 72], [345, 73], [530, 87], [560, 90], [602, 119], [690, 122], [957, 131], [1040, 136]].map(([p, q]) => [X(p), Y(q)]);
const interp = (x) => { if (x <= BORDE[0][0]) return BORDE[0][1]; for (let i = 1; i < BORDE.length; i++) if (x <= BORDE[i][0]) { const [a, b] = BORDE[i - 1], [c, d] = BORDE[i]; return b + ((d - b) * (x - a)) / (c - a); } return BORDE.at(-1)[1]; };
const bisel = (x, y, z) => { const yb = interp(x), t = 0.98 - 0.34 * clamp((x - X(560)) / 1.4, 0, 1), a = TOPE - yb, b = W + 0.012 - t; return ((abs(z) - t) * a + (y - TOPE) * b) / hypot(a, b); };
const piel = (x, y, z) => max(abs(z) - W, bisel(x, y, z));
const PS = px([[312, 163, 0.03], [332, 67, 0.1], [957, 67, 0.01], [957, 163, 0.01]]);
const PUERTA = px([[572, 40], [690, 40], [690, 126, 0.3], [572, 126, 0.3]]), ASIENTO = px([[300, 30], [572.5, 30], [572.5, 84.5, 0.12], [300, 84.5]], 0.02), EXT = px([[436, 101, 0.19], [573, 101, 0.02], [573, 116, 0.02], [436, 116, 0.19]]);
/** Lengua redonda que baja dentro del armazón, en la corredera y en el compensador. */
const lengua = (y, z, r) => min(rect(z, y, -r, r, -1.65, -1.1, 0.02), hypot(z, y + 1.65) - r);
const PASO = 0.585, X0 = X(341), DEL = [757, 783, 808.5, 834, 860].map(X);
function corredera(x, y, z) {
  const az = abs(z), p = piel(x, y, z); let d = smax(PS(x, y), p, 0.025);
  // Estrías de atrás: escamas inclinadas, con una pared viva y el fondo en rampa
  const u = x - X0 - (y + 1.34) * 0.155, n = Math.floor(u / PASO); if (n >= 0 && n < 9) { const t = u / PASO - n; d = smax(d, -max((abs(t - 0.36) - 0.33) * PASO, -(p + 0.035 + 0.1 * clamp(t / 0.7, 0, 1))), 0.022); }
  // Cinco cortes inclinados delante: atraviesan el bisel y muerden el canto superior
  for (const c of DEL) { const v = x - c - (y - Y(135)) * 0.32; if (abs(v) < 0.5) d = smax(d, -max(abs(v) - 0.235, Y(138) - y + v * 0.5, -(p + 0.05 + 0.13 * clamp((v + 0.235) / 0.47, 0, 1))), 0.04); }
  d = smax(d, -max(PUERTA(x, y), -0.55 - z), 0.02); d = smax(d, -max(ASIENTO(x, y), -9), 0.006); d = smax(d, -max(EXT(x, y) - 0.012, 0.95 - z), 0.008);
  d = smax(d, -max(hypot(x - XI(871), y) - 0.1, 0.9 + z), 0.01); d = smax(d, -max(rect(x, y, XI(590), XI(568), -1.6, Y(155.5), 0.05), 1.02 + z), 0.015);
  d = smax(d, -span(x, y, z, 1.45, 20, -1.6, -0.45, -0.92, 0.92, 0.1), 0.02); d = smax(d, -cylX(x, y, z, 6.9, 20, 0, 0, 0.71, 0.02), 0.02);
  let l = max(lengua(y, z, 0.78), x - FIN, X(905) - x, hypot(y, z) < 0.71 ? 0.71 - hypot(y, z) : -9); d = min(d, smax(l, -max(hypot(y - NC, z) - 0.5, -9), 0.02));
  return smax(d, -span(x, y, z, -1, 1.35, -1.5, 0.66, -0.33, 0.33, 0.12), 0.02);
}
const extractor = (x, y, z) => { let d = extrude(EXT(x, y), z - 1.06, 0.12, 0.03); d = hunde(d, max(abs(x - X(556)) - 0.03, 1 - z), 0.04, 0.01); return hunde(d, max(hypot(x - X(447), y - Y(108.5)) - 0.07, 1 - z), 0.05, 0.01); };

// ---- Cañón y compensador Mach3D: dos bocas laterales, dos arriba y la lengua redonda ----
const PC1 = px([[957.6, 67, 0.01], [1022, 67, 0.08], [1033, 84, 0.12], [1033, 163, 0.02], [957.6, 163, 0.01]]), LADO = px([[996, 84, 0.07], [1016, 80, 0.07], [1021, 117, 0.09], [1006, 123, 0.09]]), BOCA = X(1033), TC = [X(990), Y(145)];
function compensador(x, y, z) {
  const r = hypot(y, z), az = abs(z), p = piel(x, y, z); let d = smax(PC1(x, y), p, 0.02); d = smin(d, max(lengua(y, z, 0.8), X(957.6) - x, x - BOCA), 0.01);
  d = smax(d, (x - BOCA + max(p, -0.5 - y > 0 ? -9 : -9) + 0.13) * 0.707, 0.012);                                 // canto vivo del frente
  d = smax(d, -max(r - 0.7, X(990) - x, x - X(1025)), 0.04);                                                       // cámara de gases
  d = smax(d, -max(LADO(x, y), 0.35 - az), 0.03); d = hunde(d, max(LADO(x, y) - 0.05, 0.6 - az), 0.04, 0.03);       // boca de cada costado
  d = smax(d, -max(rect(x, az, X(988), X(1016) - az * 0.35, 0.13, 0.56, 0.08), 0.4 - y), 0.03);                      // bocas de arriba, a los lados del nervio
  for (let i = 0; i < 3; i++) { const e = X(1000 + i * 8) + y * 0.12; if (r > 0.5 && r < 0.9) d = min(d, max(abs(x - e) - 0.018, abs(r - 0.7) - 0.06, X(992) - x)); } // láminas del interior impreso
  d = smax(d, -max(r - 0.5, X(1010) - x), 0.012); d = smax(d, -max(r - 0.45 - (x - BOCA + 0.12) * 0.8, BOCA - 0.2 - x), 0.012); d = smax(d, -max(r - 0.45, -9), 0.01);
  d = smax(d, -max(hypot(x - TC[0], y - TC[1]) - 0.19, 1.0 - z), 0.012); return smax(d, -max(hypot(x - XI(293), y - YI(188)) - 0.065, 0.8 + z), 0.01);
}
const tornilloC = (x, y, z) => { const a = x - TC[0], b = y - TC[1]; return smax(max(hypot(a, b) - 0.17, abs(z - 1.02) - 0.1), -max(torx(a, b, 0.08), 1.04 - z), 0.008); };
function canon(x, y, z) {
  const r = hypot(y, z); let d = smax(span(x, y, z, X(573.5), X(688), -0.6, 1.05, -0.93, 0.93, 0.26), hypot(y + 0.15, z) - 1.2, 0.06); d = smin(d, cylX(x, y, z, X(684), X(958), 0, 0, 0.68, 0.03), 0.06);
  if (x < X(692)) d = smax(d, piel(x, y, z) + 0.035, 0.03); d = hunde(d, max(abs(x - X(680)) - 0.025, 0.2 - y), 0.04, 0.01); for (const q of [11, 11.7, 12.4]) d = hunde(d, abs(x - q) - 0.16, 0.05, 0.02); d = min(d, span(x, y, z, 7.2, 9.7, -1.0, -0.3, -0.42, 0.42, 0.06));
  return smax(d, -max(r - 0.45, 13.5 - x), 0.012);
}
const muelle = (x, y, z) => { const q = y - NC; let d = min(cylX(x, q, z, 10.2, 16.8, 0, 0, 0.2, 0.03), resorteX(x, q, z, 10.5, 15.6, 0.36, 0.055, 0.3), cylX(x, q, z, 15.5, 16.85, 0, 0, 0.46, 0.05), cylX(x, q, z, 10.15, 10.5, 0, 0, 0.46, 0.04)); return smax(d, -max(hypot(q, z) - 0.26, 16.6 - x), 0.02); };
const nucleo = (x, y, z) => { let d = span(x, y, z, 7.2, 8.9, -2.3, -1.4, -0.8, 0.8, 0.12); for (let i = 0; i < 2; i++) d = hunde(d, max(abs(y + 1.65 + i * 0.4) - 0.08, 0.5 - abs(z)), 0.08); return d; };

// ---- Armazón de acero con el guardapolvo hasta la boca ----
const FR = px([[330, 163.5, 0.02], [1033, 163.5, 0.02], [1033, 221.5, 0.05], [735, 221.5, 0.05], [718, 223, 0.05], [541, 223, 0.1], [521, 205, 0.2], [505, 179, 0.1], [330, 179, 0.03]]);
const LANZA = px([[748, 199, 0.02], [768, 192.5, 0.1], [1050, 192.5], [1050, 204], [768, 204, 0.1]], 0.02), FILO = px([[770, 209.5, 0.02], [1050, 209.5], [1050, 212], [770, 212, 0.02]], 0.02);
function armazon(x, y, z) {
  const az = abs(z); let d = extrude(FR(x, y), z, W, 0.04); d = smax(d, az * 0.707 - y * 0.707 - 2.64, 0.04); d = smax(d, (x - BOCA + az - W + 0.1) * 0.707, 0.012);
  d = hunde(d, max(LANZA(x, y), 0.8 - az), 0.17, 0.05); d = hunde(d, max(FILO(x, y), 0.6 - az), 0.06, 0.02);
  for (const [a, b] of [[847, 862], [882, 897], [911, 925]]) d = smax(d, -max(abs(x - X((a + b) / 2)) - ((b - a) / 2) * K, y - Y(213)), 0.02);
  d = smax(d, -max(lengua(y, z, 0.835), rect(z, y, -0.835, 0.835, -1.7, 9, 0.01) > 0 && y > -1.65 ? 9 : -9, 11.2 - x), 0.012); d = smax(d, -max(abs(z) - 0.835, -1.66 - y, 11.2 - x), 0.012);
  d = smax(d, -max(hypot(y - NC, z) - 0.5, 9 - x), 0.02); d = smax(d, -hueco(x, y, z), 0.02); d = smax(d, -span(x, y, z, 1.45, 11.4, -2.35, 0, -0.9, 0.9, 0.1), 0.03); return smax(d, -span(x, y, z, -1, 1.9, -2.6, 0, -0.34, 0.34, 0.05), 0.02);
}
const CT = px([[212, 180, 0.05], [219, 179, 0.05], [238, 197, 0.6], [262, 203, 0.5], [285, 196, 0.5], [300, 182, 0.4], [320, 165.5, 0.05], [374, 165.5, 0.03], [376, 195, 0.1], [368, 221, 0.3], [350, 228, 0.3], [335, 238, 0.2], [332, 266, 0.4], [318, 316, 0.4], [299, 350.5, 0.04], [271, 348.5, 0.08], [284, 322, 0.5], [302, 292, 0.6], [306, 262, 0.6], [296, 235, 0.6], [272, 221, 0.5], [244, 214, 0.5], [222, 199, 0.4]]);
function cola(x, y, z) { const p = 314 + x / K, w = 1.13 - 0.42 * clamp((300 - p) / 85, 0, 1); let d = smax(CT(x, y), abs(z) - w, 0.16); d = hunde(d, max(capsula(x, y, X(306), Y(246), X(352), Y(214), 0.03), 0.8 - abs(z)), 0.04, 0.02); return smax(d, -max(abs(z) - 0.36, Y(206) - y, x - X(366)), 0.05); }

// ---- Módulo de aleación con el guardamonte, y las cachas de G10 ----
const GP = px([[330, 180, 0.03], [505, 180, 0.05], [541, 223.5, 0.1], [556, 223.5, 0.05], [547, 245, 0.4], [539, 272, 0.4], [542, 300, 0.4], [554, 326, 0.2], [530, 326, 0.3], [510, 331, 0.5], [496, 346, 0.5], [488, 367, 0.3], [488, 390, 0.1], [481, 425, 0.6], [465, 490, 0.15], [448, 498, 0.4], [440, 520, 0.6], [444, 537, 0.4], [463, 552, 0.06], [232, 552, 0.04], [234, 545, 0.1], [296, 352, 0.04], [303, 340, 0.05], [333, 262, 0.4], [336, 236, 0.2], [346, 226, 0.1], [330, 205, 0.1]]);
const GD = px([[545, 223.5, 0.05], [737, 223.5, 0.05], [721, 240, 0.35], [718, 317, 0.4], [706, 334, 0.4], [600, 336, 0.3], [570, 329, 0.3], [545, 326, 0.2]]), HG = px([[552, 226, 0.1], [701, 226, 0.15], [706, 238, 0.2], [705, 308, 0.35], [694, 322, 0.4], [600, 323.5, 0.2], [574, 317, 0.3], [552, 306, 0.3], [546, 270, 0.4]]);
const recta = (a, b, e, f, s) => { const x0 = X(a), y0 = Y(b), ex = X(e) - x0, ey = Y(f) - y0, l = hypot(ex, ey); return (x, y) => s * ((x - x0) * ey - (y - y0) * ex) / l; };
const FL = recta(488, 390, 465, 490, -1), DL = recta(296, 352, 234, 545, 1), BOT = [X(491), Y(306)], TOR = [[X(440), Y(214)], [X(365), Y(489)]];
const diente = (v, p) => abs(v / p - Math.floor(v / p) - 0.5) * 2; // de 0 a 1, en picos
function modulo(x, y, z) {
  const az = abs(z), [, s] = enMag(x, y), w = 1.34 - 0.42 * clamp((x - 5.0) / 1.1, 0, 1); let d = smax(GP(x, y), az - w, 0.36); d = smin(d, extrude(GD(x, y), z, 0.56, 0.1), 0.12); d = smax(d, -HG(x, y), 0.04);
  d = hunde(d, max(capsula(x, y, X(470), Y(318), BOT[0], BOT[1], 0.66), 0.55 - az), 0.1, 0.1);
  if (y < Y(389) && y > Y(491)) { const f = FL(x, y); if (f > -0.3 && az < 1.0) d += 0.055 * min(1, (1.0 - az) * 8) * diente(s, 0.165); } // peine de la cara delantera
  if (y < Y(358) && y > Y(546)) { const f = DL(x, y); if (f > -0.3 && az < 0.95) d += 0.05 * min(1, (0.95 - az) * 8) * max(diente(s, 0.165), diente(z, 0.165) * 0.8); } // cuadrícula del dorso
  d = smax(d, -hueco(x, y, z), 0.02); return smax(d, -max(hypot(x - BOT[0], y - BOT[1]) - 0.5, az < 0.95 ? 9 : -9), 0.02);
}
const PG = px([[367, 181, 0.05], [499, 181, 0.1], [497, 200, 0.2], [506, 250, 0.1], [503, 276, 0.1], [471, 290, 0.15], [468, 312, 0.2], [485, 326, 0.2], [487, 362, 0.3], [479, 408, 0.5], [461, 472, 0.4], [444, 496, 0.4], [436, 520, 0.4], [438, 549.5, 0.05], [246, 549.5, 0.05], [262, 500, 0.1], [300, 398, 0.1], [326, 318, 0.1], [337, 285, 0.1], [350, 248, 0.15], [372, 229, 0.2], [375, 205, 0.1]]);
const LISO = px([[419, 275, 0.08], [476, 277, 0.05], [470, 316, 0.1], [410, 318, 0.08]]), LINEA = (x, y) => { const p = 314 + x / K, q = 112 - y / K; return ((p < 408 ? 252 : p < 425 ? 252 + (p - 408) * 1.3 : 274 - max(0, p - 478) * 0.9) - q) * K; }; // + por encima del escalón
// Relieve «GTO»: una cápsula a lo largo del dorso, con las letras tumbadas
const GC = [X(318), Y(473)], GI = 0.236, GL = 1.22, GR = 0.4;
const letras = (a, b) => { const q = a - b * 0.22, G = q + 0.86, O = q - 0.86; let d = max(abs(rect(G, b, -0.31, 0.31, -0.19, 0.19, 0.16)) - 0.058, -rect(G, b, 0.12, 0.6, 0.0, 0.12, 0.01)); d = min(d, rect(G, b, 0.02, 0.33, -0.07, 0.015, 0.01)); d = min(d, rect(q, b, -0.34, 0.36, 0.13, 0.225, 0.02), rect(q, b, -0.05, 0.05, -0.225, 0.2, 0.02)); return min(d, abs(rect(O, b, -0.31, 0.31, -0.19, 0.19, 0.16)) - 0.058); };
function cachas(x, y, z) {
  const az = abs(z), P = PG(x, y), w = 1.55 + 0.05 * max(0, 1 - ((y + 7.5) / 4) ** 2); let d = smax(smax(P, az - w, 0.12), 1.25 - az, 0.02); const g = x - GC[0], h = y - GC[1], a = (h * cos(GI) + g * sin(GI)) * (z > 0 ? 1 : -1), b = -(g * cos(GI) - h * sin(GI)), cap = hypot(max(abs(a) - GL + GR, 0), b) - GR;
  const t = min(hypot(x - TOR[0][0], y - TOR[0][1]), hypot(x - TOR[1][0], y - TOR[1][1])) - 0.52, l = LINEA(x, y), li = LISO(x, y);
  if (az > 1.3 && P < -0.04 && t > 0) { const k = min(1, (-P - 0.04) * 9);
    if (cap < 0.03) d += 0.085 * (cap > -0.05 ? 0.2 : clamp(letras(a, b) / 0.03 + 0.5, 0, 1));
    else if (li < 0) d += 0.06; else if (l > 0) d += 0.05 * k * max(diente(x + y, 0.15), diente(x - y, 0.15));                    // picado fino arriba
    else { const [u, s0] = enMag(x, y), s = s0 + 0.012 * cos((4 * PI * u) / 0.36), f = Math.floor(s / 0.185), v = s / 0.185 - f, e = u / 0.36 + (f & 1) * 0.5, i = e - Math.floor(e); d += k * (0.095 * max(clamp((0.16 - v) * 7, 0, 1), clamp((abs(i - 0.5) - 0.4) * 9, 0, 1)) + 0.05 * i * (1 - 0.3 * v)); } // escamas al tresbolillo
  }
  if (az > 1.3) d = smax(d, -max(abs(l) - 0.025, 1.47 - az, P + 0.02), 0.012);
  return smax(d, -max(t + 0.02, 1.4 - az), 0.02);
}
const tornillos = (x, y, z) => { const w = abs(z); let d = 9; for (const [a, b] of TOR) { const r = hypot(x - a, y - b); d = min(d, smax(smax(max(r - 0.47, 1.2 - w), (r * 0.35 + w - 1.6) * 0.94, 0.02), -max(torx(x - a, y - b, 0.17), 1.36 - w), 0.01)); } return d; };

// ---- Embudo macizo: de la medida de la empuñadura a un óvalo ancho, con el borde biselado ----
const BR = px([[233, 551.6, 0.02], [463, 551.6, 0.02], [487, 565, 0.07], [487, 588, 0.05], [478, 597.5, 0.04], [230, 597.5, 0.04], [221, 588, 0.05], [221, 565, 0.07]]);
function brocal(x, y, z) {
  const [u, s] = enMag(x, y), t = clamp((Y(551.6) - y) / 0.36, 0, 1), b = clamp((Y(587) - y) / 0.28, 0, 1), w = 1.57 + 0.48 * t - 0.2 * b, c = X(354); let d = smax(BR(x, y), rect(x, z, c - 3.5 + 0.22 * b, c + 3.5 - 0.22 * b, -w, w, w * 0.92), 0.03);
  d = smax(d, -rect(u, z, -1.95, 1.97, -Z9 - 0.03, Z9 + 0.03, 0.22), 0.03); const g = 0.62 * clamp((s - 11.35) / 1.1, 0, 1); return smax(d, -rect(u, z, -1.96 - g * 0.55, 1.98 + g * 0.8, -Z9 - g, Z9 + g, 0.25 + g), 0.05);
}

// ---- Mandos ----
const TR = px([[582.5, 225, 0.03], [583.5, 318, 0.04], [566, 320, 0.15], [551, 305, 0.3], [544, 286, 0.4], [542, 268, 0.4], [548, 245, 0.4], [555, 226, 0.08]]), VT = [[[558, 240], [574.5, 234], [574.5, 254], [552, 270]], [[574.5, 263], [558, 283], [560, 301], [574.5, 305]]].map((l) => px(l, 0.07));
const gatillo = (x, y, z) => { let d = extrude(TR(x, y), z, 0.34, 0.05); for (const v of VT) d = smax(d, -v(x, y), 0.02); return hunde(d, max(abs(abs(z) - 0.11) - 0.03, X(580) - x), 0.03, 0.01); };
const EJE = [X(362), Y(205)], pe = (l, r) => pz(l.map(([a, b, q = r]) => [X(a) - EJE[0], Y(b) - EJE[1], q]), r), PALA = pe([[334, 182, 0.06], [350, 175, 0.2], [402, 162, 0.2], [424, 161.5, 0.06], [428, 168, 0.05], [402, 176.5, 0.3], [352, 190, 0.2], [335, 191.5, 0.06]], 0.06), PLACA = pe([[344, 186, 0.1], [386, 176, 0.05], [387, 200, 0.2], [376, 222, 0.3], [360, 229, 0.3], [346, 212, 0.3]], 0.1);
const ejeSeguro = (x, y, z) => discoZ(x, y, z, ...EJE, 0.14, -1.5, 1.5, 0.02);
const palanca = (s) => (x, y, z) => { const w = z * s; let d = extrude(PLACA(x, y), w - 1.44, 0.1, 0.03); d = smin(d, extrude(PALA(x, y), w - 1.64, 0.25, 0.05), 0.05); for (let i = 0; i < 3; i++) d = hunde(d, max(abs(w - 1.5 - i * 0.13) - 0.028, 0.6 - y, -x), 0.035, 0.012); return min(d, extrude(hypot(x, y) - 0.17, w - 1.55, 0.04, 0.02)); };
const PR = [X(620), Y(183)], RT = px([[543, 171, 0.1], [625, 167.5, 0.35], [637, 183, 0.42], [627, 198, 0.4], [562, 189, 0.3], [502, 190, 0.1], [492.5, 183, 0.05], [492.5, 171, 0.05]]), DEDO = px([[492.5, 170.5, 0.04], [562, 168, 0.1], [573, 177, 0.1], [546, 183, 0.2], [502, 189.5, 0.06], [493, 183, 0.04]]);
const reten = (x, y, z) => { const w = abs(z); let d = extrude(RT(x, y), w - 1.26, 0.12, 0.04); d = smin(d, extrude(DEDO(x, y), w - 1.48, 0.28, 0.05), 0.05); d = hunde(d, max(capsula(x, y, X(506), Y(179.5), X(552), Y(174.5), 0.05), 1.5 - w), 0.05, 0.02); const r = hypot(x - PR[0], y - PR[1]); d = hunde(d, max(abs(r - 0.2) - 0.02, 1.2 - w), 0.02, 0.01); return hunde(d, max(r - 0.07, 1.2 - w), 0.06, 0.01); };
const boton = (x, y, z) => { const a = x - BOT[0], b = y - BOT[1], h = hypot(a, b); let d = extrude(h - 0.48, z + 1.18, 0.26, 0.05); if (z < -1.3 && h < 0.42) d += 0.05 * max(diente(a + b, 0.17), diente(a - b, 0.17)); let e = extrude(h - 0.48, z - 1.1, 0.24, 0.04); e = hunde(e, max(abs(a * 0.5 - b * 0.866) - 0.045, h - 0.4, 1.1 - z), 0.08, 0.01); return min(d, e, max(h - 0.3, 1.16 - abs(z), abs(z) - 1.35)); };
const MP = [X(326), Y(177)], pm = (l, r) => pz(l.map(([a, b, q = r]) => [X(a) - MP[0], Y(b) - MP[1], q]), r), MA = pm([[282, 97, 0.08], [288, 88.5, 0.1], [319, 91, 0.12], [326, 122, 0.3], [337, 178, 0.25], [317, 180, 0.2], [309, 142, 0.3], [298, 118, 0.3]], 0.1), MH = pm([[291, 98.5], [312, 99], [316, 128], [306, 118]], 0.07);
const martillo = (x, y, z) => { let d = extrude(MA(x, y), z, 0.29, 0.04); d = smax(d, -MH(x, y), 0.03); const s = (x * 0.35 + y * 0.94) / 0.1; return y > 1.75 ? hunde(d, max(abs(s - Math.round(s)) * 0.1 - 0.02, MH(x, y) > 0.1 ? -9 : 9, x + 0.55), 0.03, 0.01) : d; }, ejeMartillo = (x, y, z) => discoZ(x, y, z, ...MP, 0.13, -1.05, 1.05, 0.03);

// ---- Miras y tapa del hueco del visor ----
const MT = px([[329.5, 84], [329.5, 70, 0.05], [344, 38, 0.08], [348, 33, 0.05], [363, 33, 0.05], [366, 42, 0.1], [370, 66, 0.05], [370, 84]], 0.02);
const miraTra = (x, y, z) => { const az = abs(z); let d = smax(extrude(MT(x, y), z, 1.0, 0.02), az * 0.94 + y * 0.34 - 1.33, 0.03); d = smax(d, -max(az - 0.17, 1.5 - y), 0.008); if (y > 1.2) d = hunde(d, max(abs(y - 0.1 * Math.round(y / 0.1)) - 0.024, x - X(352)), 0.025, 0.006); return d; };
const TP = px([[371, 84], [371, 66.8, 0.02], [572, 67.5, 0.02], [572, 84, 0.1]], 0.02), tapaV = (x, y, z) => { let d = smax(TP(x, y), piel(x, y, z), 0.018); for (const s of [-1, 1]) { const a = x - X(430), b = z - s * 0.52, r = hypot(a, b); d = smax(d, -max(r - 0.32, 0.92 - y), 0.012); d = min(d, smax(max(r - 0.29, abs(y - 0.98) - 0.12), -max(torx(a, b, 0.13), 1.0 - y), 0.01)); } return d; };
const P1 = px([[905, 73], [909, 62, 0.04], [904, 51, 0.03], [904, 43, 0.02], [912, 46, 0.03], [944, 47, 0.03], [951, 44, 0.02], [953, 50, 0.03], [947, 62, 0.04], [952, 73]], 0.02), P2 = px([[900, 69, 0.02], [953, 69, 0.02], [953, 76], [900, 76]], 0.02), YF = Y(49);
const miraDel = (x, y, z) => { let d = extrude(P1(x, y), z, 0.17, 0.02); d = min(d, max(P2(x, y), abs(z) - 0.5)); d = smax(d, -max(rect(x, y, X(914), X(943), Y(52), 3, 0.03), abs(z) - 0.1), 0.01); return smax(d, -max(hypot(y - YF, z) - 0.085, -9), 0.008); }, fibra = (x, y, z) => cylX(x, y - YF, z, X(904.5), X(951), 0, 0, 0.08, 0.01);

// ---- Visor cerrado ROMEO-X Pro, sobre la foto del lado izquierdo ----
const OP = pi([[706, 131.8, 0.02], [707, 104, 0.15], [720, 62, 0.4], [721, 38, 0.08], [834, 38, 0.08], [838, 60, 0.3], [856, 99, 0.3], [866, 99, 0.1], [869, 89, 0.06], [882, 90, 0.1], [903, 126, 0.05], [903, 131.8, 0.02]]), VY = 2.36, XV = XI(726), XT = XI(835), BO = [XI(757), XI(797)], YB = YI(107), PER = [4.15, 2.0];
function visor(x, y, z) {
  const az = abs(z), w = y < 1.02 ? 1.17 : 1.3 - 0.16 * clamp((2.0 - x) / 0.5, 0, 1); let d = smax(extrude(OP(x, y), z, w, 0.05), az * 0.8 + y * 0.6 - 2.86, 0.04);
  d = smax(d, (az - 1.3 + (y - 1.9) * 0.1 + (x - 4.4) * 0.05) * 0.99, 0.02);                                          // caras algo inclinadas
  d = smax(d, -max(rect(z, y, -0.98, 0.98, 1.5, 3.12, 0.34), 1.6 - x), 0.04); d = smax(d, -max(rect(z, y, -1.06, 1.06, 1.42, 3.2, 0.38), XI(728) - x), 0.03); d = smax(d, -max(az - 0.62, x - XT, 1.32 - y), 0.05);   // ventana de lado a lado
  if (x < XI(832)) d = hunde(d, max(abs(y - 0.09 * Math.round(y / 0.09)) - 0.022, x - XI(832)), 0.02, 0.006);          // rayado contra reflejos
  if (z < 0) {
    const q = rect(x, y, XI(823), XI(731), YB - 0.33, YB + 0.33, 0.32); d = alza(d, max(q, 1.05 + z), 0.055, 0.02); d = hunde(d, max(abs(q + 0.07) - 0.014, 1.05 + z), 0.02, 0.006);
    for (const [i, c] of BO.entries()) { const a = x - c, b = (y - YB) * (i ? -1 : 1); d = hunde(d, max(abs(rect(a, b, -0.42, 0.42, -0.23, 0.23, 0.08)) - 0.02, 1.05 + z), 0.05, 0.01); d = alza(d, max(rect(a, b, -0.38, 0.38, -0.19, 0.19, 0.06), 1.05 + z), 0.05, 0.02); d = hunde(d, max(abs(a) * 0.86 + b * 0.5 - 0.075, -b - 0.09, 1.05 + z), 0.025, 0.006); }
    for (const c of [XI(735), XI(819)]) d = smax(d, -max(torx(x - c, y - YB, 0.07), 1.15 + z), 0.01); const r = hypot(x - XI(838), y - YI(112)); d = hunde(d, max(abs(r - 0.15) - 0.018, 0.9 + z), 0.03, 0.008); d = smax(d, -max(torx(x - XI(838), y - YI(112), 0.07), 1.0 + z), 0.01);
    d = hunde(d, max(abs(hypot(x - XI(778), y - YI(72)) - 0.36) - 0.016, 0.8 + z), 0.02, 0.006);
  } else { // tapa de la pila: disco estriado con ranura para moneda
    const a = x - PER[0], b = y - PER[1], r = hypot(a, b); d = smin(d, max(r - 1.02, abs(z - 1.1) - 0.32), 0.05); const e = r - 0.95 - 0.025 * cos(44 * atan2(b, a)); d = min(d, smax(max(e, abs(z - 1.3) - 0.38), (r + z - 2.52) * 0.707, 0.02)); d = smax(d, -max(abs(a) - 0.055, r - 0.88, 1.52 - z), 0.01); d = hunde(d, max(abs(r - 0.74) - 0.014, 1.5 - z), 0.02, 0.006);
  }
  return smax(d, YI(131.7) - y, 0.004);
}
const pasadores = (x, y, z) => { const a = x - X(711.5), b = y - Y(229); let d = discoZ(x, y, z, X(711.5), Y(229), 0.13, -0.6, 0.6, 0.02); return smax(d, -max(hypot(a, b) - 0.06, 0.5 - abs(z)), 0.008); };

/** Uso: los cantos del metal se aclaran un poco. Los materiales que cambian con el acabado van sin él. */
const uso = (m) => (/dlc/.test(m) ? 0.4 : undefined);
const C = (id, sdf, b, cell, tris, mat, o = {}) => ({ id, sdf, b, cell, tris, mat, desgaste: uso(mat), ...o, ...(o.extra && { extra: o.extra.map((e) => (e.plano ? e : { desgaste: uso(e.mat), ...e })) }) }), T = 'metal_p', B = 'dlc', F = 'bast_p', N = 'mando_p', A = 'mag_p';
const plano = (x, y, w, h, mat, r = 0.2, o = {}) => ({ mat, plano: { x, y, z: 0, w, h, r, ...o } }), G = 'grabado', DX = 1.3, luz = DE_STACCATO.find((p) => p.id === 'linterna');
export const PARTS = [
  C('armazon', armazon, [0.3, 19.05, -3, -1.25, -1.25, 1.25], 0.0265, 90000, T, { alcance: 3.2, decals: [rot('SIG SAUER INC.', X(677), Y(171.5), 1.75, 0.17, 1, G, { peso: 500 }), rot('NEWINGTON, NH-USA', X(691), Y(180.5), 2.4, 0.19, 1, G, { peso: 500 })] }),
  C('empunadura', modulo, [-2.3, 11.2, -11.7, -1.7, -1.5, 1.5], 0.0265, 130000, F),
  C('cachas', cachas, [-1.9, 5.2, -11.6, -1.75, -1.65, 1.65], 0.0235, 260000, 'cacha_p'),
  C('brocal', brocal, [-2.6, 4.7, -12.9, -11.45, -2.15, 2.15], 0.0255, 60000, A),
  C('cola', cola, [-2.8, 1.75, -6.4, -1.35, -1.2, 1.2], 0.026, 34000, N),
  C('corredera', corredera, [-0.2, 16.95, -2.5, 1.3, -1.25, 1.25], 0.0215, 190000, T, { decals: [rot('SIG SAUER', XI(546), YI(136), 1.45, 0.3, -1, G, { peso: 800 }), rot('P211', XI(601), YI(135), 1.3, 0.44, -1, G, { peso: 800 })] }),
  C('extractor', extractor, [3.1, 6.9, -0.2, 0.4, 0.9, 1.22], 0.018, 5000, T),
  C('canon', canon, [6.7, 17.05, -1.1, 1.15, -1, 1], 0.021, 46000, B, { decals: [rot('9mm x 19', 8.45, 0.35, 1.5, 0.26, 1, G, { peso: 600 })], extra: [{ sdf: compensador, b: [16.85, 19, -2.55, 1.3, -1.25, 1.25], cell: 0.0175, tris: 50000, mat: 'comp_p' }, { sdf: tornilloC, b: [17.5, 18.1, -1.15, -0.6, 0.85, 1.2], cell: 0.012, tris: 2500, mat: B }] }),
  C('muelle', muelle, [10, 16.95, -2.1, -0.9, -0.55, 0.55], 0.022, 14000, B), C('nucleo', nucleo, [7.1, 9, -2.4, -1.3, -0.9, 0.9], 0.035, 2500, 'acero_claro'),
  C('gatillo', gatillo, [5.8, 7.3, -5.6, -2.85, -0.4, 0.4], 0.016, 16000, 'gat_p'),
  C('selector', ejeSeguro, [1, 1.6, -2.7, -2.2, -1.55, 1.55], 0.022, 2500, N, { extra: [1, -1].map((s) => ({ nodo: s > 0 ? 'giro_der' : 'giro_izq', pivote: [...EJE, 0], sdf: palanca(s), b: [-0.95, 1.95, -0.85, 1.35, s > 0 ? 1.25 : -1.98, s > 0 ? 1.98 : -1.25], cell: 0.019, tris: 14000, mat: N })) }),
  C('reten', reten, [4.55, 8.65, -2.45, -1.35, -1.85, 1.85], 0.0195, 22000, N), C('boton', boton, [4.05, 5.3, -5.75, -4.45, -1.55, 1.45], 0.018, 16000, N),
  C('martillo', ejeMartillo, [0, 0.6, -2, -1.4, -1.15, 1.15], 0.022, 1500, N, { extra: [{ nodo: 'martillo_eje', pivote: [...MP, 0], sdf: martillo, b: [-1.4, 0.5, -0.4, 2.55, -0.35, 0.35], cell: 0.0155, tris: 15000, mat: A }] }),
  C('mira_trasera', miraTra, [0.3, 1.55, 0.7, 2.15, -1.1, 1.1], 0.016, 14000, B), C('mira_delantera', miraDel, [15.3, 16.9, 0.9, 1.9, -0.55, 0.55], 0.013, 12000, B, { extra: [{ sdf: fibra, b: [15.4, 16.85, 1.55, 1.76, -0.11, 0.11], cell: 0.012, tris: 2500, mat: 'verde_p' }] }),
  C('placa_optica', tapaV, [1.4, 6.9, 0.65, 1.3, -1.25, 1.25], 0.019, 18000, T),
  C('visor', visor, [0.3, 6.15, 0.68, 3.5, -1.6, 1.8], 0.021, 70000, 'visor_p', { extra: [plano(XV, VY, 2.02, 1.68, 'vidrio', 0.3), plano(XV + 0.03, VY, 2.02, 1.68, 'verde_lente', 0.3, { delante: true }), plano(XV - 0.05, VY, 0.05, 0.05, 'reticula', 1)], decals: [rot('ROMEO-X', 4.2, 0, 1.5, 0.3, 1, G, { cara: 'arriba', peso: 700 }), rot('⏻', XI(757), YI(87), 0.2, 0.2, -1, 'pintura'), rot('R', XI(829), YI(112), 0.12, 0.18, -1, 'pintura')], alcance: 3.7 }),
  { ...luz, sdf: (x, y, z) => luz.sdf(x - DX, y, z), b: luz.b.map((v, i) => (i < 2 ? v + DX : v)), extra: luz.extra.map((e) => ({ ...e, plano: { ...e.plano, x: e.plano.x + DX } })), decals: luz.decals.map((d) => ({ ...d, x: d.x + DX })) },
  C('tornillos', tornillos, [0.8, 3.9, -10.5, -2.15, -1.65, 1.65], 0.0195, 12000, N), C('pasadores', pasadores, [10.25, 10.65, -3.3, -2.9, -0.65, 0.65], 0.018, 2500, B),
];
export const MODELOS = modelosDe(CARGADORES);
export const ESCALA = 1;
export const FUENTE = 'Bahnschrift, Arial';
export const MATERIALES = { grabado: [0x8d9096, 0.4, 0.5, null, 0, { tinta: 0.82 }] };
