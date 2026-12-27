// Aspecto exterior de la Glock 17 Gen5. Volúmenes visuales: el interior es macizo y simplificado, sin mecanismo.
// Comparte con la 18C el molde de la empuñadura y el gatillo, y con la Gen6 la placa trasera, la tapa del visor, el cañón y los retenes.
import { abs, max, min, hypot, cos, sin, span, cylX, extrude, smin, smax, clamp, pz, rect, hunde, alza, rot } from '../../tools/util.mjs';
import { smoothstep } from '../../tools/sdf.mjs';
import { modelosDe } from '../../tools/cargador-curvo.mjs';
import { exterior } from '../../src/data/curvo.js';
import { nucleo, extractor, muelle, hueco, TR, HU, EJE, cada, gatillo, seguro, MD, miraTra } from '../../glock18/modelado/arma.mjs';
import { PS, ARC, tapa as tapaG6, tapaOptica, canon, RET, reten, boton, eje } from '../../glock17g6/modelado/arma.mjs';
import { selectorBody } from '../../19x/modelado/arma.mjs';
import { CARGADORES, INCL, ORIGEN, LOGO } from '../datos/arma.js';
const CI = cos(INCL), SI = sin(INCL), Z9 = exterior('9mm') + 0.05, enMag = (x, y) => { const a = x - ORIGEN[0], b = y - ORIGEN[1]; return [a * CI - b * SI, -a * SI - b * CI]; };

// ---- Corredera ----
const hombro = (y, z) => (abs(z) + y - 2.0) * 0.7071, lobulo = (y, z) => smin(hypot(y + 1.36, z) - 0.68, max(-1.02 - y, abs(z) - 1.1), 0.28);
function corredera(x, y, z) {
  const az = abs(z); let d = smax(extrude(PS(x, y), z, 1.27, 0.05), hombro(y, z), 0.1);
  d = smax(d, (az * 0.9 + (x - 18.65) * 0.62 - 0.9) * 0.92, 0.1); d = smax(d, (y + (x - 18.65) * 0.8 - 0.85) * 0.78, 0.1);                                             // morro biselado por los lados y por arriba
  if (x > 16) d = min(d, smax(lobulo(y, z), max(17.95 - x, x - 18.6, y + 0.9), 0.04)); if (d > 0.4) return d;
  for (const [a, n] of [[13.72, 7], [1.32, 6]]) if (x > a - 0.4 && x < a + n * 0.5) { const i = clamp(Math.round((x - a) / 0.5), 0, n - 1); d = hunde(d, max(abs(x - a - i * 0.5) - 0.135, 0.93 - az), 0.078, 0.014); }   // estrías verticales
  d = smax(d, -max(rect(x, z, 2.1, 6.9, -0.98, 0.98, 0.08), 0.88 - y), 0.01); d = hunde(d, max(rect(x, y, 5.05, 6.15, 0.68, 1.4, 0.04), z + 0.85), 0.07, 0.012);
  d = smax(d, -max(rect(x, y, 7.6, 10.42, 0.04, 3, 0.1), -0.6 - z), 0.015); d = hunde(d, max(rect(x, y, 7.42, 10.6, -0.1, 3, 0.16), 0.9 - z), 0.03, 0.015);
  d = smax(d, -cylX(x, y, z, 7.6, 20, 0, 0, 0.7), 0.02); d = smax(d, -span(x, y, z, 7.62, 17.7, -2, 0.42, -0.94, 0.94, 0.08), 0.03); d = smax(d, -cylX(x, y, z, 16, 20, -1.36, 0, 0.4), 0.02);
  d = smax(d, -max(rect(x, y, 5.62, 7.72, 0.29, 0.62, 0.03), 1.1 - z), 0.01); d = smax(d, -max(ARC(z, y) - 0.015, x - 0.14), 0.01);
  if (y < -0.9) d = smax(d, -max(rect(x, y, 8.55, 9.75, -2, -1.02, 0.03), 0.98 - az), 0.02);                                                                           // escalón sobre la palanca
  return d;
}
/** La placa de la Gen6 con las estrías finas de la quinta generación. */
const tapa = (x, y, z) => { let d = tapaG6(x, y, z); if (y > -0.5) d = hunde(d, max(abs(y + 0.18 - 0.085 * Math.round((y + 0.18) / 0.085)) - 0.014, abs(z) - 0.58, abs(y + 0.18) - 0.2, x - 0.09), 0.016, 0.005); return d; };

