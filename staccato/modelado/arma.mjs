// Aspecto exterior de la Staccato HD C4X. Volúmenes visuales: el interior es macizo y simplificado, sin mecanismo.
import { abs, max, min, hypot, atan2, sin, cos, PI, span, cylX, extrude, smin, smax, clamp, pz, discoZ, capsula, rect, hunde as rebaje, alza, tornillo, resorteX, rot } from '../../tools/util.mjs';
import { modelosDe } from '../../tools/cargador-curvo.mjs';
import { exterior } from '../../src/data/curvo.js';
import { CARGADORES, INCL, ORIGEN, ESTRELLA } from '../datos/arma.js';
/** Rebajes con el canto algo redondeado: más fino que la malla, el borde sale dentado. */
const hunde = (d, p, h, k = 0.025) => rebaje(d, p, h, max(k, 0.04));
// Contornos en puntos de la foto lateral derecha de la marca, pasados a centímetros con el eje del cañón en y = 0.
const K = 0.0218, X = (p) => (p - 141) * K, Y = (q) => (303 - q) * K, px = (l, r = 0.06) => pz(l.map(([a, b, q = r]) => [X(a), Y(b), q]), r);
const CI = cos(INCL), SI = sin(INCL), Z9 = exterior('9mm') + 0.06, enMag = (x, y) => { const a = x - ORIGEN[0], b = y - ORIGEN[1]; return [a * CI - b * SI, -a * SI - b * CI]; };
const hueco = (x, y, z) => { const [u, s] = enMag(x, y), h = s < 1.7 ? Z9 - (1.7 - s) * 0.42 : Z9; return max(rect(u, z, -1.93, 1.93, -h, h, 0.2), 0.35 - s); };

// ---- Corredera: más corta que el armazón, porque el compensador va delante ----
const bisel = (y, z) => abs(z) * 0.855 + y * 0.52 - 1.238, FIN = X(871), NC = Y(366);
const PS = px([[155, 278, 0.05], [165, 249, 0.12], [871, 249, 0.01], [871, 364, 0.01], [138, 364, 0.03], [141, 345, 0.1]]);
const D = -16, SURCOS = [...[213, 251, 287, 324].map((p) => [p, 333, p + 15, 276]), ...[681, 718, 755, 793].map((p) => [p + D, 331, p + D + 20, 258])].map(([a, b, e, f]) => [X(a), Y(b), X(e), Y(f)]);
const FINOS = [[182, 329, 193, 280], [351, 329, 368, 281], [656 + D, 329, 670 + D, 265], [816 + D, 329, 836 + D, 265]].map(([a, b, e, f]) => [X(a), Y(b), X(e), Y(f)]);
const MARCO = [px([[176, 336, 0.05], [192, 276, 0.05], [376, 276, 0.05], [357, 338, 0.05], [349, 348, 0.1], [182, 348, 0.1]]), px([[643 + D, 340, 0.05], [663 + D, 256, 0.05], [846 + D, 256, 0.05], [838 + D, 290, 0.1], [822 + D, 338, 0.05], [814 + D, 347, 0.1], [650 + D, 347, 0.1]])];
const PUERTA = px([[461, 230], [597, 230], [597, 304, 0.38], [579, 322, 0.38], [461, 322, 0.08]]), RAMPA = px([[424, 262, 0.02], [463, 262, 0.02], [463, 318, 0.05], [436, 318, 0.2]]), ASIENTO = px([[140, 230], [403, 230], [403, 268, 0.16], [395, 275, 0.12], [140, 275, 0.02]], 0.02), EXT = px([[298, 293, 0.2], [461, 293, 0.02], [461, 315, 0.02], [298, 315, 0.2]]);
function corredera(x, y, z) {
  const az = abs(z); let d = smax(extrude(PS(x, y), z, 1.17, 0.03), bisel(y, z), 0.02);
  for (const m of MARCO) d = hunde(d, max(m(x, y), 0.55 - az), 0.05, 0.02);
  const piel = max(az - 1.17, bisel(y, z)); for (const [a, b, e, f] of SURCOS) d = smax(d, -max(capsula(x, y, a, b, e, f, 0.27), -(piel + 0.17)), 0.035); for (const [a, b, e, f] of FINOS) d = smax(d, -max(capsula(x, y, a, b, e, f, 0.1, 0.13), -(piel + 0.12)), 0.03);
  d = smax(d, -max(PUERTA(x, y), -0.55 - z), 0.02); d = hunde(d, max(PUERTA(x, y) - 0.05, 0.8 - z), 0.03, 0.02); d = hunde(d, max(RAMPA(x, y), -z), 0.14, 0.02);
  d = smax(d, -ASIENTO(x, y), 0.006); d = smax(d, -max(EXT(x, y) - 0.012, 0.95 - z), 0.008); d = smax(d, -max(hypot(x - X(416), y - Y(257)) - 0.1, 0.6 - az), 0.01);
  d = smax(d, -span(x, y, z, 1.45, 20, -1.6, -0.45, -0.92, 0.92, 0.1), 0.02); d = smax(d, -cylX(x, y, z, 6.9, 20, 0, 0, 0.8, 0.02), 0.02);
  return smax(d, -span(x, y, z, -1, 1.35, -1.5, 0.66, -0.33, 0.33, 0.12), 0.02);
}
const extractor = (x, y, z) => { let d = extrude(EXT(x, y), z - 1.05, 0.12, 0.03); d = hunde(d, max(abs(x - X(318)) - 0.1, abs(y - Y(304)) - 0.1, 1 - z), 0.03, 0.01); return hunde(d, max(abs(x - X(436)) - 0.03, 1 - z), 0.04, 0.01); };

