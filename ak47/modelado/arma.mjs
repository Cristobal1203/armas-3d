// Aspecto exterior del AK-47 de cajón fresado. Volúmenes visuales: el interior es macizo y simplificado, sin mecanismo.
import { abs, max, min, hypot, span, cylX, extrude, smin, smax, clamp, discoZ, discoY, capsula, rect, ranura, hunde, rot } from '../../tools/util.mjs';
import { modelosDe } from '../../tools/cargador-curvo.mjs';
import * as A from '../../tools/kalash.mjs';
import { CARGADORES } from '../datos/arma.js';
export { ORIGEN } from '../datos/arma.js';
const { k, KX: X, KY: Y } = A, YG = 2.55;
// ---- Maderas ----
const GI = k([[294, 178.6, 0.1], [372, 180.2, 0.1], [372, 195.6, 0.1], [330, 196.8, 2], [315, 197.8, 1.2], [306, 201.2, 1], [300, 202.2, 0.8], [294, 199.6, 0.3]]);
function guardamanosInf(x, y, z) {
  const s = clamp((36 - x) / 9, 0, 1); const p = clamp(1 - abs(x - 28.6) / 4.6, 0, 1); let e = extrude(GI(x, y), z, 1.76 + 0.2 * s + 0.2 * p * p * (3 - 2 * p), 0.85); e = hunde(e, max(ranura(x, y, 29.5, 40.2, Y(189.6), 0.42), 1 - abs(z)), 0.1, 0.12);
  for (const [a, b] of [[320, 337], [352, 367]]) e = smax(e, -max(rect(x, y, X(a), X(b), Y(180.8), 9, 0.25)), 0.06);
  return smax(e, -max(hypot(y, z) - 0.8, -9), 0.02);
}
function guardamanosSup(x, y, z) { let e = smax(max(cylX(x, y - YG, z, X(317), X(373.4), 0, 0, 1.68, 0.12), 1.62 - y), abs(z) - 1.6, 0.2); return smax(e, -(hypot(y - YG, z) - 0.9), 0.02); }
const CU = k([[158.6, 183.6, 0.1], [150, 184.6, 2], [132, 187.6, 4], [121.5, 189.1, 4], [113, 188, 4], [104, 186.4, 4], [36, 193.2, 0.05], [42, 244.7, 0.05], [48, 244.4, 0.3], [110, 223.5, 2], [158.6, 204.2, 0.1]]), PL = k([[32.3, 193.4, 0.12], [36, 193.1, 0.03], [42.2, 244.7, 0.03], [38.9, 245.3, 0.15]]);
function culata(x, y, z) {
  const s = clamp(-x / 24, 0, 1); let e = extrude(CU(x, y), z, 1.46 + 0.54 * s, 1.05); if (x > -2.2) e = smax(e, -span(x, y, z, -2.2, 1, Y(187), 3, -0.8, 0.8, 0.05), 0.02);
  return smax(e, -discoZ(x, y, z, X(60), Y(214), 0.32, -9, -1.7), 0.02);
}
const cantonera = (x, y, z) => { let e = extrude(PL(x, y), z, 2.0, 0.3); const t = (x - X(33)) * 0.99 - (y - Y(200)) * -0.11; e = hunde(e, max(hypot(y - Y(212), z) - 0.95, x + 22), 0.03, 0.01); e = smax(e, -max(hypot(y - Y(212), z) - 0.2, x + 23.4), 0.02); for (const q of [198, 236]) e = min(e, max(hypot(y - Y(q), z) - 0.36, abs(x - X(32.6 + (q - 193.4) * 0.128) + 0.02) - 0.08)); return e; };
/** Herrajes: rabillo trasero, abrazaderas de la madera y anilla de la correa. */
const herrajes = (x, y, z) => {
  let e = extrude(capsula(x, y, 0.1, 0.27, -3.1, -0.02, 0.13), z, 0.78, 0.05); e = min(e, extrude(rect(x, y, X(372.2), X(376.6), Y(195.8), Y(177.4), 0.2), z, 1.72, 0.5)); e = smax(e, -max(hypot(y, z) - 0.78, 9 * (x < 30)), 0.01);
  for (const [a, b] of [[313.8, 317.2], [373, 376.4]]) e = min(e, smax(max(cylX(x, y - YG, z, X(a), X(b), 0, 0, 1.72, 0.06), 1.5 - y), -(hypot(y - YG, z) - 0.92), 0.01));
  e = min(e, span(x, y, z, X(163), X(193.5), Y(205.4), Y(202.6), -1.3, 1.3, 0.08));
  const a = hypot(x - X(105), y - Y(226.6)) , q = hypot(max(abs(z) - 0.9, 0), a - 0.42); return min(e, q - 0.12, max(hypot(x - X(105), y - Y(224.6)) - 0.35, abs(z) - 0.45));
};
// ---- Cañón, gases y miras ----
function canon(x, y, z) { let e = min(cylX(x, y, z, 21.95, 62.9, 0, 0, 0.74, 0.03), cylX(x, y, z, 21.95, 30, 0, 0, 0.8, 0.03)); e = smax(e, -(hypot(y, z) - 0.42 + (21.9 - x) * -0.6), 0.02); return smax(e, A.estrias(x, y, z, 0.39, 62.9), 0.01); }
const tubo = (x, y, z) => { let e = cylX(x, y - YG, z, 30.3, X(414), 0, 0, 0.87, 0.04); e = hunde(e, max(abs(hypot(y - YG, z) - 9) - 99, X(378) - x, x - X(409), abs(abs(Math.atan2(z, y - YG)) - 1.57) - 0.09), 0.05, 0.05); for (const q of [X(378.5), X(411)]) e = min(e, cylX(x, y - YG, z, q - 0.18, q + 0.18, 0, 0, 0.95, 0.04)); for (let i = 0; i < 4; i++) e = smax(e, -(hypot(x - X(383) - i * 1.05, y - YG - 0.32) - 0.15), 0.02); /* respiraderos */ return smax(e, -(hypot(y - YG, z) - 0.68), 0.01); };
const TO = k([[411.5, 166.9, 0.25], [416.5, 166.9, 0.25], [421.5, 176, 0.9], [426.5, 179.3, 0.6], [431, 180.4, 0.05], [431, 190.3, 0.08], [413, 190.3, 0.08], [413, 182, 0.2], [411.5, 177, 0.2]]);
const toma = (x, y, z) => { let e = extrude(TO(x, y), z, 0.92, 0.3); e = min(e, extrude(k0(x, y), z, 0.5, 0.15)); e = smax(e, -(hypot(y, z) - 0.735), 0.01); return smax(e, -max(hypot(y + 1.3, z) - 0.24, 0), 0.01); }, k0 = k([[413, 188, 0.1], [419.5, 188, 0.1], [419, 193.6, 0.4], [413.5, 193.6, 0.4]]);
const FS = k([[463.5, 181.5, 0.1], [470.3, 165.5, 0.4], [469.8, 160, 0.1], [478.4, 160, 0.1], [479.6, 181.5, 0.1]]), FV = k([[467.8, 178.3, 0.25], [471, 172.2, 0.25], [476.6, 172.2, 0.25], [476.8, 178.3, 0.25]]);
const miraDel = (x, y, z) => { const C = (X(469.6) + X(478.4)) / 2; let e = cylX(x, y, z, X(463), X(480), 0, 0, 1.02, 0.12); e = min(e, smax(extrude(FS(x, y), z, 0.5 + 0.12 * clamp(y - 2, 0, 1), 0.08), y - 3.2, 0.02)); e = smax(e, -FV(x, y), 0.03); e = min(e, A.orejas(x, y, z, C, 3.0, Y(157.4)), discoZ(x, y, z, C, 3.72, 0.33, -0.8, 0.8, 0.04)); e = min(e, extrude(rect(x, y, X(469), X(478.6), Y(193.4), -0.5, 0.25), z, 0.36, 0.1)); e = smax(e, -(hypot(y, z) - 0.735), 0.01); return smax(e, -(hypot(y + 1.3, z) - 0.24), 0.01); };
const tuerca = (x, y, z) => { let e = cylX(x, y, z, X(480), X(486), 0, 0, 0.94, 0.08); const a = Math.atan2(z, y) / 0.2; e = hunde(e, max(abs(a - Math.round(a)) * 0.2 - 0.04, X(481) - x), 0.04, 0.02); return smax(e, -(hypot(y, z) - 0.56 - max(0, x - X(484.8)) * 0.8), 0.02); };
/** Freno de boca inclinado, el de los modelos siguientes. */
const freno = (x, y, z) => { let e = cylX(x, y, z, X(480), X(480) + 2.7, 0, 0, 0.95, 0.06); e = smax(e, (x - X(480) - 1.75 + y * 0.95) * 0.72, 0.03); return smax(e, -max(hypot(y, z) - 0.62, 0), 0.03); };
const varilla = (x, y, z) => min(cylX(x, y + 1.3, z, 41, 63.2, 0, 0, 0.19, 0.03), cylX(x, y + 1.3, z, 62.4, 63.5, 0, 0, 0.26, 0.06));
/** Correa de lona con sus costuras: cuelga del lado izquierdo. */
const correa = (x, y, z) => { const t = clamp((x + 10.5) / 53, 0, 1), c = -8.2 + (t - 0.5) ** 2 * 4 * (t < 0.5 ? 0.3 : 5.6) - (t < 0.5 ? 0 : 0), zc = -2.35 - 0.5 * Math.sin(t * Math.PI); let e = smax(max(abs(z - zc) - 0.09, abs(y - c) - 1.35, abs(x - 16) - 26.5) * 0.7, -9, 0.02); return hunde(e, max(abs(abs(y - c) - 1.12) - 0.03, abs(x * 3 - Math.round(x * 3)) - 0.3), 0.02, 0.01); };

