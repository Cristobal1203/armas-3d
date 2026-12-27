// Aspecto exterior de la Colt 1911 Government del .45 ACP. Volúmenes visuales: el interior es macizo y simplificado, sin mecanismo.
import { abs, max, min, hypot, atan2, cos, sin, PI, span, cylX, extrude, smin, smax, clamp, pz, discoZ, capsula, rect, hunde, resorteX, rot } from '../../tools/util.mjs';
import { modelosDe } from '../../tools/cargador-curvo.mjs';
import { exterior, hu } from '../../src/data/curvo.js';
import LOGO from '../../src/escenarios/logos/colt.js';
import { CARGADORES, INCL, ORIGEN } from '../datos/arma.js';
// Contornos en puntos de la foto lateral derecha, pasados a centímetros con el eje del cañón en y = 0.
const K = 0.0505, X = (p) => (p - 50) * K, Y = (q) => (118 - q) * K, px = (l, r = 0.06) => pz(l.map(([a, b, q = r]) => [X(a), Y(b), q]), r);
const CI = cos(INCL), SI = sin(INCL), ZM = exterior('45acp') + 0.05, HM = hu('45acp') + 0.06, enMag = (x, y) => { const a = x - ORIGEN[0], b = y - ORIGEN[1]; return [a * CI - b * SI, -a * SI - b * CI]; };
const hueco = (x, y, z) => { const [u, s] = enMag(x, y); return max(rect(u, z, -HM, HM, -ZM, ZM, 0.16), -0.6 - s); };
/** Picado en rombos, de 0 a 1. */
const rombos = (u, s, p = 0.17) => { const f = (q) => 1 - 2 * abs(q / p - Math.round(q / p)), a = u * 0.86 + s * 0.51, b = u * 0.86 - s * 0.51; return clamp(min(f(a), f(b)) * 1.8, 0, 1); };

// ---- Corredera ----
const PS = px([[51, 149, 0.03], [66, 95, 0.12], [433.5, 95, 0.03], [433.5, 140, 0.03], [396, 137, 0.35], [378, 145.5, 0.35], [352, 149, 0.05]]), NC = -1.56, NR = 0.93;
const PUERTA = px([[190, 60], [251, 60], [251, 123, 0.12], [243, 126, 0.12], [198, 126, 0.12], [190, 123, 0.12]]), MU1 = [9.8, 0.2], MU2 = px([[158, 141, 0.05], [173, 141, 0.05], [175, 152], [156, 152]]);
const redonda = (y, z) => (y > 0.3 ? hypot(y - 0.02, z) - 1.155 : abs(z) - 1.165);
function corredera(x, y, z) {
  const az = abs(z); let d = smax(extrude(PS(x, y), z, 1.165, 0.03), redonda(y, z), 0.015);
  d = smin(d, smax(max(hypot(y - NC, z) - NR, y + 0.4), max(14.6 - x, x - X(432)), 0.04), 0.05);       // tubo del muelle
  d = hunde(d, max(abs(y - 0.31) - 0.012, 0.6 - az), 0.018, 0.006);                                        // línea entre lomo y costado
  if (x < 5.4) { const m = (x - X(85.5)) / 0.164, f = abs(m - Math.round(m)) * 0.164; d = hunde(d, max(f - 0.041, X(84) - x, x - X(150.5), y - Y(110.5), 0.5 - az), 0.06, 0.008); } // estrías verticales
  d = smax(d, -max(PUERTA(x, y), -0.38 - z), 0.02); d = hunde(d, max(PUERTA(x, y) - 0.04, 0.8 - z), 0.025, 0.02);
  d = smax(d, -max(hypot(x - MU1[0], y + 1.6) - MU1[1], z + 0.9), 0.012); d = smax(d, -max(MU2(x, y), z + 0.85), 0.015); // muescas del lado izquierdo
  d = smax(d, -span(x, y, z, 1.35, 14.9, -1.8, -0.4, -0.9, 0.9, 0.1), 0.02); d = smax(d, -cylX(x, y, z, 6.3, 20, 0, 0, 0.92, 0.02), 0.02); d = smax(d, -cylX(x, y - NC, z, 14, 20, 0, 0, 0.7, 0.02), 0.02);
  d = smax(d, -span(x, y, z, -1, 1.5, -1.8, -0.62, -0.42, 0.42, 0.06), 0.02);                              // paso del martillo
  if (x < 1.2) { const q = x - (0.86 - (Y(95) - y) * 0.278); for (const w of [0.47]) d = smax(d, -max(abs(az - w) - 0.018, abs(q) - 0.06, y - 0.62), 0.006); d = smax(d, -max(hypot(y, z) - 0.11, q - 0.08), 0.01); const e = hypot(y - 0.05, z - 0.78); d = smax(d, -max(abs(e - 0.2) - 0.015, abs(q) - 0.05), 0.006); } // tapa del percutor y cola del extractor
  return d;
}
// ---- Casquillo del cañón y tapón del muelle ----
const casquillo = (x, y, z) => { let d = min(cylX(x, y, z, 17.6, 19.4, 0, 0, 0.905, 0.03), max(smin(hypot(y, z) - 1.0, max(hypot(y - NC * 0.62, z) - 0.72, y - 0), 0.25), abs(x - 19.46) - 0.075)); d = smax(d, -max(hypot(y - NC, z) - 0.62, x - 19.2), 0.01); return smax(d, -(hypot(y, z) - 0.755), 0.012); };
const tapon = (x, y, z) => { const r = hypot(y - NC, z); let d = cylX(x, y - NC, z, 16.4, 19.42, 0, 0, 0.6, 0.06); d = smax(d, -max(r - 0.44, 19.2 - x), 0.02); return smax(d, -max(r - 0.5, x - 18.9), 0.02); };

