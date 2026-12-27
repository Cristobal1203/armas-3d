// Aspecto exterior de la M4A1. Volúmenes visuales: el interior es macizo y simplificado, sin mecanismo.
import { clamp, abs, max, min, hypot, atan2, sin, cos, span, cylX, extrude, smin, smax, pz, discoZ, discoY, capsula, ranura, rect, hunde as rebaje, alza, carril, tornillo, resorteX, rot, PI } from '../../tools/util.mjs';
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
const PG = pz([[0.95, -5.85, 0.2], [5.45, -5.85, 0.15], [5.3, -7.2, 0.8], [4.55, -9.0, 0.7], [4.95, -9.6, 0.35], [4.6, -10.25, 0.4], [3.75, -10.7, 0.9], [1.75, -15.95, 0.35], [-3.75, -14.35, 0.35], [-0.85, -8.9, 2.4], [0.15, -7.2, 0.8]]);
const eje = (x, y) => [(x - 2.6) * 0.9 - (y + 9) * 0.43, (x - 2.6) * 0.43 + (y + 9) * 0.9];
/** Grano irregular, de 0 a 1. */
const azar = (i, j) => { const h = sin(i * 127.1 + j * 311.7) * 43758.5453; return h - Math.floor(h); };
const grano = (a, b, p) => { const u = a / p, v = b / p, i = Math.floor(u), j = Math.floor(v); let m = 9; for (let n = -1; n < 2; n++) for (let k = -1; k < 2; k++) m = min(m, hypot(i + n + 0.2 + azar(i + n, j + k) * 0.6 - u, j + k + 0.2 + azar(j + k + 40, i + n) * 0.6 - v)); return max(0, min(1, 1.12 - m * 1.75)); };
/** Empuñadura A2: saliente para el dedo, costados moleteados y dorso estriado. */
function empunadura(x, y, z) {
  const az = abs(z), [u, v] = eje(x, y), p = PG(x, y); let d = smax(p, az - 1.36 - max(0, -v) * 0.02, 0.75); d = smax(d, u * u * 0.055 + az - 1.6, 0.12);
  const q = rect(u, v, -1.15, 1.0, -5.0, 1.3, 0.3); if (az > 0.7 && q < 0) { const a = u + v, b = u - v; d += 0.045 * min(1, -q * 6) * max(0, 1 - min(abs(a - 0.2 * Math.round(a / 0.2)), abs(b - 0.2 * Math.round(b / 0.2))) * 14) * 0.9; }
  for (let i = 0; i < 19; i++) d = hunde(d, max(abs(v - 0.9 + i * 0.32) - 0.06, u + 0.9 + max(0, az - 0.6) * 0.9, -9), 0.055, 0.02); for (let i = 0; i < 11; i++) d = hunde(d, max(abs(v + 1.95 + i * 0.32) - 0.06, 1.0 - u + max(0, az - 0.6) * 0.9), 0.05, 0.02);
  return smax(d, -max(rect(u, z, -1.8, 1.4, -0.95, 0.95, 0.4), v + 5.5), 0.04);
}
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
/** Guardamanos clásico de carabina: ovalado, con anillos y agujeros de ventilación. */
function clasico(x, y, z) {
  const r = hypot(y * 0.97, z), a = atan2(z, y), az = abs(z), k = clamp((x - 21.6) / 16.9, 0, 1), R = 2.95 - 0.5 * k; let d = smax(r - R - 0.09 * cos(2 * PI * x / 1.02) * (x > 22.9 && x < 37.6 ? 1 : 0), abs(x - 30.05) - 8.5, 0.12); d = smax(d, (abs(y) + az) * 0.7071 - R + 0.1, 0.5);
  d = hunde(d, max(abs(y) - 0.035, 1 - az), 0.06, 0.02); for (let i = 0; i < 7; i++) for (const s of [-1, 1]) d = smax(d, -max(hypot(x - 23.9 - i * 2.05, z - s * 0.75) - 0.3, 1 - abs(y)), 0.03);
  return max(d, 1.75 - r - 0.35 * k);
}
const JUNTA = 1.02; // altura a la que se separan las dos mitades
const guarda_sup = (x, y, z) => max(riel4(x, y, z), JUNTA + 0.02 - y), guarda_inf = (x, y, z) => max(riel4(x, y, z), y - JUNTA + 0.02);
// ---- Culata ----
function tubo(x, y, z) { const r = hypot(y, z), a = atan2(z, y); let d = cylX(x, y, z, -19.6, 0.3, 0, 0, 1.24, 0.06); d = smin(d, span(x, y, z, -18.8, -2.6, -1.85, -1.0, -0.42, 0.42, 0.08), 0.05); for (let i = 0; i < 6; i++) d = smax(d, -max(hypot(x + 5.2 + i * 2.5, z) - 0.24, y + 1.4), 0.02); let t = cylX(x, y, z, -2.35, -1.45, 0, 0, 1.66, 0.06); t = smax(t, -max(abs(((a + PI) % (PI / 3)) - PI / 6) * r - 0.22, 1.42 - r, x + 1.95), 0.03); d = min(d, t); d = min(d, max(extrude(smin(r - 1.72, rect(y, z, -2.3, 0, -0.55, 0.55, 0.2), 0.2), x + 1.25, 0.15, 0.03), 0)); return max(d, -max(r - 1.03, -18.9 - x)); }
const muelle = (x, y, z) => { let d = min(resorteX(x, y, z, -18.7, -5.6, 0.82, 0.085, 0.62), cylX(x, y, z, -8.6, -1.6, 0, 0, 0.68, 0.05)); d = min(d, cylX(x, y, z, -5.7, -5.1, 0, 0, 0.98, 0.05), cylX(x, y, z, -2.4, -0.9, 0, 0, 0.98, 0.12)); return hunde(d, max(abs(x + 3.7) - 0.1, 0), 0.08, 0.03); };
const CA = pz([[-22.5, 1.75, 0.1], [-5.0, 1.75, 0.25], [-6.6, -2.3, 0.3], [-7.6, -3.3, 0.3], [-22.5, -3.3, 0.1]]), CB = pz([[-22.5, -3.0, 0.1], [-6.6, -3.0, 0.1], [-7.4, -4.9, 0.25], [-10.6, -5.0, 0.4], [-13.4, -7.4, 0.25], [-14.4, -7.2, 0.25], [-21.2, -11.7, 0.3], [-22.5, -11.75, 0.1]]), CH = pz([[-21.4, -4.9], [-19.6, -4.9], [-15.9, -7.1], [-21.4, -10.4]], 0.3), CR = pz([[-18.4, -4.5], [-10.9, -4.35], [-13.8, -6.4], [-15.3, -6.35]], 0.25);
function ancha(x, y, z) {
  const az = abs(z); let d = extrude(CA(x, y), z, 2.3, 0.35); d = smax(d, az * 0.62 + y * 0.785 - 2.0, 0.35); d = smax(d, az * 0.86 - (y + 1.5) * 0.5 - 1.95, 0.3); d = hunde(d, max(abs(y + 1.55) - 0.045, x + 7.4), 0.05, 0.02); let b = max(extrude(CB(x, y), z, 0.95, 0.12), -CH(x, y)); b = hunde(b, max(CR(x, y), 0.4 - az), 0.2, 0.04); d = smin(d, b, 0.12);
  for (const s of [-19.4, -9.2]) d = hunde(d, max(abs(x - s) - 0.05, 1.2 - az, -3.2 - y), 0.05, 0.02); d = min(d, extrude(rect(x, y, -11.2, -9.6, -5.5, -4.7, 0.2), z, 0.6, 0.08)); for (const [a, c] of [[-17.6, -5.9], [-8.8, -4.0]]) d = min(max(d, -max(hypot(x - a, y - c) - 0.42, 0.75 - az)), discoZ(x, y, z, a, c, 0.36, -1.0, 1.0, 0.05)); return max(d, -max(hypot(y, z) - 1.3, 0), -span(x, y, z, -30, 0, -1.95, -0.9, -0.48, 0.48, 0.05));
}
const PC = pz([[-22.45, 1.75, 0.05], [-23.6, 1.75, 0.6], [-24.1, 0.4, 0.7], [-24.1, -10.3, 0.9], [-23.3, -12.1, 0.6], [-22.0, -12.0, 0.3], [-22.45, -11.6, 0.05]]);
function cantoneraAncha(x, y, z) { const az = abs(z); let d = extrude(PC(x, y), z, 1.85, 0.35); d = smax(d, az - 1.35 - min(0.5, max(0, y + 4) * 0.2 + max(0, -23 - x) * 0.3), 0.2); for (let i = 0; i < 19; i++) d = hunde(d, max(abs(y - 0.6 + i * 0.62) - 0.12, x + 23.55), 0.1, 0.04); return d; }
const sopmod = (x, y, z) => min(ancha(x, y, z), cantoneraAncha(x, y, z));
// ---- Culata de carabina, la de serie: cubierta con nervios, costado vaciado y palanca debajo ----
const QA = pz([[-24.1, 1.72, 0.15], [-6.7, 1.72, 0.45], [-5.7, 0.7, 0.5], [-5.7, -2.2, 0.4], [-6.4, -2.85, 0.4], [-24.3, -2.85, 0.1]]), QB = pz([[-24.25, -2.5, 0.1], [-9.6, -2.5, 0.1], [-9.7, -4.9, 0.4], [-13.0, -5.1, 0.5], [-14.8, -6.4, 0.6], [-18.3, -6.9, 0.8], [-20.6, -11.7, 0.6], [-21.4, -12.15, 0.4], [-24.7, -12.0, 0.3]]), QR = pz([[-23.3, -3.5, 0.3], [-11.2, -3.5, 0.3], [-11.4, -4.2, 0.3], [-13.4, -4.3, 0.4], [-15.2, -5.6, 0.5], [-18.9, -6.1, 0.8], [-21.2, -11.0, 0.5], [-23.6, -11.0, 0.3]]);
function culata(x, y, z) {
  const az = abs(z); let d = extrude(QA(x, y), z, 2.12, 0.55); d = smax(d, hypot(max(y + 0.2, 0), z) - 2.16, 0.3);
  for (const c of [0.62, -1.5]) { const o = rect(x, y, -22.6, -8.0, c - 0.42, c + 0.42, 0.3); d = hunde(d, max(o, 1 - az), 0.2, 0.05); if (o < 0.1) for (let i = 0; i < 14; i++) d = alza(d, max(abs(x + 8.9 + i * 1.0) - 0.13, o + 0.02, 1.2 - az), 0.13, 0.03); }                 // «gofre»: dos canales con nervios
  let b = extrude(QB(x, y), z, 0.95 + 0.4 * clamp((-19 - x) / 4, 0, 1), 0.18); b = hunde(b, max(QR(x, y), 0.35 - az), 0.32, 0.06); for (const [p, q, r, t] of [[-22.8, -4.2, -16.4, -4.0], [-22.6, -9.6, -17.2, -4.4]]) b = min(b, max(capsula(x, y, p, q, r, t, 0.2), az - 0.85)); b = smax(b, -max(rect(x, y, -23.2, -21.9, -11.2, -9.9, 0.3), az - 9), 0.05); d = smin(d, b, 0.14);          // alma vaciada, con tirantes, y paso de la correa
  d = min(d, extrude(rect(x, y, -13.0, -10.1, -5.95, -5.25, 0.25), z, 0.72, 0.1)); for (let i = 0; i < 6; i++) d = hunde(d, max(abs(x + 10.6 + i * 0.36) - 0.07, y + 5.85), 0.06, 0.02); d = min(d, discoZ(x, y, z, -9.3, -3.3, 0.34, -1.05, 1.05, 0.05), extrude(capsula(x, y, -9.3, -3.4, -11.4, -5.5, 0.28), z, 0.6, 0.06));   // palanca de ajuste
  return max(d, -(hypot(y, z) - 1.3), -span(x, y, z, -30, 0, -1.95, -0.9, -0.48, 0.48, 0.05));
}
const QC = pz([[-24.05, 1.72, 0.05], [-24.7, 1.7, 0.35], [-25.15, -2, 1], [-25.35, -11.6, 0.6], [-24.75, -12.2, 0.3], [-24.45, -11.9, 0.05]]);
function cantonera(x, y, z) { const az = abs(z); let d = extrude(QC(x, y), z, 1.45 + 0.6 * clamp((y + 4) / 2.5, 0, 1), 0.35); for (let i = 0; i < 24; i++) d = hunde(d, max(abs(y - 1.2 + i * 0.54) - 0.12, x + 24.75), 0.1, 0.04); return d; }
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
/** Mira prismática de cuatro aumentos: ocular, caja del prisma, objetivo ancho y la fibra roja encima. */
const AC = pz([[5.2, -1.35, 0.3], [5.2, 1.35, 0.3], [9.4, 1.5, 0.4], [10.2, 2.1, 0.4], [14.4, 2.0, 0.6], [17.2, 2.15, 0.8], [20.0, 2.45, 0.3], [20.0, -2.2, 0.3], [17.0, -1.9, 0.8], [13.6, -2.35, 0.6], [9.6, -2.35, 0.4], [8.6, -1.5, 0.4]]);
function acog(x, y, z) {
  const Y = y - Y0, r = hypot(Y, z), az = abs(z), R = x < 9.4 ? 1.62 : x < 14 ? 1.95 : 1.95 + (x - 14) * 0.075; let d = smax(AC(x, Y), az - R, 0.7); d = smin(d, cylX(x, Y, z, 4.6, 6.9, 0, 0, 1.95, 0.15), 0.15); for (const c of [5.0, 5.4, 5.8, 6.2]) d = hunde(d, max(abs(x - c) - 0.09, 0), 0.08, 0.03); d = smin(d, cylX(x, Y, z, 17.8, 20.2, 0, 0, 2.42, 0.12), 0.2);
  d = smin(d, max(hypot(x - 11.6, z) - 0.85, abs(Y - 2.35) - 0.5), 0.06); d = smin(d, discoZ(x, Y, z, 11.6, 0, 0.85, 1.7, 2.6, 0.08), 0.06); for (const [q, w] of [[max(hypot(x - 11.6, z) - 0.62, 2.72 - Y), 0], [max(hypot(x - 11.6, Y) - 0.62, 2.45 - z), 1]]) d = hunde(d, max(q, abs(w ? Y : z) - 0.08), 0.12, 0.02);
  d = hunde(d, max(rect(x, z, 13.0, 17.6, -0.34, 0.34, 0.3), 1 - Y), 0.16, 0.04); d = max(d, -(r - (x < 9.4 ? 1.36 : x > 17.2 ? 1.75 + (x - 17.2) * 0.1 : 1.36)));
  let m = span(x, y, z, 7.6, 15.6, 2.75, Y0 - 1.9, -1.15, 1.15, 0.14); m = max(m, -max(az - 1.09, y - 3.08)); m = smax(m, -max(rect(x, y, 9.6, 13.6, 3.55, 4.15, 0.2), 0), 0.04); d = smin(d, m, 0.12); return min(d, tornillo(x, y, z, 9, 3.2, 0.62, 1.75, 0.6), tornillo(x, y, z, 14.2, 3.2, 0.62, 1.75, 0.6), max(span(x, y, z, 7.6, 15.6, 2.72, 3.5, -1.45, 1.45, 0.1), -max(az - 1.09, y - 3.08)));
}
const fibraA = (x, y, z) => max(capsula(x, z, 13.4, 0, 17.2, 0, 0.17), abs(y - Y0 - 2.02 - (x - 13) * 0.03) - 0.12);
/** Tapas acanaladas para los dos carriles laterales. */
const paneles = (x, y, z) => { const az = abs(z); let d = smax(max(abs(x - 30.05) - 7.6, abs(y) - 1.42, az - 3.5, 2.55 - az), (az + abs(y) * 0.6 - 3.95) * 0.86, 0.1); d = max(d, -max(abs(y) - 1.09, az - 3.02)); const c = x - 0.95 * Math.round(x / 0.95); d = hunde(d, max(abs(c) - 0.17, 2.6 - az), 0.13, 0.05); return hunde(d, max(abs(y) - 0.12, 3 - az), 0.13, 0.04); };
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
// ---- Lanzagranadas M203: solo su aspecto exterior. El tubo corre hacia delante en el juego ----
const YL = -6.1, GL = pz([[19.75, -3.05, 0.2], [26.6, -3.05, 0.2], [26.6, -8.0, 0.8], [25.4, -8.75, 0.5], [21.6, -8.6, 0.4], [20.3, -7.6, 0.6], [19.75, -5.4, 0.8]]), GG = [[20.6, -8.0], [20.3, -10.3], [21.2, -11.0], [24.4, -10.9], [25.4, -9.9], [25.5, -8.4]];
function lanza(x, y, z) {
  const Y = y - YL, r = hypot(Y, z), az = abs(z); let d = extrude(GL(x, y), z, 1.95, 0.35); d = smin(d, max(r - 2.62, abs(x - 25.2) - 1.5), 0.25); d = max(d, -max(r - 2.32, 24.0 - x)); d = hunde(d, max(rect(x, y, 20.6, 23.6, -6.9, -4.1, 0.4), 1.4 - az), 0.1, 0.05); for (const [a, b] of [[21.2, -4.6], [23.1, -4.6], [21.6, -7.4]]) d = min(d, tornillo(x, y, az, a, b, 0.3, 2.0, 0.6));
  let g = 9; for (let i = 0; i < GG.length - 1; i++) g = smin(g, capsula(x, y, ...GG[i], ...GG[i + 1], 0.17), 0.25); d = min(d, extrude(g, z, 0.62, 0.08));
  d = min(d, max(span(x, y, z, 20, 47.2, -3.5, -2.98, -0.95, 0.95, 0.08), 0)); for (const s of [-1, 1]) d = min(d, span(x, y, z * s, 24, 45.4, -3.42, -3.14, 0.8, 1.3, 0.06));                                                                       // guía fija bajo el cañón
  const q = hypot(y, z); let m = max(q - 1.45, abs(x - 46.2) - 0.85); m = smin(m, max(az - 0.95, abs(x - 46.2) - 0.85, y + 0.8, -3.45 - y), 0.15); m = max(m, 0.97 - q); m = hunde(m, max(abs(y) - 0.05, 0.9 - az), 0.1, 0.02); m = min(m, extrude(rect(x, y, 45.6, 46.8, -0.45, 0.45, 0.15), az - 1.5, 0.3, 0.06)); d = min(d, m);                                 // abrazadera del cañón
  return min(d, extrude(capsula(x, y, 24.6, -4.9, 26.9, -4.2, 0.36, 0.26), z + 2.15, 0.22, 0.07));                                                                                                                                                 // botón que suelta el tubo, a la izquierda
}
const tubo203 = (x, y, z) => { const r = hypot(y, z), a = atan2(z, y); let d = cylX(x, y, z, 26.0, 48.6, 0, 0, 2.27, 0.07); d = smin(d, cylX(x, y, z, 47.6, 48.6, 0, 0, 2.38, 0.08), 0.05); d = smin(d, span(x, y, z, 26.6, 46, 2.1, 2.62, -0.55, 0.55, 0.08), 0.05); return smax(d, -(r - 2.03 - 0.03 * clamp(cos(6 * (a + x * 0.05)) * 3, -1, 1)), 0.015); };
const agarre203 = (x, y, z) => { const r = hypot(y, z); let d = cylX(x, y, z, 28.0, 43.4, 0, 0, 2.78, 0.2); d = max(d, y - 2.45, 2.2 - r); for (let i = 0; i < 12; i++) d = hunde(d, max(abs(x - 29.6 - i * 1.12) - 0.3, 0), 0.24, 0.12); return d; };
const PG2 = pz([[23.6, -8.4, 0.1], [24.5, -8.4, 0.1], [24.2, -9.2, 0.4], [23.6, -10.2, 0.15], [23.2, -10.2, 0.12], [23.5, -9.2, 0.4]]), gatillo203 = (x, y, z) => extrude(PG2(x + 24, y - 8.4), z, 0.3, 0.1);
/** Cartucho de 40 mm del juego, macizo: vaina corta con reborde y ojiva redonda. */
const vaina203 = (x, y, z) => { let d = min(cylX(x, y, z, 0, 4.62, 0, 0, 1.98, 0.06), cylX(x, y, z, 0, 0.24, 0, 0, 2.17, 0.04)); d = hunde(d, max(abs(x - 0.42) - 0.1, 0), 0.1, 0.03); return hunde(d, max(hypot(y, z) - 0.45, x - 0.3), 0.06, 0.02); };
const ojiva203 = (x, y, z) => { const r = hypot(y, z); let d = cylX(x, y, z, 4.5, 6.6, 0, 0, 1.96, 0.06); d = smin(d, max(hypot(max(x - 6.6, 0) * 0.64, r) - 1.86, 6.4 - x), 0.05); d = hunde(d, max(abs(x - 6.45) - 0.05, 0), 0.07, 0.02); return smax(d, x - 9.35, 0.12); };
const linternaL = luz(27.6, -4.55, -3.05), linterna = (x, y, z) => linternaL(x, -z, y);

