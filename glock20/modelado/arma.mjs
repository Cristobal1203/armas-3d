// Aspecto exterior de la Glock 20 Gen4. Volúmenes visuales: el interior es macizo y simplificado, sin mecanismo.
// Es una Glock de armazón grande: parte de los contornos de la 18C, llevados a las medidas de la 20, con corredera, cañón, armazón, botón y marcas propios.
import { abs, max, min, hypot, atan2, sin, cos, span, cylX, extrude, smin, smax, clamp, rect, hunde, alza, rot } from '../../tools/util.mjs';
import { smoothstep } from '../../tools/sdf.mjs';
import { modelosDe } from '../../tools/cargador-curvo.mjs';
import { exterior, hu } from '../../src/data/curvo.js';
import { PARTS as G18, X, Y, px, cada, PS, FR, HU, PUL, RTN, PAL, BT, EJES, TR, lobulo, hombro } from '../../glock18/modelado/arma.mjs';
import { INCL as I18, ORIGEN as O18 } from '../../glock18/datos/arma.js';
import { CARGADORES, INCL, ORIGEN, LOGO } from '../datos/arma.js';
export const ESCALA = 1;
/** De la 18C a la 20: 193 mm de corredera en vez de 186; por debajo del guardamonte se acorta para no pasar de 140 mm de alto. */
const K = 1.0365, YC = -5.8, BAJA = 1.028, yDe = (y) => (y > YC ? y / K : YC / K + (y - YC) * BAJA), aY = (v) => (v > YC / K ? v * K : YC + (v - YC / K) / BAJA);
/** Ensancha por fuera, 1 mm por lado, sin tocar los huecos interiores: la corredera real mide 28,5 mm. */
const ancha = (f) => (x, y, z) => f(x, y, z - Math.sign(z) * 0.1 * smoothstep(0.98, 1.36, abs(z)));