// ---- Armazón ----
const FR = px([[60, 150.6, 0.03], [350, 150.6, 0.03], [350, 173, 0.06], [264, 173.5, 0.35], [244, 182, 0.4], [178, 190, 0.2], [160, 222, 0.4], [150, 240, 0.1], [112, 356, 0.05], [116, 361, 0.05], [27, 351, 0.05], [60, 252, 0.03], [69, 212, 0.4], [76, 186, 0.4], [60, 172, 0.2]]);
const GD = px([[176, 176], [268, 173, 0.05], [251, 181, 0.45], [247.5, 200, 0.3], [243, 223, 0.45], [231, 235, 0.45], [210, 239, 0.3], [150, 240, 0.1]]), HG = px([[178, 178, 0.1], [234, 178, 0.45], [240, 190, 0.4], [238.5, 214, 0.45], [228, 226, 0.45], [210, 230, 0.4], [180, 229, 0.35], [166, 219, 0.2], [166, 184]]);
function armazon(x, y, z) {
  const az = abs(z), [u] = enMag(x, y), w = 1.03 - 0.07 * clamp((-2.6 - y) / 0.8, 0, 1); let d = extrude(FR(x, y), z, w, 0.05); if (y < -5.2) d = smax(d, hypot(max(u - 1.15, 0), az) - 1.02, 0.08); // frente redondeado
  d = smax(d, (az - y - 3.5 - max(0, 12 - x) * 0.5) * 0.707, 0.15);                                         // panza del guardapolvo
  d = smin(d, extrude(GD(x, y), z, 0.5, 0.12), 0.1); d = smax(d, -HG(x, y), 0.05);   // guardamonte, después de los recortes del cuerpo
  d = smax(d, -max(hypot(y - NC, z) - NR - 0.03, 10.2 - x), 0.02); d = smax(d, -hueco(x, y, z), 0.02); d = smax(d, -span(x, y, z, 1.6, 10.4, -2.35, 0, -0.78, 0.78, 0.1), 0.03); d = smax(d, -span(x, y, z, -1, 1.9, -3.4, 0, -0.42, 0.42, 0.05), 0.02);
  d = hunde(d, max(hypot(x - X(155), y - Y(217)) - 0.42, 0.7 + z), 0.05, 0.02);
  d = hunde(d, max(smin(hypot(x - X(157), y - Y(214)) - 0.42, capsula(x, y, X(145), Y(211), X(168), Y(209), 0.2), 0.08), 0.7 - z), 0.02, 0.01); // contorno del lado derecho
  return smax(d, -max(hypot(x - X(213), y - Y(160)) - 0.27, 0.99 - az), 0.01);
}
// Dorso inferior, con estrías verticales
const DS = px([[46, 250, 0.05], [60, 251, 0.03], [27.5, 350, 0.05], [9.5, 347, 0.12], [13, 336, 0.3], [31, 292, 1.2]]);
function dorso(x, y, z) { let d = extrude(DS(x, y), z, 0.92, 0.22); const k = z / 0.155, f = abs(k - Math.round(k)) * 0.155, e = -DS(x, y), [u] = enMag(x, y); d = hunde(d, max(f - 0.03, abs(z) - 0.7, y - Y(262), Y(338) - y, u + 1.6), 0.045, 0.008); d = smax(d, -max(hypot(x - X(24), y - Y(341)) - 0.13, 0.87 - abs(z)), 0.01); return e > 9 ? 9 : d; }
// Cola: el seguro de empuñadura de la real
const CT = px([[9, 163, 0.08], [17, 160.5, 0.1], [36, 166, 0.6], [58, 172, 0.3], [70, 172, 0.1], [78, 186, 0.2], [70, 214, 0.4], [61, 251, 0.03], [36, 250, 0.1], [37, 240, 0.2], [50, 218, 0.7], [53, 203, 0.7], [44, 189, 0.6], [26, 176, 0.6], [11, 169, 0.12]]);
function cola(x, y, z) { let d = smax(CT(x, y), abs(z) - 1.0 + 0.36 * clamp((0.2 - x) / 1.8, 0, 1), 0.2); return smax(d, -max(abs(z) - 0.42, Y(171) - y, x - 1.2, -9), 0.05); }