// ---- Cañón de una pieza con el compensador ----
const PB = px([[872.2, 249, 0.01], [905, 249, 0.08], [914, 262, 0.1], [921, 300, 0.12], [919, 364, 0.03], [872.2, 364, 0.01]]), chaflan = (x, y, z) => (x - X(921)) * 0.62 + (abs(z) - 0.72) * 0.78 + clamp(y - 0.2, -1, 1) * 0.16;
const RANURA = [X(887), Y(322), X(894), Y(285)];
function compensador(x, y, z) {
  const r = hypot(y, z), az = abs(z); let d = smax(extrude(PB(x, y), z, 1.17, 0.03), bisel(y, z), 0.02); d = smax(d, chaflan(x, y, z), 0.025);
  d = smax(d, -max(r - 0.7, x - X(902), X(878) - x), 0.03);                                                    // cámara interior
  d = smax(d, -max(capsula(x, y, ...RANURA, 0.17), 0.4 - az), 0.025); d = hunde(d, max(capsula(x, y, ...RANURA, 0.24), 0.5 - az), 0.05, 0.02); // corte inclinado de cada costado
  d = smax(d, -max(rect(x, az, X(881), X(897), 0.16, 0.62, 0.1), 0.45 - y), 0.02);                              // cortes de arriba, a los lados del nervio
  d = smax(d, -max(r - 0.5, 15 - x), 0.012); d = smax(d, (0.62 - r) * 0.7 + (x - 17.08) * 0.7, 0.01); d = smax(d, -max(r - 0.45 - (x - 16.75) * 0.5, 16.7 - x), 0.01);
  return smax(d, -max(hypot(y - NC, z) - 0.5, 9 - x), 0.015);
}
function canon(x, y, z) {
  const r = hypot(y, z); let d = smax(span(x, y, z, X(462), X(595), -0.6, 1.07, -0.93, 0.93, 0.24), bisel(y, z) + 0.05, 0.05); d = smin(d, cylX(x, y, z, X(590), FIN + 0.2, 0, 0, 0.68, 0.03), 0.06);
  d = hunde(d, max(abs(y - 0.02) - 0.025, 0.5 - z), 0.04, 0.01); d = hunde(d, max(abs(x - X(582)) - 0.025, 0.2 - y), 0.04, 0.01); d = min(d, span(x, y, z, 7.2, 9.7, -1.0, -0.3, -0.42, 0.42, 0.06));
  return smax(d, -max(r - 0.45, 13.5 - x), 0.012);
}
const muelle = (x, y, z) => { const q = y - NC; let d = min(cylX(x, q, z, 10.2, 16.75, 0, 0, 0.2, 0.03), resorteX(x, q, z, 10.5, 15.4, 0.36, 0.06, 0.3), cylX(x, q, z, 15.3, 16.8, 0, 0, 0.46, 0.05), cylX(x, q, z, 10.15, 10.5, 0, 0, 0.46, 0.04)); return smax(d, -max(hypot(q, z) - 0.26, 16.55 - x), 0.02); };
const nucleo = (x, y, z) => { let d = span(x, y, z, 7.2, 8.9, -2.3, -1.4, -0.8, 0.8, 0.12); for (let i = 0; i < 2; i++) d = hunde(d, max(abs(y + 1.65 + i * 0.4) - 0.08, 0.5 - abs(z)), 0.08); return d; };

