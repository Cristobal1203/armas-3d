// Texturas PBR procedurales, todas generadas localmente y repetibles sin costura.
import sharp from 'sharp';
function rng(seed) { let s = seed >>> 0; return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296); }

export function noise(N, period, seed, py = period) {
  const r = rng(seed), g = Float32Array.from({ length: period * py }, r), out = new Float32Array(N * N);
  const f = (t) => t * t * (3 - 2 * t);
  for (let y = 0; y < N; y++) {
    const v = (y / N) * py, j = v | 0, fv = f(v - j), j1 = (j + 1) % py;
    for (let x = 0; x < N; x++) {
      const u = (x / N) * period, i = u | 0, fu = f(u - i), i1 = (i + 1) % period;
      out[y * N + x] = (g[j * period + i] * (1 - fu) + g[j * period + i1] * fu) * (1 - fv) + (g[j1 * period + i] * (1 - fu) + g[j1 * period + i1] * fu) * fv;
    }
  }
  return out;
}
const mix = (N, list) => { const o = new Float32Array(N * N); for (const [a, w] of list) for (let i = 0; i < o.length; i++) o[i] += (a[i] - 0.5) * w; return o; };

function scratches(N, count, seed, len, slope = 1) {
  const r = rng(seed), o = new Float32Array(N * N);
  for (let c = 0; c < count; c++) {
    let x = r() * N, y = r() * N, a = (r() - 0.5) * Math.PI * slope, L = len * (0.3 + r()), k = 0.3 + 0.7 * r(), bend = (r() - 0.5) * 0.002;
    for (let t = 0; t < L; t++) {
      x += Math.cos(a); y += Math.sin(a); a += bend;
      o[(((y | 0) % N + N) % N) * N + (((x | 0) % N + N) % N)] = k * Math.sin((Math.PI * t) / L);
    }
  }
  return o;
}
const normalMap = (h, N, s) => {
  const b = Buffer.alloc(N * N * 3);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const dx = (h[y * N + ((x + 1) % N)] - h[y * N + ((x + N - 1) % N)]) * s, dy = (h[((y + 1) % N) * N + x] - h[((y + N - 1) % N) * N + x]) * s;
    const l = Math.hypot(dx, dy, 1), o = (y * N + x) * 3;
    b[o] = 127.5 - (dx / l) * 127.5; b[o + 1] = 127.5 + (dy / l) * 127.5; b[o + 2] = 127.5 + 127.5 / l;
  }
  return b;
};
const pack = (N, fn) => { const b = Buffer.alloc(N * N * 3); for (let i = 0; i < N * N; i++) { const c = fn(i); for (let k = 0; k < 3; k++) b[i * 3 + k] = Math.max(0, Math.min(255, c[k] * 255)); } return b; };
const jpg = (b, N, q = 90) => sharp(b, { raw: { width: N, height: N, channels: 3 } }).jpeg({ quality: q, chromaSubsampling: '4:4:4', mozjpeg: true }).toBuffer();