// ---- Cachas ----
const PN = px([[93, 162, 0.12], [142, 162, 0.15], [149, 167, 0.1], [133, 221, 1.2], [94, 357, 0.12], [29, 349, 0.15], [27, 340, 0.15], [62, 246, 0.6], [80, 200, 0.8]]), T1 = [X(113), Y(184)], T2 = [X(60), Y(330)], US = [T1, T2].map((p) => enMag(...p)), MED = [X(103), Y(247)];
function base(x, y, z, Z) { const az = abs(z), [u] = enMag(x, y); let d = smax(max(PN(x, y), 0.965 - az), az - Z + 0.05 * (u / 1.3) ** 2, 0.16); for (const t of [T1, T2]) d = smax(d, -max(hypot(x - t[0], y - t[1]) - 0.34, Z - 0.12 - az), 0.02); return d; }
function cachas(x, y, z) { // palisandro: orla lisa y un rombo liso en cada tornillo
  let d = base(x, y, z, 1.6); if (abs(z) < 1.2 || d < -0.12) return d; const [u, s] = enMag(x, y), q = PN(x, y), dia = min(...US.map(([a, b]) => abs(u - a) / 0.78 + abs(s - b) / 1.5 - 1)) * 0.62; const m = min(-q - 0.17, dia);
  d = hunde(d, abs(m) - 0.02, 0.03, 0.01); return m > 0.02 ? d + 0.05 * min(1, (m - 0.02) * 12) * (1 - rombos(u, s)) : d;
}
function goma(x, y, z) { let d = base(x, y, z, 1.66); if (abs(z) < 1.2 || d < -0.12) return d; const [u, s] = enMag(x, y), q = PN(x, y), r = hypot(x - MED[0], y - MED[1]), t = min(...[T1, T2].map((p) => hypot(x - p[0], y - p[1]))) - 0.5, m = min(-q - 0.1, r - 0.62, t); d = hunde(d, abs(r - 0.6) - 0.025, 0.05, 0.012); return m > 0 ? d + 0.06 * min(1, m * 14) * (1 - rombos(u, s, 0.21)) : d; }
const tornillos = (x, y, z) => { const w = abs(z); let d = 9; for (const [i, t] of [T1, T2].entries()) { const a = x - t[0], b = y - t[1], r = hypot(a, b), g = i ? 0.5 : -0.25; let e = smax(max(r - 0.3, 1.2 - w), hypot(r, max(w - 1.0, 0)) - 0.665, 0.03); e = smax(e, -max(abs(a * cos(g) + b * sin(g)) - 0.045, 1.52 - w), 0.008); d = min(d, e); } return d; };

