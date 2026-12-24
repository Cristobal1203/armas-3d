// Aspecto exterior de la M4A1. Volúmenes visuales: el interior es macizo y simplificado, sin mecanismo.
import { abs, max, min, hypot, atan2, sin, cos, span, cylX, extrude, smin, smax, pz, discoZ, discoY, capsula, ranura, rect, hunde as rebaje, alza, carril, tornillo, resorteX, rot, PI } from '../../tools/util.mjs';
import { bipode, cajaBipode, corta, cajaCorta, lupa, cajaLupa } from '../../tools/accesorios.mjs';
import { silenciador as tubo_s, linterna as luz } from '../../kuna/modelado/arma.mjs';
import { modelosDe } from '../../tools/cargador-curvo.mjs';
import { CARGADORES } from '../datos/arma.js';
/** Rebajes con el canto algo redondeado: más fino que la malla, el borde sale dentado. */
const hunde = (d, p, h, k = 0.025) => rebaje(d, p, h, max(k, 0.05));
// Medidas sobre la foto 9 (lado derecho): x = 0 en la parte trasera del cajón; y = 0 en el eje del cañón.

// ---- Cajón superior ----
const DEF = pz([[7.9, 1.2], [9.85, 1.2], [9.85, 2.4], [9.35, 2.45]], 0.12);
function superior(x, y, z) {
  const az = abs(z); let d = cylX(x, y, z, 0.3, 19.75, 0, 0, 1.55, 0.06); d = smin(d, span(x, y, z, 0.3, 19.75, 0, 2.15, -1.0, 1.0, 0.08), 0.22); d = smin(d, span(x, y, z, 0.3, 19.75, -1.08, 0.2, -1.42, 1.42, 0.06), 0.08); d = smax(d, -1.08 - y, 0.03);
  d = smin(d, extrude(rect(x, y, 18.6, 19.9, -2.5, -0.8, 0.45), z, 0.62, 0.05), 0.05); d = smin(d, extrude(rect(x, y, 1.1, 2.9, -3.2, -0.8, 0.5), z, 0.5, 0.05), 0.05); d = smin(d, cylX(x, y, z, 18.7, 19.75, 0, 0, 1.78, 0.08), 0.06);
  if (z > 0) {
    d = smin(d, max(extrude(DEF(x, z), y - 0.75, 0.8, 0.12), 0), 0.12);                         // deflector de vainas
    const u = (8.7 - x) * 0.94 + (z - 1.35) * 0.34, w = (8.7 - x) * -0.34 + (z - 1.35) * 0.94, r = hypot(y - 0.75, w); d = smin(d, max(r - 0.62, u - 2.3, -0.8 - u), 0.12); let b = max(r - 0.5, u - 3.0, 1.9 - u); b = smax(b, -max(abs(r - 0.33) - 0.04, 2.92 - u), 0.01); d = min(d, b);                       // ayuda de cierre
    d = smax(d, -max(rect(x, y, 10.05, 18.15, -0.92, 0.95, 0.28), 0.3 - z), 0.03); d = hunde(d, max(rect(x, y, 9.95, 18.3, -1.2, 1.1, 0.3), 1 - z), 0.05);
  } else { d = hunde(d, max(abs(y + 0.55) - 0.03, x - 18.4, 1.0 - x, 1 - az), 0.03, 0.01); }
  d = smax(d, -max(hypot(y, z) - 1.27, x - 18.4), 0.02); d = smax(d, -span(x, y, z, -1, 15, 1.0, 1.85, -0.56, 0.56, 0.06), 0.02);
  return min(d, carril(x, y - 2.1, z, 0.9, 19.6, 1.5, 19.0));
}
/** Tapa de la ventana, abierta y colgando de su varilla, con el nervio y el pestillo del centro. */
function guardapolvo(x, y, z) {
  const Z = z - 1.83; let d = extrude(rect(x, y, 10.1, 18.1, -3.35, -1.3, 0.2), Z, 0.07, 0.03); d = alza(d, max(abs(rect(x, y, 10.45, 17.75, -3.1, -1.6, 0.18)) - 0.05, 0.02 - Z), 0.05, 0.02); d = smin(d, extrude(rect(x, y, 13.7, 14.4, -3.05, -1.7, 0.15), Z - 0.1, 0.12, 0.05), 0.03); d = hunde(d, max(abs(x - 14.05) - 0.08, abs(y + 2.4) - 0.5, -Z), 0.08, 0.01);
  d = smin(d, max(hypot(y + 1.28, z - 1.74) - 0.13, abs(x - 14.1) - 4.4), 0.03); for (const c of [10.5, 14.1, 17.7]) d = smin(d, max(hypot(y + 1.28, z - 1.74) - 0.21, abs(x - c) - 0.3), 0.02); return d;
}
/** Anillo delta: cónico y estriado, delante del cajón. */
function anillo(x, y, z) { const r = hypot(y, z), a = atan2(z, y); let d = cylX(x, y, z, 19.9, 21.45, 0, 0, 2.12, 0.1); d = smax(d, (r - 1.95) * 0.85 + (20.55 - x) * 0.5, 0.06); d = smax(d, r - 2.12 + 0.05 * max(0, cos(a * 40)) * (x > 20.7 && x < 21.3 ? 1 : 0), 0.02); d = smax(d, -max(abs(x - 20.55) - 0.05, 0), 0.03) ; d = hunde(d, max(abs(x - 20.6) - 0.06, 0), 0.09, 0.02); return max(d, 1.12 - r); }
// ---- Cajón inferior ----
const PI_ = pz([[-0.2, -1.1, 0.1], [19.7, -1.1, 0.1], [20.0, -2.3, 0.5], [19.2, -3.0, 0.3], [18.9, -4, 0.2], [18.9, -5.9, 0.1], [5.6, -5.9, 0.1], [1.6, -5.9, 0.2], [0.9, -4.4, 0.9], [-0.7, -3.0, 0.4], [-1.05, -1.7, 0.2]]);
const PM = pz([[10.75, -1.95, 0.35], [18.9, -1.95, 0.35], [18.95, -7.45, 0.1], [19.05, -7.9, 0.12], [11.0, -9.55, 0.12], [10.85, -8.9, 0.12]]), LAB = pz([[18.8, -7.25], [19.05, -7.9], [11.0, -9.55], [10.8, -8.95]], 0.06);
function inferior(x, y, z) {
  const az = abs(z); let d = extrude(PI_(x, y), z, 1.14, 0.1); d = smin(d, extrude(PM(x, y), z, 1.62, 0.12), 0.18); d = smin(d, extrude(LAB(x, y), z, 1.72, 0.06), 0.05); d = smin(d, cylX(x, y, z, -1.05, 0.45, 0, 0, 1.72, 0.1), 0.25); d = max(d, -max(-1.1 - y, 0.5 - x));
  for (const [a, b, r] of [[2, -2.55, 0.62], [19.25, -1.95, 0.62], [3.6, -3.55, 0.75]]) d = smin(d, extrude(hypot(x - a, y - b) - r, z, 1.22, 0.06), 0.06);
  if (z > 0) { d = alza(d, max(abs(rect(x, y, 10.3, 12.35, -5.4, -3.2, 0.35)) - 0.13, 1 - z), 0.22, 0.05); d = hunde(d, max(rect(x, y, 13.2, 18.2, -6.9, -4.1, 0.3), 1.2 - z), 0.025, 0.02); }
  else { d = alza(d, max(rect(x, y, 9.6, 10.9, -3.6, -1.5, 0.25), 0.9 - az), 0.2, 0.06); }
  d = smax(d, -span(x, y, z, 11.35, 18.5, -12, 1, -1.22, 1.22, 0.12), 0.03); d = smax(d, -span(x, y, z, 0.2, 9.9, -4.9, 1, -0.78, 0.78, 0.1), 0.03); d = smax(d, -max(hypot(y, z) - 1.3, x - 1), 0.02); d = smax(d, -span(x, y, z, 6.6, 8.8, -7, -4, -0.4, 0.4, 0.1), 0.02);
  for (const [a, b] of [[5.55, -4.55], [7.9, -4.4]]) d = min(max(d, -max(hypot(x - a, y - b) - 0.2, 0.9 - az)), discoZ(x, y, az, a, b, 0.17, 0.8, 1.16, 0.03)); return d;
}
function guarda(x, y, z) { let p = min(capsula(x, y, 5.75, -8.15, 6.75, -9.15, 0.17), capsula(x, y, 6.75, -9.15, 11.1, -9.15, 0.17), capsula(x, y, 5.75, -8.15, 5.7, -5.95, 0.2)); let d = extrude(p, z, 0.52, 0.06); for (const [a, b] of [[11.05, -9.15], [5.75, -7.9]]) d = smin(d, extrude(hypot(x - a, y - b) - 0.3, z, 0.7, 0.05), 0.05); return d; }
const PG = pz([[0.9, -5.85, 0.2], [5.55, -5.85, 0.1], [5.55, -8.7, 0.3], [5.05, -9.35, 0.2], [5.45, -9.95, 0.25], [4.75, -10.5, 0.3], [4.2, -12.6, 0.6], [2.45, -16.2, 0.25], [-3.35, -15.1, 0.25], [-0.4, -9.6, 1.0], [0.75, -7.6, 0.6]]);
const eje = (x, y) => [(x - 2.6) * 0.9 - (y + 9) * 0.43, (x - 2.6) * 0.43 + (y + 9) * 0.9];
/** Grano irregular, de 0 a 1. */
const azar = (i, j) => { const h = sin(i * 127.1 + j * 311.7) * 43758.5453; return h - Math.floor(h); };
const grano = (a, b, p) => { const u = a / p, v = b / p, i = Math.floor(u), j = Math.floor(v); let m = 9; for (let n = -1; n < 2; n++) for (let k = -1; k < 2; k++) m = min(m, hypot(i + n + 0.2 + azar(i + n, j + k) * 0.6 - u, j + k + 0.2 + azar(j + k + 40, i + n) * 0.6 - v)); return max(0, min(1, 1.12 - m * 1.75)); };
const zonaGrip = (x, y) => { const [u, v] = eje(x, y); return rect(u, v, -1.22, 1.25, -5.2, 1.5, 0.45); };
function empunadura(x, y, z) { const az = abs(z), [u, v] = eje(x, y), p = PG(x, y); let d = smax(p, az - 1.32 - max(0, -v) * 0.035, 0.62); d = smax(d, u * u * 0.05 + az - 1.62, 0.1); for (let i = 0; i < 9; i++) d = hunde(d, max(abs(v - 0.7 + i * 0.62) - 0.045, 1.35 - abs(u) + az * 0.2), 0.05, 0.02); d = hunde(d, max(abs(v - 1.9) - 0.04, 0.9 - az), 0.03, 0.02); { const q = zonaGrip(x, y); if (az > 0.7 && q < 0) d += 0.05 * min(1, -q * 6) * (1 - grano(u, v, 0.125)); } return smax(d, -max(rect(u, z, -1.9, 1.5, -0.95, 0.95, 0.4), v + 5.6), 0.04); }
const PT = pz([[7.0, -5.2], [8.3, -5.2], [8.05, -6.1, 0.4], [7.6, -7.1, 0.7], [7.75, -8.1, 0.4], [8.25, -8.75, 0.12], [7.9, -8.85, 0.1], [7.25, -8.1, 0.5], [7.1, -7.0, 0.6]], 0.12, 0.02);
const gatillo = (x, y, z) => { let d = extrude(PT(x, y), z, 0.35, 0.12); for (const s of [-0.17, 0, 0.17]) d = smax(d, -max(abs(z - s) - 0.025, abs(y + 7.3) - 0.9, 7.55 - x), 0.012); return d; };
const nucleo = (x, y, z) => { let d = span(x, y, z, 1.1, 6.3, -4.75, -2.4, -0.7, 0.7, 0.15); for (let i = 0; i < 3; i++) d = hunde(d, max(abs(x - 2.1 - i * 1.5) - 0.25, 0.4 - abs(z)), 0.12); return d; };
/** Palanca del selector: apunta hacia delante en seguro, abajo en semi y atrás en automático. */
const palanca = (x, y, z) => { const w = -z; let d = extrude(hypot(x, y) - 0.62, w - 1.42, 0.16, 0.05); d = smin(d, extrude(capsula(x, y, 0.2, 0, 2.15, 0, 0.42, 0.33), w - 1.55, 0.2, 0.08), 0.05); d = smin(d, extrude(capsula(x, y, 0, 0, -0.85, 0, 0.3, 0.1), w - 1.45, 0.12, 0.04), 0.03); for (let i = 0; i < 5; i++) d = hunde(d, max(abs(x - 1.05 - i * 0.24) - 0.05, 1.6 - w), 0.06, 0.012); return d; };
const indicador = (x, y, z) => { let d = extrude(hypot(x, y) - 0.42, z - 1.18, 0.14, 0.03); return hunde(d, max(capsula(x, y, -0.05, 0, 0.32, 0, 0.09, 0.03), 1.2 - z), 0.05, 0.01); };
function reten(x, y, z) { const w = -z; let d = extrude(rect(x, y, 9.75, 11.35, -3.05, -1.55, 0.3), w - 1.68, 0.2, 0.07); d = smin(d, extrude(capsula(x, y, 10.45, -3.0, 10.55, -4.3, 0.42, 0.5), w - 1.62, 0.17, 0.07), 0.08); for (let i = 0; i < 5; i++) d = hunde(d, max(abs(y + 1.85 + i * 0.24) - 0.05, 1.7 - w), 0.05, 0.012); return smin(d, span(x, y, z, 10.0, 10.8, -3.7, -3.2, -1.6, -0.9, 0.05), 0.03); }
function boton(x, y, z) { let d = extrude(rect(x, y, 10.85, 11.8, -4.75, -3.85, 0.2), z - 1.75, 0.35, 0.07); for (let i = 0; i < 4; i++) d = hunde(d, max(abs(y + 4.0 + i * 0.2) - 0.045, 1.9 - z), 0.05, 0.012); return min(d, extrude(capsula(x, y, 11.0, -4.3, 12.6, -4.3, 0.42, 0.42), z + 1.72, 0.1, 0.05), discoZ(x, y, z, 11.3, -4.3, 0.2, -1.7, 1.6)); }
function pasadores(x, y, z) { let d = 99; for (const [a, b] of [[2, -2.55], [19.25, -1.95]]) { let q = discoZ(x, y, z, a, b, 0.31, -1.3, 1.42, 0.05); q = smin(q, discoZ(x, y, z, a, b, 0.42, 1.24, 1.42, 0.05), 0.02); d = min(d, hunde(q, max(hypot(x - a, y - b) - 0.17, 1.3 - abs(z)), 0.06, 0.02)); } return d; }
// ---- Cerrojo y tirador ----
function cerrojo(x, y, z) {
  const r = hypot(y, z), a = atan2(z, y); let d = cylX(x, y, z, 1.6, 16.4, 0, 0, 1.22, 0.07); d = smax(d, -max(-0.75 - y, 0) * 0 - max(rect(x, y, 3, 14.2, -1.6, -0.72, 0.1), 0), 0.04); d = hunde(d, max(abs(x - 7.5) - 1.6, r - 5), 0.09, 0.04); d = smin(d, span(x, y, z, 8.8, 13.2, 1.0, 1.58, -0.36, 0.36, 0.1), 0.04); for (const c of [9.7, 11.4]) d = hunde(d, max(hypot(x - c, z) - 0.16, 1.4 - y), 0.08, 0.02);
  for (let i = 0; i < 8; i++) d = hunde(d, max(abs(x - 4.2 - i * 0.42) - 0.09, abs(y - 0.3) - 0.5, 0.8 - z), 0.12, 0.02); d = hunde(d, max(rect(x, y, 11.9, 15.6, -0.35, 0.5, 0.2), 0.8 - z), 0.07, 0.03);
  for (const c of [10.6, 11.3]) d = smax(d, -max(hypot(x - c, y - 0.1) - 0.13, 0.9 - z), 0.02); let b = cylX(x, y, z, 16.2, 17.2, 0, 0, 0.72, 0.03); const k = PI / 4, w = (((a % k) + k) % k) - k / 2; b = smin(b, max(cylX(x, y, z, 17.1, 17.9, 0, 0, 0.95, 0.04), -(max(abs(w) * r - 0.13, 0.7 - r)) * -1 * 0 - max(0.12 - abs(abs(w) - k / 2) * r, 0.7 - r)), 0.02); d = min(d, b); return max(d, -max(r - 0.47, 17.65 - x));
}
function tirador(x, y, z) { let d = span(x, y, z, -0.1, 13.4, 1.12, 1.66, -0.47, 0.47, 0.06); let m = extrude(rect(x, z, -1.5, 0.2, -1.95, 1.95, 0.35), y - 1.55, 0.36, 0.12); m = smax(m, -max(rect(x, z, -2, -0.95, -0.6, 0.6, 0.2), 0), 0.05); d = smin(d, m, 0.05); for (let i = 0; i < 5; i++) d = hunde(d, max(abs(x + 1.25 - i * 0.22) - 0.05, 1.5 - abs(z)), 0.07, 0.015); d = smin(d, extrude(capsula(x, z, -1.1, -1.85, 0.35, -1.55, 0.3, 0.22), y - 1.5, 0.27, 0.06), 0.02); return smax(d, -span(x, y, z, 2, 11, 0.9, 1.35, -0.3, 0.3, 0.1), 0.03); }
// ---- Cañón, bocacha y torre ----
function canon(x, y, z) { let d = cylX(x, y, z, 18.2, 21.8, 0, 0, 1.05, 0.06); d = smin(d, cylX(x, y, z, 21.6, 38.8, 0, 0, 0.86, 0.04), 0.05); d = min(d, cylX(x, y, z, 38.6, 45.4, 0, 0, 0.95, 0.06)); d = min(d, cylX(x, y, z, 45.2, 48.6, 0, 0, 0.72, 0.03)); d = min(d, cylX(x, y, z, 48.4, 54.9, 0, 0, 0.95, 0.07)); d = min(d, cylX(x, y, z, 54.6, 57.2, 0, 0, 0.62, 0.02)); return max(d, -max(hypot(y, z) - 0.285, 50 - x)); }
function bocacha(x, y, z) { const r = hypot(y, z), a = atan2(y, z); let d = cylX(x, y, z, 55.0, 59.5, 0, 0, 1.1, 0.09); d = min(d, cylX(x, y, z, 54.8, 55.1, 0, 0, 1.02, 0.03)); d = hunde(d, max(abs(x - 56.35) - 0.12, 0), 0.1, 0.03); d = hunde(d, max(abs(abs(z) - 1.05) - 0.12, abs(x - 55.6) - 0.35), 0.1, 0.02); for (let i = -2; i <= 2; i++) { const t = a - PI / 2 - i * 0.92; const w = atan2(sin(t), cos(t)) * r; d = smax(d, -max(ranura(x, w, 56.9, 58.8, 0, 0.17), 0.5 - r), 0.02); } d = max(d, -max(r - 0.72, 56.7 - x)); d = smax(d, -(r - 0.32), 0.02); return smax(d, -max(r - 0.86, 59.2 - x), 0.05); }
const TO = pz([[38.95, 0.9, 0.1], [39.6, 0.9, 0.1], [41.75, 6.1, 0.3], [41.8, 7.1, 0.15], [42.75, 7.1, 0.25], [43.25, 6.3, 0.3], [43.25, 0.9, 0.1]]), TI = pz([[40.35, 1.7, 0.15], [42.0, 5.4, 0.2], [42.55, 5.4, 0.2], [42.55, 1.7, 0.2]]), TB = pz([[38.95, 1.6, 0.2], [43.25, 1.6, 0.1], [43.3, -1.25, 0.3], [41.9, -1.35, 0.2], [41.4, -1.0, 0.2], [40.6, -1.0, 0.2], [40.2, -1.35, 0.2], [38.95, -1.25, 0.2]]);
function torre(x, y, z) {
  const az = abs(z), r = hypot(y, z); let d = max(extrude(TO(x, y), z, 0.58 - max(0, y - 2) * 0.02, 0.1), -TI(x, y)); let b = smax(extrude(TB(x, y), z, 1.24, 0.15), hypot(y * 0.95, z) - 1.45, 0.12); b = smax(b, -max(rect(x, y, 40.5, 41.6, -2, 0.6, 0.2), 0.95 - r), 0.03); d = smin(d, b, 0.12);
  d = smax(d, -max(rect(x, z, 41.3, 43.5, -0.33, 0.33, 0.1), 5.75 - y), 0.03); d = min(d, cylX(y, x - 42.3, z, 5.5, 6.6, 0, 0, 0.1, 0.02), cylX(y, x - 42.3, z, 5.5, 5.95, 0, 0, 0.27, 0.03));                    // poste entre las dos orejas
  for (const c of [39.8, 42.4]) d = min(d, discoZ(x, y, z, c, -1.0, 0.16, -1.05, 1.05, 0.03)); 
  { const Y = -y - 1.9, q = hypot(max(0, az - 0.95), max(0, abs(Y) - 0.35)); d = min(d, hypot(abs(q - 0.3), x - 39.65) - 0.13); }                                                                                    // anilla de la correa
  d = smin(d, extrude(rect(x, y, 41.9, 44.1, -2.05, -1.1, 0.15), z, 0.45, 0.06), 0.05); d = smin(d, max(cylX(x, y, z, 38.55, 38.95, 0, 0, 2.02, 0.05), 0.9 - r), 0.03);                                               // engarce de bayoneta y tapa del guardamanos
  d = min(d, cylX(x, y - 1.42, z, 19.9, 39.6, 0, 0, 0.23, 0.03)); return max(d, -max(r - 0.93, 0) - 0.0);
}
// ---- Guardamanos de carriles, en dos mitades ----
function riel4(x, y, z) {
  const az = abs(z), ay = abs(y), g = (az + ay) * 0.7071, t = (az - ay) * 0.7071; let d = smax(max(az, ay) - 2.02, g - 2.2, 0.08); d = max(d, abs(x - 30.05) - 8.5); d = max(d, -(hypot(y, z) - 1.62));
  const X = x - 30.05, m = X - 2.62 * Math.round(X / 2.62); if (abs(X) < 7.9) d = smax(d, -max(ranura(m, t, -0.98, 0.98, 0, 0.37), 1.2 - g), 0.04); d = hunde(d, max(abs(abs(X) - 8.2) - 0.05, 0), 0.05, 0.02);
  d = min(d, carril(x, ay - (y > 0 ? 2.08 : 2.0), z, 21.6, 38.5, 22.15, 38.0), carril(x, az - 2.0, y, 21.6, 38.5, 22.15, 38.0)); return d;
}
const JUNTA = 1.02; // altura a la que se separan las dos mitades
const guarda_sup = (x, y, z) => max(riel4(x, y, z), JUNTA + 0.02 - y), guarda_inf = (x, y, z) => max(riel4(x, y, z), y - JUNTA + 0.02);
// ---- Culata ----
function tubo(x, y, z) { const r = hypot(y, z), a = atan2(z, y); let d = cylX(x, y, z, -19.6, 0.3, 0, 0, 1.24, 0.06); d = smin(d, span(x, y, z, -18.8, -2.6, -1.85, -1.0, -0.42, 0.42, 0.08), 0.05); for (let i = 0; i < 6; i++) d = smax(d, -max(hypot(x + 5.2 + i * 2.5, z) - 0.24, y + 1.4), 0.02); let t = cylX(x, y, z, -2.35, -1.45, 0, 0, 1.66, 0.06); t = smax(t, -max(abs(((a + PI) % (PI / 3)) - PI / 6) * r - 0.22, 1.42 - r, x + 1.95), 0.03); d = min(d, t); d = min(d, max(extrude(smin(r - 1.72, rect(y, z, -2.3, 0, -0.55, 0.55, 0.2), 0.2), x + 1.25, 0.15, 0.03), 0)); return max(d, -max(r - 1.03, -18.9 - x)); }
const muelle = (x, y, z) => { let d = min(resorteX(x, y, z, -18.7, -5.6, 0.82, 0.085, 0.62), cylX(x, y, z, -8.6, -1.6, 0, 0, 0.68, 0.05)); d = min(d, cylX(x, y, z, -5.7, -5.1, 0, 0, 0.98, 0.05), cylX(x, y, z, -2.4, -0.9, 0, 0, 0.98, 0.12)); return hunde(d, max(abs(x + 3.7) - 0.1, 0), 0.08, 0.03); };
const CA = pz([[-22.5, 1.75, 0.1], [-5.0, 1.75, 0.25], [-6.6, -2.3, 0.3], [-7.6, -3.3, 0.3], [-22.5, -3.3, 0.1]]), CB = pz([[-22.5, -3.0, 0.1], [-6.6, -3.0, 0.1], [-7.4, -4.9, 0.25], [-10.6, -5.0, 0.4], [-13.4, -7.4, 0.25], [-14.4, -7.2, 0.25], [-21.2, -11.7, 0.3], [-22.5, -11.75, 0.1]]), CH = pz([[-21.4, -4.9], [-19.6, -4.9], [-15.9, -7.1], [-21.4, -10.4]], 0.3), CR = pz([[-18.4, -4.5], [-10.9, -4.35], [-13.8, -6.4], [-15.3, -6.35]], 0.25);
function culata(x, y, z) {
  const az = abs(z); let d = extrude(CA(x, y), z, 2.3, 0.35); d = smax(d, az * 0.62 + y * 0.785 - 2.0, 0.35); d = smax(d, az * 0.86 - (y + 1.5) * 0.5 - 1.95, 0.3); d = hunde(d, max(abs(y + 1.55) - 0.045, x + 7.4), 0.05, 0.02); let b = max(extrude(CB(x, y), z, 0.95, 0.12), -CH(x, y)); b = hunde(b, max(CR(x, y), 0.4 - az), 0.2, 0.04); d = smin(d, b, 0.12);
  for (const s of [-19.4, -9.2]) d = hunde(d, max(abs(x - s) - 0.05, 1.2 - az, -3.2 - y), 0.05, 0.02); d = min(d, extrude(rect(x, y, -11.2, -9.6, -5.5, -4.7, 0.2), z, 0.6, 0.08)); for (const [a, c] of [[-17.6, -5.9], [-8.8, -4.0]]) d = min(max(d, -max(hypot(x - a, y - c) - 0.42, 0.75 - az)), discoZ(x, y, z, a, c, 0.36, -1.0, 1.0, 0.05)); return max(d, -max(hypot(y, z) - 1.3, 0), -span(x, y, z, -30, 0, -1.95, -0.9, -0.48, 0.48, 0.05));
}
const PC = pz([[-22.45, 1.75, 0.05], [-23.6, 1.75, 0.6], [-24.1, 0.4, 0.7], [-24.1, -10.3, 0.9], [-23.3, -12.1, 0.6], [-22.0, -12.0, 0.3], [-22.45, -11.6, 0.05]]);
function cantonera(x, y, z) { const az = abs(z); let d = extrude(PC(x, y), z, 1.85, 0.35); d = smax(d, az - 1.35 - min(0.5, max(0, y + 4) * 0.2 + max(0, -23 - x) * 0.3), 0.2); for (let i = 0; i < 19; i++) d = hunde(d, max(abs(y - 0.6 + i * 0.62) - 0.12, x + 23.55), 0.1, 0.04); return d; }
// ---- Culata triangular de polímero, con palanca protegida ----
const TA = pz([[-4.9, 1.75, 0.5], [-22.3, 1.75, 0.3], [-23.6, 1.6, 0.5], [-23.9, -10.2, 0.8], [-22.2, -11.6, 0.6], [-20.6, -10.6, 0.6], [-9.4, -4.6, 1.2], [-6.4, -3.4, 0.8], [-4.7, -1.6, 0.6]]), TH = pz([[-9.8, -3.1, 0.5], [-20.4, -3.1, 0.6], [-20.9, -8.5, 0.6]]);
function ctr(x, y, z) {
  const az = abs(z); let d = extrude(TA(x, y), z, y > -2.4 ? 2.05 : 1.35, 0.35); d = smin(d, max(extrude(TA(x, y), z, 1.35, 0.3), y + 1.8), 0.3); d = smax(d, az * 0.62 + y * 0.785 - 1.95, 0.35); d = smax(d, -max(TH(x, y), az - 3), 0.12);
  d = smin(d, extrude(capsula(x, y, -8.6, -3.6, -19.6, -9.6, 0.42), z, 0.75, 0.1), 0.06); for (let i = 0; i < 15; i++) d = hunde(d, max(abs(y - 0.7 + i * 0.75) - 0.13, x + 23.15), 0.13, 0.05); for (let i = 0; i < 3; i++) d = hunde(d, max(ranura(x, y, -14.5 + i * 3, 1.0, -0.6, 0.22), 1.2 - az), 0.12, 0.03);
  d = min(max(d, -max(hypot(x + 7.6, y + 2.5) - 0.45, 0.6 - az)), discoZ(x, y, z, -7.6, -2.5, 0.38, -1.0, 1.0, 0.05)); return max(d, -max(hypot(y, z) - 1.3, 0));
}
// ---- Mira trasera abatible ----
const basetra = (x, y, z) => { const az = abs(z); let d = span(x, y, z, 1.5, 5.3, 2.75, 3.6, -1.4, 1.4, 0.14); d = max(d, -max(az - 1.09, y - 3.08)); d = smin(d, max(hypot(x - 2.7, y - 3.75) - 0.42, abs(az - 0.98) - 0.24), 0.05); return min(d, discoZ(x, y, z, 4.5, 3.25, 0.42, 1.3, 1.85, 0.06)); };
const hojatra = (x, y, z) => { const r = hypot(y - 2.85, z); let d = extrude(rect(y, z, -0.25, 2.5, -0.72, 0.72, 0.15), x, 0.2, 0.05); d = smin(d, max(r - 0.72, abs(x) - 0.24), 0.05); d = max(d, -(r - 0.3)); d = min(d, max(abs(r - 0.42) - 0.12, abs(x + 0.05) - 0.3)); d = hunde(d, max(abs(z) - 0.32, abs(y - 1.1) - 0.55), 0.09, 0.03); for (const s of [1, -1]) d = min(d, discoZ(x, y, z * s, 0, 1.5, 0.36, 0.6, 1.1, 0.05)); return d; };
// ---- Visores ----
const Y0 = 6.6; // altura de la línea de mira, común a las miras de hierro y a los visores
function visor(x, y, z) { // punto rojo de tubo con compartimento de pila y montura
  const Y = y - Y0, r = hypot(Y, z), az = abs(z); let d = cylX(x, Y, z, 8.0, 19.6, 0, 0, 2.05, 0.15); for (const [a, b] of [[8.0, 9.6], [17.4, 19.6]]) d = smin(d, cylX(x, Y, z, a, b, 0, 0, 2.3, 0.14), 0.08); d = hunde(d, max(abs(x - 9.05) - 0.06, 0), 0.08, 0.03); for (const c of [18.0, 18.35, 18.7]) d = hunde(d, max(abs(x - c) - 0.07, 0), 0.08, 0.03);
  d = smin(d, max(hypot(Y - 1.75, z - 1.45) - 0.95, abs(x - 13.4) - 3.6), 0.12); d = min(d, max(hypot(Y - 1.75, z - 1.45) - 1.05, abs(x - 17.0) - 0.45)); d = smin(d, cylX(x, Y - 1.75, z - 1.45, 8.9, 10, 0, 0, 0.98, 0.1), 0.05); d = smin(d, discoZ(x, y, z, 13.2, Y0, 1.0, 1.7, 2.65, 0.1), 0.05); d = smin(d, discoY(x, y, z, 13.2, -0.6, 0.72, 8.2, 9.0, 0.08), 0.05);
  d = max(d, -(r - 1.78)); let m = span(x, y, z, 9.8, 16.4, 2.75, 5.0, -1.25, 1.25, 0.16); m = max(m, -max(az - 1.09, y - 3.08)); for (const c of [11.4, 14.8]) m = smax(m, -max(rect(x, y, c - 1.1, c + 1.1, 3.55, 4.35, 0.2), 0), 0.04); d = smin(d, max(m, -(r - 1.9)), 0.1); d = min(d, tornillo(x, y, z, 11, 3.2, 0.5, 1.75, 0.6), tornillo(x, y, z, 15.2, 3.2, 0.5, 1.75, 0.6)); return d;
}
const EO = pz([[10.0, 4.6, 0.1], [10.3, 6.9, 0.2], [11.5, 7.9, 0.4], [11.5, 9.9, 0.15], [16.2, 9.9, 0.15], [16.6, 7.9, 0.3], [18.2, 6.9, 0.3], [18.6, 4.6, 0.1]]);
export function eotech(x, y, z) { // visor holográfico: base con pila y pantalla protegida por una caperuza
  const az = abs(z); let d = extrude(EO(x, y), z, 2.35, 0.14); d = max(d, -max(rect(z, y, -1.75, 1.75, 5.35, 9.35, 0.25), 0)); d = smin(d, span(x, y, z, 10, 18.8, 3.2, 5.2, -1.95, 1.95, 0.12), 0.06); d = max(d, -max(az - 1.09, y - 3.08)); d = smin(d, max(hypot(x - 18.6, y - 5.9) - 1.25, az - 2.2), 0.08); d = smax(d, -max(hypot(x - 18.6, y - 5.9) - 0.85, 2.05 - az), 0.03); d = smax(d, -max(rect(z, y, -1.75, 1.75, 6.9, 9.4, 0.2), 0), 0.02);
  d = hunde(d, max(hypot(x - 12.5, y - 6.1) - 0.95, 1.5 - z), 0.12, 0.03); d = hunde(d, max(hypot(x - 15.9, y - 5.7) - 0.85, 1.5 - z), 0.12, 0.03); for (const [a, b] of [[12.5, 6.1], [15.9, 5.7]]) d = min(d, tornillo(x, y, az, a, b, 0.55, 2.42, 0.5)); d = min(d, span(x, y, z, 10.9, 17.4, 2.75, 3.7, -1.5, 1.5, 0.12) + (az < 1.09 && y < 3.08 ? 9 : 0)); for (const c of [-0.8, 0.8]) d = min(d, max(hypot(y - 4.3, z - c) - 0.4, abs(x - 9.95) - 0.2)); return min(d, tornillo(x, y, z, 14.1, 3.35, 0.5, 2.2, 0.8));
}
export const anilloE = (x, y, z) => hypot(hypot(y - Y0 - 0.55, z) - 0.42, x - 15) - 0.022;
export function laser(x, y, z) { // PEQ-15
  const az = abs(z); let d = span(x, y, z, 28.6, 36.8, 3.3, 5.6, -1.9, 1.9, 0.25); d = smax(d, (az * 0.7 + (y - 4.7) * 0.71 - 1.75), 0.12); d = max(d, -max(az - 1.09, y - 3.08)); for (const [a, b, r] of [[4.45, -1.05, 0.78], [4.45, 1.05, 0.78], [4.9, 0, 0.5]]) { d = smin(d, max(hypot(y - a, z - b) - r, abs(x - 37.2) - 0.9), 0.06); d = smax(d, -max(hypot(y - a, z - b) - r + 0.16, 37.8 - x), 0.02); }
  d = smin(d, discoZ(x, y, z, 34.6, 4.5, 0.55, 1.7, 2.25, 0.08), 0.03); d = smin(d, discoY(x, y, z, 31.4, 0, 0.75, 5.4, 5.95, 0.08), 0.03); d = hunde(d, max(abs(x - 30.2) - 0.05, 0), 0.05, 0.02); d = smin(d, cylX(x, y - 4.4, z - 1.0, 27.7, 28.8, 0, 0, 0.7, 0.1), 0.05); d = min(d, max(span(x, y, z, 30.2, 34.6, 2.72, 3.6, -1.4, 1.4, 0.1), -max(az - 1.09, y - 3.08))); return min(d, tornillo(x, y, z, 32.4, 3.15, 0.45, 1.95, 0.6));
}
function vertical(x, y, z) { // empuñadura vertical de carril
  const az = abs(z), X = x - 29.7, r = hypot(X, z); let d = span(X, y, z, -2.5, 2.5, -4.6, -2.65, -1.5, 1.5, 0.2); d = max(d, -max(az - 1.1, -2.98 - y)); let g = extrude(r - 1.5 - 0.12 * cos((y + 9) * 0.55), y + 9.2, 4.8, 0.2); d = smin(d, g, 0.4); for (let i = 0; i < 6; i++) d = hunde(d, max(abs(y + 9.6 + i * 0.52) - 0.1, 0), 0.1, 0.04); d = hunde(d, max(abs(y + 12.75) - 0.05, 0), 0.1, 0.02); const a = atan2(z, X); if (y < -12.8) d = smax(d, r - 1.45 + 0.07 * max(0, cos(a * 14)), 0.04); return min(d, discoZ(X, y, z, 0, -3.35, 0.42, -1.75, 1.75, 0.08));
}
/** Lanzagranadas M203: solo su aspecto exterior, macizo. */
function lanza(x, y, z) { const Y = y + 5.75, r = hypot(Y, z), az = abs(z); let d = cylX(x, Y, z, 21.4, 51.5, 0, 0, 2.2, 0.08); let g = cylX(x, Y, z, 23.8, 37.2, 0, 0, 2.55, 0.12); for (let i = 0; i < 12; i++) g = hunde(g, max(abs(x - 25 - i * 1.0) - 0.22, 0), 0.16, 0.08); d = smin(d, g, 0.05); d = smin(d, span(x, y, z, 20.3, 24.2, -7.6, -3.0, -1.7, 1.7, 0.4), 0.2); d = smax(d, -max(r - 1.95, 46 - x), 0.03); d = smin(d, max(hypot(y, z) - 1.35, abs(x - 46.9) - 0.7), 0.06); d = smin(d, max(az - 0.7, abs(x - 46.9) - 0.7, y + 0.8, -4.2 - y), 0.1); d = max(d, -max(hypot(y, z) - 0.98, 40 - x)); d = min(d, max(span(x, y, z, 21.6, 23.6, -9.9, -7.4, -0.55, 0.55, 0.2), -rect(x, y, 21.9, 23.3, -9.55, -7.8, 0.2))); d = min(d, extrude(capsula(x, y, 22.5, -7.6, 22.8, -9.0, 0.16), z, 0.25, 0.05)); return max(d, -max(az - 1.09, -2.98 - y, 39 - x > 0 ? -9 : 9), -max(max(az, abs(y)) - 2.95, x - 38.7, 21 - x)); }
const linternaL = luz(27.6, -4.55, -3.05), linterna = (x, y, z) => linternaL(x, -z, y);

