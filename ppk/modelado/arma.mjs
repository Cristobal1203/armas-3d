// Aspecto exterior de la Walther PPK. Volúmenes visuales: el interior es macizo y simplificado, sin mecanismo.
import { abs, max, min, hypot, atan2, cos, sin, PI, span, cylX, extrude, smin, smax, clamp, pz, discoZ, capsula, rect, hunde, resorteX, rot } from '../../tools/util.mjs';
import { modelosDe } from '../../tools/cargador-curvo.mjs';
import { exterior, hu } from '../../src/data/curvo.js';
import LOGO from '../../src/escenarios/logos/walther.js';
import { CARGADORES, INCL, ORIGEN } from '../datos/arma.js';
// Contornos en puntos de la foto lateral derecha, pasados a centímetros con el eje del cañón en y = 0.
const K = 0.0473, X = (p) => (p - 60) * K, Y = (q) => (130 - q) * K, px = (l, r = 0.06) => pz(l.map(([a, b, q = r]) => [X(a), Y(b), q]), r);
const CI = cos(INCL), SI = sin(INCL), ZM = exterior('380') + 0.04, HM = hu('380') + 0.05, enMag = (x, y) => { const a = x - ORIGEN[0], b = y - ORIGEN[1]; return [a * CI - b * SI, -a * SI - b * CI]; };
const hueco = (x, y, z) => { const [u, s] = enMag(x, y); return max(rect(u, z, -HM, HM, -ZM, ZM, 0.14), -0.6 - s); };
const rombos = (u, s, p = 0.15) => { const f = (q) => 1 - 2 * abs(q / p - Math.round(q / p)), a = u * 0.86 + s * 0.51, b = u * 0.86 - s * 0.51; return clamp(min(f(a), f(b)) * 1.8, 0, 1); };

// ---- Corredera ----
const PS = px([[118.5, 128, 0.12], [127, 104.6, 0.12], [371, 104.6, 0.2], [377, 112, 0.2], [377, 149, 0.2], [371, 156, 0.2], [198, 155.4, 0.03], [196, 159.4, 0.03], [120.5, 159.4, 0.04]]);
const PUERTA = px([[216, 107.5, 0.35], [274, 107.5, 0.5], [274, 136.5, 0.5], [216, 136.5, 0.35]]), DR = [X(127), Y(131)];
function corredera(x, y, z) {
  const az = abs(z), P = PS(x, y); let d = smin(max(extrude(P, z, 1.05, 0.05), y - 0.24), smax(max(P, y - 9), smax(hypot(y - 0.06, z) - 1.135, az - 0.985, 0.08), 0.06), 0.012); // costados planos y lomo redondo, más estrecho
  d = hunde(d, max(abs(y - 0.245) - 0.014, 0.75 - az), 0.025, 0.006);
  d = min(d, max(hypot(y, z) - 0.93, 14 - x, x - X(384.5))); if (x > X(378)) d = smax(d, hypot(y, z) - 0.93 + (x - X(381)) * 0.9, 0.03); // aro de la boca
  if (x < 6.3) { const m = (x - X(123)) / 0.134, f = abs(m - Math.round(m)) * 0.134; d = hunde(d, max(f - 0.034, X(121.5) - x, x - X(190.5), y - 0.2, 0.75 - az, z < 0 ? 0.15 - hypot(x - X(135), y - Y(152)) : -1), 0.05, 0.006); }   // estrías verticales
  d = smax(d, -max(PUERTA(x, y), 0.12 - z), 0.03); d = hunde(d, max(capsula(x, y, X(194), Y(126.5), X(217), Y(126.5), 0.12), 0.8 - z), 0.035, 0.008);                                  // ventana y extractor
  d = smax(d, -max(hypot(x - DR[0], y - DR[1]) - 0.43, 0.86 + z), 0.01);                                                                                                            // asiento del seguro
  d = smax(d, -cylX(x, y, z, 7.3, 20, 0, 0, 0.72, 0.02), 0.02); d = smax(d, -span(x, y, z, 7.3, 14.6, -1.5, 0, -0.72, 0.72, 0.05), 0.02); d = smax(d, -span(x, y, z, 1, 7.4, -1.6, -0.45, -0.72, 0.72, 0.06), 0.02);
  return smax(d, -span(x, y, z, -1, 3.35, -1.6, 0.52, -0.33, 0.33, 0.05), 0.02);                                                                                                   // paso del martillo
}
// Lomo: banda mate con rayado fino contra los reflejos
const estriaLomo = (x, y, z) => { let d = max(abs(z) - 0.36, abs(hypot(y - 0.06, z) - 1.135) - 0.012, X(146) - x, x - X(354)); const k = z / 0.09; return hunde(d, abs(k - Math.round(k)) * 0.09 - 0.014, 0.02, 0.004); };