// ---- Corredera: cerrada por arriba y con nueve estrías a cada lado ----
function corredera(x, y, z) {
  const az = abs(z); let d = smax(extrude(PS(x, y), z, 1.275, 0.05), hombro(y, z), 0.09); d = smax(d, (az * 0.94 + (x - 18.62) * 0.5 - 1.0) * 0.94, 0.08);
  if (x > 16) d = min(d, smax(lobulo(y, z), max(17.95 - x, x - 18.6, y + 0.9), 0.04)); if (d > 0.4) return d;
  if (x > 0.5 && x < 4.8) d = hunde(d, max(cada(x - 1.02, 0.425) - 0.115, 0.82 - x, x - 4.56, 0.95 - az, y - 0.83), 0.065, 0.012);
  d = smax(d, -max(rect(x, y, 7.42, 10.5, 0.02, 3, 0.1), -0.6 - z), 0.015); d = hunde(d, max(rect(x, y, 7.28, 10.64, -0.1, 3, 0.14), 0.9 - z), 0.025, 0.012);   // ventana de expulsión, algo más larga por el 10 mm
  d = smax(d, -max(cylX(x, y, z, 7.4, 20, 0, 0, 0.705)), 0.02); d = smax(d, -span(x, y, z, 7.45, 17.7, -2, 0.42, -0.94, 0.94, 0.08), 0.03);
  d = smax(d, -cylX(x, y, z, 16, 20, -1.36, 0, 0.4), 0.015); d = smax(d, -max(rect(x, y, 5.62, 7.55, 0.29, 0.62, 0.03), 1.1 - z), 0.01);
  d = smax(d, -span(x, y, z, -0.5, 0.13, -1.3, 0.8, -0.78, 0.78, 0.06), 0.01);
  if (y < -0.9) { d = smax(d, -max(rect(x, y, X(955), X(868), -2, Y(271), 0.03), 0.98 - az), 0.02); d = smax(d, -max((Y(283) + clamp((x - X(868)) * -0.075 + 0.12, 0, 0.12)) - y, X(868) - x, x - X(700), 0.98 - az), 0.02); }
  return d;
}
// ---- Cañón: liso, sin ranuras, con el ánima de 10 mm de perfil hexagonal ----
function canon(x, y, z) {
  const r = hypot(y, z); let d = cylX(x, y, z, 8, 18.8, 0, 0, 0.675, 0.06);
  let b = smax(span(x, y, z, 7.5, 10.44, -0.75, 1.075, -0.84, 1.16, 0.05), hombro(y, z), 0.05); b = smax(b, -max(rect(x, y, 7, 7.8, 0.5, 2, 0.05), abs(z) - 0.08), 0.02); b = hunde(b, max(abs(x - 10.18) - 0.018, 0.6 - y), 0.02, 0.006); d = smin(d, b, 0.06);
  const th = atan2(z, y); d = smax(d, -max(r - 0.482 - 0.016 * cos(6 * (th + x * 0.22)), 12.63 - x), 0.016); return smax(d, -(r - 0.53 + (18.8 - x) * 0.9) * 0.74, 0.02);
}
// ---- Armazón Gen4: cuadritos en relieve en los costados, el frente y el dorso ----
const CI18 = cos(I18), SI18 = sin(I18), enMag = (x, y) => { const a = x - O18[0], b = y - O18[1]; return [a * CI18 - b * SI18, -a * SI18 - b * CI18]; };
const TEX = px([[1312, 652, 0.1], [1420, 622, 0.4], [1600, 596, 0.12], [1652, 690, 0.8], [1762, 910, 1.2], [1846, 1108, 0.12], [1446, 1118, 0.12], [1412, 1040, 0.3], [1366, 962, 0.3], [1344, 884, 0.3], [1310, 838, 0.2], [1304, 742, 0.3]], 0.1);
const LG = [X(1700), Y(1000)], logoP = (x, y) => rect(x, y, LG[0] - 0.62, LG[0] + 0.62, LG[1] - 0.52, LG[1] + 0.52, 0.16), CHAPA = (x, y) => rect(x, y, X(1800), X(1560), Y(1075), Y(1000), 0.08);
const agarre = (x, y) => smoothstep(-2.6, -3.9, y) * smoothstep(7.2, 6.0, x), cubo = (u, v, p) => smoothstep(0.43, 0.26, max(cada(u, p), cada(v, p)) / p);
function cuerpo(x, y, z) {
  const az = abs(z), f = FR(x, y); if (f > 0.7) return f; const [u, s] = enMag(x, y), t = agarre(x, y), g = smoothstep(6.5, 7.3, x) * smoothstep(-2.75, -3.2, y), w = 1.27 + 0.24 * t - 0.45 * g + 0.04 * smoothstep(-10.1, -10.35, y);
  let d = extrude(f, z, w, 0.09 + 0.4 * t * smoothstep(-2.9, -4.4, y)); d = smax(d, -(HU(x, y) - 0.05 * smoothstep(0.5, 0.82, az)), 0.05); if (d > 0.5) return d;
  if (x > 11.5) { d = hunde(d, max(X(590) - x, Y(399) - y, 0.7 - az), 0.075, 0.03); d = hunde(d, max(X(588) - x, abs(y - Y(352)) - 0.015, 0.7 - az), 0.115, 0.01); d = smax(d, -max(X(584) - x, x - X(112), abs(y - Y(384)) - 0.13, 0.96 - az), 0.02); d = smax(d, -max(abs(x - X(306)) - 0.17, y - Y(400)), 0.015); }
  d = alza(d, max(PUL(x, y), 0.9 - az), 0.045, 0.04);
  d = smax(d, -(hypot((x - X(1450)) / 1.55, (y - Y(528)) / 0.5, (az - 1.6) / 0.32) - 1) * 0.28, 0.2);
  d = alza(d, max(rect(x, y, X(1404), X(1243), Y(389), Y(347), 0.05), z + 0.9), 0.1, 0.05); d = smax(d, -max(RTN(x, y) - 0.035, z + 1.14), 0.015);
  // Costados: los cuadritos se apartan del botón, del logotipo (izquierda) y de la chapa lisa (derecha)
  const p = TEX(x, y), l = z < 0 ? logoP(x, y) : CHAPA(x, y), [ba, bb] = BT(x, y), bt = max(abs(ba) - 0.52, abs(bb) - 0.56);
  if (p < 0.02 && az > 0.7 && f < -0.02) { const k = smoothstep(0, -0.05, p) * smoothstep(0, 0.05, min(l, bt)); if (k > 0) d -= 0.042 * k * cubo(u, s, 0.178); }
  d = hunde(d, max(abs(l) - 0.014, 0.8 - az), 0.025, 0.008);
  // Frente, dentro de los surcos de los dedos, y dorso
  if (y < -4.95 && y > -10.3 && f > -0.45 && x < 6.6) { const atras = u < 0, y0 = atras ? -5.7 : -5.0, y1 = atras ? -10.1 : -10.0, k = smoothstep(y0, y0 - 0.08, y) * smoothstep(y1, y1 + 0.08, y) * smoothstep(1.04, 0.96, az); if (k > 0) d -= 0.045 * k * cubo(z, s, 0.178); if (atras) d = hunde(d, max(abs(rect(z, y, -1.12, 1.12, -10.22, -5.6, 0.1)) - 0.014, u + 1), 0.022, 0.008); }
  if (z > 0.8) d = hunde(d, max(abs(rect(x, y, 3.7, 6.3, -2.0, -1.46, 0.12)) - 0.016, 0.8 - z), 0.03, 0.01);
  if (x > 10.7 && y < -3.2) d = hunde(d, max(cada(y, 0.165) - 0.03, X(778) - x, -5.45 - y, az - 0.66), 0.05, 0.01);
  d = smax(d, -max(hypot(y + 10.75, z) - 0.17, x + 0.2), 0.015);                                                                                                  // agujero del cordón
  d = smax(d, -span(x, y, z, 0.7, 17.4, -1.95, 0, -0.86, 0.86, 0.1), 0.02); if (x > 16) { d = smax(d, -max(lobulo(y, z) - 0.03, 17.9 - x), 0.015); d = smax(d, -cylX(x, y, z, 15, 20, -1.36, 0, 0.44), 0.015); }
  { const [a, b] = PAL(x, y); d = smax(d, -max(rect(a, b, -0.17, 0.17, -0.46, 0.46, 0.04)), 0.012); } d = smax(d, -max(rect(ba, bb, -0.43, 0.43, -0.47, 0.47, 0.06), 0.9 - az), 0.012);
  d = smax(d, -extrude(TR(x, y) - 0.05, z, 0.42, 0.04), 0.012); for (const [a, b, r] of EJES) d = smax(d, -max(abs(hypot(x - a, y - b)) - r - 0.02, 1.0 - az), 0.02);
  return min(d, max(rect(x, y, 8.3, 17.3, -1.5, -1.0, 0.02), abs(az - 0.885) - 0.04));
}
// El hueco del cargador va en medidas reales: el 10 mm necesita uno más hondo que el del 9 mm
const CI = cos(INCL), SI = sin(INCL), ZH = exterior('10mm') + 0.05, HH = hu('10mm') + 0.08, enHueco = (x, y) => { const a = x - ORIGEN[0], b = y - ORIGEN[1]; return [a * CI - b * SI, -a * SI - b * CI]; };
const hueco = (x, y, z) => { const [u, s] = enHueco(x, y), h = s < 1.7 ? ZH - (1.7 - s) * 0.36 : ZH; return max(rect(u, z, -HH, HH, -h, h, 0.2), 0.2 - s); }, anchoC = ancha(cuerpo);
function armazon(x, y, z) {
  let d = anchoC(x / K, yDe(y), z / K) * 0.97; const [u, s] = enHueco(x, y); d = smax(d, -hueco(x, y, z), 0.02);
  if (s > 10.5) d = smax(d, -(rect(u, z, -HH, HH, -ZH, ZH, 0.2) - (s - 10.65) * 0.28) * 0.95, 0.03); return d;
}
/** Botón Gen4: más grande, con estrías, y reversible; por la derecha asoma liso. */
function boton(x, y, z) { const [a, b] = BT(x, y); let d = extrude(rect(a, b, -0.39, 0.39, -0.42, 0.42, 0.05), z + 1.31, 0.3, 0.05); d = hunde(d, max(cada(a, 0.112) - 0.024, z + 1.46, abs(b) - 0.38), 0.05, 0.008); return min(d, extrude(rect(a, b, -0.39, 0.39, -0.42, 0.42, 0.05), z - 1.36, 0.12, 0.03)); }