/** Uso: los cantos del metal y del anodizado se aclaran más que los del polímero. */
const uso = (m) => (/anodizado/.test(m) ? 0.5 : /polimero|goma|arena/.test(m) ? 0.13 : /negro|dlc|coyote/.test(m) ? 0.42 : undefined);
const C = (id, sdf, b, cell, tris, mat, o = {}) => ({ id, sdf, b, cell, tris, mat, desgaste: uso(mat), ...o, ...(o.extra && { extra: o.extra.map((e) => (e.plano ? e : { desgaste: uso(e.mat), ...e })) }) }), P = 'polimero_negro', AN = 'aluminio_negro', A = 'acero_negro', AM = 'anodizado_m4';
const plano = (x, y, z, w, h, mat) => ({ plano: { x, y, z, w, h, r: 1 }, mat });
/** Numeración de los carriles, en el fondo de una ranura de cada dos. */
const marcas = (n0, x0, n, letra, lado) => Array.from({ length: n }, (_, i) => rot(`${letra}${n0 + i * 2}`, x0 + i * 2 - (lado === 'arriba' ? 0 : 0.02), 0, n0 + i * 2 > 9 ? 0.36 : 0.27, 0.2, lado === 'arriba' ? 1 : lado, 'grabado_claro', lado === 'arriba' ? { cara: 'arriba' } : {}));
export const PARTS = [
  C('superior', superior, [0.1, 20.1, -3.4, 3.2, -1.95, 3.2], 0.04, 105000, AM, { alcance: 3.4, decals: marcas(2, 2.5, 6, 'T', 'arriba') }), C('guardapolvo', guardapolvo, [9.5, 18.7, -3.5, -0.95, 1.5, 2.25], 0.026, 12000, AM), C('anillo', anillo, [19.8, 21.6, -2.3, 2.3, -2.3, 2.3], 0.034, 14000, AN),
  C('inferior', inferior, [-1.3, 20.2, -9.8, 1.9, -2.05, 2.05], 0.036, 92000, AM, { decals: [rot('M4A1 CARBINE', 15.85, -4.3, 4.3, 0.42, -1, 'grabado', { peso: 800 }), rot('CAL 5.56 MM', 15.85, -5.0, 3.0, 0.32, -1, 'grabado'), rot('PROPERTY OF U.S. GOVT', 15.75, -3.45, 4.4, 0.28, -1, 'grabado'), rot('W 319847', 15.85, -5.7, 2.6, 0.36, -1, 'grabado'), rot('COLT DEFENSE', 7.95, -3.15, 2.3, 0.2, -1, 'grabado'), rot('HARTFORD, CONN. U.S.A.', 7.95, -3.45, 2.5, 0.17, -1, 'grabado'), rot('SAFE', 6.6, -2.75, 0.9, 0.24, -1, 'pintura'), rot('SEMI', 4.95, -5.05, 0.9, 0.24, -1, 'pintura'), rot('AUTO', 1.75, -4.45, 0.85, 0.22, -1, 'pintura')] }),
  C('guarda', guarda, [5.3, 11.5, -9.5, -5.6, -0.85, 0.85], 0.03, 7000, AM), C('empunadura', empunadura, [-3.6, 5.9, -16.5, -5.6, -1.9, 1.9], 0.032, 110000, P), C('gatillo', gatillo, [6.8, 8.5, -9.1, -5, -0.5, 0.5], 0.02, 8000, A), C('nucleo', nucleo, [1, 6.4, -4.9, -2.3, -0.85, 0.85], 0.045, 4000, P),
  C('selector', (x, y, z) => cylX(z, x - 3.6, y + 3.55, -1.3, 1.1, 0, 0, 0.36, 0.04), [3.1, 4.1, -4.05, -3.05, -1.45, 1.25], 0.028, 1400, A, { extra: [{ nodo: 'giro_izq', pivote: [3.6, -3.55, 0], sdf: palanca, b: [-1.1, 2.7, -0.75, 0.75, -1.95, -1.15], cell: 0.022, tris: 9000, mat: A }, { nodo: 'giro_der', pivote: [3.6, -3.55, 0], sdf: indicador, b: [-0.55, 0.55, -0.55, 0.55, 0.95, 1.45], cell: 0.018, tris: 3000, mat: A }] }),
  C('reten', reten, [9.6, 11.6, -4.95, -1.4, -2.05, -0.8], 0.024, 8000, A), C('boton', boton, [10.4, 13.2, -4.95, -3.65, -1.95, 2.25], 0.024, 8000, A), C('pasadores', pasadores, [1.4, 19.8, -3.1, -1.4, -1.5, 1.6], 0.028, 5000, A),
  C('cerrojo', cerrojo, [1.4, 18.1, -1.4, 1.75, -1.4, 1.4], 0.034, 34000, 'acero_m4'), C('tirador', tirador, [-1.7, 13.6, 0.85, 2.1, -2.35, 2.1], 0.032, 14000, AN),
  C('canon', canon, [18, 57.4, -1.2, 1.2, -1.2, 1.2], 0.042, 26000, A, { decals: [rot('C  MP  5.56 NATO  1/7', 51.6, 0.1, 4.6, 0.26, -1, 'grabado')] }), C('bocacha', bocacha, [54.6, 59.7, -1.25, 1.25, -1.25, 1.25], 0.026, 20000, A), C('torre', torre, [19.7, 44.3, -2.7, 7.3, -2.2, 2.2], 0.042, 34000, A),
  C('guardamanos_sup', guarda_sup, [21.4, 38.7, 0.95, 3.15, -3.1, 3.1], 0.042, 52000, AN, { alcance: 3.4, decals: marcas(16, 23.15, 8, 'T', 'arriba') }), C('guardamanos_inf', guarda_inf, [21.4, 38.7, -3.1, 1.1, -3.1, 3.1], 0.042, 80000, AN, { alcance: 3.4, decals: [...marcas(2, 23.15, 8, 'R', 1), ...marcas(2, 23.15, 8, 'L', -1)] }),
  C('tubo', tubo, [-19.8, 0.5, -2.5, 1.9, -1.9, 1.9], 0.045, 20000, AN), C('muelle', muelle, [-18.9, -0.7, -1.1, 1.1, -1.1, 1.1], 0.034, 26000, 'acero_claro'), C('culata', culata, [-22.7, -4.8, -12, 2, -2.5, 2.5], 0.05, 44000, P), C('cantonera', cantonera, [-24.3, -21.8, -12.3, 1.95, -2.05, 2.05], 0.044, 18000, 'goma'),
  C('mira_trasera', basetra, [1.3, 5.5, 2.6, 4.3, -1.6, 2], 0.028, 10000, AN, { extra: [{ nodo: 'hoja_tra', pivote: [2.7, 3.75, 0], sdf: hojatra, b: [-0.5, 0.45, -0.4, 3.7, -1.2, 1.2], cell: 0.022, tris: 10000, mat: AN }] }),
  C('visor', visor, [7.8, 19.8, 2.6, 9.6, -2.5, 2.9], 0.044, 50000, AN, { extra: [plano(9.0, Y0, 0, 3.55, 3.55, 'vidrio'), plano(18.6, Y0, 0, 3.55, 3.55, 'vidrio'), plano(18.4, Y0, 0, 0.09, 0.09, 'reticula')], decals: [rot('AIMPOINT', 13.2, 4.75, 2.4, 0.32, -1), rot('PUNTO ROJO', 11.4, 7.5, 2.0, 0.24, -1)] }),
  C('eotech', eotech, [9.6, 20.0, 2.6, 10.1, -2.6, 2.6], 0.044, 46000, AN, { extra: [plano(12.2, 7.35, 0, 3.5, 3.9, 'vidrio'), plano(15.2, 7.35, 0, 3.5, 3.9, 'vidrio'), { sdf: anilloE, b: [14.9, 15.1, 6.6, 7.7, -0.55, 0.55], cell: 0.01, tris: 2500, mat: 'reticula' }, plano(15.0, Y0 + 0.55, 0, 0.07, 0.07, 'reticula')], decals: [rot('EOTECH', 13.9, 8.75, 2.4, 0.42, 1, 'pintura', { peso: 800 }), rot('EOTECH', 13.9, 8.75, 2.4, 0.42, -1, 'pintura', { peso: 800 })] }),
  C('laser', laser, [27.4, 38.3, 2.55, 6.1, -2.3, 2.4], 0.042, 30000, 'coyote', { decals: [rot('AN/PEQ-15', 32.2, 4.35, 2.4, 0.34, -1, 'grabado')] }), C('vertical', vertical, [27, 32.4, -14.3, -2.5, -1.95, 1.95], 0.04, 26000, P),
  C('m203', lanza, [20.1, 51.8, -10.1, 1.6, -2.8, 2.8], 0.055, 50000, AN), C('linterna', linterna, [26.6, 37.4, -1.75, 1.75, 2.9, 6.3], 0.042, 22000, AN, { extra: [plano(36.65, 0, 4.55, 2.5, 2.5, 'lente'), plano(36.4, 0, 4.55, 0.7, 0.7, 'led')] }),
  C('bipode', bipode(29.7, -2.98), cajaBipode(29.7, -2.98), 0.05, 46000, P), C('corta', corta(29.7, -2.98), cajaCorta(29.7, -2.98), 0.036, 18000, P), C('ctr', ctr, [-24.2, -4.5, -12, 2, -2.3, 2.3], 0.05, 40000, P, { decals: [1, -1].map((s) => rot('CARBINE', -13.4, 0.35, 2.6, 0.36, s, 'grabado')) }),
  C('lupa', lupa(-2.1, Y0, 3.08), cajaLupa(-2.1, Y0, 3.08), 0.042, 40000, AN, { extra: [plano(-1.2, Y0, 0, 3.0, 3.0, 'vidrio'), plano(6.9, Y0, 0, 3.0, 3.0, 'vidrio')], decals: [rot('3x', 1.9, Y0, 0.7, 0.4, 1, 'pintura')] }),
  C('silenciador', tubo_s(54.6, 71.6, 1.9), [54.4, 71.8, -2.05, 2.05, -2.05, 2.05], 0.05, 44000, A),
];
export const MODELOS = modelosDe(CARGADORES);
export const ESCALA = 0.48;