// ---- Armazón ----
const FR = px([[60, 164, 0.1], [96, 150.4, 0.06], [118.4, 151, 0.03], [118.6, 160.2, 0.03], [197, 160.2, 0.03], [199, 156.2, 0.03], [359, 156.2, 0.04], [359, 159.5, 0.06], [345, 163, 0.25], [332, 170, 0.25], [222, 170.8, 0.12], [213, 174, 0.12], [211, 204, 0.4], [200, 222, 0.5], [190, 232, 0.5], [184, 247, 0.5], [165.5, 319, 0.1], [60, 319, 0.1], [80, 230, 0.4], [97, 206, 0.3], [97, 188, 0.3], [84, 178, 0.3], [64, 177, 0.15]]);
function armazon(x, y, z) {
  const az = abs(z), [u] = enMag(x, y), w = 1.03 - 0.2 * clamp((Y(163) - y) / 0.5, 0, 1); let d = extrude(FR(x, y), z, w, 0.05);
  if (y < Y(178)) d = smax(d, -1.66 - u, 0.05); if (y < Y(238)) d = smax(d, hypot(max(u - 1.05, 0) * 1.2, az) - 0.86, 0.06);      // el dorso lo ponen las cachas; frente redondeado
  d = smax(d, (az - (x - X(60)) * 0.42 - 0.55) * 0.92, 0.12);                                                                       // cola en punta
  d = min(d, max(cylX(x, y, z, 7.45, 9.3, 0, 0, 0.69, 0.03), y + 0.3)); d = min(d, span(x, y, z, 7.45, 9.3, -1.5, -0.45, -0.69, 0.69, 0.04)); // bloque del cañón
  d = smax(d, -(hypot(y, z) - 0.545), 0.01); d = smax(d, -span(x, y, z, 9.6, 14.2, -1.55, 0, -0.66, 0.66, 0.1), 0.02);
  d = smax(d, -hueco(x, y, z), 0.02); d = smax(d, -span(x, y, z, 0.8, 3.7, -2.4, 0, -0.33, 0.33, 0.05), 0.02); d = smax(d, -span(x, y, z, 7.3, 9.1, -2.6, -1.62, -0.42, 0.42, 0.05), 0.02);
  d = smax(d, -max(hypot(x - X(200), y - Y(167)) - 0.43, 0.7 + z), 0.01);                                                            // asiento del botón
  return d;
}
// Guardamonte: en la real bascula hacia abajo para desmontarla
const GD = px([[205, 212, 0.1], [207, 222.5, 0.3], [226, 226.5, 0.5], [256, 227.4, 0.5], [281, 220, 0.6], [296, 203, 0.6], [300.5, 186, 0.4], [308, 176.5, 0.4], [321, 170.9, 0.05], [205, 170.9, 0.05]]), HG = px([[214, 171, 0.05], [287, 171, 0.5], [292.5, 184, 0.6], [288.5, 202, 0.6], [273, 217.5, 0.6], [252, 222.3, 0.5], [226, 221, 0.5], [213, 211, 0.4]]);
const guarda = (x, y, z) => { let d = extrude(GD(x, y), z, 0.42 - 0.1 * clamp((Y(200) - y) / 1.2, 0, 1), 0.1); d = smax(d, -HG(x, y), 0.05); d = smax(d, X(211) - x - (y < Y(207) ? 9 : 0), 0.02); return smax(d, -span(x, y, z, 9, 12.2, Y(170), 3, -1, 1), 0.01); };

