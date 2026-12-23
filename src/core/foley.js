// Sonidos mecánicos sintetizados por capas: roces, chasquidos y golpes metálicos. Puro y sin dependencias, para poder probarlo.
// Capa `r` (ruido filtrado): t, d duración, f frecuencia, f2 final, q estrechez, v volumen, a ataque, m vibración en Hz. Capa `s` (resonancia): t, d, f, v.
const r = (t, d, f, v, o = {}) => ({ k: 'r', t, d, f, v, q: 1.2, a: 0.001, ...o }), s = (t, d, f, v) => ({ k: 's', t, d, f, v });
/** Golpe de metal: chasquido, resonancias que no son armónicas y cuerpo grave. */
const metal = (t, v, f = 2600, grave = 150, cola = 1) => [r(t, 0.012, f * 1.4, v * 1.3, { q: 0.7 }), s(t, 0.05 * cola, f, v * 0.5), s(t, 0.038 * cola, f * 1.53, v * 0.36), s(t, 0.026 * cola, f * 2.27, v * 0.24), s(t, 0.06 * cola, f * 0.41, v * 0.4), s(t, 0.05, grave, v * 0.85), r(t, 0.035, 700, v * 0.5)];
const clic = (t, v, f = 3200) => [r(t, 0.006, f, v, { q: 0.8 }), s(t, 0.014, f * 0.62, v * 0.5), s(t, 0.01, f * 1.35, v * 0.3)];
export const RECETAS = {
  gatillo: [...clic(0, 0.3, 2100)], rearme: [...clic(0, 0.36, 2700), ...clic(0.012, 0.18, 3900)],
  percutor: [...clic(0, 0.6, 3400), s(0.002, 0.045, 1450, 0.34), s(0.002, 0.03, 420, 0.4)],
  boton: [...clic(0, 0.42, 2400), s(0.004, 0.03, 620, 0.25), ...clic(0.038, 0.26, 3300)],
  sacar: [r(0, 0.17, 1500, 0.42, { f2: 2700, a: 0.03, q: 1, m: 70 }), r(0.01, 0.12, 480, 0.3, { a: 0.02 }), ...clic(0.15, 0.22, 1900)],
  meter: [r(0, 0.13, 2400, 0.4, { f2: 1250, a: 0.02, q: 1, m: 85 }), ...metal(0.135, 0.8, 1750, 118, 0.8), r(0.135, 0.05, 420, 0.7), ...clic(0.158, 0.55, 3600)],
  atras: [r(0, 0.13, 1300, 0.42, { f2: 2300, a: 0.02, q: 0.9, m: 120 }), s(0.02, 0.1, 890, 0.1), r(0.02, 0.1, 5200, 0.12, { a: 0.02, m: 160 })],
  tope: [...metal(0, 0.72, 2150, 135), ...clic(0.016, 0.3, 4100)],
  adelante: [r(0, 0.05, 1800, 0.34, { f2: 3400, a: 0.02, q: 0.9 }), ...metal(0.045, 1, 2750, 128, 1.15), ...clic(0.058, 0.5, 4600), s(0.047, 0.14, 3380, 0.09)],
  reten: [...clic(0, 0.5, 2900), s(0.003, 0.03, 980, 0.3)],
  selector: [...clic(0, 0.42, 3000), r(0.006, 0.05, 2300, 0.16, { a: 0.01 }), ...clic(0.062, 0.6, 2500), s(0.064, 0.04, 760, 0.28)],
  pliegue: [r(0, 0.3, 900, 0.18, { f2: 1500, a: 0.08, m: 40 }), ...metal(0.3, 0.7, 1500, 125, 0.9)],
  casquillo: [r(0, 0.004, 7000, 0.35), s(0, 0.17, 4230, 0.4), s(0, 0.12, 6710, 0.26), s(0, 0.08, 9240, 0.14), s(0.001, 0.05, 2480, 0.12)],
  cartucho: [r(0, 0.006, 4200, 0.5), s(0, 0.05, 2950, 0.36), s(0, 0.035, 4720, 0.2), s(0, 0.04, 760, 0.3)],
  cae: [r(0, 0.03, 900, 0.9), s(0, 0.07, 165, 0.8), s(0, 0.035, 1220, 0.3), ...clic(0.012, 0.4, 2600), r(0.02, 0.09, 2600, 0.24, { a: 0.01, m: 55 })],
  roce: [r(0, 0.22, 620, 0.2, { f2: 950, a: 0.09, q: 0.6 })], diana: [...metal(0, 0.6, 1880, 210, 3.2), s(0, 0.4, 2310, 0.2)],
};
export function foley(nombre, sr, azar = Math.random) {
  const C = RECETAS[nombre], fin = Math.max(...C.map((c) => c.t + c.d * (c.k === 's' ? 6 : 1.6))) + 0.02, n = Math.ceil(fin * sr), out = new Float32Array(n);
  for (const c of C) {
    const i0 = Math.floor(c.t * sr), va = 0.97 + azar() * 0.06;
    if (c.k === 's') { const w = (2 * Math.PI * c.f * va) / sr; for (let i = i0, j = 0; i < n; i++, j++) { const e = Math.exp(-j / (c.d * sr)); if (e < 1e-4) break; out[i] += Math.sin(w * j) * e * Math.min(1, j / 12) * c.v; } continue; }
    let b = 0, l = 0; const N = Math.min(n - i0, Math.ceil(c.d * 1.6 * sr)); // filtro paso banda de estado variable
    for (let j = 0; j < N; j++) { const t = j / sr, p = Math.min(1, t / c.d), f = (c.f + ((c.f2 ?? c.f) - c.f) * p) * va, g = Math.min(0.95, 2 * Math.sin(Math.min(Math.PI / 5, (Math.PI * f) / sr))), x = azar() * 2 - 1, h = x - l - b / c.q; b += g * h; l += g * b; const env = Math.min(1, t / c.a) * (c.a > 0.005 ? Math.max(0, 1 - Math.max(0, t - c.a) / (c.d * 1.4 - c.a)) ** 1.5 : Math.exp(-t / (c.d * 0.35))); out[i0 + j] += b * env * c.v * (c.m ? 0.6 + 0.4 * Math.sign(Math.sin(2 * Math.PI * c.m * t)) * azar() : 1); }
  }
  for (let i = 0; i < n; i++) out[i] = Math.tanh(out[i]) * Math.min(1, (n - i) / 200); return out;
}