// ---- Armazón ----
const FR = px([[225, 364.5, 0.02], [919, 364.5, 0.02], [919, 412, 0.06], [903, 416, 0.05], [895, 437, 0.06], [640, 437, 0.1], [628, 441, 0.05], [437, 441, 0.05], [430, 428, 0.2], [412, 428, 0.2], [402, 405, 0.2], [390, 390, 0.1], [225, 390, 0.05]]);
const PANEL = px([[530, 382, 0.1], [650, 382, 0.3], [705, 398, 0.3], [940, 398, 0.03], [940, 450], [530, 450]], 0.03), SURCO = px([[652, 415, 0.05], [675, 400, 0.08], [888, 400, 0.06], [888, 423, 0.06], [660, 423, 0.05]], 0.03);
function armazon(x, y, z) {
  const az = abs(z); let d = extrude(FR(x, y), z, 1.17, 0.05); d = smax(d, chaflan(x, y, z), 0.025); d = smax(d, az * 0.7 - y * 0.714 - 2.74, 0.05);
  d = hunde(d, max(PANEL(x, y), 0.8 - az), 0.055, 0.03); d = hunde(d, max(SURCO(x, y), 0.7 - az), 0.2, 0.03);
  for (const [a, b] of [[738, 763], [785, 810], [832, 853]]) d = smax(d, -max(abs(x - X((a + b) / 2)) - ((b - a) / 2) * K, y - Y(425)), 0.02);
  d = smax(d, -max(hypot(y - NC, z) - 0.5, 9 - x), 0.02); d = smax(d, -span(x, y, z, 10, 20, NC, 0, -0.5, 0.5, 0.02), 0.02);
  d = smax(d, -hueco(x, y, z), 0.02); d = smax(d, -span(x, y, z, 1.45, 9.4, -2.35, 0, -0.9, 0.9, 0.1), 0.03); return smax(d, -span(x, y, z, -1, 1.9, -2.6, 0, -0.34, 0.34, 0.05), 0.02);
}
const CT = px([[36, 393, 0.06], [38, 403, 0.06], [90, 425, 0.6], [130, 448, 0.5], [150, 470, 0.4], [157, 501, 0.05], [195, 501, 0.03], [226, 420, 0.05], [226, 364.5, 0.02], [138, 364.5, 0.05], [130, 371, 0.15], [115, 385, 0.3], [90, 392, 0.4]]);
function cola(x, y, z) { const p = 141 + x / K, w = 1.17 - 0.32 * clamp((150 - p) / 110, 0, 1); let d = smax(CT(x, y), abs(z) - w, 0.14); d = hunde(d, max(abs(capsula(x, y, X(152), Y(455), X(200), Y(462), 0.02)) - 0.012, 0.9 - abs(z)), 0.025, 0.01); return smax(d, -max(abs(z) - 0.36, Y(405) - y, x - X(200)), 0.05); }