// ---- Cachas envolventes ----
const CP = px([[113, 167.5, 0.12], [188.5, 167.5, 0.12], [187, 178, 0.2], [180, 222, 1.2], [150.5, 313, 0.1], [146, 319.5, 0.25], [76, 320.5, 0.35], [67, 314, 0.35], [64.5, 303, 0.4], [71, 283, 1.4], [97, 218, 0.9], [102, 202, 0.7], [98, 188, 0.7], [104, 176, 0.3]]), CQ = px([[116, 172, 0.1], [184, 172, 0.1], [182, 184, 0.2], [175, 224, 1.2], [146, 312, 0.1], [82, 312, 0.2], [79, 300, 0.4], [87, 276, 1.4], [110, 218, 0.9], [114, 202, 0.7], [110, 188, 0.5]]);
const TO = [X(113), Y(250)], BA = [X(150), Y(186)], ZC = 1.33;
function cachas(x, y, z) {
  const az = abs(z), [u, s] = enMag(x, y), P = CP(x, y); let d = smax(P, az - ZC + 0.03 * u * u, 0.2); if (d > 0.4) return d;
  d = smax(d, hypot(max(P + 0.9, 0) * 1.12 * clamp((-0.5 - u) / 0.7, 0, 1), az) - 1.32, 0.14);                                                                     // dorso redondeado
  d = smax(d, -max(rect(u, z, -1.68, 4, -0.845, 0.845, 0.05), y - Y(178) + 0), 0.01); d = smax(d, -max(az - 1.045, Y(178) - y), 0.01);
  if (az < 0.9) return d; d = smax(d, -max(hypot(x - TO[0], y - TO[1]) - 0.36, 1.12 - az), 0.02); d = hunde(d, max(abs(hypot(x - TO[0], y - TO[1]) - 0.47) - 0.03, 0.9 - az), 0.03, 0.01);
  const q = CQ(x, y), ban = max(abs(x - BA[0]) - 1.22, abs(y - BA[1] + 0.03 * sin((x - BA[0]) * 2.4)) - 0.27); d = hunde(d, abs(q) - 0.022, 0.035, 0.008); const m = min(-q - 0.03, hypot(x - TO[0], y - TO[1]) - 0.55, ban - 0.04); d = hunde(d, abs(ban) - 0.02, 0.03, 0.008);
  return m > 0 ? d + 0.045 * min(1, m * 14) * (1 - rombos(u, s)) : d;
}
const tornillo = (x, y, z) => { const w = abs(z), a = x - TO[0], b = y - TO[1], r = hypot(a, b); let d = smax(max(r - 0.33, 0.95 - w), hypot(r, max(w - 0.95, 0)) - 0.42, 0.03); return smax(d, -max(abs(a * 0.8 + b * 0.6) - 0.045, 1.24 - w), 0.008); };

// ---- Cañón, muelle y relleno ----
function canon(x, y, z) {
  const r = hypot(y, z); let d = cylX(x, y, z, 7.42, 15.52, 0, 0, 0.535, 0.05); d = min(d, max(cylX(x, y, z, 7.42, X(274), 0, 0, 0.7, 0.03), 0.02 - y - 0)); d = smax(d, -max(rect(x, y, 7, 7.72, -1, 0.1, 0.1), r - 0.62), 0.02); // recámara con el calibre a la vista y rampa
  d = smax(d, -(r - 0.47 + (15.54 - x) * 1.1), 0.02); return smax(d, -max(r - 0.4 - 0.016 * clamp(cos(6 * (atan2(z, y) - x * 0.35)) * 2.5, -1, 1), 13 - x), 0.012);
}
const muelle = (x, y, z) => resorteX(x, y, z, 9.42, 14.55, 0.63, 0.045, 0.3);
const nucleo = (x, y, z) => { let d = span(x, y, z, 7.4, 9.0, -1.75, -0.93, -0.38, 0.38, 0.08); return hunde(d, max(abs(y + 1.35) - 0.08, 0.25 - abs(z)), 0.06); };