/** Roce de los años: cantos claros en el acero y manchas suaves en la madera. */
const uso = (m) => (/^acero_ak/.test(m) ? 0.5 : /^acero_gris/.test(m) ? 0.35 : /^madera/.test(m) ? 0.2 : undefined);
const C = (id, sdf, b, cell, tris, mat, o = {}) => ({ id, sdf, b, cell, tris, mat, desgaste: uso(mat), ...o, ...(o.extra && { extra: o.extra.map((e) => ({ desgaste: uso(e.mat), ...e })) }) }), M = 'madera_ak', G = 'acero_ak', L = 'acero_claro';
const g = (t, x, y, w, h, s, o = {}) => rot(t, x, y, w, h, s, 'grab_w', { peso: 600, ...o });
export const PARTS = [
  C('cajon', A.cajon(true), [-0.1, 26.4, -3.95, 1.2, -1.75, 1.75], 0.04, 95000, G, { decals: [g('АВ', 13.3, -0.95, 0.62, 0.34, 1), g('ОД', 11.9, -2.05, 0.62, 0.34, 1)] }),
  C('tapa', A.tapa(false), [0.1, 24.7, 0, 3.6, -1.75, 1.75], 0.036, 80000, G), C('tope', A.tope, [-0.2, 1.4, 1, 2.2, -0.5, 0.5], 0.022, 5000, G),
  C('cerrojo', A.cerrojo(false), [12.4, 35.1, -0.9, 3.4, -1.4, 4], 0.034, 74000, 'acero_gris_ak', { extra: [A.CABEZA] }), C('muelle', A.muelle, [1, 15.8, 1.2, 2.6, -0.7, 0.7], 0.034, 18000, L), C('nucleo', A.nucleo, [2, 7.2, -2.9, -0.6, -1.2, 1.2], 0.06, 2500, 'polimero_negro'),
  C('canon', canon, [21.8, 63, -0.95, 0.95, -0.95, 0.95], 0.036, 60000, G), C('tubo', tubo, [30.2, X(415), 1.5, 3.6, -1.05, 1.05], 0.036, 26000, G),
  C('bloque', A.bloqueMira, [23.4, 31, -1.3, 4.6, -1.7, 1.7], 0.034, 42000, G), C('mira_trasera', A.alzaMira, [23.2, 29.5, 4.1, 5.1, -0.9, 0.9], 0.022, 14000, G, { alcance: 5.4, decals: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => rot(String(n), 28.6 - n * 0.48, 0, 0.17, 0.3, 1, 'grab_w', { cara: 'arriba', peso: 700 })) }),
  C('toma', toma, [X(411), X(431.5), Y(194.2), Y(166.4), -1.05, 1.05], 0.034, 26000, G), C('mira_delantera', miraDel, [X(462.5), X(480.5), Y(194), Y(157), -1.15, 1.15], 0.03, 34000, G),
  C('tuerca', tuerca, [X(479.5), X(486.5), -1.05, 1.05, -1.05, 1.05], 0.026, 9000, G), C('freno', freno, [X(479.5), X(480) + 3, -1.1, 1.1, -1.1, 1.1], 0.026, 9000, G), C('varilla', varilla, [40.8, 63.8, -1.7, -0.9, -0.4, 0.4], 0.034, 7000, G),
  C('guardamanos_sup', guardamanosSup, [X(316.5), X(374), 1.4, 4.4, -1.8, 1.8], 0.042, 40000, M), C('guardamanos_inf', guardamanosInf, [X(293.5), X(372.5), -3.6, 1.5, -2.2, 2.2], 0.045, 70000, M),
  C('culata', culata, [X(35.5), 0.3, Y(245.5), 0.5, -2.2, 2.2], 0.055, 80000, M), C('cantonera', cantonera, [X(31.5), X(43), Y(246), Y(192.5), -2.2, 2.2], 0.04, 26000, G), C('empunadura', A.punoMadera, [X(153.5), X(195), Y(260.5), Y(203), -1.75, 1.75], 0.042, 60000, M),
  C('herrajes', herrajes, [-10.8, X(377.5), Y(230), 4.5, -1.9, 1.9], 0.045, 34000, G), C('remaches', A.remaches([[19, 133], [13, 167], [106, 165], [153, 157], [173, 148]]), [0, 15, -3.7, 0.3, -1.85, 1.85], 0.03, 6000, G),
  C('gatillo', A.gatillo, [8, 10.4, -6.6, -3.2, -0.5, 0.5], 0.026, 12000, G), C('guardamonte', A.guardamonte, [6.9, 13.2, -7.4, -3.4, -0.8, 0.8], 0.034, 18000, G), C('boton', A.palanca, [12.6, 14.9, -7.6, -3.2, -0.75, 0.75], 0.028, 12000, G),
  C('selector', A.ejeSelector, [5.6, 6.8, -1.6, -0.4, 1.3, 2], 0.024, 3000, G, { extra: [{ nodo: 'giro_izq', pivote: [...A.EJE, 0], sdf: A.hojaSelector, b: [-1.3, 10.7, -1.4, 2.3, 1.5, 2.1], cell: 0.026, tris: 22000, mat: G }] }),
  C('correa', correa, [-11, 43, -10, 0.5, -3.2, -1.9], 0.055, 26000, 'lona_ak'),
];
export const MODELOS = modelosDe(CARGADORES);
export const ESCALA = 0.43;
export const FUENTE = 'Bahnschrift, Arial';
/** Madera barnizada rojiza con veta larga. */
export const MATERIALES = { madera_ak: [0x672a12, 0, 0.3, 'polimero', 0.2, { color: 'veta', paso: 5 }] };
