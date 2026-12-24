// Aspecto exterior de la MP40. Volúmenes visuales: el interior es macizo y simplificado, sin mecanismo.
import { abs, max, min, hypot, atan2, sin, cos, PI, span, cylX, extrude, smin, smax, clamp, pz, discoZ, capsula, rect, hunde, alza, resorteX, rot } from '../../tools/util.mjs';
import { modelosDe } from '../../tools/cargador-curvo.mjs';
import { exterior } from '../../src/data/curvo.js';
import { CARGADORES, ORIGEN, GOZNE } from '../datos/arma.js';
// Contornos en puntos del dibujo lateral derecho, escalado a los 630 mm del arma plegada, con el eje del cañón en y = 0.
const K = 0.1335, X = (p) => (p - 22) * K, Y = (q) => (47 - q) * K, px = (l, r = 0.12) => pz(l.map(([a, b, q = r]) => [X(a), Y(b), q]), r);
const R = 1.95, ZM = exterior('9mm') + 0.07, rep = (v, p) => v - p * Math.round(v / p);
const hueco = (x, y, z) => max(rect(x - ORIGEN[0], z, -1.96, 1.96, -ZM, ZM, 0.2), y + 0.2);
const tornillo = (x, y, z, cx, cy, r, z1, g) => { const a = x - cx, b = y - cy, h = hypot(a, b); return smax(smax(h - r, hypot(h, max(z - z1 + 0.35, 0)) - r - 0.06, 0.03), -max(abs(a * cos(g) + b * sin(g)) - 0.06, z1 - 0.16 - z), 0.01); };