// ---- Empuñadura corta con guardamonte ----
const GP = px([[196, 501, 0.03], [226, 421, 0.05], [240, 390.5, 0.05], [372, 388, 0.1], [390, 390, 0.2], [402, 405, 0.25], [411, 428.5, 0.2], [436, 430, 0.1], [438, 441.5, 0.05], [470, 441.5, 0.1], [470, 552, 0.2], [415, 552, 0.3], [390, 554, 0.4], [370, 563, 0.4], [358, 580, 0.4], [353, 602, 0.5], [329, 716, 0.05], [66, 716, 0.05], [73, 708, 0.1], [148, 530, 0.6], [157, 512, 0.3], [157, 501, 0.03]]);
const GD = px([[425, 441.5, 0.05], [670, 441.5, 0.05], [650, 447, 0.3], [635, 462, 0.5], [628, 482, 0.5], [628, 556, 0.15], [620, 568, 0.15], [462, 566, 0.3], [445, 563, 0.3], [430, 556, 0.3], [415, 552, 0.2]]), HG = px([[478, 442, 0.2], [567, 443, 0.3], [585, 451, 0.4], [600, 470, 0.5], [607, 492, 0.5], [605, 515, 0.5], [595, 535, 0.4], [575, 547, 0.4], [560, 550, 0.3], [465, 549, 0.2], [452, 544, 0.2], [430, 500, 0.4], [440, 455, 0.3]]);
const PTX = px([[245, 402, 0.1], [332, 402, 0.15], [342, 412, 0.15], [340, 425, 0.1], [345, 433, 0.1], [358, 440, 0.15], [359, 455, 0.2], [352, 480, 0.2], [340, 490, 0.15], [332, 500, 0.12], [332, 512, 0.1], [336, 522, 0.15], [330, 543, 0.2], [312, 553, 0.2], [302, 565, 0.2], [297, 585, 0.3], [300, 605, 0.2], [313, 625, 0.15], [308, 660, 0.4], [297, 698, 0.15], [290, 710, 0.12], [100, 710, 0.1], [89, 702, 0.12], [160, 522, 0.1], [180, 522, 0.15], [195, 512, 0.15], [203, 495, 0.1], [235, 410, 0.1]]);
const recta = (a, b, e, f, s) => { const x0 = X(a), y0 = Y(b), ex = X(e) - x0, ey = Y(f) - y0, l = hypot(ex, ey); return (x, y) => s * ((x - x0) * ey - (y - y0) * ex) / l; };
const FL = recta(353, 602, 329, 716, -1), DL = recta(148, 530, 73, 708, 1), tira = (y) => y < Y(625) && y > Y(706), frente = (x, y) => (tira(y) ? FL(x, y) : -9), dorsoL = (x, y) => (y < Y(545) && y > Y(700) ? DL(x, y) : -9);
const TOR = [X(296), Y(434)], EST = [X(206), Y(658)], BOT = [X(384), Y(516)];
/** Estrella de la marca: contorno en relieve sobre el granulado. */
const PEST = pz(Array.from({ length: 10 }, (_, i) => { const a = PI / 2 + (i * PI) / 5 - 0.12, r = i % 2 ? 0.31 : 0.72; return [EST[0] + r * cos(a), EST[1] + r * sin(a), 0.01]; }), 0.01), estrella = (x, y) => (hypot(x - EST[0], y - EST[1]) > 1 ? 9 : abs(PEST(x, y) + 0.05) - 0.05);
export const rugoso = (x, y, z) => min(max(PTX(x, y) + 0.05, 0.9 - abs(z), 0.55 - hypot(x - TOR[0], y - TOR[1]), 0.012 - estrella(x, y)), max(-0.14 - max(frente(x, y), dorsoL(x, y)), abs(z) - 1.0));
function empunadura(x, y, z) {
  const az = abs(z), [, s] = enMag(x, y), [u] = enMag(x, y), palma = 0.08 * max(0, 1 - ((y + 6) / 3.6) ** 2), w = 1.45 + palma - 0.5 * clamp((x - 5.1) / 1.3, 0, 1); let d = smax(GP(x, y), az - w, 0.4); d = smin(d, extrude(GD(x, y), z, 0.58, 0.12), 0.15); d = smax(d, -HG(x, y), 0.05);
  d = hunde(d, max(capsula(x, y, X(362), Y(520), X(386), Y(508), 0.68), 0.6 - az), 0.12, 0.12);                  // rebaje del botón
  const q = PTX(x, y); d = hunde(d, max(abs(q) - 0.03, 0.95 - az), 0.05, 0.02);
  if (az > 0.85 && q < -0.05 && hypot(x - TOR[0], y - TOR[1]) > 0.5) { d += 0.035 * min(1, (-q - 0.05) * 9) * clamp(estrella(x, y) * 14 + 0.1, 0, 1); }
  const f = max(frente(x, y), dorsoL(x, y)); if (f > -0.25 && az < 1.05) d += 0.025 * min(1, (1.05 - az) * 8);
  d = hunde(d, max(rect(x, y, X(345), X(387), Y(427), Y(405), 0.08), 0.9 - az), 0.03, 0.02);                      // recuadro bajo el retén
  d = hunde(d, max(hypot(x - TOR[0], y - TOR[1]) - 0.49, 0.9 - az), 0.07, 0.02); d = smax(d, -hueco(x, y, z), 0.02);
  return smax(d, -max(hypot(x - BOT[0], y - BOT[1]) - 0.36, abs(z) < 0.95 ? 9 : -9), 0.02);
}
// ---- Embudos: el corto de serie, el acampanado de la marca y el estriado de la foto ----
const baja = (l) => l.map(([a, b, r]) => [a + 28, b - 82, r]);
const BRC = px(baja([[300, 798, 0.03], [312, 818, 0.3], [321, 838, 0.15], [315, 848, 0.1], [300, 851, 0.1], [282, 850, 0.1], [265, 838, 0.2], [105, 838, 0.2], [90, 846, 0.2], [84, 856, 0.1], [75, 862, 0.08], [68, 862, 0.08], [58, 848, 0.2], [37, 805, 0.1], [38, 798, 0.03]]));
const BRA = px(baja([[303, 785, 0.05], [318, 800, 0.4], [334, 822, 0.5], [340, 846, 0.2], [336, 866, 0.18], [324, 871, 0.15], [30, 871, 0.2], [16, 862, 0.2], [20, 838, 0.4], [30, 805, 0.4], [40, 785, 0.05]]));
const BRR = px(baja([[305, 776, 0.05], [318, 784, 0.15], [340, 838, 0.6], [350, 872, 0.12], [342, 880, 0.12], [22, 880, 0.15], [8, 868, 0.15], [18, 820, 0.5], [32, 784, 0.15], [44, 776, 0.05]]));
const embudo = (P, y0, ancho, fuera, estrias = 0) => (x, y, z) => {
  const [u, s] = enMag(x, y), az = abs(z), t = clamp((Y(y0) - y) / 1.55, 0, 1), k = t * t * (3 - 2 * t), w = 1.5 + ancho * k; let d = smax(P(x, y), az - w, 0.16); d = smax(d, hypot(max(abs(u) - 1.35, 0), az) - 1.72 - fuera * k, 0.12);
  if (estrias) for (let i = 0; i < estrias; i++) d = hunde(d, max(abs(y - Y(y0 + 18 + i * 13)) - 0.05, 0.02 - t), 0.07, 0.03);
  d = smax(d, -rect(u, z, -1.95, 1.97, -Z9 - 0.02, Z9 + 0.02, 0.22), 0.03); const g = (ancho > 0.1 ? 0.42 : 0.16) * clamp((s - 8.5) / 1.2, 0, 1); return smax(d, -rect(u, z, -1.95 - g * 0.5, 1.98 + g * 0.8, -Z9 - g, Z9 + g, 0.25), 0.05);
};
const brocal = embudo(BRA, 703, 0.42, 0.34), brocalC = embudo(BRC, 716, 0.06, 0.1), brocalR = embudo(BRR, 694, 0.55, 0.46, 6);