// ---- Armazón ----
const FR = pz([[0.02, -1.14, 0.02], [18.5, -1.14, 0.03], [18.52, -1.65, 0.5], [18.4, -2.3, 0.4], [18.0, -2.54, 0.25], [15.9, -2.58, 0.3], [13.0, -2.7, 0.5], [12.05, -2.72, 0.5], [11.62, -2.96, 0.4], [11.43, -3.4, 0.4], [11.45, -4.9, 0.4], [11.62, -5.36, 0.1], [11.5, -5.5, 0.08], [7.8, -5.65, 0.5], [7.1, -5.4, 0.6], [6.52, -5.28, 0.45], [6.08, -5.58, 0.35], [5.26, -7.8, 4], [4.42, -10.0, 1], [4.36, -10.5, 0.5], [4.5, -11.02, 0.3], [4.3, -11.36, 0.14], [-0.55, -11.3, 0.5], [-1.2, -10.75, 0.4], [-1.12, -9.9, 0.8], [-0.24, -7.7, 3], [0.8, -5.72, 2], [1.32, -4.4, 1], [1.49, -3.33, 0.8], [1.34, -2.6, 0.8], [0.67, -2.0, 0.6], [0.08, -1.88, 0.25], [-0.16, -1.58, 0.2], [-0.13, -1.2, 0.08]]);
const TEX = pz([[5.98, -5.55, 0.15], [4.75, -5.3, 0.3], [2.1, -4.95, 0.12], [1.55, -5.95, 1.5], [0.72, -7.45, 3], [-0.12, -9.15, 1.5], [-0.38, -10.2, 0.1], [4.24, -10.2, 0.1], [5.12, -7.85, 3]]), PUL = pz([[10.6, -1.2, 0.1], [9.35, -1.2, 0.2], [8.98, -2.4, 0.25], [9.8, -2.48, 0.4], [10.25, -2.28, 0.4]]);
const LG = [1.12, -9.12], logoP = (x, y) => rect(x, y, LG[0] - 0.6, LG[0] + 0.6, LG[1] - 0.5, LG[1] + 0.5, 0.16), PLC = (x, y) => rect(x, y, 0.5, 2.95, -9.62, -8.78, 0.36);
const PAL = (x, y) => [x - 9.72 + (y + 1.86) * 0.2, y + 1.86], BT = (x, y) => { const a = x - 5.38, b = y + 4.48; return [a * 0.966 - b * 0.26, a * 0.26 + b * 0.966]; }, EJES = [[7.92, -2.2, 0.2], [1.82, -3.85, 0.125]];
/** RTF4: cuadritos de techo plano en filas alineadas con la empuñadura. */
const cubo = (u, v, p) => smoothstep(0.42, 0.27, max(cada(u, p), cada(v, p)) / p);
function armazon(x, y, z) {
  const az = abs(z), f = FR(x, y); if (f > 0.75) return f; const [u, s] = enMag(x, y), t = smoothstep(-2.6, -3.9, y) * smoothstep(7.2, 6.0, x), g = smoothstep(6.5, 7.3, x) * smoothstep(-2.75, -3.2, y);
  const palma = 0.05 * smoothstep(-5, -7, y) * smoothstep(-10, -8.5, y), boca = 0.13 * smoothstep(-10.3, -11.1, y), W = 1.27 + 0.23 * t + palma + boca - 0.45 * g;
  let d = extrude(f, z, W, 0.09 + 0.42 * t * smoothstep(-2.9, -4.4, y)); d = smax(d, -(HU(x, y) - 0.06 * smoothstep(0.45, 0.8, az)), 0.06); if (d > 0.5) return d;
  if (x > 11.5) { d = hunde(d, max(12.95 - x, y + 2.36, 0.7 - az), 0.075, 0.03); d = hunde(d, max(13 - x, abs(y + 1.84) - 0.016, 0.7 - az), 0.1, 0.01); d = smax(d, -max(13 - x, x - 18.1, abs(y + 2.18) - 0.13, 0.96 - az), 0.02); d = smax(d, -max(abs(x - 16.1) - 0.19, y + 2.36), 0.015); d = alza(d, max(rect(x, y, 12.72, 13.05, -2.62, -1.35, 0.1), 0.9 - az), 0.03, 0.05); }
  d = alza(d, max(PUL(x, y), 0.9 - az), 0.05, 0.05);
  d = smax(d, -(hypot((x - 3.95) / 1.6, (y + 3.55) / 0.52, (az - 1.6) / 0.3) - 1) * 0.27, 0.2);                                                                      // apoyo del pulgar
  d = alza(d, max(rect(x, y, 4.62, 6.1, -2.12, -1.9, 0.08), 0.9 - az), 0.08, 0.05); d = smax(d, -max(RET(x, y) - 0.04, 1.13 - az), 0.015);                                                    // repisa y alojamiento de los retenes
  d = smax(d, -(hypot((x - 7.05) / 0.62, (y + 4.6) / 1.05, (az - 1.5) / 0.3) - 1) * 0.26, 0.12);                                                                      // rebaje tras el gatillo
  // Textura de los costados, sin junta ni marco por delante; logotipo a la izquierda y chapa a la derecha
  const p = TEX(x, y), l = z < 0 ? logoP(x, y) : PLC(x, y), bt = z < 0 ? max(abs(BT(x, y)[0]) - 0.58, abs(BT(x, y)[1]) - 0.52) : 9;
  if (p < 0.02 && az > 0.7 && f < -0.02) { const k = smoothstep(0, -0.05, p) * smoothstep(0, 0.05, min(l, bt)); if (k > 0) d -= 0.036 * k * cubo(u, s, 0.166); }
  if (z < 0) d = hunde(d, max(abs(l) - 0.012, 0.8 - az), 0.02, 0.006); else d = smax(d, -max(l, 1.46 - az), 0.012);
  // Frente y dorso: la misma cuadrícula, enmarcada
  if (y < -5.6 && y > -10.4 && f > -0.45 && x < 6.3) { const atras = u < 0, y1 = atras ? -10.0 : -10.2, k = smoothstep(-5.62, -5.7, y) * smoothstep(y1, y1 + 0.08, y) * smoothstep(1.02, 0.94, az); if (k > 0) d -= 0.045 * k * cubo(z, s, 0.166); if (atras) d = hunde(d, max(abs(rect(z, y, -1.1, 1.1, -10.12, -5.5, 0.1)) - 0.014, u + 1), 0.022, 0.008); }
  if (p < 0.4 && x < 3) d = hunde(d, max(abs(p - 0.16) - 0.016, x - 1.9 - (y + 5) * 0.38, 0.9 - az, -10.5 - y), 0.035, 0.012);                                               // junta del dorso intercambiable
  d = smax(d, -max(rect(x, y, 1.18, 1.52, -4.62, -4.3, 0.04), 1.16 - az), 0.015);                                                                                          // muescas de su eje
  d = smax(d, -max(hypot(y + 10.62, z) - 0.17, x + 0.3), 0.015); d = smax(d, -max(-11.3 + 0.34 * (1 - (z / 1.05) ** 2) - y > 0 ? -1 : (y + 11.3 - 0.34 * (1 - (z / 1.05) ** 2)) * 0.8, x - 0.3, az - 1.05), 0.03);    // agujero y arco de la base
  if (x > 10.7 && y < -3.2) d = hunde(d, max(cada(y, 0.165) - 0.034, 11.18 - x, -5.25 - y, y + 3.45, az - 0.6), 0.05, 0.01);                                                    // estrías del guardamonte
  // Huecos
  d = smax(d, -span(x, y, z, 0.7, 17.4, -1.95, 0, -0.86, 0.86, 0.1), 0.02); if (x > 16) { d = smax(d, -max(lobulo(y, z) - 0.03, 17.9 - x), 0.015); d = smax(d, -cylX(x, y, z, 15, 20, -1.36, 0, 0.44), 0.015); d = smax(d, (x - 18.55 + az * az * 0.16) * 0.95, 0.08); }
  d = smax(d, -hueco(x, y, z), 0.02); if (s > 10.4) d = smax(d, -(rect(u, z, -1.93, 1.93, -Z9, Z9, 0.2) - (s - 10.5) * 0.3) * 0.95, 0.03);
  { const [a, b] = PAL(x, y); d = smax(d, -rect(a, b, -0.17, 0.17, -0.46, 0.46, 0.05), 0.012); } { const [a, b] = BT(x, y); d = smax(d, -max(rect(a, b, -0.46, 0.46, -0.42, 0.42, 0.06), z + 0.9), 0.012); }
  d = smax(d, -extrude(TR(x, y) - 0.05, z, 0.42, 0.04), 0.012); for (const [a, b, r] of EJES) d = smax(d, -max(abs(hypot(x - a, y - b)) - r - 0.02, 1.0 - az), 0.02);
  d = min(d, max(rect(x, y, 8.3, 17.3, -1.5, -1.0, 0.02), abs(az - 0.885) - 0.04));   // labio interior: tapa la rendija bajo la corredera
  return d;
}
const chapa = (x, y, z) => extrude(PLC(x, y) + 0.03, z - 1.47, 0.045, 0.015);
const palanca = (x, y, z) => { const [a, b] = PAL(x, y); let d = extrude(rect(a, b, -0.13, 0.13, -0.4, 0.4, 0.03), z, 1.34, 0.03); return hunde(d, max(cada(b, 0.14) - 0.03, 1.2 - abs(z)), 0.05, 0.01); };
const pasadores = (x, y, z) => { let d = 9; for (const [a, b, r] of EJES) { const h = hypot(x - a, y - b), W = b < -3 ? 1.43 : 1.285; d = min(d, smax(extrude(h - r, z, W - 0.02, 0.03), -max(h - r * 0.62, W - 0.07 - abs(z)), 0.01)); } return d; };
const guia = (x, y, z) => { let d = muelle(x, y, z); d = min(d, smax(cylX(x, y + 1.36, z, 18.2, 18.66, 0, 0, 0.36, 0.05), -(hypot(x - 18.72, y + 1.36, z) - 0.15), 0.01)); return d; };
const miraDel = (x, y, z) => extrude(MD(x, y), z, 0.2, 0.03);
// Selector: la misma forma que en la 19X, colocada tras esta corredera
const SY = 1.2;