// ---- Tubo del cajón, con la ranura de la palanca a la izquierda ----
const RAN = [12.6, 29.2], muesca = (x, y) => min(rect(x, y, RAN[0], RAN[1], -0.5, 0.5, 0.35), rect(x, y, RAN[0], 13.75, -0.4, 1.62, 0.35));
function cajon(x, y, z) {
  const r = hypot(y, z), th = atan2(z, y); let d = cylX(x, y, z, 3.4, 30.2, 0, 0, R, 0.05); d = smin(d, cylX(x, y, z, 4.7, 7.7, 0, 0, R + 0.17, 0.08), 0.06); for (const c of [5.0, 7.4]) d = hunde(d, abs(x - c) - 0.05, 0.05, 0.02);
  for (const a of [0.52, -0.52, 1.02]) d = hunde(d, max(abs(rep(th - a, 2 * PI)) * R - 0.07, 8.4 - x, x - 28.8), 0.05, 0.03);          // canales a lo largo
  d = smax(d, -max(r - 1.66, 6 - x), 0.02); d = smax(d, -max(muesca(x, y), z + 1.0), 0.03); return smax(d, -max(rect(x, y, 29.6, 40, -3, 3, 0.05), r - 1.98), 0.02);
}
// ---- Bastidor: tapa trasera con el ojal de la correa, y guardamonte ----
const TP = px([[60, 31, 0.1], [44, 31, 1.2], [29, 42, 1.4], [22.5, 62, 1.6], [24, 84, 1.0], [34, 97, 0.6], [60, 97, 0.1]]), GU = px([[70, 88], [128, 88, 0.2], [125, 108, 1.1], [113, 123, 1.0], [90, 124.5, 1.0], [77, 117, 0.6]]), GI = px([[82, 90, 0.3], [120, 90, 0.4], [117.5, 107, 1.0], [109, 118.5, 0.9], [92, 119.5, 0.8], [83, 112, 0.5]]), LARG = px([[48, 60], [240, 60], [238, 84, 0.3], [205, 90, 0.4], [70, 92, 0.2], [48, 92]]);
function bastidor(x, y, z) {
  const az = abs(z); let d = smax(extrude(TP(x, y), z, 1.75, 0.45), hypot(max(y, 0), z) - 1.98, 0.2); d = smax(d, -max(capsula(x, y, X(36), Y(46), X(31), Y(66), 0.33), -9), 0.06);
  d = smin(d, extrude(max(GU(x, y), -GI(x, y)), z, 0.62, 0.14), 0.12); d = min(d, extrude(LARG(x, y), z, 1.5, 0.1)); d = smax(d, -max(hypot(y, z) - R - 0.02, 3.35 - x), 0.02);
  return smax(d, -max(GI(x, y), az - 3), 0.04);
}
// ---- Guardamanos de baquelita ----
const CU = px([[57, 51, 0.12], [244, 51, 0.15], [247, 60, 0.3], [246, 80, 0.5], [237, 95, 0.8], [200, 96, 0.4], [189, 91, 0.6], [122, 91.5, 0.4], [66, 91, 0.4], [57, 84, 0.3]]);
function cuna(x, y, z) {
  const az = abs(z); let d = smax(extrude(CU(x, y), z, 2.2, 0.28), (az - y - 6.7 + max(0, X(190) - x) * 0.02) * 0.707, 0.5); d = smax(d, -(hypot(max(y, -9), z) - R - 0.02), 0.02); d = smax(d, -max(rect(x, y, 0, X(236), -9, 0, 0.1) , az - 1.56), 0.03);
  d = hunde(d, max(abs(y + 1.45) - 0.045, X(60) - x, x - X(243), 1.4 - az), 0.05, 0.02);                    // junta bajo el tubo
  d = hunde(d, max(abs(y + 4.25) - 0.62, 1.6 - az, x - X(214)), 0.09, 0.05);                                // paso de los brazos de la culata
  if (x > X(196) && y < -3.4) d = hunde(d, max(abs(rep(y, 0.27)) - 0.055, X(199) - x, x - X(241), y + 3.75, 1.5 - az), 0.07, 0.02);
  d = smax(d, -max(hypot(x - X(214), y - Y(97)) - 0.6, -9), 0.08); return d;
}
const tornillos = (x, y, z) => { const w = abs(z); return min(tornillo(x, y, w, X(74), Y(66), 0.33, 2.3, 0.6), tornillo(x, y, w, X(229), Y(70), 0.3, 2.3, -0.4), tornillo(x, y, w, X(45), Y(137), 0.3, 1.62, 1)); };
// ---- Empuñadura de baquelita, con estrías a lo ancho ----
const EM = px([[37, 95, 0.4], [78, 95, 0.3], [79, 113, 0.9], [68, 131, 1.6], [50, 163, 0.5], [51, 173, 0.4], [40, 178, 0.6], [13, 166, 0.5], [11.5, 157, 0.5], [30, 122, 1.4]]), IE = atan2(28, 66);
function empunadura(x, y, z) { const az = abs(z), s = -(y * cos(IE) + (x - 4) * sin(IE)), u = (x - 4) * cos(IE) - y * sin(IE); let d = smax(EM(x, y), az - 1.62, 0.75); if (y < Y(108)) d = hunde(d, max(abs(rep(s, 0.33)) - 0.075, -EM(x, y) - 9, 0.35 - abs(x - 9) - 9), 0.065, 0.03); d = smax(d, -max(hypot(x - X(45), y - Y(137)) - 0.45, 1.5 - az), 0.03); return smax(d, u - 9, 0.05); }