// ---- Cañón e interior simplificado ----
function canon(x, y, z) {
  const r = hypot(y, z), n = 8; let d = cylX(x, y, z, 7.05, 10.6, 0, 0, 0.88, 0.03); d = smin(d, cylX(x, y, z, 10, 19.62, 0, 0, 0.735, 0.05), 0.05); for (const c of [10.9, 11.35]) d = hunde(d, abs(x - c) - 0.1, 0.05, 0.02);
  d = min(d, span(x, y, z, 7.05, 9.7, -1.25, -0.3, -0.42, 0.42, 0.06)); d = min(d, span(x, y, z, 6.72, 7.3, 0.35, 0.8, -0.3, 0.3, 0.05));  // resalte trasero
  d = smax(d, -(r - 0.66 + (19.64 - x) * 1.2), 0.02); return smax(d, -max(r - 0.555 - 0.02 * clamp(cos(6 * (atan2(z, y) - x * 0.3)) * 2.5, -1, 1), 17 - x), 0.012);
}
const muelle = (x, y, z) => { const q = y - NC; return min(cylX(x, q, z, 9.2, 13.4, 0, 0, 0.3, 0.04), cylX(x, q, z, 9.1, 9.5, 0, 0, 0.6, 0.04), resorteX(x, q, z, 9.5, 18.8, 0.44, 0.052, 0.36)); };
const nucleo = (x, y, z) => { let d = span(x, y, z, 7.2, 8.8, -2.3, -1.45, -0.7, 0.7, 0.12); for (let i = 0; i < 2; i++) d = hunde(d, max(abs(y + 1.7 + i * 0.36) - 0.08, 0.4 - abs(z)), 0.08); return d; };

// ---- Mandos ----
const TR = px([[166, 180, 0.04], [186, 180, 0.12], [182.5, 192, 0.6], [183.5, 207, 0.6], [190, 220, 0.12], [186.5, 224, 0.06], [172, 224, 0.1], [166, 214, 0.1]]);
const gatillo = (x, y, z) => { let d = extrude(TR(x, y), z, 0.33, 0.05); const k = z / 0.1, f = abs(k - Math.round(k)) * 0.1; return hunde(d, max(f - 0.018, abs(z) - 0.27, X(180) - x, abs(y - Y(201)) - 0.95), 0.025, 0.006); };
const EJE = [X(60), Y(173)], pe = (l, r) => pz(l.map(([a, b, q = r]) => [X(a) - EJE[0], Y(b) - EJE[1], q]), r), PALA = pe([[52, 172, 0.1], [57, 158, 0.15], [74, 151, 0.12], [99, 151, 0.06], [99, 158, 0.06], [83, 163, 0.3], [71, 180, 0.2], [58, 181, 0.15]]), DEDO = pe([[78, 152, 0.05], [106, 150, 0.08], [108, 156, 0.08], [84, 163, 0.12]]);
const ejeSeguro = (x, y, z) => discoZ(x, y, z, ...EJE, 0.14, -1.1, 1.1, 0.03);
const palanca = (x, y, z) => { let d = extrude(PALA(x, y), z + 1.13, 0.09, 0.03); d = smin(d, extrude(DEDO(x, y), z + 1.33, 0.27, 0.05), 0.05); for (let i = 0; i < 7; i++) d = hunde(d, max(abs(x - 1.1 - i * 0.17) - 0.03, z + 1.24, 0.72 - y), 0.045, 0.01); return min(d, extrude(hypot(x, y) - 0.2, z + 1.2, 0.08, 0.03)); };
const RT = px([[218, 156, 0.1], [214, 166, 0.15], [204, 168, 0.2], [186, 162, 0.3], [152, 162, 0.08], [151, 152.5, 0.05], [186, 152.5, 0.06], [206, 152.5, 0.1]]), RD = px([[150, 152], [178, 152, 0.05], [174, 162, 0.05], [150, 163]], 0.05);
const reten = (x, y, z) => { let d = extrude(RT(x, y), z + 1.12, 0.09, 0.03); d = smin(d, extrude(RD(x, y), z + 1.3, 0.24, 0.05), 0.04); for (let i = 0; i < 6; i++) d = hunde(d, max(abs(x - X(154) - i * 0.18) - 0.03, z + 1.4), 0.045, 0.01); return min(d, discoZ(x, y, z, X(213), Y(160), 0.25, -1.1, 1.1, 0.05)); };
const boton = (x, y, z) => { const a = x - X(155), b = y - Y(217), h = hypot(a, b), k = (q) => 1 - 2 * abs(q / 0.14 - Math.round(q / 0.14)); let d = extrude(h - 0.38, z + 1.1, 0.32, 0.05); if (h < 0.36 && z < -1.3) d += 0.035 * (1 - clamp(min(k(a), k(b)) * 1.8, 0, 1)); let q = extrude(h - 0.3, z - 0.9, 0.16, 0.03); q = smax(q, -max(abs(a * 0.8 + b * 0.6) - 0.04, 1.0 - z), 0.008); return min(d, q); };
// Martillo clásico de espolón: gira sobre su eje cuando la corredera lo empuja
const MP = [0.82, -2.42], MA = pz([[-0.3, -0.35, 0.2], [0.32, -0.35, 0.2], [0.36, 0.3, 0.2], [0.02, 1.2, 0.5], [-0.33, 1.75, 0.2], [-0.36, 2.72, 0.06], [-0.52, 2.86, 0.08], [-0.9, 2.8, 0.3], [-1.55, 2.98, 0.3], [-2.02, 2.96, 0.1], [-2.06, 2.82, 0.08], [-1.5, 2.52, 0.4], [-1.02, 2.15, 0.35], [-0.86, 1.6, 0.4], [-0.44, 0.6, 0.4]], 0.1);
const martillo = (x, y, z) => { let d = extrude(MA(x, y), z, 0.36, 0.04); if (x < -0.85) { const k = x / 0.11; d = hunde(d, max(abs(k - Math.round(k)) * 0.11 - 0.02, 2.6 - y), 0.03, 0.008); } return d; }, ejeMartillo = (x, y, z) => discoZ(x, y, z, ...MP, 0.12, -1.0, 1.0, 0.03);

