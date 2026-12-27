// Aspecto exterior de la Glock 17 Gen6. Volúmenes visuales: el interior es macizo y simplificado, sin mecanismo.
import { abs, max, min, hypot, atan2, cos, sin, PI, span, cylX, extrude, smin, smax, clamp, pz, rect, hunde, alza, tornillo, rot } from '../../tools/util.mjs';
import { smoothstep } from '../../tools/sdf.mjs';
import { modelosDe } from '../../tools/cargador-curvo.mjs';
import { exterior } from '../../src/data/curvo.js';
import { muelle, nucleo, extractor } from '../../glock18/modelado/arma.mjs';
import { CARGADORES, INCL, ORIGEN, LOGO } from '../datos/arma.js';
// Medidas de las fotos: la corredera, de la 17 plateada; armazón y cola de castor, de la vista lateral negra. Cañón en y = 0 y trasera de la corredera en x = 0.
const A = (p) => (567 - p) / 26.3, B = (p) => (88 - p) / 26.3;
const CI = cos(INCL), SI = sin(INCL), Z9 = exterior('9mm') + 0.05, enMag = (x, y) => { const a = x - ORIGEN[0], b = y - ORIGEN[1]; return [a * CI - b * SI, -a * SI - b * CI]; }, cada = (v, p) => abs(v - p * Math.round(v / p));