// ---- Brocal del cargador y funda del cañón ----
const BR = px([[254, 58], [316, 58], [310, 68, 0.6], [305, 80, 0.8], [304, 96, 0.5], [310, 101, 0.1], [310, 106, 0.1], [264, 106, 0.1], [264, 101, 0.1], [269, 95, 0.4], [268, 84, 0.4], [254, 80, 0.5]]);
function brocal(x, y, z) {
  const az = abs(z), r = hypot(y, z); let d = cylX(x, y, z, X(243), X(316), 0, 0, R + 0.12, 0.05); for (const [a, b] of [[243, 252], [298, 306]]) d = smin(d, cylX(x, y, z, X(a), X(b), 0, 0, R + 0.26, 0.05), 0.04);
  d = smin(d, extrude(BR(x, y), z, 1.52, 0.14), 0.25); d = smin(d, extrude(px2(x, y), z, 1.72, 0.08), 0.05); for (let i = 0; i < 5; i++) d = alza(d, max(capsula(x, y, X(275), Y(66 + i * 8.6), X(298), Y(66 + i * 8.6), 0.2), 1.3 - az), 0.1, 0.05);
  for (const a of [0.7, -0.7]) d = hunde(d, max(abs(rep(atan2(z, y) - a, 2 * PI)) * R - 0.07, X(253) - x, x - X(297)), 0.05, 0.03);
  d = smax(d, -hueco(x, y, z), 0.02); d = smax(d, -(r - 1.66), 0.02); d = smax(d, -max(rect(x, y, X(252), X(299), 0.05, 3, 0.25), 0.25 - z), 0.03);                       // hueco interior y ventana
  return smax(d, -max(hypot(x - X(258), y - Y(71)) - 0.95, az - 9), 0.02);
}
const PB = pz([[X(265), Y(100.5), 0.06], [X(309.5), Y(100.5), 0.06], [X(310.5), Y(106), 0.06], [X(263.5), Y(106), 0.06]], 0.06), px2 = (x, y) => PB(x, y);
const boton = (x, y, z) => { const r = hypot(x - X(258), y - Y(71)), w = abs(z); let d = extrude(r - 0.9, z, 1.62, 0.08); d = smin(d, extrude(r - 0.55, z, 1.95, 0.08), 0.04); d = hunde(d, abs(r - 0.72) - 0.03, 0.04, 0.01); return smax(d, -max(max(abs(x - X(258)), abs(x - X(258)) * 0.5 + abs(y - Y(71)) * 0.866) - 0.22, 1.7 - w), 0.01); };

// ---- Cañón, tuerca y barra de apoyo ----
function canon(x, y, z) {
  const r = hypot(y, z), th = atan2(z, y); let d = cylX(x, y, z, 37.6, 40, 0, 0, 1.3, 0.03); d = min(d, cylX(x, y, z, X(316), X(332), 0, 0, 1.98, 0.08)); const h = max(...[0, 1, 2, 3].map((i) => abs(y * cos((i * PI) / 4) + z * sin((i * PI) / 4)))), co = 1.86 - 0.5 * clamp((x - X(334)) / (X(360) - X(334)), 0, 1) ** 1.3;
  d = min(d, smax(max(h - co, r - co * 1.045), max(X(331.5) - x, x - X(360)), 0.05)); d = hunde(d, abs(x - X(324)) - 0.06, 0.06, 0.02); const t = clamp((x - X(358)) / (X(466) - X(358)), 0, 1); d = smin(d, max(r - (1.18 - 0.36 * t), X(355) - x, x - X(468)) * 0.98, 0.12); d = min(d, cylX(x, y, z, X(460), 62.86, 0, 0, 0.72, 0.04)); void th;
  d = smax(d, -(r - 0.55 + (62.88 - x) * 1.1), 0.02); return smax(d, -max(r - 0.45 - 0.02 * clamp(cos(6 * (atan2(z, y) + x * 0.25)) * 2.5, -1, 1), 60 - x), 0.012);
}
const BA = px([[363, 55, 0.05], [470, 53, 0.05], [469, 60, 0.3], [463, 71, 0.4], [455, 73, 0.3], [447, 66, 0.9], [438, 62.5, 0.5], [366, 65, 0.2]]);
const barra = (x, y, z) => { const t = clamp((x - X(358)) / (X(466) - X(358)), 0, 1); let d = extrude(BA(x, y), z, 0.62, 0.14); d = smax(d, -(hypot(y, z) - (1.2 - 0.36 * t)), 0.02); return smax(d, -max(rect(x, y, X(374), X(430), -2.05, -1.62, 0.15), 0.4 - abs(z)), 0.05); };
const YM = 2.62, miraDel = (x, y, z) => { const r = hypot(y - YM, z), rb = hypot(y, z); let d = extrude(rb - 1.12, x - X(473), 0.92, 0.08); d = smin(d, span(x, y, z, X(468.5), X(477.5), 0.6, 1.9, -0.42, 0.42, 0.08), 0.15); d = smin(d, max(abs(r - 0.9) - 0.13, abs(x - X(473)) - 0.72), 0.08); d = smax(d, -max(r - 0.77, y - 9), 0.01); d = min(d, max(abs(z) - 0.05 - (YM - y) * 0.16, y - YM, 1.6 - y, abs(x - X(473)) - 0.16)); return smax(d, -(rb - 0.73), 0.01); };
const tuerca = (x, y, z) => { const r = hypot(y, z), th = atan2(z, y); let d = cylX(x, y, z, X(480.5), 63, 0, 0, 1.06, 0.08); d = hunde(d, max(abs(rep(th * 1.06, (2 * PI * 1.06) / 28)) - 0.05, abs(x - 61.8) - 0.4), 0.05, 0.015); d = hunde(d, abs(x - 62.45) - 0.06, 0.1, 0.02); return smax(d, -(r - 0.735), 0.02); };

