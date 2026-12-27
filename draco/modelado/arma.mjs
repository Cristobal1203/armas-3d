// Aspecto exterior del Draco, la versión corta y sin culata del AK. Volúmenes visuales: el interior es macizo y simplificado, sin mecanismo.
import { abs, max, min, hypot, span, cylX, extrude, smin, smax, clamp, discoZ, capsula, rect, hunde, carril, rot } from '../../tools/util.mjs';
import { modelosDe } from '../../tools/cargador-curvo.mjs';
import * as A from '../../tools/kalash.mjs';
import { CARGADORES } from '../datos/arma.js';
export { ORIGEN } from '../datos/arma.js';
const { d, DX: X, DY: Y } = A, YG = 2.55;
// ---- Maderas: la recta y la de panza, con su tapa superior ----
const HR = d([[310.5, 109, 0.15], [473, 113.5, 0.5], [473.5, 162, 0.5], [467, 168, 0.6], [446, 167, 1.6], [426, 158.5, 2.2], [405, 152.5, 3], [380, 153, 3], [355, 155, 2.6], [335, 163, 2], [316, 169, 0.8], [310.5, 166, 0.3]]);
const HC = d([[310.5, 104, 0.15], [473, 112, 0.4], [473.5, 156, 0.8], [468, 175, 1], [450, 182, 1.2], [434, 175, 1.4], [418, 153, 2], [398, 143, 2.4], [379, 148, 2], [363, 166, 1.8], [346, 181, 1.6], [318, 185, 1.4], [297, 183, 0.9], [290, 174, 0.7], [298, 167.5, 0.4], [310.5, 163, 0.2]]);
const HS = d([[331, 113, 0.05], [337, 105, 0.3], [346, 100.6, 0.4], [441, 101, 0.4], [451, 111, 0.4], [451, 118, 0.05], [331, 118, 0.05]]);
const hueca = (e, x, y, z) => { e = smax(e, -(hypot(y, z) - 0.95), 0.03); return smax(e, -(hypot(y - YG, z) - 0.9), 0.03); };
const recta = (x, y, z) => { let e = extrude(HR(x, y), z, 2.08, 0.42); e = hunde(e, max(abs(y - Y(108.6)) - 0.02, 0.5 - abs(z)), 0.04, 0.02); return hueca(e, x, y, z); };
const panza = (x, y, z) => { const s = clamp((-2 - y) / 2, 0, 1); return hueca(extrude(HC(x, y), z, 2.12 - 0.12 * s, 0.85), x, y, z); };
const superior = (x, y, z) => { let e = smax(extrude(HS(x, y), z, 1.72, 0.2), hypot(max(y - 1.7, 0) * 1.15, z) - 1.76, 0.2); e = smax(e, Y(108.4) - y, 0.02); return hueca(e, x, y, z); };
// ---- Cañón, gases, miras y boca ----
function canon(x, y, z) { let e = min(cylX(x, y, z, 21.95, 41.8, 0, 0, 0.74, 0.03), cylX(x, y, z, 21.95, 30, 0, 0, 0.8, 0.03)); return smax(e, A.estrias(x, y, z, 0.39, 41.8), 0.01); }
const tubo = (x, y, z) => { let e = cylX(x, y - YG, z, 30.3, 38, 0, 0, 0.86, 0.04); e = min(e, cylX(x, y - YG, z, 30.4, 31.6, 0, 0, 0.98, 0.05)); return smax(e, -(hypot(y - YG, z) - 0.68), 0.01); };
const TB = d([[438, 101, 0.1], [441.5, 92, 0.2], [441.5, 84, 0.1], [464.5, 84, 0.1], [467, 95, 0.4], [470.5, 113.5, 0.1], [470.5, 139, 0.15], [447, 139, 0.15], [447, 112, 0.3]]);
const torre = (x, y, z) => { let e = extrude(TB(x, y), z, 0.86, 0.12); e = smax(e, -(hypot(x - X(455), y - Y(106.5)) - 0.42), 0.04); e = min(e, A.orejas(x, y, z, X(452.7), 3.5, Y(69))); return smax(e, -(hypot(y, z) - 0.735), 0.01); };
const collar = (x, y, z) => { let e = cylX(x, y, z, X(473), X(490), 0, 0, 0.96, 0.05); for (const q of [476.5, 480.5, 484.5]) e = hunde(e, abs(x - X(q)) - 0.06, 0.16, 0.04); return smax(e, -(hypot(y, z) - 0.735), 0.01); };
const bocacha = (x, y, z) => {
  let e = cylX(x, y, z, X(489), X(520.5), 0, 0, 1.04, 0.1); const a = Math.atan2(z, y); e = hunde(e, abs(x - X(493.5)) - 0.05, 0.1, 0.03); for (let i = 0; i < 6; i++) { const q = i * Math.PI / 3 + Math.PI / 6, t = abs(((a - q + 3 * Math.PI) % (2 * Math.PI)) - Math.PI); e = smax(e, -max(capsula(x, t * 0.9, X(499.5), 0, X(513), 0, 0.17), 0.4 - hypot(y, z)), 0.03); }
  return smax(e, -(hypot(y, z) - (x > X(496) ? 0.66 : 0.45)), 0.03);
};
const tapon = (x, y, z) => { let e = cylX(x, y, z, X(489), X(499), 0, 0, 0.98, 0.08); const a = Math.atan2(z, y) / 0.2; e = hunde(e, max(abs(a - Math.round(a)) * 0.2 - 0.05, X(490) - x, x - X(498)), 0.05, 0.02); return smax(e, -(hypot(y, z) - 0.56), 0.02); };
/** Tapa trasera del cajón, donde iría la culata. */
const trasera = (x, y, z) => { let e = span(x, y, z, -0.42, 0.06, -3.55, 0.2, -1.5, 1.5, 0.12); e = hunde(e, max(rect(y, z, -2.9, -0.4, -1.05, 1.05, 0.2), x), 0.1, 0.03); return smin(e, max(hypot(y + 1.65, z) - 0.55, abs(x + 0.45) - 0.18), 0.05); };
/** Carril corto sobre la base de la mira, como el de una de las fotos. */
const riel = (x, y, z) => { let e = carril(x, y - 4.75, z, 23.6, 36.6, 24.6, 35.6, 1); e = min(e, span(x, y, z, 24, 36.2, 4.35, 4.9, -0.78, 0.78, 0.08), span(x, y, z, 24.4, 29.8, 3.2, 4.7, -1.62, -1.32, 0.05), span(x, y, z, 24.4, 29.8, 4.4, 4.7, -1.62, 0, 0.05)); return e; };

