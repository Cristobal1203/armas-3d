// Texturas de los escenarios, calculadas al vuelo: gris multiplicado por el color del material, relieve y brillo. Se repiten sin costura.
import * as THREE from 'three';
const N = 512, sua = (t) => t * t * (3 - 2 * t);
function ruido(semilla) {
  const T = new Float32Array(4096); let s = semilla; for (let i = 0; i < 4096; i++) T[i] = (s = (s * 16807) % 2147483647) / 2147483647;
  const v = (x, y, f) => { const i = Math.floor(x), j = Math.floor(y), a = sua(x - i), b = sua(y - j), q = (m, n) => T[((((n % f) + f) % f) * 67 + (((m % f) + f) % f) * 13 + f) & 4095]; return (q(i, j) * (1 - a) + q(i + 1, j) * a) * (1 - b) + (q(i, j + 1) * (1 - a) + q(i + 1, j + 1) * a) * b; };
  /** Suma de octavas entre 0 y 1; `u` y `w` van de 0 a 1 y cierran sin costura. */
  return (u, w, f = 4, o = 4, fy = f) => { let r = 0, p = 0.5, t = 0; for (let k = 0; k < o; k++) { const m = 1 << k; r += p * v(u * f * m, w * fy * m, f === fy ? f * m : Math.max(f, fy) * m); t += p; p *= 0.5; } return r / t; };
}
const junta = (x, g) => { const f = Math.abs(x - Math.round(x)); return Math.min(1, f / g); }, frac = (x) => x - Math.floor(x);
/** Cada tipo devuelve [altura, claridad, aspereza] en el punto (u, w). */
const TIPOS = {
  hormigon: [3, (r) => (u, w) => { const a = r(u, w, 3, 5), g = r(u, w, 90, 2), p = r(u + 0.37, w, 96, 1) > 0.95 ? 0.25 : 0; return [a * 0.25 + g * 0.1 - p * 0.5, 0.72 + 0.34 * a - 0.05 * g - p * 0.25, 0.62 + 0.3 * a]; }],
  pulido: [1.2, (r) => (u, w) => { const a = r(u, w, 4, 5), b = r(u + 0.5, w, 11, 3); return [a * 0.06, 0.7 + 0.34 * a * b * 1.6, 0.3 + 0.42 * b]; }],
  goma: [2.4, (r) => (u, w) => { const g = r(u, w, 150, 1), m = r(u + 0.2, w + 0.6, 120, 1) > 0.9; return [g, m ? 1.7 : 0.82 + 0.2 * g, 0.85]; }],
  chapa: [16, (r) => (u, w) => { const h = 0.5 + 0.5 * Math.cos(u * Math.PI * 24), a = r(u, w, 5, 4); return [sua(h), 0.8 + 0.25 * a, 0.4 + 0.3 * a]; }],
  espuma: [22, (r) => (u, w) => { const a = Math.abs(frac(u * 10) - 0.5) * 2, b = Math.abs(frac(w * 10) - 0.5) * 2, h = 1 - Math.max(a, b); return [h, 0.45 + 0.65 * h + 0.08 * r(u, w, 120, 1), 0.95]; }],
  tablas: [5, (r) => (u, w) => { const c = Math.floor(u * 8), v = r(u + c * 0.13, w + c * 0.31, 56, 3, 3), t = r(c / 8 + 0.03, 0.4, 8, 1), j = junta(u * 8, 0.025), e = junta(w * 2 + (c % 3) / 3, 0.004); return [Math.min(j, e) * 0.7 + v * 0.16, (0.55 + 0.3 * t + 0.34 * v) * (0.35 + 0.65 * Math.min(j, e)), 0.5 + 0.25 * v]; }],
  ladrillo: [7, (r) => (u, w) => { const f = Math.floor(w * 16), x = u * 6 + (f % 2) * 0.5, c = Math.floor(x), t = r(((c % 6) + 0.5) / 6, (f + 0.5) / 16, 6, 1, 16), g = r(u, w, 60, 3), j = Math.min(junta(x, 0.035), junta(w * 16, 0.09)); return [sua(j) * 0.8 + g * 0.3, j < 0.6 ? 0.95 + 0.2 * g : 0.5 + 0.42 * t + 0.22 * g, 0.88]; }],
  azulejo: [4, (r) => (u, w) => { const f = Math.floor(w * 16), x = u * 8 + (f % 2) * 0.5, j = Math.min(junta(x, 0.02), junta(w * 16, 0.04)), t = r((Math.floor(x) % 8) / 8, f / 16, 16, 1); return [sua(j) + 0.06 * r(u, w, 7, 2), j < 0.5 ? 0.45 : 0.82 + 0.26 * t, j < 0.5 ? 0.9 : 0.16 + 0.1 * t]; }],
  marmol: [0.5, (r) => (u, w) => { const a = r(u, w, 3, 5), v = Math.abs(r(u + a * 0.4, w + 0.3, 4, 5) - 0.5) * 2, k = 1 - Math.exp(-v * 11); return [0, 0.6 + 0.36 * k + 0.1 * a, 0.24 + 0.12 * a]; }],
  piedra: [9, (r) => (u, w) => { const f = Math.floor(w * 6), x = u * 3 + r(0.1, f / 6, 6, 1) * 1.7, c = Math.floor(x), t = r(((c % 3) + 0.5) / 3, (f + 0.5) / 6, 6, 1), g = r(u, w, 22, 5), j = Math.min(junta(x, 0.02), junta(w * 6, 0.035)); return [sua(j) * 0.55 + g * 0.7, (0.62 + 0.24 * t + 0.28 * g) * (0.55 + 0.45 * j), 0.9]; }],
  tierra: [10, (r) => (u, w) => { const a = r(u, w, 5, 6), g = r(u, w, 110, 2); return [a * 0.7 + g * 0.4, 0.5 + 0.5 * a + 0.22 * g, 0.95]; }],
  metal: [1, (r) => (u, w) => { const v = r(u, w, 2, 3, 160), a = r(u, w, 5, 4); return [v * 0.2, 0.85 + 0.12 * v + 0.1 * a, 0.3 + 0.18 * v + 0.2 * a]; }],
};
const hechas = new Map();
/** `perfil`: 'chapa', 'ladrillo'… Las tres imágenes se comparten entre materiales del mismo escenario. */
export function textura(tipo, aniso = 4) {
  if (hechas.has(tipo)) return hechas.get(tipo); const [fuerza, crea] = TIPOS[tipo], f = crea(ruido(7 + tipo.length * 131 + tipo.charCodeAt(0))), H = new Float32Array(N * N), C = new Uint8Array(N * N * 4), R = new Uint8Array(N * N * 4), B = new Uint8Array(N * N * 4), oct = (v) => Math.max(0, Math.min(255, v * 255));
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x, [h, c, a] = f((x + 0.5) / N, (y + 0.5) / N); H[i] = h; C.set([oct(c / 1.25), oct(c / 1.25), oct(c / 1.25), 255], i * 4); R.set([255, oct(a), 255, 255], i * 4); }
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const p = (a, b) => H[((y + b + N) % N) * N + ((x + a + N) % N)], dx = (p(-1, 0) - p(1, 0)) * fuerza, dy = (p(0, -1) - p(0, 1)) * fuerza, l = Math.hypot(dx, dy, 1); B.set([oct(0.5 + dx / l / 2), oct(0.5 + dy / l / 2), oct(0.5 + 1 / l / 2), 255], (y * N + x) * 4); }
  const t = [C, B, R].map((d) => { const q = new THREE.DataTexture(d, N, N); q.wrapS = q.wrapT = THREE.RepeatWrapping; q.generateMipmaps = true; q.minFilter = THREE.LinearMipmapLinearFilter; q.magFilter = THREE.LinearFilter; q.anisotropy = aniso; q.needsUpdate = true; return q; });
  const o = { map: t[0], normalMap: t[1], roughnessMap: t[2] }; hechas.set(tipo, o); return o;
}
export function soltarTexturas() { for (const o of hechas.values()) for (const t of Object.values(o)) t.dispose(); hechas.clear(); }