// ---- Interior simplificado ----
const cerrojo = (x, y, z) => { const r = hypot(y, z); let d = cylX(x, y, z, 24, 37.45, 0, 0, 1.6, 0.06); for (const c of [26, 31.8]) d = hunde(d, abs(x - c) - 0.16, 0.08, 0.03); d = smax(d, -max(rect(x, z, 32.6, 40, -1.0, 1.0, 0.1), y + 0.55), 0.03); d = smax(d, -max(r - 0.52, 37.25 - x), 0.01); return hunde(d, max(rect(x, y, 34.4, 38, 0.3, 0.75, 0.05), 0.9 - z), 0.12, 0.02); };
const muelle = (x, y, z) => { const r = hypot(y, z); let d = min(cylX(x, y, z, 6.6, 13, 0, 0, 1.12, 0.05), cylX(x, y, z, 12.5, 18.4, 0, 0, 0.92, 0.05), cylX(x, y, z, 18, 24, 0, 0, 0.72, 0.05)); d = min(d, cylX(x, y, z, 6.6, 6.95, 0, 0, 1.4, 0.05)); for (const c of [12.7, 18.1]) d = smin(d, max(abs(x - c) - 0.16, r - (c < 15 ? 1.2 : 1.0)), 0.04); return d; };
const nucleo = (x, y, z) => { let d = span(x, y, z, 17.4, 24.6, -5.0, -2.15, -1.2, 1.2, 0.2); d = smax(d, -(hypot(y, z) - 2.0), 0.02); for (let i = 0; i < 3; i++) d = hunde(d, max(abs(x - 19 - i * 2) - 0.3, 0.8 - abs(z)), 0.12); return d; };

// ---- Mandos ----
const GT = px([[88, 88], [101, 88], [98, 98, 0.8], [98, 106, 0.6], [102, 115, 0.1], [99, 117.5, 0.1], [93, 111, 0.8], [90.5, 100, 0.8]]);
const gatillo = (x, y, z) => extrude(GT(x, y), z, 0.38, 0.13);
const PM = 28.4, ejePalanca = (x, y, z) => min(cylX(x, y, z, PM - 0.55, PM + 0.55, 0, 0, 1.63, 0.05), max(hypot(x - PM, y) - 0.36, abs(z + 1.5) - 0.3));
/** Palanca de montar, con el origen en su eje: vástago y cabeza en gancho. */
const palanca = (x, y, z) => { let d = max(hypot(x, y) - 0.37, abs(z + 2.1) - 0.75); d = smin(d, max(hypot(x, y) - 0.58, abs(z + 2.02) - 0.1), 0.06); d = smin(d, extrude(capsula(x, y, 0.0, 0, 0.5, 0.05, 0.62, 0.5), z + 2.98, 0.26, 0.13), 0.12); return hunde(d, max(hypot(x - 0.1, y) - 0.25, z + 3.0), 0.08, 0.05); };