const C = (id, sdf, b, cell, tris, mat, o = {}) => ({ id, sdf, b, cell, tris, mat, ...o }), M = 'madera_ak', G = 'acero_ak', L = 'acero_claro';
const g = (t, x, y, w, h, s, o = {}) => rot(t, x, y, w, h, s, 'grab_w', { peso: 600, ...o });
export const PARTS = [
  C('cajon', A.cajon(false), [-0.1, 26.4, -3.95, 1.2, -1.75, 1.75], 0.038, 95000, G, { decals: [g('MINI DRACO', 22.6, -1.1, 3.4, 0.42, -1), g('CAL. 7.62x39', 22.6, -1.75, 3.1, 0.34, -1), g('CUGIR ROMANIA', 7.2, -1.1, 4.4, 0.36, -1), g('S', 14.3, 0.02, 0.24, 0.3, 1), g('F', 13.3, -2.3, 0.24, 0.32, 1)] }),
  C('tapa', A.tapa(true), [0.1, 24.7, 0, 3.6, -1.75, 1.75], 0.034, 90000, G), C('tope', A.tope, [-0.2, 1.4, 1, 2.2, -0.5, 0.5], 0.022, 5000, G),
  C('cerrojo', A.cerrojo(true), [12.4, 35.1, -0.9, 3.4, -1.4, 4], 0.034, 74000, 'acero_gris_ak', { extra: [A.CABEZA] }), C('muelle', A.muelle, [1, 15.8, 1.2, 2.6, -0.7, 0.7], 0.034, 18000, L), C('nucleo', A.nucleo, [2, 7.2, -2.9, -0.6, -1.2, 1.2], 0.06, 2500, 'polimero_negro'),
  C('canon', canon, [21.8, 41.9, -0.95, 0.95, -0.95, 0.95], 0.032, 34000, G), C('tubo', tubo, [30.2, 38.1, 1.4, 3.7, -1.1, 1.1], 0.032, 14000, G),
  C('bloque', A.bloqueMira, [23.4, 31, -1.3, 4.6, -1.7, 1.7], 0.032, 44000, G), C('mira_trasera', A.alzaMira, [23.2, 29.5, 4.1, 5.1, -0.9, 0.9], 0.02, 15000, G, { alcance: 5.4, decals: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => rot(String(n), 28.6 - n * 0.48, 0, 0.17, 0.3, 1, 'grab_w', { cara: 'arriba', peso: 700 })) }),
  C('mira_delantera', torre, [37.2, 40.4, -0.95, 5.5, -1, 1], 0.026, 34000, G), C('collar', collar, [40.2, 42, -1.05, 1.05, -1.05, 1.05], 0.024, 9000, G),
  C('bocacha', bocacha, [41.6, 44.7, -1.15, 1.15, -1.15, 1.15], 0.02, 20000, G), C('tapon', tapon, [41.6, 42.8, -1.1, 1.1, -1.1, 1.1], 0.022, 9000, G),
  C('guardamanos_inf', recta, [26.1, 40.6, -3.6, 2, -2.2, 2.2], 0.042, 70000, M), C('guardamanos_curvo', panza, [24.3, 40.6, -5, 2.5, -2.25, 2.25], 0.042, 80000, M), C('guardamanos_sup', superior, [27.9, 38.7, 1.5, 2.75, -1.9, 1.9], 0.036, 24000, M),
  C('trasera', trasera, [-0.8, 0.15, -3.7, 0.4, -1.6, 1.6], 0.032, 10000, G), C('empunadura', A.punoPlastico, [0, 7.5, -14.5, -3.6, -1.6, 1.6], 0.034, 110000, 'polimero_ak'),
  C('remaches', A.remaches(), [0, 26, -3.7, 0.3, -1.85, 1.85], 0.03, 9000, G),
  C('gatillo', A.gatillo, [8, 10.4, -6.6, -3.2, -0.5, 0.5], 0.026, 12000, G), C('guardamonte', A.guardamonte, [6.9, 13.2, -7.4, -3.4, -0.8, 0.8], 0.034, 18000, G), C('boton', A.palanca, [12.6, 14.9, -7.6, -3.2, -0.75, 0.75], 0.028, 12000, G),
  C('selector', A.ejeSelector, [5.6, 6.8, -1.6, -0.4, 1.3, 2], 0.024, 3000, G, { extra: [{ nodo: 'giro_izq', pivote: [...A.EJE, 0], sdf: A.hojaSelector, b: [-1.3, 10.7, -1.4, 2.3, 1.5, 2.1], cell: 0.026, tris: 22000, mat: G }] }),
  C('riel', riel, [23.4, 36.8, 3.1, 5.8, -1.75, 1.2], 0.036, 24000, G),
];
export const MODELOS = modelosDe(CARGADORES);
export const ESCALA = 0.62;
export const FUENTE = 'Bahnschrift, Arial';
export const MATERIALES = { grab_w: [0xa4a5a4, 0.3, 0.55, null, 0, { tinta: 0.85 }] };