// ---- Corredera ----
export const PS = pz([[0, -1.1, 0.03], [0, 1.1, 0.16], [18.65, 1.1, 0.3], [18.65, -1.1, 0.03]]), hombro = (y, z) => (abs(z) + y - 2.0) * 0.7071, lobulo = (y, z) => smin(hypot(y + 1.36, z) - 0.88, max(-1.0 - y, abs(z) - 1.12), 0.3);
/** Estría en diente de sierra: honda en el borde delantero y se pierde hacia atrás. */
const sierra = (d, x, x0, n, p, az, y) => { const i = Math.round((x - x0) / p); if (i < 0 || i >= n) return d; const u = x - x0 - i * p; return hunde(d, max(abs(u) - 0.155, 0.9 - az), 0.03 + 0.062 * smoothstep(-0.16, 0.13, u), 0.01); };
export function corredera(x, y, z) {
  const az = abs(z); let d = smax(extrude(PS(x, y), z, 1.27, 0.05), hombro(y, z), 0.1); d = smax(d, (az * 0.94 + (x - 18.65) * 0.5 - 1.0) * 0.94, 0.1); d = smax(d, (y + (x - 18.65) * 0.8 - 0.85) * 0.78, 0.1);
  if (x > 16) d = min(d, smax(lobulo(y, z), max(17.32 - x, x - 18.62, y + 0.85), 0.05)); if (d > 0.4) return d;
  if (x > 13.6 && x < 17.6) d = sierra(d, x, A(198), 7, 0.507, az, y); if (x < 4.6) d = sierra(d, x, A(533), 6, 0.51, az, y);
  // Asiento de la tapa del visor, ventana de expulsión y muesca superior izquierda
  d = smax(d, -max(rect(x, z, 2.1, 6.9, -0.98, 0.98, 0.08), 0.88 - y), 0.01); d = hunde(d, max(rect(x, y, 5.05, 6.15, 0.68, 1.4, 0.04), z + 0.85), 0.07, 0.012);
  d = smax(d, -max(rect(x, y, 7.6, 10.42, 0.04, 3, 0.1), -0.6 - z), 0.015); d = hunde(d, max(rect(x, y, 7.42, 10.6, -0.1, 3, 0.16), 0.9 - z), 0.03, 0.015);
  d = smax(d, -cylX(x, y, z, 7.6, 20, 0, 0, 0.7), 0.02); d = smax(d, -span(x, y, z, 7.62, 17.2, -2, 0.42, -0.94, 0.94, 0.08), 0.03); d = smax(d, -cylX(x, y, z, 16, 20, -1.36, 0, 0.36), 0.03);
  d = smax(d, -max(rect(x, y, 5.62, 7.72, 0.29, 0.62, 0.03), 1.1 - z), 0.01); d = smax(d, -max(ARCO(z, y) - 0.015, x - 0.14), 0.01);
  return d;
}
export const tapaOptica = (x, y, z) => { let d = span(x, y, z, 2.12, 6.88, 0.86, 1.115, -0.965, 0.965, 0.05); d = smax(d, hombro(y, z) - 0.02, 0.05); for (const s of [-1, 1]) { const r = hypot(x - 3.05, z - s * 0.46); d = smax(d, -max(r - 0.235, 1.05 - y), 0.01); const a = atan2(z - s * 0.46, x - 3.05); d = min(d, max(r - 0.2, abs(y - 0.98) - 0.115, -max(r - 0.095 - 0.022 * cos(6 * a), 1.0 - y))); } return hunde(d, max(abs(x - 4.05) - 0.012, abs(z) - 0.8, 1 - y), 0.02, 0.006); };
// Placa trasera de techo redondeado (vista desde atrás)
export const ARC = pz([[-0.8, -1.12, 0.03], [-0.8, 0.62, 0.42], [0.8, 0.62, 0.42], [0.8, -1.12, 0.03]]), ARCO = (z, y) => ARC(z, y);
export function tapa(x, y, z) {
  const q = ARCO(z, y), az = abs(z); let d = smax(q, abs(x - 0.04) - 0.085, 0.02); d = smax(d, 0.0 - x + max(0, q + 0.13) * 0.5 + 0.045 * smoothstep(0.02, -0.05, y) - 0.045, 0.02);                 // cara en dos planos
  d = hunde(d, max(abs(q + 0.09) - 0.012, x - 0.05), 0.02, 0.005); d = hunde(d, max(abs(y - 0.03) - 0.014, az - 0.68, x - 0.06), 0.02, 0.006);
  d = smax(d, -max(rect(z, y, -0.68, -0.24, -1.3, -0.62, 0.04), x - 0.075), 0.01); d = alza(d, max(rect(z, y, -0.6, -0.32, -1.0, -0.7, 0.03), x - 0.09), 0.03, 0.01);                                 // recortes de abajo
  d = smax(d, -max(rect(z, y, 0.28, 0.68, -1.3, -0.7, 0.05), x - 0.085), 0.01); d = smax(d, -max(hypot(z - 0.52, y + 0.86) - 0.075, x - 0.11), 0.008); return smax(d, -max(rect(z, y, -0.16, 0.2, -1.3, -0.98, 0.03), x - 0.07), 0.008);
}
export function canon(x, y, z) {
  const r = hypot(y, z); let d = cylX(x, y, z, 8, 18.85, 0, 0, 0.662, 0.07), b = smax(span(x, y, z, 7.64, 10.38, -0.75, 1.085, -0.84, 1.16, 0.05), hombro(y, z), 0.05);
  b = smax(b, -max(rect(x, y, 7, 7.9, 0.5, 2, 0.05), abs(z) - 0.08), 0.02); d = smin(d, b, 0.06); const th = atan2(z, y); d = smax(d, -max(r - 0.44 - 0.018 * cos(6 * (th + x * 0.25)), 15.6 - x), 0.012);
  return smax(d, -max(r - 0.55 + (18.85 - x) * 0.35, 18.6 - x), 0.02);
}