// ---- Mira trasera ----
const miraTra = (x, y, z) => { let d = span(x, y, z, X(152), X(180), 1.5, 2.28, -0.85, 0.85, 0.1); d = smax(d, -(hypot(y, z) - R - 0.0), 0.01); d = smin(d, span(x, y, z, X(161), X(176), 2.1, 2.5, -0.7, 0.7, 0.08), 0.06); d = min(d, span(x, y, z, X(163), X(165.5), 2.2, 2.95, -0.62, 0.62, 0.08)); const h = span(x, y, z, X(166), X(175.5), 2.42, 2.62, -0.55, 0.55, 0.05); d = min(d, h); for (const q of [[156, 0], [178, 0]]) d = hunde(d, max(hypot(x - X(q[0]), z) - 0.2, 2 - y), 0.06, 0.02); return smax(d, -max(abs(z) - (y - 2.6) * 0.62, 2.6 - y), 0.006); };

// ---- Culata plegable: se modela abierta, hacia atrás ----
const [GX, GY] = GOZNE, FIN = -22.3, ZB = 2.6;
function culata(x, y, z) {
  const az = abs(z), r = hypot(x - GX, y - GY); let d = extrude(r - 1.55, az - 2.28, 0.44, 0.1); d = min(d, extrude(r - 0.75, az - 2.86, 0.16, 0.05)); d = hunde(d, max(abs(r - 1.15) - 0.05, 2.5 - az), 0.05, 0.02);
  d = smin(d, max(capsula(x, y, GX, GY, FIN + 0.35, GY, 0.52, 0.42), abs(az - ZB) - 0.23) * 0.95, 0.08); d = hunde(d, max(rect(x, y, FIN + 1.4, GX - 2.2, GY - 0.16, GY + 0.16, 0.12), az - ZB - 9, 2.6 - az), 0.07, 0.03); return smin(d, max(hypot(x - FIN, y - GY) - 0.36, az - ZB - 0.23), 0.05);
}
const bisagraC = (x, y, z) => { const az = abs(z); return max(hypot(x - FIN, y - GY) - 0.5, abs(az - 1.85) - 0.42); };
/** Estribo curvo; origen en su bisagra. */
const PF = [[-2.4, 3.6], [-1.45, 2.9], [-0.65, 1.7], [0, 0], [-0.12, -2], [-0.45, -3.9], [-1.0, -5.3]];
const estribo = (x, y, z) => { let d = 9, s = 0; for (let i = 0; i < PF.length - 1; i++) { const [a, b] = PF[i], [c, e] = PF[i + 1]; d = min(d, capsula(x, y, a, b, c, e, 0.2)); } void s; const az = abs(z), w = rect(y, z, -5.55, 3.85, -2.62, 2.62, 1.3), h = rect(y, z, -4.75, 3.1, -1.95, 1.95, 0.9); let q = smax(d, w, 0.08); q = smax(q, -h, 0.08); return smin(q, max(hypot(x, y) - 0.33, az - 2.3), 0.08); };
// ---- Correa de cuero ----
const CC = Array.from({ length: 19 }, (_, i) => { const t = i / 18, x = X(33) + t * (X(252) - X(33)), h = 4 * t * (1 - t); return [x, Y(58) * (1 - t) + Y(82) * t - h * 9.5 - sin(t * PI * 2) * 1.1]; });
const correa = (x, y, z) => { let d = 9; for (let i = 0; i < CC.length - 1; i++) d = min(d, capsula(x, y, ...CC[i], ...CC[i + 1], 0.13)); d = smax(d, abs(z + 4.25) - 1.15, 0.08); d = hunde(d, abs(abs(z + 4.25) - 0.95) - 0.03, 0.03, 0.01); for (const [a, b] of [CC[0], CC.at(-1)]) d = smin(d, max(hypot(x - a, y - b) - 0.24, abs(z + 2.6) - (a < 5 ? 2.4 : 2.1)), 0.06); return min(d, max(hypot(x - CC[4][0], y - CC[4][1]) - 0.32, abs(z + 4.25) - 0.35)); };