// ---- Mandos ----
const TR = px([[227, 170, 0.04], [257, 170, 0.06], [251, 178, 0.4], [248.5, 190, 0.8], [254, 204, 0.8], [268.5, 216.5, 0.05], [266, 219, 0.05], [250, 211, 0.9], [240, 194, 0.8], [236, 180, 0.4]]);
const gatillo = (x, y, z) => { let d = extrude(TR(x, y), z, 0.3, 0.07); const k = z / 0.12, f = abs(k - Math.round(k)) * 0.12; return hunde(d, max(f - 0.02, abs(z) - 0.22, X(243) - x, y - Y(178)), 0.025, 0.006); };
// Seguro en la corredera: tambor redondo y aleta estriada hacia delante
const tamborS = (x, y, z) => discoZ(x, y, z, ...DR, 0.4, -1.2, -0.8, 0.04);
const AL = pz([[-0.2, 0.34, 0.2], [0.3, 0.3, 0.1], [0.75, 0.3, 0.06], [1.95, 0.24, 0.1], [1.98, -0.3, 0.12], [0.75, -0.34, 0.06], [0.3, -0.3, 0.1], [-0.2, -0.34, 0.2]], 0.05);
const aleta = (x, y, z) => { let d = smin(extrude(hypot(x, y) - 0.42, z + 1.25, 0.09, 0.05), extrude(AL(x, y), z + 1.22 + max(0, x - 0.4) * 0.06, 0.1, 0.04), 0.03); d = min(d, max(hypot(x, y, (z + 1.05) * 1.4) - 0.5, z + 1.2)); for (let i = 0; i < 4; i++) d = hunde(d, max(abs(y - 0.18 + i * 0.13) - 0.028, 0.72 - x, z + 1.25), 0.05, 0.01); return d; };
const boton = (x, y, z) => { const a = x - X(200), b = y - Y(167), h = hypot(a, b), k = (q) => 1 - 2 * abs(q / 0.12 - Math.round(q / 0.12)); let d = extrude(h - 0.39, z + 1.0, 0.24, 0.05); if (h < 0.35 && z < -1.1) d += 0.03 * (1 - clamp(min(k(a), k(b)) * 1.8, 0, 1)); return d; };
// Martillo de anilla: gira sobre su eje cuando la corredera lo empuja
const MP = [X(118), Y(166)], AN = [X(102.5) - MP[0], Y(122) - MP[1]], BR = pz([[-0.3, -0.3, 0.2], [0.3, -0.3, 0.2], [0.33, 0.3, 0.2], [0.1, 1.25, 0.3], [-0.18, 1.72, 0.1], [-0.5, 1.95, 0.3], [-0.95, 1.72, 0.2], [-0.72, 1.2, 0.4], [-0.38, 0.5, 0.3]], 0.08);
const martillo = (x, y, z) => { const r = hypot(x - AN[0], y - AN[1]), a = atan2(y - AN[1], x - AN[0]), k = a / 0.17; let d = extrude(BR(x, y), z, 0.24, 0.04), an = extrude(r - 0.51, z, 0.24, 0.05); an = hunde(an, max(abs(k - Math.round(k)) * 0.17 * r - 0.02, 0.4 - r, a - 2.9, 0.5 - a), 0.035, 0.008); return smax(smin(d, an, 0.12), -(r - 0.23), 0.04); }, ejeMartillo = (x, y, z) => discoZ(x, y, z, ...MP, 0.11, -0.9, 0.9, 0.03);
const MT = px([[127, 106], [130, 98.6, 0.05], [140, 98.6, 0.05], [143.5, 106]], 0.03), MD = px([[354.5, 106], [358, 101.5, 0.1], [370, 100.6, 0.08], [373.5, 106]], 0.03);
const miraTra = (x, y, z) => smax(extrude(MT(x, y), z, 0.44, 0.04), -max(abs(z) - 0.12, 1.28 - y), 0.01), miraDel = (x, y, z) => extrude(MD(x, y), z, 0.13, 0.03);
const pasadores = (x, y, z) => min(discoZ(x, y, z, X(251), Y(162), 0.11, -1.04, 1.04, 0.02), discoZ(x, y, z, X(215), Y(215), 0.1, -0.47, 0.47, 0.02), discoZ(x, y, z, X(136), Y(163.4), 0.09, -1.04, 1.04, 0.02));