/** Uso: los cantos del metal y del anodizado se aclaran más que los del polímero. */
const uso = (m) => (/anodizado/.test(m) ? 0.5 : /polimero|goma|arena/.test(m) ? 0.13 : /negro|riel|dlc|coyote/.test(m) ? 0.42 : undefined);
const C = (id, sdf, b, cell, tris, mat, o = {}) => ({ id, sdf, b, cell, tris, mat, desgaste: uso(mat), ...o, ...(o.extra && { extra: o.extra.map((e) => (e.plano ? e : { desgaste: uso(e.mat), ...e })) }) }), P = 'polimero_negro', AN = 'aluminio_negro', A = 'acero_negro', AM = 'anodizado_m4', FU = 'polimero_m4', RI = 'riel_m4';
const plano = (x, y, z, w, h, mat) => ({ plano: { x, y, z, w, h, r: 1 }, mat });
/** Numeración de los carriles, en el fondo de una ranura de cada dos. */
const marcas = (n0, x0, n, letra, lado) => Array.from({ length: n }, (_, i) => rot(`${letra}${n0 + i * 2}`, x0 + i * 2 - (lado === 'arriba' ? 0 : 0.02), 0, n0 + i * 2 > 9 ? 0.36 : 0.27, 0.2, lado === 'arriba' ? 1 : lado, 'grabado_claro', lado === 'arriba' ? { cara: 'arriba' } : {}));
export const PARTS = [
  C('superior', superior, [0.1, 20.1, -3.4, 3.2, -1.95, 3.2], 0.04, 105000, AM, { alcance: 3.4, decals: marcas(2, 2.5, 6, 'T', 'arriba') }), C('guardapolvo', guardapolvo, [9.5, 18.7, -3.5, -0.95, 1.5, 2.25], 0.026, 12000, AM), C('anillo', anillo, [19.8, 21.6, -2.3, 2.3, -2.3, 2.3], 0.034, 14000, AN),
  C('inferior', inferior, [-1.3, 20.2, -9.8, 1.9, -2.05, 2.05], 0.036, 92000, AM, { decals: [rot('M4A1 CARBINE', 15.85, -4.3, 4.3, 0.42, -1, 'grabado', { peso: 800 }), rot('CAL 5.56 MM', 15.85, -5.0, 3.0, 0.32, -1, 'grabado'), rot('PROPERTY OF U.S. GOVT', 15.75, -3.45, 4.4, 0.28, -1, 'grabado'), rot('COLT DEFENSE', 7.95, -3.15, 2.3, 0.2, -1, 'grabado'), rot('HARTFORD, CONN. U.S.A.', 7.95, -3.45, 2.5, 0.17, -1, 'grabado'), rot('SAFE', 6.6, -2.75, 0.9, 0.24, -1, 'pintura'), rot('SEMI', 4.95, -5.05, 0.9, 0.24, -1, 'pintura'), rot('AUTO', 1.75, -4.45, 0.85, 0.22, -1, 'pintura')] }),
  C('guarda', guarda, [5.3, 11.5, -9.5, -5.6, -0.85, 0.85], 0.03, 7000, AM), C('empunadura', empunadura, [-4.1, 5.8, -16.4, -5.6, -1.9, 1.9], 0.03, 38000, FU), C('gatillo', gatillo, [6.8, 8.5, -9.1, -5, -0.5, 0.5], 0.02, 8000, A), C('nucleo', nucleo, [1, 6.4, -4.9, -2.3, -0.85, 0.85], 0.045, 4000, P),
  C('selector', (x, y, z) => cylX(z, x - 3.6, y + 3.55, -1.3, 1.1, 0, 0, 0.36, 0.04), [3.1, 4.1, -4.05, -3.05, -1.45, 1.25], 0.028, 1400, A, { extra: [{ nodo: 'giro_izq', pivote: [3.6, -3.55, 0], sdf: palanca, b: [-1.1, 2.7, -0.75, 0.75, -1.95, -1.15], cell: 0.022, tris: 9000, mat: A }, { nodo: 'giro_der', pivote: [3.6, -3.55, 0], sdf: indicador, b: [-0.55, 0.55, -0.55, 0.55, 0.95, 1.45], cell: 0.018, tris: 3000, mat: A }] }),
  C('reten', reten, [9.6, 11.6, -4.95, -1.4, -2.05, -0.8], 0.024, 8000, A), C('boton', boton, [10.4, 13.2, -4.95, -3.65, -1.95, 2.25], 0.024, 8000, A), C('pasadores', pasadores, [1.4, 19.8, -3.1, -1.4, -1.5, 1.6], 0.028, 5000, A),
  C('cerrojo', cerrojo, [1.4, 18.1, -1.4, 1.75, -1.4, 1.4], 0.034, 34000, 'acero_m4'), C('tirador', tirador, [-1.7, 13.6, 0.85, 2.1, -2.35, 2.1], 0.032, 14000, AN),
  C('canon', canon, [18, 57.4, -1.2, 1.2, -1.2, 1.2], 0.042, 26000, A, { decals: [rot('C  MP  5.56 NATO  1/7', 51.6, 0.1, 4.6, 0.26, -1, 'grabado')] }), C('bocacha', bocacha, [54.6, 59.7, -1.25, 1.25, -1.25, 1.25], 0.026, 20000, A), C('torre', torre, [19.7, 44.3, -2.7, 7.3, -2.2, 2.2], 0.042, 34000, A),
  C('guardamanos_sup', guarda_sup, [21.4, 38.7, 0.95, 3.15, -3.1, 3.1], 0.042, 52000, RI, { alcance: 3.4, decals: marcas(16, 23.15, 8, 'T', 'arriba') }), C('guardamanos_inf', guarda_inf, [21.4, 38.7, -3.1, 1.1, -3.1, 3.1], 0.042, 56000, RI, { alcance: 3.4, decals: [...marcas(2, 23.15, 8, 'R', 1), ...marcas(2, 23.15, 8, 'L', -1)] }),
  C('tubo', tubo, [-19.8, 0.5, -2.5, 1.9, -1.9, 1.9], 0.045, 20000, AN), C('muelle', muelle, [-18.9, -0.7, -1.1, 1.1, -1.1, 1.1], 0.034, 26000, 'acero_claro'), C('culata', culata, [-24.9, -5.4, -12.5, 2, -2.4, 2.4], 0.046, 42000, FU), C('cantonera', cantonera, [-25.6, -23.8, -12.5, 1.95, -2.3, 2.3], 0.044, 16000, 'goma'),
  C('mira_trasera', basetra, [1.3, 5.5, 2.6, 4.3, -1.6, 2], 0.028, 10000, AN, { extra: [{ nodo: 'hoja_tra', pivote: [2.7, 3.75, 0], sdf: hojatra, b: [-0.5, 0.45, -0.4, 3.7, -1.2, 1.2], cell: 0.022, tris: 10000, mat: AN }] }),
  C('visor', visor, [7.8, 19.8, 2.6, 9.6, -2.5, 2.9], 0.044, 38000, AN, { extra: [plano(9.0, Y0, 0, 3.55, 3.55, 'vidrio'), plano(18.6, Y0, 0, 3.55, 3.55, 'vidrio'), plano(18.4, Y0, 0, 0.09, 0.09, 'reticula')], decals: [rot('AIMPOINT', 13.2, 4.75, 2.4, 0.32, -1), rot('PUNTO ROJO', 11.4, 7.5, 2.0, 0.24, -1)] }),
  C('eotech', eotech, [9.6, 20.0, 2.6, 10.1, -2.6, 2.6], 0.044, 36000, AN, { extra: [plano(12.2, 7.35, 0, 3.5, 3.9, 'vidrio'), plano(15.2, 7.35, 0, 3.5, 3.9, 'vidrio'), { sdf: anilloE, b: [14.9, 15.1, 6.6, 7.7, -0.55, 0.55], cell: 0.01, tris: 2500, mat: 'reticula' }, plano(15.0, Y0 + 0.55, 0, 0.07, 0.07, 'reticula')], decals: [rot('EOTECH', 13.9, 8.75, 2.4, 0.42, 1, 'pintura', { peso: 800 }), rot('EOTECH', 13.9, 8.75, 2.4, 0.42, -1, 'pintura', { peso: 800 })] }),
  C('laser', laser, [27.4, 38.3, 2.55, 6.1, -2.3, 2.4], 0.042, 30000, 'coyote', { decals: [rot('AN/PEQ-15', 32.2, 4.35, 2.4, 0.34, -1, 'grabado')] }), C('vertical', vertical, [27, 32.4, -14.3, -2.5, -1.95, 1.95], 0.04, 26000, P),
  C('m203', lanza, [19.4, 47.5, -11.5, 1.7, -2.8, 2.8], 0.05, 40000, AN, { decals: [rot('LAUNCHER, GRENADE', 22.1, -5.2, 2.6, 0.24, 1, 'grabado'), rot('40MM M203', 22.1, -5.75, 2.2, 0.32, 1, 'grabado')], extra: [
    { nodo: 'tubo203', pivote: [0, YL, 0], sdf: tubo203, b: [25.8, 48.9, -2.6, 2.8, -2.6, 2.6], cell: 0.05, tris: 18000, mat: AN }, { nodo: 'agarre203', pivote: [0, YL, 0], sdf: agarre203, b: [27.8, 43.7, -3, 2.6, -3, 3], cell: 0.05, tris: 20000, mat: P },
    { nodo: 'gatillo203', pivote: [24, -8.4, 0], sdf: (x, y, z) => gatillo203(x, y, z), b: [-1, 0.7, -2, 0.2, -0.4, 0.4], cell: 0.03, tris: 4000, mat: A }, { nodo: 'vaina203', pivote: [25.9, YL, 0], sdf: vaina203, b: [-0.1, 4.8, -2.3, 2.3, -2.3, 2.3], cell: 0.045, tris: 5000, mat: 'aluminio_gris' }, { nodo: 'ojiva203', pivote: [25.9, YL, 0], sdf: ojiva203, b: [4.4, 9.5, -2.1, 2.1, -2.1, 2.1], cell: 0.045, tris: 5000, mat: 'ojiva_m4' }] }), C('linterna', linterna, [26.6, 37.4, -1.75, 1.75, 2.9, 6.3], 0.042, 22000, AN, { extra: [plano(36.65, 0, 4.55, 2.5, 2.5, 'lente'), plano(36.4, 0, 4.55, 0.7, 0.7, 'led')] }),
  C('bipode', bipode(29.7, -2.98), cajaBipode(29.7, -2.98), 0.05, 46000, P), C('corta', corta(29.7, -2.98), cajaCorta(29.7, -2.98), 0.036, 18000, P), C('sopmod', sopmod, [-24.3, -4.8, -12.3, 2, -2.5, 2.5], 0.05, 34000, FU), C('clasico', clasico, [21.3, 38.8, -3.2, 3.2, -3.2, 3.2], 0.042, 32000, FU), C('paneles', paneles, [22.2, 37.9, -1.6, 1.6, -3.7, 3.7], 0.042, 18000, RI),
  C('acog', acog, [4.4, 20.4, 2.6, 9.6, -2.6, 2.8], 0.044, 32000, AN, { extra: [plano(6.0, Y0, 0, 2.7, 2.7, 'vidrio'), plano(19.4, Y0, 0, 3.7, 3.7, 'vidrio'), plano(16.0, Y0, 0, 0.07, 0.07, 'reticula'), { plano: { x: 16.02, y: Y0 - 0.32, z: 0, w: 0.035, h: 0.5, r: 0 }, mat: 'reticula' }, { sdf: fibraA, b: [13.1, 17.5, 8.4, 9, -0.25, 0.25], cell: 0.025, tris: 3000, mat: 'fibra_m4' }], decals: [rot('ACOG 4x32', 14.6, 6.2, 2.6, 0.36, -1, 'pintura'), rot('4x32', 14.8, 6.2, 1.5, 0.34, 1, 'pintura')] }),
  C('ctr', ctr, [-24.2, -4.5, -12, 2, -2.3, 2.3], 0.05, 40000, FU, { decals: [1, -1].map((s) => rot('CARBINE', -13.4, 0.35, 2.6, 0.36, s, 'grabado')) }),
  C('lupa', lupa(-2.1, Y0, 3.08), cajaLupa(-2.1, Y0, 3.08), 0.042, 30000, AN, { extra: [plano(-1.2, Y0, 0, 3.0, 3.0, 'vidrio'), plano(6.9, Y0, 0, 3.0, 3.0, 'vidrio')], decals: [rot('3x', 1.9, Y0, 0.7, 0.4, 1, 'pintura')] }),
  C('silenciador', tubo_s(54.6, 71.6, 1.9), [54.4, 71.8, -2.05, 2.05, -2.05, 2.05], 0.05, 32000, A),
];
export const MODELOS = modelosDe(CARGADORES);
export const ESCALA = 0.48;
export const FUENTE = 'Bahnschrift, Arial';
export const MATERIALES = { grabado: [0x7d8085, 0.4, 0.55, null, 0, { tinta: 0.8 }] };