// ---- Mandos ----
const TR = px([[473, 442, 0.1], [462, 470, 0.5], [460, 495, 0.5], [465, 520, 0.5], [478, 538, 0.1], [479, 544, 0.06], [452, 547, 0.1], [440, 545, 0.2], [427, 520, 0.4], [423, 500, 0.4], [425, 480, 0.4], [437, 455, 0.3], [447, 442, 0.1]]), VT = [[[435, 476], [432, 470], [440, 455], [450, 450], [461, 451], [455, 474]], [[425.5, 484], [453, 483], [454, 503], [427, 504]], [[431, 512], [455, 511], [464, 532], [462, 535], [450, 535], [437, 522]]].map((l) => px(l, 0.05));
const gatillo = (x, y, z) => { let d = extrude(TR(x, y), z, 0.33, 0.05); for (const v of VT) d = smax(d, -v(x, y), 0.015); return d; };
const EJE = [X(175), Y(392)], pe = (l, r) => pz(l.map(([a, b, q = r]) => [X(a) - EJE[0], Y(b) - EJE[1], q]), r), PALA = pe([[155, 392, 0.1], [215, 370, 0.5], [278, 360, 0.15], [286, 364, 0.08], [280, 376, 0.12], [225, 382, 0.5], [190, 395, 0.3], [165, 404, 0.1]], 0.08), PLACA = pe([[122, 396, 0.1], [152, 378, 0.3], [205, 374, 0.3], [212, 384, 0.1], [190, 400, 0.3], [168, 430, 0.3], [152, 446, 0.1], [134, 424, 0.3]], 0.1);
const ejeSeguro = (x, y, z) => discoZ(x, y, z, ...EJE, 0.14, -1.36, 1.36, 0.02);
const palanca = (s) => (x, y, z) => { const w = z * s; let d = extrude(PLACA(x, y), w - 1.27, 0.1, 0.03); d = smin(d, extrude(PALA(x, y), w - 1.5, 0.3, 0.07), 0.05); for (let i = 0; i < 4; i++) d = hunde(d, max(abs(w - 1.32 - i * 0.13) - 0.028, 0.1 - y, 0.6 - x), 0.04, 0.012); return min(d, extrude(hypot(x, y) - 0.17, w - 1.4, 0.05, 0.02)); };
const RT = px([[322, 363.5, 0.05], [405, 363.5, 0.1], [415, 374, 0.15], [510, 371, 0.2], [533, 369, 0.45], [553, 390, 0.45], [533, 412, 0.45], [515, 415, 0.2], [430, 408, 0.4], [405, 402, 0.3], [395, 390, 0.2], [380, 380, 0.2], [332, 378, 0.05]]), DEDO = px([[322, 363.5], [405, 363.5], [403, 374], [380, 379], [332, 378]], 0.05);
const reten = (x, y, z) => { const w = abs(z); let d = extrude(RT(x, y), w - 1.245, 0.11, 0.04); d = smin(d, extrude(DEDO(x, y), w - 1.42, 0.24, 0.05), 0.05); for (let i = 0; i < 4; i++) d = hunde(d, max(abs(w - 1.32 - i * 0.1) - 0.024, Y(367) - y, x - X(405)), 0.035, 0.01); d = hunde(d, max(abs(capsula(x, y, X(455), Y(388), X(500), Y(390), 0.1)) - 0.015, 1.2 - w), 0.02, 0.008); return hunde(d, max(capsula(x, y, X(526), Y(391), X(540), Y(391), 0.07), 1.2 - w), 0.05, 0.01); };
const boton = (x, y, z) => { const h = hypot(x - BOT[0], y - BOT[1]), a = (x - X(368)) * 0.966 - (y - Y(513)) * -0.259, b = (x - X(368)) * -0.259 + (y - Y(513)) * 0.966, P = capsula(a, b, -0.3, 0, 0.3, 0, 0.32); let d = extrude(P, z + 1.5, 0.2, 0.08); d = hunde(d, max(abs(a - 0.11 * Math.round(a / 0.11)) - 0.024, z + 1.55, P + 0.06), 0.035, 0.01); d = min(d, extrude(h - 0.33, z, 1.34, 0.04)); d = min(d, extrude(capsula(x, y, X(350), Y(505), X(382), Y(516), 0.3, 0.36), z - 1.4, 0.07, 0.04)); return smax(d, -max(h - 0.13, 1.38 - z), 0.01); };
const MP = [X(150), Y(388)], ARO = [X(136) - MP[0], Y(298) - MP[1]];
const martillo = (x, y, z) => { const r = hypot(x - ARO[0], y - ARO[1]); let d = smin(r - 0.5, capsula(x, y, 0, 0, ARO[0] + 0.1, ARO[1] - 0.42, 0.3, 0.27), 0.12); d = max(d, x - 0.36); d = extrude(d, z, 0.29, 0.04); d = smax(d, -(r - 0.28), 0.03); if (y > 0.9 && x < ARO[0]) { const a = atan2(y - ARO[1], x - ARO[0]) * 0.5; d = hunde(d, max(abs(a - 0.09 * Math.round(a / 0.09)) - 0.02, 0.42 - r), 0.03, 0.008); } return d; }, ejeMartillo = (x, y, z) => discoZ(x, y, z, ...MP, 0.13, -1.1, 1.1, 0.03);