// ---- Armazón ----
const FR = pz([[0, -1.12, 0.02], [17.24, -1.12, 0.03], [17.26, -1.9, 0.3], [17.0, -2.52, 0.35], [12.4, -2.56, 0.5], [11.72, -2.93, 0.5], [11.46, -3.55, 0.5], [11.5, -4.45, 0.5], [11.74, -5.3, 0.1], [11.68, -5.42, 0.06], [8.3, -5.56, 0.6], [7.55, -5.34, 0.6], [6.95, -5.03, 0.4], [6.42, -5.1, 0.3], [6.17, -5.6, 0.4], [5.34, -8.0, 4], [4.47, -10.5, 0.5], [4.52, -11.0, 0.3], [4.32, -11.42, 0.15], [-0.5, -11.5, 0.25], [-1.08, -10.95, 0.35], [-1.05, -10.2, 1], [-0.68, -9.0, 3], [0.74, -6.16, 3], [1.3, -4.62, 1.5], [1.6, -3.43, 1], [1.42, -2.82, 0.8], [0.95, -2.26, 0.7], [0.28, -1.92, 0.5], [-0.5, -1.8, 0.4], [-1.06, -1.7, 0.09], [-1.08, -1.5, 0.09], [-0.5, -1.27, 0.5]]);
const HU = pz([[11.06, -3.55, 0.6], [10.75, -2.96, 0.4], [10.3, -2.63, 0.4], [8.5, -2.8, 0.3], [7.55, -2.96, 0.3], [7.02, -3.4, 0.4], [6.8, -4.1, 0.5], [7.08, -4.84, 0.6], [7.8, -5.17, 0.5], [10.0, -5.05, 0.4], [10.75, -4.7, 0.5], [11.06, -4.1, 0.5]]);
const TEX = pz([[6.5, -2.24, 0.08], [2.22, -2.24, 0.1], [2.32, -3.3, 1], [2.12, -4.35, 1], [1.64, -5.65, 2], [0.84, -7.15, 3], [-0.02, -8.55, 2], [-0.48, -9.8, 1], [-0.62, -10.5, 0.1], [4.42, -10.5, 0.1], [5.28, -8.05, 3], [6.1, -5.6, 0.5], [6.16, -4.4, 0.6]]);
const GAS = pz([[13.35, -1.2, 0.05], [10.34, -1.2, 0.05], [10.16, -1.94, 0.05], [11.55, -1.92, 0.3], [13.35, -1.53, 0.05]]), PUL = pz([[10.2, -1.05, 0.1], [9.1, -1.05, 0.15], [8.72, -2.32, 0.2], [9.12, -2.5, 0.2], [10.08, -1.98, 0.1]]);
const PLC = (x, y) => rect(x, y, 0.55, 2.95, -9.75, -8.95, 0.28), LG = [1.33, -8.93], logoP = (x, y) => rect(x, y, LG[0] - 0.62, LG[0] + 0.62, LG[1] - 0.54, LG[1] + 0.54, 0.2);
/** RTF6: pirámides en filas inclinadas, alternas, por los costados; en frente y dorso, filas horizontales. */
const pira = (u, v, p) => { const j = Math.round(v / p), a = u - (j & 1) * p * 0.5; return max(0, 1 - (max(cada(a, p), cada(v, p)) / (p * 0.5)) * 1.05); };
const C2 = cos(0.42), S2 = sin(0.42);
export const RET = pz([[5.86, -1.02, 0.03], [4.92, -1.02, 0.03], [4.86, -1.62, 0.12], [5.0, -1.8, 0.1], [5.7, -1.82, 0.12], [5.84, -1.6, 0.1]]), PAL = (x, y) => { const a = x - 9.44, b = y + 1.78; return [a * 0.966 + b * 0.26, -a * 0.26 + b * 0.966]; }, BT = (x, y) => { const a = x - 5.38, b = y + 4.48; return [a * 0.966 - b * 0.26, a * 0.26 + b * 0.966]; };
const EJES = [[8.29, -2.14, 0.2], [1.95, -3.62, 0.13]];
const hueco = (x, y, z) => { const [u, s] = enMag(x, y), h = s < 1.7 ? Z9 - (1.7 - s) * 0.42 : Z9; return max(rect(u, z, -1.93, 1.93, -h, h, 0.2), 0.2 - s); };
// Gatillo medido sobre las fotos: bloque plano, codo a media altura y paleta inclinada; detrás, dos aletas y un tope redondo
const TR = pz([[8.45, -2.72, 0.03], [7.42, -2.72, 0.05], [7.35, -3.14, 0.04], [8.12, -4.7, 0.16], [8.52, -4.93, 0.08], [8.73, -4.88, 0.05], [8.7, -4.76, 0.04], [8.27, -3.64, 0.05], [8.41, -2.92, 0.03]], 0.05);
const ALETA = pz([[7.5, -3.05, 0.02], [7.33, -3.1, 0.03], [6.99, -3.42, 0.03], [7.03, -3.49, 0.03], [7.74, -3.9, 0.03]]), GA = pz([[8.35, -3.58, 0.03], [8.02, -3.5, 0.05], [7.86, -3.02, 0.05], [6.7, -3.02], [6.7, -4.0], [7.86, -4.0, 0.03], [8.32, -4.72, 0.05], [8.32, -5.3], [9.6, -5.3], [9.6, -3.58]]);
const LE = pz([[8.17, -3.61, 0.02], [8.3, -3.68, 0.03], [9.03, -4.6, 0.04], [8.98, -4.73, 0.04], [8.8, -4.67, 0.03], [8.75, -4.81, 0.03], [8.62, -4.78, 0.05], [8.42, -4.5, 0.1], [7.92, -3.95, 0.08], [7.66, -3.93, 0.04], [7.02, -3.8, 0.03], [7.04, -3.6, 0.03], [7.62, -3.4, 0.1], [7.78, -3.12, 0.12], [7.98, -3.08, 0.1], [8.1, -3.3, 0.1]]);
export function armazon(x, y, z, X = x, Y = y) { // X, Y: puntos de la textura, para la 19
  const az = abs(z), f = FR(x, y); if (f > 0.75) return f;
  const t = smoothstep(-2.4, -4.0, y) * smoothstep(7.0, 5.9, x), palma = 0.13 * smoothstep(-4.2, -6.6, y) * smoothstep(-10.2, -8.2, y), pie = 0.1 * smoothstep(-10.3, -11.0, y), g = smoothstep(6.35, 7.5, x) * smoothstep(-2.55, -3.45, y); /* rampa suave: si es brusca, la malla deja agujeros */
  // La cola de castor se estrecha y se redondea en planta, y va adelgazando hacia la punta
  const cola = smoothstep(0.5, -1.05, x) * smoothstep(-2.6, -1.9, y), W = 1.27 + 0.2 * t + palma + pie - 0.5 * g, red = 0.1 + 0.42 * t * smoothstep(-2.6, -4.2, y) + 0.34 * smoothstep(2.4, 0.4, x) * smoothstep(-3.4, -2.6, y) * smoothstep(-1.15, -1.5, y);
  let d = extrude(f, z, W, red); if (x < 0.6 && y > -2.6) { d = smax(d, (hypot(max(0, 0.05 - x) / 1.13, z / 1.24) - 1) * 0.95, 0.12); d = smax(d, -(hypot((x + 0.55) / 1.3, (y + 0.86) / 0.62, z / 1.12) - 1) * 0.5, 0.12); d = hunde(d, max(abs(y + 1.62 + 0.12 * x) - 0.012, 0.9 - az, x + 0.1), 0.0 * cola, 0.01); }
  d = smax(d, -(HU(x, y) - 0.1 * smoothstep(0.42, 0.78, az)), 0.07); if (d > 0.5) return d;
  // Guardapolvo: carril con dos escalones y frente redondeado en torno a la corredera
  if (x > 11) { d = hunde(d, max(13.55 - x, y + 1.88, 0.6 - az), 0.06, 0.03); d = smax(d, -max(13.6 - x, x - 17.0, abs(y + 2.04) - 0.13, 0.96 - az), 0.02); d = smax(d, -max(abs(x - 15.95) - 0.22, y + 2.36), 0.02); }
  if (x > 16.2) { d = smax(d, -max(lobulo(y, z) - 0.04, 17.2 - x), 0.02); d = smax(d, (x - 17.3 + az * az * 0.22) * 0.9, 0.12); }
  // Apoyo del pulgar con estrías en diagonal, y resalte liso de la palanca
  { const p = max(GAS(x, y), 0.9 - az); if (p < 0.15) { d = hunde(d, max(p, -9), 0.05, 0.012); if (p < -0.02) d -= 0.055 * pira(x * C2 - y * S2, x * S2 + y * C2, 0.17) * smoothstep(-0.02, -0.07, p); } d = alza(d, max(PUL(x, y), 0.9 - az), 0.075, 0.05); d = alza(d, max(rect(x, y, 13.3, 13.72, -2.5, -1.45, 0.12), 0.9 - az), 0.04, 0.05); }
  // Reborde que protege el retén por debajo y por delante
  { const p = min(rect(x, y, 4.62, 6.02, -2.08, -1.92, 0.07), rect(x, y, 5.92, 6.06, -2.04, -1.5, 0.06)); d = alza(d, max(p, 0.9 - az), 0.13, 0.05); d = smax(d, -max(RET(x, y) - 0.04, 1.13 - az), 0.015); }
  // Textura
  const p = TEX(x, y), liso = min(z < 0 ? logoP(x, y) : PLC(x, y), z < 0 ? rect(x, y, 4.8, 5.98, -5.05, -3.9, 0.1) : 9);
  if (p < 0.12 && az > 0.7 && f < -0.02) { d = hunde(d, max(p, 0.7 - az), 0.035, 0.02); const k = smoothstep(-0.02, -0.08, p) * smoothstep(0.0, 0.05, liso); if (k > 0) d -= 0.062 * k * pira(X * C2 - Y * S2, X * S2 + Y * C2, 0.17); }
  if (z > 0 && liso < 0.1) { const l = PLC(x, y); d = alza(d, max(l, 0.8 - az), 0.045, 0.03); d = hunde(d, max(abs(l + 0.06) - 0.012, 0.8 - az), 0.018, 0.006); }
  if (z < 0 && liso < 0.1) { const l = logoP(x, y); d = alza(d, max(l, 0.8 - az), 0.05, 0.03); d = hunde(d, max(abs(l + 0.06) - 0.014, 0.8 - az), 0.02, 0.006); }
  if (y < -4.5 && y > -10.5 && f > -0.5 && x < 6.2) { const atras = x < 4.4 + (y + 8) * 0.42 - 1.6, k = smoothstep(-4.5, -4.62, y) * smoothstep(-10.5, -10.4, y) * smoothstep(1.24, 1.1, az) * (atras || y < -5.75 ? 1 : 0); if (k > 0) { const w = pira(z, Y * 0.93 - X * 0.36, atras ? 0.215 : 0.17); d += 0.02 * k; d -= (atras ? 0.085 : 0.062) * k * w; } }
  if (p < 0.2) d = hunde(d, max(abs(p - 0.075) - 0.018, x - 2.6 - (y + 3) * 0.3, 0.9 - az, -10.6 - y, y + 2.6), 0.035, 0.012);                                                             // junta del dorso
  if (x > 10.7 && y < -3.1) d = hunde(d, max(cada(y, 0.205) - 0.045, 11.3 - x, y + 3.35, -4.95 - y, az - 0.56), 0.055, 0.012);                                                     // estrías del guardamonte
  d = hunde(d, max(hypot(y + 10.98, z) - 0.24, x - 0.4), 0.05, 0.02);                                                                                                         // marca redonda del dorso
  // Muescas del eje del dorso, línea de molde del guardapolvo y cuenco del retén
  d = smax(d, -max(rect(x, y, 1.36, 1.7, -4.34, -4.04, 0.04), 1.2 - az), 0.015); d = hunde(d, max(abs(y + 1.5) - 0.018, 13.75 - x, x - 16.9, 0.9 - az), 0.03, 0.012);
  d = smax(d, -(hypot((x - 5.4) / 1.05, (y + 1.5) / 0.5, (az - 1.42) / 0.18) - 1) * 0.18, 0.05);
  // Huecos. `fuera`: el exterior sin vaciar, para que el hueco del cargador deje siempre algo de pared
  const fuera = d; d = smax(d, -span(x, y, z, 0.7, 16.9, -1.85, 0, -0.86, 0.86, 0.1), 0.02); d = smax(d, -cylX(x, y, z, 15, 20, -1.36, 0, 0.42), 0.015); d = smax(d, -max(hueco(x, y, z), fuera + 0.06), 0.02); { const [u, s] = enMag(x, y); if (s > 10.4) d = smax(d, -(rect(u, z, -1.93, 1.93, -Z9, Z9, 0.2) - (s - 10.5) * 0.3) * 0.95, 0.03); }
  { const [a, b] = PAL(x, y); d = smax(d, -rect(a, b, -0.17, 0.17, -0.46, 0.46, 0.05), 0.012); } { const [a, b] = BT(x, y); d = smax(d, -max(rect(a, b, -0.46, 0.46, -0.42, 0.42, 0.06), z + 0.9), 0.012); }
  d = smax(d, -extrude(TR(x, y) - 0.06, z, 0.42, 0.04), 0.012); for (const [a, b, r] of EJES) d = smax(d, -max(abs(hypot(x - a, y - b)) - r - 0.02, 1.0 - az), 0.02);
  d = min(d, max(rect(x, y, 8.3, 16.8, -1.5, -1.0, 0.02), abs(az - 0.885) - 0.04));   // labio interior: tapa la rendija bajo la corredera
  return d;
}
export const rugoso = (x, y, z) => max(min(max(TEX(x, y) + 0.02, 0.8 - abs(z)), max(GAS(x, y) + 0.02, 0.9 - abs(z))), 0.02 - (z < 0 ? logoP(x, y) : PLC(x, y)));
// ---- Mandos ----
export const EJE = [7.92, -3.26];
export function gatillo(x, y, z) {
  const az = abs(z), p = TR(x, y); let d = extrude(p, z, 0.38, 0.025); d = smax(d, (az - 0.38 + max(p, -0.3) + 0.055) * 0.72, 0.012);                                          // canto biselado alrededor
  d = min(d, extrude(ALETA(x, y), z, 0.27, 0.025)); d = min(d, smax(hypot(x - 7.77, y + 4.07) - 0.1, az - 0.3, 0.02));                                                       // aleta y tope redondo
  d = smax(d, -max(GA(x, y), az - 0.168), 0.012);                                                                                                                           // ranura de la lengüeta, abierta por detrás
  d = smax(d, -max(p + 0.13, 0.355 - az, y + 3.72, -4.5 - y), 0.015); d = hunde(d, max(ALETA(x, y) + 0.09, 0.2 - az), 0.02, 0.008);                                   // rebajes de las caras
  d = hunde(d, max(abs(y + 3.68 + (x - 8.27) * 0.12) - 0.012, 0.3 - az), 0.018, 0.006);                                                                                          // arista del codo
  d = hunde(d, max(abs(az - 0.2) - 0.01, y + 3.66, x - 9, 8.05 - x + (y + 3.6) * -0.36), 0.02, 0.006);                                                                                // filo que bordea la ranura
  d = smax(d, -max(abs(hypot(x - 8.13, y + 3.9) - 0.055) - 0.01, 0.33 - az), 0.006);                                                                                            // marca de molde
  return smax(d, -max(hypot(x - EJE[0], y - EJE[1]) - 0.105, 0.33 - az), 0.012);
}
export const eje = ([a, b], r, w) => (x, y, z) => smax(max(hypot(x - a, y - b) - r, abs(z) - w), -(hypot(x - a, y - b, abs(z) - w) - r * 0.5), 0.01);
/** Seguro del gatillo: cuña que nace en el codo y sale hacia delante, con la punta partida; su cola asoma por detrás, bajo la aleta. */
export const seguro = (X0, Y0, z) => {
  const x = X0 + EJE[0], y = Y0 + EJE[1], az = abs(z), q = LE(x, y); let d = extrude(q, z, 0.148, 0.02); d = smax(d, (az - 0.148 + max(q, -0.2) + 0.03) * 0.75, 0.008);
  d = hunde(d, max(q + 0.07, 0.1 - az, 8.42 - x, y + 3.95), 0.022, 0.008);                                                                                                    // cara lateral rebajada, en triángulo
  d = hunde(d, max(abs(z) - 0.035, -0.09 - q, y + 3.86, -4.56 - y, 8.3 - x), 0.016, 0.008);                                                                                    // nervio central del frente
  d = hunde(d, max(abs(x - 7.2 - 0.09 * Math.round((x - 7.2) / 0.09)) - 0.014, abs(x - 7.2) - 0.14, 0.1 - az), 0.014, 0.005);                                                       // estrías de la cola
  return hunde(d, max(hypot(x - EJE[0], y - EJE[1]) - 0.1, 0.1 - az), 0.03, 0.006);
};
export const reten = (x, y, z) => { const az = abs(z), r = RET(x, y); let d = extrude(r, az - 1.32, 0.15, 0.03); d = smin(d, max(r + 0.05, abs(az - 1.45) - 0.08), 0.03); return hunde(d, max(cada(y + 0.08, 0.16) - 0.03, r + 0.07, 1.3 - az), 0.05, 0.01); };
export const palanca = (x, y, z) => { const [a, b] = PAL(x, y); let d = extrude(rect(a, b, -0.13, 0.13, -0.4, 0.4, 0.03), z, 1.36, 0.03); return hunde(d, max(cada(b, 0.14) - 0.03, 1.2 - abs(z)), 0.05, 0.01); };
export function boton(x, y, z) { const [a, b] = BT(x, y); let d = extrude(rect(a, b, -0.42, 0.42, -0.38, 0.38, 0.05), z + 1.3, 0.36, 0.06); d = smax(d, (-z - 1.52 - (0.2 - a) * 0.12) * 0.98, 0.03); return hunde(d, max(cada(a, 0.115) - 0.026, z + 1.4, abs(b) - 0.36, a - 0.24), 0.055, 0.01); }
export const pasadores = (x, y, z) => { let d = 9; for (const [a, b, r] of EJES) { const h = hypot(x - a, y - b), W = b < -3 ? 1.42 : 1.28; d = min(d, smax(extrude(h - r, z, W - 0.02, 0.03), -max(h - r * 0.62, W - 0.07 - abs(z)), 0.01)); } return d; };
const MD = pz([[18.05, 1.05, 0.02], [17.85, 1.43, 0.05], [17.5, 1.43, 0.05], [17.36, 1.05, 0.02]], 0.02), MT = pz([[1.86, 1.05, 0.02], [1.6, 1.52, 0.06], [1.02, 1.52, 0.06], [0.82, 1.05, 0.02]], 0.02), miraDel = (x, y, z) => extrude(MD(x, y), z, 0.2, 0.03);
export { miraDel, LG };
export const miraTra = (x, y, z) => { let d = extrude(MT(x, y), z, 0.86, 0.04); d = smax(d, (abs(z) * 0.95 + (y - 1.05) * 0.4 - 0.84), 0.03); return smax(d, -max(rect(z, y, -0.19, 0.19, 1.2, 3, 0.03)), 0.012); };