const C = (id, sdf, b, cell, tris, mat, o = {}) => ({ id, sdf, b, cell, tris, mat, ...o }), T = 'acero_negro', N = 'polimero_negro', S = 'tenifer', g = 'grabado_fino', plano = (x, y, z, w, h, r) => ({ mat: 'punto_blanco', plano: { x, y, z, w, h, r } }), fino = { peso: 400 };
export const PARTS = [
  C('armazon', armazon, [-1.35, 18.7, -11.6, -0.95, -1.8, 1.8], 0.031, 330000, N, { extra: [{ sdf: chapa, b: [0.4, 3.05, -9.75, -8.65, 1.38, 1.56], cell: 0.016, tris: 5000, mat: 'acero_claro' }], decals: [rot('', ...LG, 0.86, 0.71, -1, g, { svg: LOGO, vb: [0, 0, 104, 86] }), rot('MADE IN AUSTRIA', 1.72, -9.04, 1.5, 0.16, 1, 'tinta_chapa', { alza: 0.062 }), rot('GLOCK, INC., SMYRNA, GA.', 1.72, -9.34, 1.95, 0.16, 1, 'tinta_chapa', { alza: 0.062 })] }),
  C('corredera', corredera, [-0.1, 18.8, -2.1, 1.25, -1.4, 1.4], 0.021, 215000, S, { decals: [rot('', 12.2, -0.1, 1.1, 0.91, -1, g, { svg: LOGO, vb: [0, 0, 104, 86] }), rot('17', 10.72, -0.14, 0.5, 0.52, -1, g, fino), rot('Gen5', 9.92, -0.25, 0.86, 0.3, -1, g, fino), rot('AUSTRIA', 8.35, -0.18, 1.42, 0.3, -1, g, fino), rot('9x19', 6.4, -0.16, 0.78, 0.36, -1, g, fino), rot('', 5.1, -0.35, 0.44, 0.36, 1, g, { svg: LOGO, vb: [0, 0, 104, 86] })] }),
  C('placa_optica', tapaOptica, [2, 7, 0.8, 1.25, -1.05, 1.05], 0.016, 14000, S),
  C('canon', canon, [7.5, 19, -0.9, 1.2, -0.95, 1.25], 0.022, 50000, T, { decals: [rot('9x19', 9, 0.3, 0.62, 0.22, 1, g, fino)] }),
  C('muelle', guia, [9.6, 18.75, -1.85, -0.85, -0.5, 0.5], 0.022, 17000, 'acero_claro'), C('nucleo', nucleo, [0.8, 5.3, -1.85, -1.1, -0.85, 0.85], 0.03, 5000, N),
  C('gatillo', gatillo, [6.8, 8.25, -5.25, -2.7, -0.45, 0.45], 0.015, 22000, 'polimero_liso', { extra: [{ nodo: 'gatillo_seguro', pivote: [...EJE, 0], sdf: seguro, b: [-0.2, 0.75, -1.3, 0.6, -0.16, 0.16], cell: 0.012, tris: 12000, mat: 'polimero_liso' }, { sdf: eje(EJE, 0.1, 0.345), b: [7.4, 7.7, -3.7, -3.4, -0.4, 0.4], cell: 0.014, tris: 1500, mat: 'acero_claro' }] }),
  C('tapa', tapa, [-0.12, 0.2, -1.2, 0.75, -0.9, 0.9], 0.012, 26000, S), C('extractor', extractor, [5.55, 7.8, 0.2, 0.7, 0.85, 1.35], 0.016, 5000, T),
  C('selector', (x, y, z) => selectorBody(x, y + SY, z), [-1.42, 0.15, -SY, 2.15 - SY, -1.1, 1.1], 0.014, 38000, S, { decals: [rot('GLOCK', 0, 0.79 - SY, 1.2, 0.26, 1, 'pintura', { cara: 'atras', peso: 900 })] }),
  C('reten', reten, [4.7, 6.0, -1.95, -0.95, -1.62, 1.62], 0.018, 14000, T), C('palanca', palanca, [9.3, 10.2, -2.5, -1.25, -1.45, 1.45], 0.02, 8000, T), C('boton', boton, [4.7, 6.1, -5.1, -3.9, -1.75, -0.85], 0.016, 12000, N), C('pasadores', pasadores, [1.6, 8.2, -4.05, -1.9, -1.5, 1.5], 0.022, 6000, T),
  C('mira_delantera', miraDel, [17.2, 18.3, 0.95, 1.55, -0.3, 0.3], 0.015, 4000, N, { extra: [plano(17.45, 1.24, 0, 0.2, 0.2, 1)] }),
  C('mira_trasera', miraTra, [0.7, 2, 0.95, 1.65, -0.95, 0.95], 0.016, 8000, N, { extra: [plano(0.99, 1.165, 0, 0.5, 0.045, 0), plano(0.985, 1.32, 0.225, 0.045, 0.3, 0), plano(0.985, 1.32, -0.225, 0.045, 0.3, 0)] }),
];
export const MODELOS = modelosDe(CARGADORES);
export const ESCALA = 1;
export const FUENTE = 'Bahnschrift, Arial'; // letra de palo seco tipo DIN, como la de la marca
/** Quinta generación: nDLC negro liso, polímero mate y chapa metálica con su rótulo. */
export const MATERIALES = { tenifer: [0x26272a, 0.7, 0.4, 'metal', 0.25], polimero_negro: [0x242527, 0, 0.67, 'polimero', 0.24], grabado_fino: [0x5d5f63, 0.4, 0.5, null, 0, { tinta: 0.72 }], tinta_chapa: [0x1c1d1f, 0, 0.6, null, 0, { tinta: 0.9 }] };