/** Genera un grupo de texturas. */
export async function makeTextures(grupo) {
  const N = 2048, T = {};
  if (grupo === 'polimero' || grupo === 'grip') {
  // Polímero: grano de inyección
  const p1 = noise(N, 512, 1), p2 = noise(N, 256, 2), p3 = noise(N, 32, 3), p4 = noise(N, 8, 4);
  // Grano vermicular moldeado: crestas cortas e irregulares, como en la referencia
  const g1 = noise(N, 210, 5), g2 = noise(N, 330, 6), g3 = noise(N, 60, 7), h = mix(N, [[p1, 0.5], [p2, 0.4], [p3, 0.25]]), ver = new Float32Array(N * N);
  for (let i = 0; i < h.length; i++) { const r = 1 - Math.abs(g1[i] * 0.62 + g2[i] * 0.38 - 0.5) * 7; ver[i] = r > 0 ? r * r * (3 - 2 * r) * (0.55 + g3[i] * 0.7) : 0; h[i] += ver[i] * 2; }
  if (grupo === 'polimero') {
  T.polimero_normal = await jpg(normalMap(h, N, 1.5), N);
  T.polimero_orm = await jpg(pack(N, (i) => [0.86 + ver[i] * 0.14, 0.96 - ver[i] * 0.2 + (p2[i] - 0.5) * 0.1 + (p4[i] - 0.5) * 0.05, 0]), N, 85);
  T.polimero_color = await jpg(pack(N, (i) => { const v = 0.9 + ver[i] * 0.08 + (p1[i] - 0.5) * 0.04 + (p4[i] - 0.5) * 0.02; return [v, v, v]; }), N, 85);
    return T;
  }
  // Empuñadura: 10x10 cuñas en relieve, más altas por un lado
  const g = new Float32Array(N * N), C = 10;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const u = Math.abs(((x / N) * C) % 1 - 0.5), v = Math.abs(((y / N) * C) % 1 - 0.5);
    const m = Math.max(u, v) * 0.8 + Math.hypot(u, v) * 0.2, t = Math.min(1, Math.max(0, (0.37 - m) / 0.24)), rampa = 0.35 + 0.65 * (((x / N) * C) % 1);
    g[y * N + x] = t * t * (3 - 2 * t) * rampa;
  }
  const gh = new Float32Array(N * N); for (let i = 0; i < gh.length; i++) gh[i] = g[i] * 40 + h[i] * 0.45;
  T.grip_normal = await jpg(normalMap(gh, N, 1.1), N, 92);
  T.grip_orm = await jpg(pack(N, (i) => [0.66 + 0.34 * g[i], 0.97 - 0.14 * g[i] + (p2[i] - 0.5) * 0.08, 0]), N, 88);
  T.grip_color = await jpg(pack(N, (i) => { const v = 0.88 + 0.1 * g[i] + (p1[i] - 0.5) * 0.05; return [v, v, v]; }), N, 88);
  }
  let h;
  if (grupo === 'metal') {
  // Metal granallado con micro marcas
  const m1 = noise(N, 1024, 11), m2 = noise(N, 512, 12), m3 = noise(N, 16, 13), m4 = noise(N, 6, 14), sc = scratches(N, 240, 15, 260);
  h = mix(N, [[m1, 0.5], [m2, 0.35]]); for (let i = 0; i < h.length; i++) h[i] -= sc[i] * 0.22;
  T.metal_normal = await jpg(normalMap(h, N, 0.75), N);
  T.metal_orm = await jpg(pack(N, (i) => [1, 0.84 + (m2[i] - 0.5) * 0.1 + (m4[i] - 0.5) * 0.03 - sc[i] * 0.16, 1]), N, 86);
  T.metal_color = await jpg(pack(N, (i) => { const v = 0.95 + (m1[i] - 0.5) * 0.04 + sc[i] * 0.05; return [v, v, v]; }), N, 86);
  }
  if (grupo === 'tapete') {
  // Tapete de inspección: caucho oscuro con retícula grabada
  const t1 = noise(N, 700, 21), t2 = noise(N, 220, 22), t3 = noise(N, 10, 23), t4 = noise(N, 24, 24), ts = scratches(N, 120, 25, 420);
  const line = new Float32Array(N * N), D = 8;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const a = Math.min(x % (N / D), y % (N / D)), b = Math.min(x % (N / 2), y % (N / 2));
    line[y * N + x] = b < 4 ? 1 : a < 2 ? 0.55 : 0;
  }
  h = mix(N, [[t1, 0.8], [t2, 0.9]]); for (let i = 0; i < h.length; i++) h[i] -= line[i] * 0.9 + ts[i] * 0.25;
  T.tapete_normal = await jpg(normalMap(h, N, 1.2), N);
  T.tapete_orm = await jpg(pack(N, (i) => [1, 0.74 + (t3[i] - 0.5) * 0.08 + (t4[i] - 0.5) * 0.04 + (t2[i] - 0.5) * 0.1 - ts[i] * 0.12, 0]), N, 86);
  T.tapete_color = await jpg(pack(N, (i) => { const v = 0.8 + (t3[i] - 0.5) * 0.04 + (t1[i] - 0.5) * 0.1 + line[i] * 0.2 + ts[i] * 0.08; return [v, v, v]; }), N, 86);
  }
  if (grupo === 'aluminio') {
  // Aluminio cepillado del canto de la mesa
  const a1 = noise(N, 16, 31, 1024), a2 = noise(N, 64, 32, 512);
  h = mix(N, [[a1, 0.8], [a2, 0.5]]);
  T.aluminio_normal = await jpg(normalMap(h, N, 0.8), N);
  T.aluminio_orm = await jpg(pack(N, (i) => [1, 0.8 + (a1[i] - 0.5) * 0.35, 1]), N, 86);
  }
  // Atlas de marcas exteriores (blanco; el color lo pone el material)
  if (grupo !== 'marcas') return T;
  const capas = [], F = 'font-family="Bahnschrift, Arial, sans-serif" fill="#fff"';
  // Cada texto se rasteriza, se recorta y se ajusta a su caja exacta: el resultado no depende de la fuente instalada
  const texto = async (x, y, w, h, txt, extra = 'font-weight="400"') => {
    const r = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="4000" height="420"><text x="40" y="300" font-size="260" ${F} ${extra}>${txt}</text></svg>`)).png().toBuffer();
    capas.push({ input: await sharp(await sharp(r).trim().toBuffer()).resize(w, h, { fit: 'fill' }).png().toBuffer(), left: x, top: y });
  };
  const logo = async (x, y, s) => {
    capas.push({ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 100 100"><path d="M92 34V20A12 12 0 0 0 80 8H20A12 12 0 0 0 8 20V80A12 12 0 0 0 20 92H80A12 12 0 0 0 92 80V66H27V33" fill="none" stroke="#fff" stroke-width="4.5"/></svg>`), left: x, top: y });
    await texto(x + Math.round(s * 0.34), y + Math.round(s * 0.37), Math.round(s * 0.56), Math.round(s * 0.21), 'OCK', 'font-weight="700"');
  };
  const W9 = 'font-weight="900"', I = `${W9} font-style="italic"`;
  await logo(6, 6, 244); await texto(400, 70, 230, 108, '19X'); await texto(650, 118, 170, 60, 'Gen 6'); await texto(890, 90, 330, 72, 'AUSTRIA'); await texto(1740, 90, 220, 72, '9x19');
  await logo(3, 259, 250);
  await texto(20, 530, 540, 100, 'TLR-7', `${I} style="fill:none;stroke:#fff;stroke-width:12"`); await texto(600, 530, 110, 100, 'A', I); await texto(90, 662, 650, 74, 'STREAMLIGHT', I);
  await texto(24, 805, 720, 170, 'HOLOSUN', W9); await texto(24, 1042, 600, 88, 'HS507C', 'font-weight="700"');
  capas.push({ input: Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="768" height="256"><rect x="6" y="6" width="756" height="244" rx="40" fill="none" stroke="#fff" stroke-width="6"/></svg>'), left: 0, top: 1280 });
  await texto(90, 1330, 590, 60, 'MADE IN AUSTRIA'); await texto(90, 1424, 590, 54, 'GLOCK GES.M.B.H.');
  await texto(510, 1608, 540, 106, 'GLOCK', W9);   // selector
  T.marcas = await sharp({ create: { width: 2048, height: 2048, channels: 4, background: { r: 255, g: 255, b: 255, alpha: 0 } } }).composite(capas).png().toBuffer();
  return T;
}