// ---- Miras, tapa del visor y visor ----
const MT = px([[413, 252, 0.01], [413, 214, 0.05], [417, 208, 0.03], [434, 208, 0.15], [442, 224, 0.15], [442, 252, 0.01]]);
const miraTra = (x, y, z) => { const az = abs(z); let d = smax(extrude(MT(x, y), z, 0.46, 0.03), az * 0.9 + y * 0.42 - 1.24, 0.02); d = smax(d, -max(az - 0.14, Y(221) - y), 0.008); if (x < X(416)) d = hunde(d, max(abs(y - 0.09 * Math.round(y / 0.09)) - 0.022, x - X(416)), 0.025, 0.006); return smax(d, 1.1 - y, 0.005); };
const P1 = px([[855, 249, 0.02], [862, 215, 0.05], [906, 216, 0.1], [910, 224, 0.05], [910, 252, 0.01], [855, 252, 0.01]].map(([a, b, r]) => [a - 42, b, r])), PC = px([[834, 247], [856, 247], [861, 257], [829, 257]], 0.02);
const miraDel = (x, y, z) => { let d = extrude(P1(x, y), z, 0.19, 0.03); d = min(d, max(PC(x, y), abs(z) - 0.62, bisel(y, z) - 0.004)); if (x < X(822)) d = hunde(d, max(abs(y - 0.09 * Math.round(y / 0.09)) - 0.022, 1.3 - y), 0.02, 0.006); return smax(d, -max(hypot(y - 1.68, z) - 0.1, x - X(830)), 0.01); }, punto = (x, y, z) => cylX(x, y - 1.68, z, X(820.5), X(832), 0, 0, 0.09, 0.01);
const TP = px([[157, 275.4], [164, 255, 0.05], [350, 257, 0.1], [367, 249, 0.1], [402.4, 249, 0.01], [402.4, 268, 0.16], [395, 275.4, 0.12]], 0.02), tapaV = (x, y, z) => { let d = smax(extrude(TP(x, y), z, 1.17, 0.02), bisel(y, z), 0.018); for (const s of [-1, 1]) { const r = hypot(x - X(259), z - s * 0.55); d = smax(d, -max(r - 0.38, 0.84 - y), 0.012); d = min(d, max(r - 0.35, abs(y - 0.86) - 0.09)); d = smax(d, -max(r - 0.15 - 0.02 * cos(6 * atan2(z - s * 0.55, x - X(259))), 0.85 - y), 0.01); } return d; };
const OX = 0.37, OY = 0.1;
const XA = (p) => (492 - p) * 0.0395; // el visor conserva las medidas de su propia foto
const OP = pz([[XA(481), 0.72, 0.06], [XA(481), 1.55, 0.12], [XA(438), 1.6, 0.8], [XA(416), 2.1, 0.7], [XA(395), 3.45, 0.2], [XA(351), 3.5, 0.2], [XA(338), 1.62, 0.1], [XA(340.5), 0.72, 0.04]], 0.06), VY = 2.35;
const visorA = (x, y, z) => {
  const az = abs(z); let d = smax(extrude(OP(x, y), z, 1.42, 0.14), az * 0.8 + y * 0.6 - 2.98, 0.08); d = smax(d, -max(rect(z, y, -1.12, 1.12, 1.72, 3.22, 0.3), XA(470) - x), 0.03); d = smax(d, -max(az - 1.12, x - XA(404), 1.72 - y), 0.03);
  d = hunde(d, max(abs(hypot(x - XA(384), y - 2.0) - 0.42) - 0.03, 1.2 - az), 0.03, 0.01); d = hunde(d, max(abs(x - XA(384)) - 0.32, abs(y - 2.0) - 0.04, 1.2 - az), 0.05, 0.01); d = smax(d, -max(y - 0.72, az - 9), 0.004);
  for (const p of [462, 444]) d = alza(d, max(rect(x, y, XA(p) - 0.27, XA(p) + 0.27, 0.98, 1.36, 0.08), 1.2 - az), 0.05, 0.02); for (const p of [472, 430]) d = smax(d, -max(hypot(x - XA(p), y - 1.0) - 0.09, 1.3 - az), 0.01); return d;
};
const visor = (x, y, z) => visorA(x + OX, y + OY, z);
const LY = -4.35; const linternaA = (x, y, z) => {
  const Y0 = y - LY, r = hypot(Y0, z); let d = span(x, y, z, 12.0, 17.2, LY - 1.15, -3.15, -1.22, 1.22, 0.22); d = smin(d, span(x, y, z, 12.9, 17.0, -3.4, -2.8, -1.32, 1.32, 0.1), 0.08); d = smin(d, cylX(x, Y0, z, 16.9, 20.4, 0, 0, 1.36, 0.08), 0.12); d = smin(d, cylX(x, Y0, z, 19.2, 21, 0, 0, 1.52, 0.1), 0.1);
  for (const q of [17.55, 17.95, 18.35, 18.75]) d = smax(d, -max(abs(x - q) - 0.09, 1.24 - r), 0.02); d = smax(d, -cylX(x, Y0, z, 20.6, 22, 0, 0, 1.34, 0), 0.02); d = hunde(d, max(rect(x, y, 12.9, 16.6, LY - 0.7, LY + 0.62, 0.15), 1 - abs(z)), 0.05, 0.02);
  d = min(d, tornillo(x, y, abs(z), 14.9, -3.12, 0.3, 1.5, 0.3)); for (const s of [-1, 1]) d = smin(d, extrude(capsula(x, y, 11.65, LY + 0.5, 12.0, LY + 0.1, 0.3, 0.42), z - s * 0.72, 0.42, 0.1), 0.08); return smax(d, -max(y + 2.8, -9, -(y + 2.8) - 9, 9), 0.01);
};
const linterna = (x, y, z) => linternaA(x + 1, y + 0.2, z);
const tornillos = (x, y, z) => { const w = abs(z), r = hypot(x - TOR[0], y - TOR[1]); let d = smax(max(r - 0.45, 1.2 - w), abs(w - 1.35) - 0.14, 0.05); return smax(d, -max(r - 0.2 - 0.03 * cos(6 * atan2(y - TOR[1], x - TOR[0])), 1.4 - w), 0.01); };
const pasadores = (x, y, z) => { const w = abs(z), c = [X(612), Y(455)]; let d = discoZ(x, y, z, ...c, 0.26, -0.64, 0.64, 0.03); d = smax(d, -max(hypot(x - c[0], y - c[1]) - 0.12, 0.52 - w), 0.01); return min(d, tornillo(x, y, w, X(103), Y(736), 0.18, 1.62, 0.3)); };

