// Estampido de 9 mm sintetizado muestra a muestra: chasquido seco, cuerpo, golpe grave, ecos de sala y vaivén metálico de la corredera.
export const DURACION = 1.1;
/** Devuelve las muestras de un disparo; `azar` da pequeñas diferencias entre uno y otro. */
export function estampido(sr, azar = Math.random) {
  const n = Math.floor(sr * DURACION), d = new Float32Array(n), v = () => 0.94 + azar() * 0.12, k1 = 1 - Math.exp((-2 * Math.PI * 2100 * v()) / sr), k2 = 1 - Math.exp((-2 * Math.PI * 850 * v()) / sr);
  const ecos = [[0.021, 0.34], [0.037, 0.26], [0.061, 0.2], [0.098, 0.13], [0.151, 0.08]].map(([t, g]) => [t * v(), g]), grave = v(); let a = 0, b = 0, fase = 0;
  for (let i = 0; i < n; i++) {
    const t = i / sr, r = azar() * 2 - 1; a += (r - a) * k1; b += (r - b) * k2;
    fase += (2 * Math.PI * (52 + 130 * Math.exp(-t / 0.022)) * grave) / sr;
    let s = r * Math.exp(-t / 0.0035) * 1.5 + a * Math.exp(-t / 0.026) * 2.6 + Math.sin(fase) * Math.exp(-t / 0.055) * 0.95;
    for (const [e, g] of ecos) if (t > e) s += a * g * 2.2 * Math.exp(-(t - e) / 0.02);
    s += b * 0.5 * (1 - Math.exp(-t / 0.015)) * Math.exp(-t / 0.24); s = Math.tanh(s * 1.7);
    for (const [e, g] of [[0.042, 0.1], [0.088, 0.16]]) if (t > e) { const u = t - e; s += g * Math.exp(-u / 0.011) * (Math.sin(u * 13200) + Math.sin(u * 21900) * 0.7 + r * 0.8); }
    d[i] = s * Math.min(1, (n - i) / (sr * 0.05));
  }
  let m = 0; for (const x of d) m = Math.max(m, Math.abs(x)); for (let i = 0; i < n; i++) d[i] *= 0.95 / m; return d;
}