const C = (id, sdf, b, cell, tris, mat, o = {}) => ({ id, sdf, b, cell, tris, mat, ...o }), T = 'acero_negro', N = 'polimero_negro', S = 'tenifer', g = 'grabado_fino', plano = (x, y, z, w, h, r) => ({ mat: 'punto_blanco', plano: { x, y, z, w, h, r } });
const fina = (t, a, b, p, q) => rot(t, (A(a) + A(b)) / 2, (B(p) + B(q)) / 2, A(a) - A(b), B(p) - B(q), -1, g, { peso: 400 });
export const PARTS = [
  C('armazon', armazon, [-1.3, 17.45, -11.65, -0.95, -1.75, 1.75], 0.03, 340000, N, { rugoso, matRugoso: 'goma', decals: [rot('', ...LG, 0.84, 0.69, -1, g, { svg: LOGO, vb: [0, 0, 104, 86] }), rot('MADE IN AUSTRIA', 1.75, -9.35, 1.8, 0.18, 1, g, { peso: 400 })] }),
  C('corredera', corredera, [-0.1, 18.8, -2.35, 1.25, -1.4, 1.4], 0.021, 215000, S, { decals: [rot('', (A(231.7) + A(260)) / 2, B(91), 1.08, 0.89, -1, g, { svg: LOGO, vb: [0, 0, 104, 86] }), fina('17', 277, 288.5, 84, 98), fina('Gen6', 292, 314, 90, 98), fina('AUSTRIA', 327.5, 365, 88, 95.5), fina('9x19', 385, 405.5, 86.5, 97.5), rot('', 5.1, -0.35, 0.44, 0.36, 1, g, { svg: LOGO, vb: [0, 0, 104, 86] })] }),
  C('placa_optica', tapaOptica, [2, 7, 0.8, 1.25, -1.05, 1.05], 0.016, 14000, S),
  C('canon', canon, [7.5, 19, -0.9, 1.2, -0.95, 1.25], 0.022, 50000, T, { decals: [rot('9x19', 9, 0.3, 0.62, 0.22, 1, g, { peso: 400 })] }),
  C('muelle', muelle, [9.6, 18.7, -1.85, -0.85, -0.5, 0.5], 0.022, 16000, 'acero_claro'), C('nucleo', nucleo, [0.8, 5.3, -1.85, -1.1, -0.85, 0.85], 0.03, 5000, N),
  C('gatillo', gatillo, [6.88, 8.9, -5.05, -2.6, -0.45, 0.45], 0.0115, 46000, 'polimero_liso', { extra: [{ nodo: 'gatillo_seguro', pivote: [...EJE, 0], sdf: seguro, b: [-1.0, 1.2, -1.65, 0.3, -0.2, 0.2], cell: 0.009, tris: 26000, mat: 'polimero_liso' }, { sdf: eje(EJE, 0.09, 0.365), b: [7.77, 8.07, -3.41, -3.11, -0.42, 0.42], cell: 0.014, tris: 1500, mat: 'acero_claro' }] }),
  C('tapa', tapa, [-0.12, 0.2, -1.2, 0.75, -0.9, 0.9], 0.012, 24000, S), C('extractor', extractor, [5.55, 7.8, 0.2, 0.7, 0.85, 1.35], 0.016, 5000, T),
  C('reten', reten, [4.7, 6.0, -1.95, -0.95, -1.62, 1.62], 0.018, 14000, T), C('palanca', palanca, [8.9, 10, -2.4, -1.2, -1.45, 1.45], 0.02, 8000, T), C('boton', boton, [4.7, 6.1, -5.1, -3.9, -1.75, -0.85], 0.016, 12000, N), C('pasadores', pasadores, [1.7, 8.6, -3.85, -1.85, -1.5, 1.5], 0.022, 6000, T),
  C('mira_delantera', miraDel, [17.2, 18.2, 0.95, 1.55, -0.3, 0.3], 0.015, 4000, N, { extra: [plano(17.42, 1.27, 0, 0.21, 0.21, 1)] }),
  C('mira_trasera', miraTra, [0.7, 2, 0.95, 1.65, -0.95, 0.95], 0.016, 8000, N, { extra: [plano(0.905, 1.17, 0, 0.58, 0.05, 0), plano(0.94, 1.33, 0.262, 0.05, 0.32, 0), plano(0.94, 1.33, -0.262, 0.05, 0.32, 0)] }),
];
export const MODELOS = modelosDe(CARGADORES);
export const ESCALA = 1;
export const FUENTE = 'Bahnschrift, Arial'; // letra de palo seco tipo DIN, como la de la marca
/** Sexta generación: negro de fábrica algo más gris, polímero mate y textura de pirámides en el mismo tono. */
export const MATERIALES = { tenifer: [0x2d2e31, 0.6, 0.45, 'metal', 0.25], polimero_negro: [0x292a2c, 0, 0.66, 'polimero', 0.24], goma: [0x1e1f21, 0, 0.8, 'polimero', 0.3], grabado_fino: [0x5d5f63, 0.4, 0.5, null, 0, { tinta: 0.72 }] };
