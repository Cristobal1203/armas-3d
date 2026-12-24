// Piezas que comparten el AK-47 y el Draco: cajón, tapa, cerrojo, mandos y empuñaduras. Volúmenes visuales, sin mecanismo.
// Centímetros: x = 0 en la trasera del cajón, hacia la boca; el eje del cañón está en y = 0. Contornos medidos en la foto lateral del Draco (`d`) y del AK-47 (`k`).
import { abs, max, min, hypot, span, cylX, extrude, smin, smax, clamp, pz, discoZ, capsula, rect, ranura, hunde, alza, resorteX } from './util.mjs';
import { exterior } from '../src/data/curvo.js';
export const DX = (p) => (p - 7) * 0.0867, DY = (q) => (130 - q) * 0.0867, KX = (p) => (p - 159) * 0.1938, KY = (q) => (185.2 - q) * 0.1938;
const traza = (X, Y) => (l, r = 0.08) => pz(l.map(([a, b, q = r]) => [X(a), Y(b), q]), r);
export const d = traza(DX, DY), k = traza(KX, KY);
const ZM = exterior('762x39') + 0.06, WZ = 1.6;
const RV = pz([[0, 0.28, 0.05], [26.3, 0.28, 0.05], [26.3, -2.78, 0.08], [15, -3.28, 0.3], [0, -3.8, 0.1]]);
/** Cajón: `fresado` lleva el rebaje largo sobre el cargador; el de chapa, un hoyuelo y remaches. */
export const cajon = (fresado) => (x, y, z) => {
  const az = abs(z); let e = smax(extrude(RV(x, y), z, WZ, 0.1), -span(x, y, z, 1.4, 24.6, -2.9, 3, -1.36, 1.36, 0.08), 0.02);
  if (fresado) { e = hunde(e, max(rect(x, y, 17.7, 25.6, -2.3, -0.42, 0.15), 1.2 - az), 0.1, 0.03); e = hunde(e, max(abs(y + 0.14) - 0.02, 1.2 - az, 17 - x), 0.02, 0.01); }
  else { e = hunde(e, max(ranura(x, y, 17.1, 19.3, DY(154), 0.42), 1.2 - az), 0.13, 0.08); e = hunde(e, max(abs(y + 0.12) - 0.015, 1.2 - az), 0.015, 0.008); }
  if (fresado) { e = alza(e, max(rect(x, y, 24.9, 26.25, -3, 0.2, 0.12), 1.2 - az), 0.05, 0.03); e = hunde(e, max(abs(y + 0.62 + (x - 1) * 0.004) - 0.018, 1.2 - az, x - 16.4), 0.02, 0.01); } // resalte delantero y línea de la fresa
  e = min(e, span(x, y, z, 24.6, 26.2, -2.7, 1.05, -1.3, 1.3, 0.1)); e = smax(e, -(hypot(y, z) - 0.82), 0.02);                         // bloque delantero, con el paso del cañón
  e = smax(e, -span(x, y, z, 14.75, 21.25, -5, 1, -ZM, ZM, 0.15), 0.02); e = smax(e, -span(x, y, z, 7.5, 10, -5, -2, -0.42, 0.42, 0.05), 0.02);  // huecos del cargador y del gatillo
  return e;
};
const REM = [[19, 133], [13, 167], [106, 165], [173, 148], [278, 133], [298, 132], [243, 155], [298, 152], [153, 157]];
export const remaches = (lista = REM) => (x, y, z) => { let e = 9; for (const [p, q] of lista) { const r = hypot(x - DX(p), y - DY(q)); e = min(e, max(hypot(r, max(abs(z) - 1.42, 0) * 1.15) - 0.32, 1.45 - abs(z))); } return e; };
const TP = pz([[0.25, 0.12, 0.05], [0.7, 0.9, 0.2], [2.95, 3.4, 0.35], [24.5, 3.44, 0.05], [24.5, 0.12, 0.05]]), VE = pz([[16.1, -1, 0.1], [16.1, 1.9, 0.9], [17.2, 2.78, 0.3], [25, 2.78, 0.05], [25, -1, 0.1]]);
/** Tapa de chapa, abierta a la derecha; `nervios` son los refuerzos a lo ancho de las modernas. */
export const tapa = (nervios) => (x, y, z) => {
  const az = abs(z), S = (g) => smax(max(TP(x, y) + g, az - 1.57 + g), hypot(max(y - 1.72, 0), z) - 1.7 + g, 0.1); let e = S(0);
  for (const q of nervios ? [1.72, 2.35] : [1.95]) e = hunde(e, max(abs(y - q) - 0.03, 0.5 - az, x - 23.5, 1.8 - x), 0.05, 0.04);
  if (nervios) for (const q of [7.6, 14.3]) e = alza(e, max(abs(x - q) - 0.28, 0.6 - y), 0.07, 0.08);
  e = smax(e, -max(S(0.13), y - 9), 0.01); e = smax(e, -max(VE(x, y), -0.55 - z), 0.03); e = smax(e, -span(x, y, z, 12.6, 16.8, -1, 1.5, 1, 2.6, 0.12), 0.03); /* paso de la manija hasta el fondo; en «Seguro» lo tapa la hoja */ return smax(e, -span(x, y, z, -1, 1.75, 1.12, 2.1, -0.42, 0.42, 0.06), 0.01); // ventana y paso del botón
};
/** Portacierre con su émbolo y la manija de la derecha; `bola` la remata en esfera y, si no, es un gancho curvo. */
export const cerrojo = (bola) => (x, y, z) => {
  let e = span(x, y, z, 12.6, 24.1, -0.55, 1.45, -1.24, 1.24, 0.12); e = smin(e, cylX(x, y - 1.95, z, 12.6, 24.2, 0, 0, 0.92, 0.06), 0.08); e = smax(e, -span(x, y, z, 11, 18.2, -1, 0.35, -0.95, 0.95, 0.1), 0.05);
  e = hunde(e, max(rect(x, y, 13.4, 20.8, 0.95, 1.2, 0.1), 1 - z), 0.06, 0.03); e = smax(e, -span(x, y, z, 17.8, 26, -2, 0.66, -2, 2, 0.12), 0.05); // delante queda abierto: ahí asoma la cabeza
  e = min(e, cylX(x, y - 2.55, z, 23.8, 34.6, 0, 0, 0.42, 0.03), cylX(x, y - 2.55, z, 33.2, 34.9, 0, 0, 0.62, 0.06)); e = smax(e, -cylX(x, y - 1.9, z, 11, 17.5, 0, 0, 0.62, 0.02), 0.02);
  const hx = x - 23.3, hy = y - 0.85; let m = max(abs(z - 1.9) - 0.75, hypot(hx, hy) - 0.42 - 0.12 * clamp((1.6 - z) * 3, 0, 1)); if (bola) m = smin(m, hypot(hx, hy, z - 2.95) - 0.62, 0.12); else { const t = clamp((z - 1.2) / 2.2, 0, 1), c = -0.15 * t + 0.75 * t * t; m = max(hypot((hx - c) / (0.42 - 0.12 * t), (hy - 0.1 * t) / (0.5 - 0.12 * t)) - 1, 1.1 - z, z - 3.4) * 0.3; m = smax(m, hypot(hx - c, hy - 0.1, z - 2.6) - 0.86, 0.1); } return smin(e, m, 0.08);
};
/** Cabeza del cierre: maciza, con dos tetones. En la aplicación gira un poco al empezar a retroceder. */
export const cabeza = (x, y, z) => { let e = min(cylX(x, y, z, 16.6, 20.4, 0, 0, 0.62, 0.05), cylX(x, y, z, 20.2, 21.85, 0, 0, 0.76, 0.05)); const a = Math.atan2(z, y), r = hypot(y, z); for (const q of [0.9, 0.9 - Math.PI]) { const t = abs(((a - q + 3 * Math.PI) % (2 * Math.PI)) - Math.PI); e = smin(e, max(r - 1.06, 0.4 - r, t * r - 0.36, abs(x - 20.75) - 0.42), 0.05); } e = hunde(e, abs(x - 21.5) - 0.05, 0.06, 0.02); return smax(e, -max(r - 0.5, 21.72 - x), 0.02); };
export const CABEZA = { nodo: 'cabeza', pivote: [0, 0, 0], sdf: cabeza, b: [16.4, 22, -1.2, 1.2, -1.2, 1.2], cell: 0.026, tris: 16000, mat: 'acero_claro' };
export const muelle = (x, y, z) => { const q = y - 1.9; return min(cylX(x, q, z, 1.2, 14, 0, 0, 0.2, 0.03), cylX(x, q, z, 1.3, 1.65, 0, 0, 0.56, 0.05), resorteX(x, q, z, 1.65, 15.6, 0.42, 0.055, 0.42)); };
/** Botón que asoma por la trasera de la tapa. */
export const tope = (x, y, z) => { let e = span(x, y, z, -0.05, 1.2, 1.2, 2.02, -0.36, 0.36, 0.1); for (let i = 0; i < 4; i++) e = hunde(e, max(abs(y - 1.36 - i * 0.17) - 0.035, x - 0.2), 0.05, 0.01); return e; };
export const nucleo = (x, y, z) => { let e = span(x, y, z, 2.2, 7, -2.7, -0.75, -1.1, 1.1, 0.15); for (const q of [3.4, 4.6, 5.8]) e = hunde(e, max(abs(x - q) - 0.12, 0.6 - abs(z)), 0.12); return e; };
// ---- Mandos ----
const GO = d([[89.5, 172], [91, 200, 0.3], [96, 208.5, 0.5], [105, 212, 0.4], [149, 209.5, 0.5], [155.5, 203, 0.3], [157, 172]]), GI = d([[92.5, 160], [93.6, 199, 0.3], [98, 206.2, 0.5], [106, 209.6, 0.4], [148, 207, 0.4], [153, 201, 0.3], [154.5, 160]]);
export const guardamonte = (x, y, z) => smax(extrude(GO(x, y), z, 0.72, 0.04), -GI(x, y), 0.03);
const TG = d([[102, 170, 0.05], [112, 170, 0.05], [110, 185, 0.6], [114, 194.5, 0.4], [124, 199.5, 0.04], [122, 202.5, 0.05], [111, 199, 0.5], [105, 189, 0.5]]);
export const gatillo = (x, y, z) => { let e = extrude(TG(x, y), z, 0.38, 0.1); return hunde(e, max(abs(abs(z) - 0.17) - 0.03, DX(108) - x), 0.03, 0.01); };
const PA = d([[155, 172, 0.05], [176, 170, 0.1], [175.5, 190, 0.2], [172, 199, 0.2], [175.5, 214, 0.04], [172, 214.5, 0.04], [165, 202, 0.3], [155, 201.5, 0.1]]);
export const palanca = (x, y, z) => { let e = extrude(PA(x, y), z, 0.62, 0.1); for (let i = 0; i < 4; i++) e = hunde(e, max(abs(y - DY(203) + i * 0.2) - 0.035, DX(168) - x), 0.04, 0.01); return e; };
export const EJE = [DX(78), DY(141.5)];
const LV = pz([[66, 137, 0.4], [70, 132, 0.4], [82, 131.5, 0.2], [100, 133, 0.1], [113.5, 120.5, 0.12], [165, 121, 0.1], [176, 117.5, 0.15], [190, 123.5, 0.1], [198, 126.5, 0.06], [196, 129.5, 0.06], [165, 136, 0.2], [110, 148, 0.4], [90, 154.5, 0.4], [76, 155, 0.6], [66, 149, 0.5]].map(([p, q, r]) => [DX(p) - EJE[0], DY(q) - EJE[1], r]), 0.1);
export const ejeSelector = (x, y, z) => discoZ(x, y, z, ...EJE, 0.42, 1.4, 1.9, 0.05);
/** Selector largo de chapa: arriba, seguro; tapa la ranura de la manija. */
export const hojaSelector = (x, y, z) => { let e = extrude(LV(x, y), z - 1.72, 0.07, 0.03); e = min(e, extrude(hypot(x, y) - 0.6, z - 1.8, 0.1, 0.04)); e = hunde(e, max(rect(x, y, 1.6, 7.6, 0.1, 0.62, 0.2), 1.6 - z), 0.03, 0.03); return min(e, max(capsula(x, y, 9.2, 1.25, 9.9, 1.32, 0.12), abs(z - 1.86) - 0.13)); };
// ---- Empuñaduras y miras ----
const GM = k([[163, 203.5, 0.1], [194, 203, 0.1], [193.2, 213, 0.5], [188, 222, 0.8], [180, 239, 1], [176.8, 253, 1], [175.4, 259, 0.9], [164, 259.4, 1.2], [156.5, 255.6, 1], [154.4, 249.5, 0.7], [161, 234, 1], [167, 219, 0.8], [163.5, 211, 0.4]]);
export const punoMadera = (x, y, z) => { const s = clamp((-3.7 - y) / 9, 0, 1); let e = extrude(GM(x, y), z, 1.42 + 0.12 * s, 0.62); e = smax(e, -discoZ(x, y, z, KX(178), KY(209), 0.3, -9, -1.3), 0.02); return e; };
const GP = d([[21, 176, 0.2], [91, 173, 0.1], [91, 197, 0.4], [80, 203.5, 0.8], [71, 231, 1.5], [58, 271, 0.6], [59.5, 284, 0.4], [55, 292.5, 0.5], [44, 294, 0.6], [16, 286.5, 0.8], [8.5, 273, 0.8], [30, 206, 1], [29, 194, 0.6], [21.5, 186, 0.3]]), GC = d([[46, 197, 0.1], [68, 197, 0.1], [51, 281, 0.1], [21, 278, 0.1]]);
export const punoPlastico = (x, y, z) => { let e = extrude(GP(x, y), z, 1.45, 0.5); const q = GC(x, y); e = hunde(e, max(q, 0.8 - abs(z)), 0.05, 0.03); if (q < -0.08) { const a = x * 0.94 + y * 0.34, b = -x * 0.34 + y * 0.94, m = (v, p) => abs(v / p - Math.round(v / p)) * p; e = min(e, max(hypot(m(a, 0.22), m(b, 0.22)) - 0.075, abs(z) - 1.42, 0.9 - abs(z), -e - 0.2)); } return hunde(e, max(abs(y - DY(181)) - 0.03, 0), 0.04, 0.01); };
const BM = pz([[23.7, 3.1, 0.1], [24.2, 3.75, 0.2], [27.3, 4.05, 0.4], [29.7, 4.35, 0.3], [30.45, 3.8, 0.2], [30.45, 1.4, 0.1], [26, 1.2, 0.1], [26, 0.6, 0.05], [24.7, 0.6, 0.05], [24.6, 3.0, 0.05]]);
export const bloqueMira = (x, y, z) => {
  const az = abs(z); let e = smax(extrude(BM(x, y), z, 1.28, 0.12), hypot(max(y - 2.6, 0) * 0.8, z) - 1.42, 0.15); e = min(e, cylX(x, y, z, 24.9, 30.4, 0, 0, 1.15, 0.08)); e = smax(e, -span(x, y, z, 20, 29.2, 3.86, 9, -0.62, 0.62, 0.05), 0.02);
  e = smax(e, -cylX(x, y - 2.55, z, 24, 40, 0, 0, 0.7, 0.02), 0.01); e = smax(e, -(hypot(y, z) - 0.73), 0.01); e = min(e, discoZ(x, y, z, 29.2, 4.15, 0.28, -0.95, 0.95, 0.04));
  return min(e, max(capsula(x, y, 28.6, 2.9, 30.6, 3.6, 0.24, 0.16), abs(z - 1.42) - 0.1), discoZ(x, y, z, 28.6, 2.9, 0.32, 1.2, 1.6, 0.05)); // palanca que sujeta el tubo de gas
};
/** Hoja con su corredera y la muesca atrás. */
export const alzaMira = (x, y, z) => { let e = span(x, y, z, 23.4, 29.3, 4.3, 4.52, -0.52, 0.52, 0.03); for (let i = 0; i < 8; i++) e = hunde(e, max(abs(x - 25.2 - i * 0.48) - 0.05, y < 4.4 ? 9 : 0.36 - abs(z)), 0.05, 0.01); e = min(e, span(x, y, z, 23.35, 23.62, 4.3, 4.95, -0.5, 0.5, 0.05)); e = smax(e, -max(abs(z) - 0.09, 4.72 - y), 0.01); return min(e, smax(span(x, y, z, 24.0, 24.75, 4.2, 4.72, -0.78, 0.78, 0.1), -span(x, y, z, 23, 26, 4.54, 9, -0.3, 0.3, 0.03), 0.02)); };
/** Orejas del punto de mira, con el poste dentro. `x0`: su centro. */
export const orejas = (x, y, z, x0, y0, y1) => { const az = abs(z), a = abs(x - x0); let e = extrude(rect(x, y, x0 - 0.86, x0 + 0.86, y0, y1, 0.1), z, 0.72, 0.1); e = smax(e, -max(az - 0.44 - 0.1 * clamp((y - y0 - 0.5) / 1.5, 0, 1), y0 + 0.35 - y), 0.05); e = smax(e, -(hypot(x - x0, y - y1 - 0.25) - 0.5), 0.05); return min(e, max(hypot(x - x0, z) - 0.12, y0 - y, y - y1 + 0.42), max(hypot(x - x0, z) - 0.22, y0 - y, y - y0 - 0.8)); };
export const estrias = (x, y, z, R, x1) => { const r = hypot(y, z), a = Math.atan2(z, y); return -max(r - R - 0.02 * clamp(Math.cos(4 * (a - x * 0.18)) * 2.5, -1, 1), x1 - 8 - x); };