const C = (id, sdf, b, cell, tris, mat, o = {}) => ({ id, sdf, b, cell, tris, mat, ...o }), P = 'pavon_m', BK = 'baquelita';
export const PARTS = [
  C('cajon', cajon, [3.2, 30.4, -2.3, 2.3, -2.3, 2.3], 0.045, 90000, P, { decals: [rot('MP40', 10.4, 0, 1.7, 0.55, 1, 'grabado', { cara: 'arriba', peso: 700 }), rot('0019 c', 13.6, 0, 1.7, 0.42, 1, 'grabado', { cara: 'arriba', peso: 400 }), rot('S', 13.2, 1.45, 0.3, 0.38, -1, 'pintura')] }),
  C('bastidor', bastidor, [-0.2, 30, -11, 2.4, -2, 2], 0.05, 70000, P), C('cuna', cuna, [4.4, 30.3, -7, -0.4, -2.4, 2.4], 0.045, 130000, BK), C('empunadura', empunadura, [-1.8, 8, -17.8, -6.2, -1.8, 1.8], 0.042, 80000, BK),
  C('tornillos', tornillos, [2.6, 28.2, -12.6, -2, -2.4, 2.4], 0.035, 7000, 'acero_m'),
  C('brocal', brocal, [29.2, 39.5, -8.1, 2.4, -2.4, 2.4], 0.04, 90000, P), C('boton', boton, [30.4, 32.6, -4.3, -2.1, -2.1, 2.1], 0.032, 12000, 'acero_m'),
  C('canon', canon, [37.4, 63.1, -2.1, 2.1, -2.1, 2.1], 0.04, 80000, P), C('barra', barra, [45, 60.2, -3.7, -0.4, -0.8, 0.8], 0.034, 20000, P),
  C('mira_delantera', miraDel, [59, 61.6, -1.3, 3.8, -1.3, 1.3], 0.03, 20000, P), C('tuerca', tuerca, [61, 63.2, -1.2, 1.2, -1.2, 1.2], 0.026, 14000, 'acero_m'),
  C('cerrojo', cerrojo, [23.8, 37.7, -1.8, 1.8, -1.8, 1.8], 0.045, 26000, 'acero_claro'), C('muelle', muelle, [6.4, 24.2, -1.6, 1.6, -1.6, 1.6], 0.045, 16000, 'acero_claro'), C('nucleo', nucleo, [17.2, 24.8, -5.2, -1.4, -1.4, 1.4], 0.07, 3500, 'polimero_negro'),
  C('gatillo', gatillo, [8.6, 11, -9.6, -5.2, -0.5, 0.5], 0.026, 7000, 'acero_m'),
  C('selector', ejePalanca, [27.6, 29.2, -1.8, 1.8, -1.9, 1.8], 0.04, 6000, 'acero_claro', { extra: [{ nodo: 'giro_montar', pivote: [PM, 0, 0], sdf: palanca, b: [-0.8, 1.2, -0.8, 0.8, -3.4, -1.2], cell: 0.028, tris: 9000, mat: 'acero_m' }] }),
  C('mira_trasera', miraTra, [17.1, 21.4, 1.4, 3.1, -1, 1], 0.026, 16000, P),
  C('culata', culata, [-23, 3.9, -6.1, -2.5, -3.2, 3.2], 0.05, 40000, P),
  C('cantonera', bisagraC, [-23, -21.6, -5, -3.6, -2.5, 2.5], 0.05, 3000, P, { extra: [{ nodo: 'estribo_eje', pivote: [FIN, GY, 0], sdf: estribo, b: [-2.9, 0.5, -5.8, 4.1, -2.9, 2.9], cell: 0.045, tris: 24000, mat: P }] }),
  C('correa', correa, [0.8, 31.4, -16.5, -0.8, -5.6, 0], 0.055, 26000, 'cuero'),
];
export const MODELOS = modelosDe(CARGADORES);
export const ESCALA = 0.46;