const C = (id, sdf, b, cell, tris, mat, o = {}) => ({ id, sdf, b, cell, tris, mat, ...o }), G = 'pavon_wm', L0 = LOGO.replace(/^<svg[^>]*>|<\/svg>$/g, ''), VB = [0, 0, 432.5, 127.2];
const tinta = (t, p, q, w, h, s = -1, o = {}) => rot(t, X(p), Y(q), w, h, s, 'grab_w', { peso: 500, ...o }), logo = (x, y, w, s, m) => rot('', x, y, w, w * 0.294, s, m, { svg: L0, vb: VB });
const CAL = { '32acp': ['Cal. 7,65 mm', '7,65'], 380: ['Cal. 9 mm kurz', '9 mm k'], '22lr': ['Cal. .22 l.r.', '.22 l.r.'], '25acp': ['Cal. 6,35 mm', '6,35'] };
export const PARTS = [
  C('armazon', armazon, [-0.2, 14.4, -9.1, 0.6, -1.1, 1.1], 0.024, 130000, 'pavon_w'),
  C('guardamonte', guarda, [6.6, 12.5, -4.8, -1.8, -0.5, 0.5], 0.02, 26000, 'pavon_w'),
  C('corredera', corredera, [2.5, 15.5, -1.6, 1.3, -1.15, 1.15], 0.021, 230000, 'pavon_w', { rugoso: (x, y) => 0.24 - y, matRugoso: 'pavon_wp',
    extra: [{ sdf: estriaLomo, b: [3.9, 14, 0.9, 1.3, -0.45, 0.45], cell: 0.02, tris: 14000, mat: 'pavon_wm' }],
    decals: [logo(X(318), Y(135.5), 1.75, -1, 'grab_w'), tinta('Made in W.Germany', 318, 148.5, 2.35, 0.23), tinta('Carl Walther Waffenfabrik Ulm/Do.', 240, 136.5, 4.15, 0.23), ...Object.entries(CAL).map(([c, [t]]) => tinta(`Modell PPK  ${t}`, 240, 148.5, 3.1, 0.23, -1, { cal: c })), rot('', X(135), Y(152), 0.2, 0.2, -1, 'rojo', { svg: '<circle cx="5" cy="5" r="5" fill="#fff"/>', vb: [0, 0, 10, 10] })] }),
  C('canon', canon, [7.3, 15.6, -0.8, 0.8, -0.8, 0.8], 0.02, 46000, 'acero_w', { decals: Object.entries(CAL).map(([c, [, t]]) => rot(t, 9, 0.3, 1.5, 0.26, 1, 'grab_w', { cal: c, peso: 600 })) }),
  C('muelle', muelle, [9.3, 14.7, -0.75, 0.75, -0.75, 0.75], 0.022, 15000, 'acero_claro'), C('nucleo', nucleo, [7.3, 9.1, -1.85, -0.85, -0.45, 0.45], 0.03, 2500, 'polimero_negro'),
  C('cachas', cachas, [0, 6.3, -9.2, -1.6, -1.4, 1.4], 0.023, 230000, 'baquelita_w', { alcance: 2.4, decals: [1, -1].map((s) => logo(...BA, 2.2, s, 'relieve_w')) }),
  C('tornillo', tornillo, [2, 3, -6.2, -5.2, -1.4, 1.4], 0.016, 6000, G),
  C('gatillo', gatillo, [7.7, 10, -4.3, -1.8, -0.35, 0.35], 0.016, 14000, G),
  C('selector', tamborS, [2.7, 3.7, -0.5, 0.45, -1.3, -0.7], 0.018, 2500, G, { extra: [{ nodo: 'giro_izq', pivote: [...DR, 0], sdf: aleta, b: [-0.6, 2.1, -0.6, 0.6, -1.5, -0.95], cell: 0.017, tris: 14000, mat: G }] }),
  C('boton', boton, [6.1, 7.1, -2.3, -1.3, -1.3, -0.7], 0.016, 7000, G),
  C('martillo', ejeMartillo, [2.5, 3, -1.9, -1.5, -1, 1], 0.02, 1500, G, { extra: [{ nodo: 'martillo_eje', pivote: [...MP, 0], sdf: martillo, b: [-1.4, 0.5, -0.5, 2.8, -0.35, 0.35], cell: 0.016, tris: 18000, mat: G }] }),
  C('mira_trasera', miraTra, [3, 4.1, 1, 1.6, -0.55, 0.55], 0.014, 5000, G), C('mira_delantera', miraDel, [13.8, 15, 1, 1.5, -0.25, 0.25], 0.013, 4000, G),
  C('pasadores', pasadores, [3.3, 9.3, -4.3, -1.3, -1.1, 1.1], 0.02, 2500, G),
];
export const MODELOS = modelosDe(CARGADORES);
export const ESCALA = 1;
export const FUENTE = 'Bahnschrift, Arial';
/** Rótulos finos en gris claro, como los de la foto, y emblema de las cachas en su mismo negro. */
export const MATERIALES = { grab_w: [0xaeb0b2, 0.4, 0.42, null, 0, { tinta: 0.85 }], relieve_w: [0x2b2b2e, 0, 0.32, null, 0, { tinta: 0.9 }] };