// ---- Miras ----
const MT = px([[80, 100, 0.01], [80, 86, 0.03], [83, 84, 0.03], [92, 84.5, 0.03], [97, 93, 0.04], [97, 100]], 0.02), MD = px([[407, 99], [410, 91, 0.05], [420, 86.3, 0.1], [427, 87.5, 0.04], [428, 99]], 0.02);
const miraTra = (x, y, z) => { let d = smax(extrude(MT(x, y), z, 0.76, 0.03), abs(z) * 0.8 + y * 0.6 - 1.44, 0.02); return smax(d, -max(abs(z) - 0.16, 1.36 - y), 0.008); };
const miraDel = (x, y, z) => { let d = extrude(MD(x, y), z, 0.155, 0.02); if (x > 18.35) { const k = y / 0.075; d = hunde(d, max(abs(k - Math.round(k)) * 0.075 - 0.015), 0.012, 0.004); } return d; };
const pasadores = (x, y, z) => min(discoZ(x, y, z, X(24), Y(341), 0.12, -0.93, 0.93, 0.02), discoZ(x, y, z, X(172), Y(169), 0.09, -1.06, 1.06, 0.02));

const C = (id, sdf, b, cell, tris, mat, o = {}) => ({ id, sdf, b, cell, tris, mat, ...o }), G = 'mando_c';
const punto = (x, y, z, s) => ({ plano: { x, y, z, w: s, h: s, r: 1 }, mat: 'punto_blanco' });
const tinta = (t, p, q, w, h, s = 1, o = {}) => rot(t, X(p), Y(q), w, h, s, 'grab_c', { peso: 600, ...o });
/** Rótulo de la corredera: letras estrechas de contorno, con el «TM» arriba. */
const ROTULO = '<text x="14" y="88" font-family="Bahnschrift, Arial" font-weight="400" font-stretch="semi-condensed" font-size="108" letter-spacing="34" fill="none" stroke="#fff" stroke-width="4.5">COLT M1991A1</text><text x="1000" y="42" font-family="Bahnschrift, Arial" font-size="44" fill="#fff">TM</text>';
const interior = LOGO.replace(/^<svg[^>]*>|<\/svg>$/g, '');
export const PARTS = [
  C('armazon', armazon, [-1.4, 15.3, -12.5, -1.5, -1.1, 1.1], 0.028, 130000, 'inox_a', { decals: [tinta("COLT'S PT.F.A. MFG. CO. HARTFORD, CONN. U.S.A.", 131, 154.3, 4.9, 0.15)] }),
  C('dorso', dorso, [-2.3, 0.7, -12, -6.4, -1, 1], 0.024, 26000, 'inox_m'), C('cola', cola, [-2.3, 1.6, -6.9, -2, -1.1, 1.1], 0.026, 22000, 'inox_m'),
  C('corredera', corredera, [-0.2, 19.5, -2.6, 1.3, -1.25, 1.25], 0.023, 210000, 'inox_c', { rugoso: (x, y, z) => (y > 0.32 || abs(z) < 1.08 ? -1 : 1), matRugoso: 'inox_m', decals: [tinta('COLT GOVERNMENT MODEL', 224, 136, 3.95, 0.21), rot('', 9.5, -0.32, 5.5, 0.5, -1, 'grab_c', { svg: ROTULO, vb: [0, 0, 1100, 100] })] }),
  C('casquillo', casquillo, [17.5, 19.7, -2.4, 1.1, -1.1, 1.1], 0.02, 16000, 'inox_m'), C('tapon', tapon, [16.3, 19.5, -2.3, -0.9, -0.7, 0.7], 0.02, 9000, 'inox_m'),
  C('canon', canon, [6.6, 19.8, -1.35, 0.95, -0.95, 0.95], 0.022, 46000, 'inox_p', { decals: [rot('COLT .45 AUTO', 8.55, 0, 1.75, 0.22, 1, 'grab_c', { cara: 'arriba', peso: 600 })] }),
  C('muelle', muelle, [9, 18.95, -2.3, -0.9, -0.7, 0.7], 0.022, 15000, 'acero_claro'), C('nucleo', nucleo, [7.1, 8.9, -2.4, -1.35, -0.8, 0.8], 0.035, 2500, 'polimero_negro'),
  C('cachas', cachas, [-1.4, 5.2, -12.2, -2.1, -1.7, 1.7], 0.026, 210000, 'palisandro'), C('cachas_goma', goma, [-1.4, 5.2, -12.2, -2.1, -1.75, 1.75], 0.028, 190000, 'goma', { decals: [1, -1].map((s) => rot('', ...MED, 0.95, 0.56, s, 'grabado', { svg: interior, vb: [0, 0, 470, 312] })) }),
  C('tornillos', tornillos, [0.1, 3.6, -11.1, -2.9, -1.75, 1.75], 0.018, 9000, 'inox_p'),
  C('gatillo', gatillo, [5.7, 7.3, -5.6, -3, -0.4, 0.4], 0.016, 12000, G),
  C('selector', ejeSeguro, [0.2, 0.8, -3, -2.5, -1.15, 1.15], 0.02, 2000, G, { extra: [{ nodo: 'giro_izq', pivote: [...EJE, 0], sdf: palanca, b: [-0.6, 2.7, -0.6, 1.4, -1.7, -1], cell: 0.019, tris: 11000, mat: G }] }),
  C('reten', reten, [4.9, 8.7, -2.7, -1.6, -1.65, 1.2], 0.02, 12000, G), C('boton', boton, [4.8, 5.8, -5.5, -4.5, -1.5, 1.15], 0.017, 9000, G),
  C('martillo', ejeMartillo, [0.6, 1.05, -2.65, -2.2, -1.1, 1.1], 0.02, 1500, G, { extra: [{ nodo: 'martillo_eje', pivote: [...MP, 0], sdf: martillo, b: [-2.2, 0.5, -0.5, 3.15, -0.45, 0.45], cell: 0.018, tris: 16000, mat: G }] }),
  C('mira_trasera', miraTra, [1.4, 2.5, 0.8, 1.8, -0.85, 0.85], 0.015, 9000, 'acero_negro', { extra: [punto(X(80) - 0.012, 1.42, 0.4, 0.17), punto(X(80) - 0.012, 1.42, -0.4, 0.17)] }), C('mira_delantera', miraDel, [17.9, 19.2, 0.9, 1.7, -0.25, 0.25], 0.013, 5000, 'acero_negro', { extra: [punto(X(411.5) - 0.01, 1.43, 0, 0.17)] }),
  C('pasadores', pasadores, [-1.5, 6.4, -11.5, -2.4, -1.15, 1.15], 0.022, 2500, 'inox_p'),
];
export const MODELOS = modelosDe(CARGADORES);
export const ESCALA = 1;
export const FUENTE = 'Bahnschrift, Arial';
/** Grabado hundido del tono del acero, emblema de las cachas de goma en el mismo negro y goma mate. */
export const MATERIALES = { grab_c: [0x39393b, 0.7, 0.42, null, 0, { tinta: 0.85 }], grabado: [0x202123, 0, 0.6, null, 0, { tinta: 0.8 }], goma: [0x1c1d1e, 0, 0.8, 'polimero', 0.4] };