const g = 'grabado_fino', logo = { svg: LOGO, vb: [0, 0, 104, 86] }, fino = { peso: 400 };
/** Lleva una pieza de la 18C a la escala de la 20. */
const esc = (p, { sdf = p.sdf, b = p.b, lados, decals = p.decals, ...o } = {}) => { const f = lados ? ancha(sdf) : sdf, e = lados ? 0.12 : 0, pl = (q) => ({ x: q.x * K, y: q.y * K, z: q.z * K, w: q.w * K, h: q.h * K, r: q.r }); return { ...p, ...o, sdf: (x, y, z) => f(x / K, y / K, z / K) * K, b: b.map((v, i) => v * K + (i === 4 ? -e : i === 5 ? e : 0)), decals: decals?.map((q) => ({ ...q, x: q.x * K, y: q.y * K, w: q.w * K, h: q.h * K })), extra: p.extra?.map((q) => (q.plano ? { ...q, plano: pl(q.plano) } : { ...q, pivote: q.pivote?.map((v) => v * K), sdf: (x, y, z) => q.sdf(x / K, y / K, z / K) * K, b: q.b.map((v) => v * K) })) }; };
const LADOS = new Set(['extractor', 'reten', 'palanca', 'pasadores']);
const CAMBIA = {
  corredera: { sdf: corredera, lados: true, b: [-0.1, 18.75, -2.1, 1.2, -1.45, 1.45], decals: [rot('', (X(185) + X(289)) / 2, Y(193), 1.11, 0.92, -1, g, logo), rot('20', 15.32, -0.13, 0.62, 0.5, -1, g, fino), rot('Gen4', 14.5, -0.24, 0.84, 0.29, -1, g, fino), rot('AUSTRIA', 12.95, -0.2, 1.38, 0.28, -1, g, fino), rot('10mm Auto', 9.6, -0.2, 1.78, 0.32, -1, g, fino), rot('', 5.35, -0.35, 0.44, 0.36, 1, g, logo)] },
  canon: { sdf: canon, b: [7.35, 19, -0.9, 1.2, -0.95, 1.25], decals: [rot('10mm Auto', 9, 0.3, 1.1, 0.22, 1, g, fino)] },
  boton: { sdf: boton, lados: true, b: [5.2, 6.95, -5.4, -4.05, -1.72, 1.6] },
};
export const PARTS = G18.filter((p) => p.id !== 'selector').map((p) => (p.id === 'armazon'
  ? { id: 'armazon', sdf: armazon, b: [-1.45, 19.4, -11.75, -0.95, -1.85, 1.85], cell: 0.032, tris: 330000, mat: 'polimero_negro', decals: [rot('', LG[0] * K, aY(LG[1]), 0.92, 0.76, -1, g, logo), rot('MADE IN AUSTRIA', 5.0 * K, -1.73 * K, 2.15, 0.2, 1, g, fino)] }
  : esc(p, { lados: LADOS.has(p.id), ...CAMBIA[p.id] }))).map((p) => (p.id === 'nucleo' ? { ...p, sdf: (x, y, z) => smax(p.sdf(x, y, z), -hueco(x, y, z), 0.04) } : p));
export const MODELOS = modelosDe(CARGADORES);
export const FUENTE = 'Bahnschrift, Arial'; // letra de palo seco tipo DIN, como la de la marca
/** Cuarta generación: corredera gris satinada, como en las fotos, y polímero mate. */
export const MATERIALES = { tenifer: [0x37383b, 0.66, 0.42, 'metal', 0.3], polimero_negro: [0x27292b, 0, 0.68, 'polimero', 0.24], grabado_fino: [0x64666a, 0.4, 0.5, null, 0, { tinta: 0.75 }] };