/** Uso: los cantos del metal y del anodizado se aclaran más que los del polímero. */
const uso = (m) => (/gris_hd/.test(m) ? 0.5 : /polimero|goma|arena/.test(m) ? 0.13 : /negro|dlc|coyote/.test(m) ? 0.42 : undefined);
const C = (id, sdf, b, cell, tris, mat, o = {}) => ({ id, sdf, b, cell, tris, mat, desgaste: uso(mat), ...o, ...(o.extra && { extra: o.extra.map((e) => (e.plano ? e : { desgaste: uso(e.mat), ...e })) }) }), T = 'gris_hd', B = 'dlc';
const plano = (x, y, w, h, mat, r = 0.2, o = {}) => ({ mat, plano: { x, y, z: 0, w, h, r, ...o } }), star = (x, y, w, s, m, o = {}) => rot('', x, y, w, w, s, m, { svg: ESTRELLA, vb: [0, 0, 100, 100], ...o });
const LETRA = { fuente: 'Bahnschrift, Arial', peso: 600 }, G = 'grabado', YL = Y(384);
export const PARTS = [
  C('armazon', armazon, [1.5, 17.2, -3.1, -1.25, -1.25, 1.25], 0.0275, 95000, T, { alcance: 3.2, decals: [rot('20', X(826), YL, 0.44, 0.3, -1, G, LETRA), star(X(804), YL, 0.42, -1, G), rot('11', X(784), YL, 0.3, 0.3, -1, G, LETRA), rot('HD', X(752), YL, 0.5, 0.3, -1, G, LETRA), rot('STACCATO', X(764), YL, 1.75, 0.25, 1, G, LETRA), star(X(816), YL, 0.4, 1, G), rot('C4X', X(844), YL, 0.72, 0.25, 1, G, LETRA)] }),
  C('empunadura', empunadura, [-1.9, 11.8, -9.2, -1.7, -1.65, 1.65], 0.025, 360000, 'polimero_liso', { rugoso, matRugoso: 'polimero_punteado', }),
  C('brocal', brocal, [-2.3, 5.1, -10.9, -8.5, -2.15, 2.15], 0.025, 40000, 'aluminio_negro'), C('brocal_c', brocalC, [-1.9, 4.8, -10.6, -8.8, -1.8, 1.8], 0.025, 26000, 'polimero_liso'), C('brocal_r', brocalR, [-2.5, 5.3, -11.1, -8.2, -2.3, 2.3], 0.025, 48000, 'aluminio_negro'),
  C('cola', cola, [-2.4, 2, -4.5, -1.2, -1.25, 1.25], 0.026, 26000, T),
  C('corredera', corredera, [-0.2, 16.05, -1.45, 1.3, -1.25, 1.25], 0.0215, 230000, T),
  C('extractor', extractor, [3.3, 7.1, -0.35, 0.3, 0.88, 1.22], 0.018, 5000, T),
  C('canon', canon, [6.8, 16.3, -1.1, 1.15, -1, 1], 0.021, 42000, 'acero_st', { decals: [rot('9mm', 8.3, 0, 0.7, 0.24, 1, G, { cara: 'arriba', peso: 400 })], extra: [{ sdf: compensador, b: [15.85, 17.15, -1.45, 1.3, -1.25, 1.25], cell: 0.019, tris: 34000, mat: T }] }),
  C('muelle', muelle, [10, 16.95, -2, -0.8, -0.55, 0.55], 0.022, 14000, B), C('nucleo', nucleo, [7.1, 9, -2.4, -1.3, -0.9, 0.9], 0.035, 2500, 'acero_claro'),
  C('gatillo', gatillo, [6, 7.6, -5.5, -2.9, -0.4, 0.4], 0.016, 14000, 'aluminio_negro'),
  C('selector', ejeSeguro, [0.5, 1, -2.2, -1.7, -1.4, 1.4], 0.022, 2500, T, { extra: [1, -1].map((s) => ({ nodo: s > 0 ? 'giro_der' : 'giro_izq', pivote: [...EJE, 0], sdf: palanca(s), b: [-1.3, 2.6, -1.3, 0.85, s > 0 ? 1.1 : -1.9, s > 0 ? 1.9 : -1.1], cell: 0.021, tris: 13000, mat: T })) }),
  C('reten', reten, [3.8, 9.1, -2.6, -1.25, -1.75, 1.75], 0.021, 18000, T), C('boton', boton, [4.1, 6, -5.3, -4, -1.8, 1.55], 0.018, 13000, B),
  C('martillo', ejeMartillo, [0, 0.4, -2.1, -1.6, -1.2, 1.2], 0.022, 1500, B, { extra: [{ nodo: 'martillo_eje', pivote: [...MP, 0], sdf: martillo, b: [-1, 0.6, -0.4, 2.6, -0.35, 0.35], cell: 0.0155, tris: 14000, mat: B }] }),
  C('mira_trasera', miraTra, [5.8, 6.7, 1.05, 2.2, -0.6, 0.6], 0.015, 8000, B), C('mira_delantera', miraDel, [14.5, 16, 0.95, 2, -0.7, 0.7], 0.013, 8000, B, { extra: [{ sdf: punto, b: [14.7, 15.15, 1.54, 1.82, -0.13, 0.13], cell: 0.013, tris: 1500, mat: 'verde_hd' }] }),
  C('placa_optica', tapaV, [0.25, 5.8, 0.55, 1.3, -1.25, 1.25], 0.019, 16000, T),
  C('visor', visor, [-0.07, 5.83, 0.55, 3.5, -1.5, 1.5], 0.026, 30000, 'aluminio_negro', { extra: [plano(XA(350) - OX, VY, 2.24, 1.5, 'vidrio', 0.3, { cara: 1 }), plano(XA(350) - OX, VY, 2.24, 1.5, 'vidrio', 0.3, { cara: 1, delante: true }), plano(XA(352) - OX, VY, 0.05, 0.05, 'reticula', 1)], decals: [rot('+', XA(444) - OX, 1.07, 0.22, 0.22, 1), rot('-', XA(462) - OX, 1.07, 0.2, 0.1, 1), rot('-', XA(444) - OX, 1.07, 0.2, 0.1, -1), rot('+', XA(462) - OX, 1.07, 0.22, 0.22, -1)] }),
  C('linterna', linterna, [10.2, 20.1, -6.3, -2.95, -1.75, 1.75], 0.034, 30000, 'aluminio_negro', { extra: [{ mat: 'lente', plano: { x: 19.72, y: LY - 0.2, z: 0, w: 2.66, h: 2.66, r: 1, al: 1 } }, { mat: 'led', plano: { x: 19.62, y: LY - 0.2, z: 0, w: 0.6, h: 0.6, r: 1, al: 1 } }], decals: [1, -1].flatMap((s) => [rot('TLR-1 HL', 13.8, LY - 0.08, 2.1, 0.42, s), rot('STREAMLIGHT', 13.8, LY - 0.56, 1.9, 0.2, s)]) }),
  C('tornillos', tornillos, [2.9, 3.9, -3.4, -2.35, -1.55, 1.55], 0.02, 6000, 'acero_st'), C('pasadores', pasadores, [-1.1, 10.6, -9.7, -3, -1.7, 1.7], 0.03, 4000, B),
];
export const MODELOS = modelosDe(CARGADORES);
export const ESCALA = 1;
export const GRANO = { celda: 0.038, hueco: 0.6 };
/** [color, metal, rugosidad, textura, relieve]: granulado negro de la empuñadura, grabado del tono del arma y acero visto del cañón y los tornillos. */
export const MATERIALES = { polimero_punteado: [0x1d1e20, 0, 0.8, 'granulado', 1.1], grabado: [0x26282b, 0.6, 0.45, null, 0, { tinta: 0.94 }], acero_st: [0xb4b6ba, 0.95, 0.3, 'metal', 0.25] };
