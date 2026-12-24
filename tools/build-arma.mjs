// Genera el GLB de un arma del catálogo: node tools/build-arma.mjs kuna
import { writeFile, readFile } from 'node:fs/promises'; import { Worker } from 'node:worker_threads'; import { availableParallelism } from 'node:os';
import { Document, NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions'; import { quantize } from '@gltf-transform/functions'; import sharp from 'sharp'; import { gradient } from './sdf.mjs';
const id = process.argv[2], OUT = 'public/recursos', { PARTS, MODELOS, ESCALA: E } = await import(`../${id}/modelado/arma.mjs`);
const cola = [], libres = [], hilos = Array.from({ length: Math.min(8, Math.max(1, availableParallelism() >> 1)) }, () => { const w = new Worker(new URL('./worker.mjs', import.meta.url)); w.on('message', (r) => { const f = w.fin; libres.push(w); despachar(); f.ok(r); }); w.on('error', (e) => { throw e; }); libres.push(w); return w; });
function despachar() { while (libres.length && cola.length) { const w = libres.pop(), t = cola.shift(); w.fin = t; w.postMessage(t.msg); } }
const tarea = (msg) => new Promise((ok) => { cola.push({ msg: { arma: id, ...msg }, ok }); despachar(); });

// ---- Atlas de marcas: cada texto o dibujo se ajusta a su caja ----
const TAM = 2048, todas = [...PARTS, ...MODELOS].flatMap((p) => p.decals ?? []), unicas = new Map();
for (const d of todas) { d.clave = `${d.t}|${d.svg ?? ''}|${d.w}x${d.h}|${d.peso ?? ''}`; if (!unicas.has(d.clave)) { const k = Math.min(210, 1000 / d.w); unicas.set(d.clave, { d, W: Math.ceil(d.w * k), H: Math.ceil(d.h * k) }); } }
let ax = 4, ay = 4, fila = 0; const capas = [];
for (const u of [...unicas.values()].sort((a, b) => b.H - a.H)) {
  if (ax + u.W + 6 > TAM) { ax = 4; ay += fila + 8; fila = 0; } u.x = ax; u.y = ay; ax += u.W + 8; fila = Math.max(fila, u.H); if (ay + u.H > TAM) throw new Error('El atlas de marcas se ha llenado');
  const svg = u.d.svg ? `<svg xmlns="http://www.w3.org/2000/svg" width="${u.W}" height="${u.H}" viewBox="${u.d.vb.join(' ')}">${u.d.svg}</svg>` : `<svg xmlns="http://www.w3.org/2000/svg" width="${u.d.t.length * 190 + 200}" height="320"><text x="60" y="230" font-family="Arial, Helvetica, sans-serif" font-weight="${u.d.peso ?? 700}" font-size="220" fill="#fff" xml:space="preserve">${u.d.t}</text></svg>`;
  let img = sharp(Buffer.from(svg)); if (!u.d.svg) img = sharp(await img.png().toBuffer()).trim({ background: { r: 0, g: 0, b: 0, alpha: 0 } }); capas.push({ input: await sharp(await img.png().toBuffer()).resize(u.W, u.H, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer(), left: u.x, top: u.y });
}
const alto = Math.min(TAM, 2 ** Math.ceil(Math.log2(ay + fila + 8))), marcas = await sharp({ create: { width: TAM, height: alto, channels: 4, background: { r: 255, g: 255, b: 255, alpha: 0 } } }).composite(capas).png().toBuffer();

const doc = new Document(), buf = doc.createBuffer(), scene = doc.createScene(id); doc.getRoot().getAsset().copyright = 'Modelo visual no funcional generado por código';
const T = { marcas }; for (const k of ['polimero', 'metal'].flatMap((m) => ['color', 'orm', 'normal'].map((s) => `${m}_${s}`))) T[k] = await readFile(`${OUT}/texturas/${k}.jpg`);
/** Acero cepillado a lo largo: vetas finas que se repiten sin costura. Solo se calcula para las armas que lo usan. */
async function cepillado(N = 1024) {
  let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647), h = new Float32Array(N * N);
  for (const [alto, tramos, peso] of [[1, 5, 0.5], [3, 3, 0.35], [10, 2, 0.15]]) { const filas = Math.floor(N / alto), v = Array.from({ length: filas }, () => Array.from({ length: tramos }, rnd)); for (let y = 0; y < N; y++) { const l = v[Math.floor(y / alto) % filas]; for (let x = 0; x < N; x++) { const u = (x / N) * tramos, i = Math.floor(u), f = u - i, q = f * f * (3 - 2 * f); h[y * N + x] += peso * (l[i] * (1 - q) + l[(i + 1) % tramos] * q); } } }
  const pinta = (f) => { const b = Buffer.alloc(N * N * 3); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) f(h[y * N + x], h[((y + 1) % N) * N + x] - h[((y + N - 1) % N) * N + x]).forEach((v, c) => { b[(y * N + x) * 3 + c] = Math.max(0, Math.min(255, Math.round(v))); }); return sharp(b, { raw: { width: N, height: N, channels: 3 } }).jpeg({ quality: 90 }).toBuffer(); };
  return { cepillado_color: await pinta((v) => Array(3).fill(208 + v * 47)), cepillado_orm: await pinta((v) => [255, 255 - v * 90, 255]), cepillado_normal: await pinta((v, d) => { const l = Math.hypot(d * 0.7, 1); return [127.5, 127.5 + (127.5 * d * 0.7) / l, 127.5 + 127.5 / l]; }) };
}
Object.assign(T, PARTS.some((p) => p.mat === 'bronce_k' || p.mat === 'inox_c') ? await cepillado() : { cepillado_color: T.metal_color, cepillado_orm: T.metal_orm, cepillado_normal: T.metal_normal });
const tex = {}, getTex = (n) => (tex[n] ??= doc.createTexture(n).setImage(T[n]).setMimeType(n === 'marcas' ? 'image/png' : 'image/jpeg'));
const lin = (hex) => [16, 8, 0].map((s) => { const c = ((hex >> s) & 255) / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
const mat = (n, hex, metal, rough, set, normal = 1) => { const m = doc.createMaterial(n).setBaseColorFactor([...lin(hex), 1]).setMetallicFactor(metal).setRoughnessFactor(rough); if (set) m.setBaseColorTexture(getTex(`${set}_color`)).setMetallicRoughnessTexture(getTex(`${set}_orm`)).setNormalTexture(getTex(`${set}_normal`)).setNormalScale(normal); return m; };
const claro = (n, hex, a, r) => doc.createMaterial(n).setBaseColorFactor([...lin(hex), a]).setAlphaMode('BLEND').setMetallicFactor(0).setRoughnessFactor(r), tinta = (n, hex, a, m, r) => claro(n, hex, a, r).setMetallicFactor(m).setBaseColorTexture(getTex('marcas'));
const M = {
  aluminio_negro: mat('aluminio_negro', 0x2f3033, 0.55, 0.5, 'metal', 0.4), acero_negro: mat('acero_negro', 0x35363a, 0.9, 0.42, 'metal', 0.5), acero_claro: mat('acero_claro', 0x9b9da1, 1, 0.34, 'metal', 0.35),
  polimero_liso: mat('polimero_liso', 0x232426, 0, 0.5, 'polimero', 0.13), polimero_negro: mat('polimero_negro', 0x27282a, 0, 0.6, 'polimero', 0.55), polimero_rugoso: mat('polimero_rugoso', 0x222325, 0, 0.78, 'polimero', 2.6), punto_blanco: mat('punto_blanco', 0xf2f2ea, 0, 0.5),
  // Coyote de la Five-seveN (medido en las fotos) y acabado gris de la M82
  coyote: mat('coyote', 0x9a7a55, 0, 0.62, 'polimero', 0.8), coyote_rugoso: mat('coyote_rugoso', 0x957651, 0, 0.8, 'polimero', 2.8), coyote_metal: mat('coyote_metal', 0xa28360, 0.12, 0.5, 'metal', 0.45), gris_metal: mat('gris_metal', 0x56585b, 0.6, 0.48, 'metal', 0.4),
  // Pit Viper: negro pulido, cañón y martillo cobrizos, fibra verde y grabados claros
  dlc: mat('dlc', 0x3b3e44, 0.82, 0.4, 'metal', 0.35), dlc_pulido: mat('dlc_pulido', 0x5d6066, 0.72, 0.33, 'metal', 0.3), polimero_pv: mat('polimero_pv', 0x1b1e23, 0, 0.62, 'polimero', 0.5), polimero_punteado: mat('polimero_punteado', 0x181b20, 0, 0.74, 'polimero', 0.6), inox: mat('inox', 0xc6c8cc, 0.72, 0.26, 'metal', 0.3), cobre_dlc: mat('cobre_dlc', 0xc98262, 1, 0.27, 'metal', 0.25), fibra_verde: mat('fibra_verde', 0xb4e63a, 0, 0.25).setEmissiveFactor([0.28, 0.5, 0.04]), grabado_claro: tinta('grabado_claro', 0xc9cacc, 0.9, 0.3, 0.45),
  tenifer: mat('tenifer', 0x2a2a2c, 0.55, 0.47, 'metal', 0.45), // corredera de la Glock 18C
  // Kimber 2K11: coyote cepillado y mate, embudo, gatillo y tornillos en su tono, y los tres negros
  bronce_k: mat('bronce_k', 0xc49674, 0.8, 0.44, 'cepillado', 0.6), bronce_mate: mat('bronce_mate', 0x8b694c, 0.45, 0.6, 'metal', 0.5), bronce_embudo: mat('bronce_embudo', 0xa87a58, 0.6, 0.44, 'cepillado', 0.35), bronce_gatillo: mat('bronce_gatillo', 0x5b4139, 0.3, 0.5, 'metal', 0.4), bronce_tornillo: mat('bronce_tornillo', 0xb58a45, 0.75, 0.34, 'metal', 0.3),
  negro_k: mat('negro_k', 0x3c3d40, 0.5, 0.47, 'metal', 0.4), negro_modulo: mat('negro_modulo', 0x343538, 0.35, 0.52, 'metal', 0.45), negro_cuadro: mat('negro_cuadro', 0x292a2c, 0.2, 0.6, 'metal', 0.4), polimero_tope: mat('polimero_tope', 0x202123, 0, 0.5, 'polimero', 0.16), fibra_roja: mat('fibra_roja', 0xe0244e, 0, 0.3).setEmissiveFactor([0.35, 0.02, 0.06]),
  goma: mat('goma', 0x1b1c1d, 0, 0.88, 'polimero', 0.9), lente_azul: claro('lente_azul', 0x3f5f9e, 0.42, 0.03), tinta_oscura: tinta('tinta_oscura', 0x4a3926, 0.85, 0, 0.7),
  naranja: mat('naranja', 0xf0560f, 0, 0.5), humo: claro('humo', 0x3a3732, 0.42, 0.2), vidrio: claro('vidrio', 0x5d86a8, 0.16, 0.04), lente: claro('lente', 0xdfe8f2, 0.2, 0.03), led: mat('led', 0xe8d27a, 0, 0.4), reticula: mat('reticula', 0xff2a1a, 0, 0.4).setEmissiveFactor([1, 0.05, 0.02]),
  pintura: tinta('pintura', 0xe9e9e4, 0.95, 0, 0.5), grabado_fino: tinta('grabado_fino', 0x606267, 0.8, 0.4, 0.62), grabado: tinta('grabado', 0x74767b, 0.75, 0.4, 0.6), rojo: tinta('rojo', 0xd23a2c, 0.95, 0, 0.5),
};
// Staccato HD: gris carbón del DLC y verde del elevador y del punto de mira
if (id === 'staccato') Object.assign(M, { gris_hd: mat('gris_hd', 0x47494d, 0.72, 0.43, 'metal', 0.35), verde_hd: mat('verde_hd', 0x3fd04a, 0, 0.45) });
// M4A1: anodizado mate de los cajones, cerrojo fosfatado y aluminio de los cargadores
if (id === 'm4a1') Object.assign(M, { anodizado_m4: mat('anodizado_m4', 0x393b3f, 0.42, 0.56, 'metal', 0.45), acero_m4: mat('acero_m4', 0x6a6c70, 0.85, 0.42, 'metal', 0.4), aluminio_gris: mat('aluminio_gris', 0x666a6f, 0.5, 0.52, 'metal', 0.4) });
// FN SCAR: arena anodizado, polímero coyote y arena claro, medidos en la foto del usuario
if (id === 'scar') Object.assign(M, { arena_rugosa: mat('arena_rugosa', 0xa08760, 0, 0.8, 'polimero', 2.6), anodizado_scar: mat('anodizado_scar', 0xa1865f, 0.32, 0.5, 'metal', 0.4), polimero_scar: mat('polimero_scar', 0x9a7647, 0, 0.58, 'polimero', 0.5), polimero_arena: mat('polimero_arena', 0xb39a70, 0, 0.6, 'polimero', 0.6), acero_scar: mat('acero_scar', 0x55575b, 0.85, 0.4, 'metal', 0.4), acero_arena: mat('acero_arena', 0xa27d4c, 0.3, 0.5, 'metal', 0.35) });
// Beretta 93R: acero pavonado, aluminio negro y cachas claras de base, que la aplicación tiñe
if (id === 'beretta93r') Object.assign(M, { pavon_b: mat('pavon_b', 0x32353c, 0.82, 0.36, 'metal', 0.3), aluminio_b: mat('aluminio_b', 0x303338, 0.5, 0.43, 'metal', 0.35), cacha_b: mat('cacha_b', 0x5a3a33, 0, 0.52, 'polimero', 0.35) });
// Colt 1911: acero inoxidable cepillado en los costados y mate en el resto, mandos grises y palisandro
if (id === 'colt1911') Object.assign(M, { inox_c: mat('inox_c', 0xa9a8a6, 0.85, 0.4, 'cepillado', 0.55), inox_m: mat('inox_m', 0x969593, 0.8, 0.5, 'metal', 0.45), inox_a: mat('inox_a', 0xa3a2a0, 0.82, 0.45, 'metal', 0.35), inox_p: mat('inox_p', 0xc3c4c6, 0.85, 0.28, 'metal', 0.3), mando_c: mat('mando_c', 0x77787b, 0.8, 0.42, 'metal', 0.35), grab_c: tinta('grab_c', 0x232426, 0.86, 0.2, 0.6) });
// MP40: pavonado gastado, acero sin pavonar, baquelita jaspeada y cuero
if (id === 'mp40') {
  const N = 768; let s = 23; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647), sua = (f) => f * f * (3 - 2 * f), capas = [[3, 0.4], [7, 0.32], [17, 0.18], [43, 0.1]].map(([n, p]) => [n, p, Float32Array.from({ length: n * n }, rnd)]), b = Buffer.alloc(N * N * 3);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let h = 0; for (const [n, p, v] of capas) { const u = (x / N) * n, w = (y / N) * n, i = Math.floor(u), j = Math.floor(w), a = sua(u - i), c = sua(w - j), q = (k, l) => v[((j + l) % n) * n + ((i + k) % n)]; h += p * ((q(0, 0) * (1 - a) + q(1, 0) * a) * (1 - c) + (q(0, 1) * (1 - a) + q(1, 1) * a) * c); } h = sua(Math.max(0, Math.min(1, (h - 0.5) * 1.7 + 0.5))); [255, 205, 190].forEach((m, c) => { b[(y * N + x) * 3 + c] = (c ? m : 255) * (0.5 + 0.5 * h); }); }
  T.baquelita_color = await sharp(b, { raw: { width: N, height: N, channels: 3 } }).jpeg({ quality: 90 }).toBuffer();
  Object.assign(M, { pavon_m: mat('pavon_m', 0x3a3d42, 0.82, 0.41, 'metal', 0.45), acero_m: mat('acero_m', 0x6d6f73, 0.88, 0.38, 'metal', 0.4), baquelita: mat('baquelita', 0x5f3a2e, 0, 0.33, 'polimero', 0.1).setBaseColorTexture(getTex('baquelita_color')), cuero: mat('cuero', 0x6b3d22, 0, 0.62, 'polimero', 1.1) });
}
// Luger: pavonado azul oscuro, acero sin pavonar, aluminio y nogal con veta. Solo se crean para ella
if (id === 'luger' || id === 'colt1911') {
  /** Veta de nogal inclinada como la empuñadura; se repite sin costura. */
  const N = 768, P = N / 3; let s = 11; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647), capa = (n) => Array.from({ length: n }, rnd), l = [[8, 0.5], [21, 0.3], [64, 0.2]].map(([n, p]) => [n, p, capa(n)]), b = Buffer.alloc(N * N * 3), sua = (f) => f * f * (3 - 2 * f);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const o = 5 * Math.sin((2 * Math.PI * y) / N) + 3 * Math.sin((4 * Math.PI * y) / N + 1), u = ((((x + (y * 2) / 3 + o) % P) + P) % P) / P; let h = 0; for (const [n, p, v] of l) { const q = u * n, i = Math.floor(q) % n, f = sua(q - Math.floor(q)); h += p * (v[i] * (1 - f) + v[(i + 1) % n] * f); } h = Math.max(0, Math.min(1, (h - 0.5) * 1.7 + 0.5)); [255, 246, 236].forEach((m, c) => { b[(y * N + x) * 3 + c] = m * (0.52 + 0.48 * h); }); }
  T.nogal_color = await sharp(b, { raw: { width: N, height: N, channels: 3 } }).jpeg({ quality: 90 }).toBuffer();
  if (id === 'colt1911') M.palisandro = mat('palisandro', 0x8a3d2c, 0, 0.42, 'polimero', 0.25).setBaseColorTexture(getTex('nogal_color')); else Object.assign(M, { pavonado: mat('pavonado', 0x3a3e48, 0.82, 0.38, 'metal', 0.4), pavonado_pulido: mat('pavonado_pulido', 0x3d434f, 0.88, 0.27, 'metal', 0.25), mando_l: mat('mando_l', 0x30333b, 0.75, 0.4, 'metal', 0.35), acero_visto: mat('acero_visto', 0xb4b6ba, 0.85, 0.34, 'metal', 0.35), aluminio_l: mat('aluminio_l', 0xc9cbcf, 0.75, 0.36, 'metal', 0.4), nogal: mat('nogal', 0x8a5234, 0, 0.5, 'polimero', 0.3).setBaseColorTexture(getTex('nogal_color')) });
}
/** Las piezas con `desgaste` guardan los vértices más oscuros (margen de 1,5) para que los cantos gastados puedan aclararse. */
const usados = {}, matDe = (n, p) => { if (p.desgaste === undefined) return M[n]; if (!usados[n]) { usados[n] = M[n].clone().setName(`${n}_uso`); const c = M[n].getBaseColorFactor(); usados[n].setBaseColorFactor([...c.slice(0, 3).map((v) => Math.min(1, v * 1.5)), c[3]]); } return usados[n]; };
const acc = (t, a) => doc.createAccessor().setType(t).setArray(a).setBuffer(buf);
/** Donde el campo es simétrico el gradiente se anula: ahí se usa la normal media de las caras, o el sombreado daría valores no válidos. */
const sana = ({ pos, nor, idx }) => { const mal = new Map(); for (let i = 0; i < nor.length; i += 3) if (!(Math.hypot(nor[i], nor[i + 1], nor[i + 2]) > 0.5)) mal.set(i / 3, [0, 0, 0]); if (!mal.size) return; for (let i = 0; i < idx.length; i += 3) { const [a, b, c] = idx.subarray(i, i + 3); if (!mal.has(a) && !mal.has(b) && !mal.has(c)) continue; const d = (p, q, k) => pos[p * 3 + k] - pos[q * 3 + k], u = [0, 1, 2].map((k) => d(b, a, k)), v = [0, 1, 2].map((k) => d(c, a, k)), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; for (const q of [a, b, c]) mal.get(q)?.forEach((_, k, r) => (r[k] += n[k])); } for (const [i, n] of mal) { const l = Math.hypot(...n); nor.set(l > 1e-12 ? n.map((x) => x / l) : [0, 1, 0], i * 3); } };
const prim = (g, m) => { sana(g); const p = doc.createPrimitive().setAttribute('POSITION', acc('VEC3', g.pos)).setAttribute('NORMAL', acc('VEC3', g.nor)).setIndices(acc('SCALAR', g.idx)).setMaterial(m); if (g.uv) p.setAttribute('TEXCOORD_0', acc('VEC2', g.uv)); if (g.col) p.setAttribute('COLOR_0', acc('VEC3', g.col)); return p; };
/** Suelda la malla con UV por proyección de caja; `campo` separa los triángulos de textura rugosa. */
function armar({ m, ao, idx }, k, campo, campoFn) {
  const L = [[], []]; for (let i = 0; i < idx.length; i += 3) { const t = [idx[i], idx[i + 1], idx[i + 2]]; let c = [0, 0, 0]; for (const q of t) for (let a = 0; a < 3; a++) c[a] += m.pos[q * 3 + a] / 3; L[campo && campoFn(...c) < 0 ? 1 : 0].push(t); }
  return L.map((tris, r) => { const map = new Map(), pos = [], nor = [], col = [], uv = [], ix = [], e = r ? 1.5 : 4;
    for (const t of tris) { const n = [0, 1, 2].map((a) => Math.abs(t.reduce((s, q) => s + m.nor[q * 3 + a], 0))), eje = n[2] >= n[0] && n[2] >= n[1] ? 2 : n[1] >= n[0] ? 1 : 0;
      for (const q of t) { const c = q * 3 + eje; let v = map.get(c); if (v === undefined) { v = pos.length / 3; map.set(c, v); const [x, y, z] = m.pos.subarray(q * 3, q * 3 + 3); pos.push(x * k, y * k, z * k); nor.push(...m.nor.subarray(q * 3, q * 3 + 3)); col.push(ao[q], ao[q], ao[q]); uv.push(...(eje === 2 ? [x / e, -y / e] : eje === 1 ? [x / e, z / e] : [z / e, -y / e])); } ix.push(v); } }
    return tris.length ? { pos: new Float32Array(pos), nor: new Float32Array(nor), col: new Float32Array(col), uv: new Float32Array(uv), idx: new Uint32Array(ix) } : null; });
}
/** `cara`: el grabado se proyecta desde arriba o desde abajo en vez de desde un lado; entonces `y` va a lo ancho. */
function marca(f, d, k, z0) {
  if (d.cara === 'atras') { const g = marca((x, y, z) => f(-z, y, x), { ...d, cara: null, s: 1 }, k, z0); for (const v of [g.pos, g.nor]) for (let i = 0; i < v.length; i += 3) { const [x, y, z] = v.subarray(i, i + 3); v[i] = -z; v[i + 1] = y; v[i + 2] = x; } return g; }
  if (d.cara) { const s = d.cara === 'arriba' ? 1 : -1, g = marca((x, y, z) => f(x, s * z, -s * y), { ...d, cara: null, s: 1 }, k, z0); for (const v of [g.pos, g.nor]) for (let i = 0; i < v.length; i += 3) { const [, y, z] = v.subarray(i, i + 3); v[i + 1] = s * z; v[i + 2] = -s * y; } return g; }
  const u = unicas.get(d.clave), G = 14, pos = [], nor = [], uv = [], ix = [], a = d.giro ?? 0, ca = Math.cos(a), sa = Math.sin(a);
  for (let j = 0; j <= G; j++) for (let i = 0; i <= G; i++) { const p = (i / G - 0.5) * d.w, q = (j / G - 0.5) * d.h, x = d.x + p * ca - q * sa, y = d.y + p * sa + q * ca; let z = z0; for (let n = 0; n < 90; n++) { const s = f(x, y, z * d.s); if (s < 0.001 || z < -z0) break; z -= s * 0.8; }
    const g = gradient(f, x, y, z * d.s, 0.03), l = Math.hypot(...g) || 1; pos.push(x * k, y * k, (z + 0.008) * d.s * k); nor.push(...g.map((s) => s / l)); uv.push((u.x + u.W * (d.s > 0 ? i / G : 1 - i / G)) / TAM, (u.y + u.H * (1 - j / G)) / alto);
    if (i < G && j < G) { const A = j * (G + 1) + i, B = A + 1, C = A + G + 1, D = C + 1; d.s > 0 ? ix.push(A, B, D, A, D, C) : ix.push(A, D, B, A, C, D); } }
  return { pos: new Float32Array(pos), nor: new Float32Array(nor), uv: new Float32Array(uv), idx: new Uint32Array(ix) };
}
/** Cristal o punto plano, de cara al tirador y ligeramente abombado; `r` = 1 lo hace redondo. */
function cristal({ x, y, z, w, h, r }, k) {
  const S = 48, pos = [x * k, y * k, z * k], nor = [-1, 0, 0], ix = [], n = r >= 1 ? 2 : r >= 0.5 ? 2 : 6; for (let i = 0; i < S; i++) { const a = (i / S) * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a), q = (Math.abs(c) ** n + Math.abs(s) ** n) ** (-1 / n); pos.push(x * k, (y + (h / 2) * s * q) * k, (z + (w / 2) * c * q) * k); nor.push(-1, 0, 0); ix.push(0, 1 + i, 1 + ((i + 1) % S), 0, 1 + ((i + 1) % S), 1 + i); } return { pos: new Float32Array(pos), nor: new Float32Array(nor), idx: new Uint32Array(ix) };
}
let total = 0; const t0 = Date.now();
await Promise.all([...PARTS, ...MODELOS].map(async (p) => {
  const mag = p.mag, k = mag ? 1 : E, [r, ...ex] = await Promise.all([tarea({ pieza: p.id, mag }), ...(p.extra ?? []).map((e, i) => (e.plano ? null : tarea({ pieza: p.id, mag, extra: i })))]);
  const node = doc.createNode(p.id), me = doc.createMesh(p.id), [liso, rug] = armar(r, k, !!p.rugoso, p.rugoso); if (liso) me.addPrimitive(prim(liso, matDe(p.mat, p))); if (rug) me.addPrimitive(prim(rug, matDe(p.matRugoso ?? 'polimero_rugoso', p))); total += r.idx.length / 3; if (!r.idx.length) throw new Error(`«${p.id}» ha salido vacía`);
  for (const [i, e] of (p.extra ?? []).entries()) { if (e.plano) { me.addPrimitive(prim(cristal(e.plano, k), M[e.mat])); continue; } const [g] = armar(ex[i], k); total += ex[i].idx.length / 3; if (e.nodo) node.addChild(doc.createNode(e.nodo).setTranslation(e.pivote.map((v) => v * k)).setRotation([0, 0, Math.sin((e.giro ?? 0) / 2), Math.cos((e.giro ?? 0) / 2)]).addChild(doc.createNode(`${e.nodo}_malla`).setMesh(doc.createMesh(e.nodo).addPrimitive(prim(g, matDe(e.mat, e)))))); else me.addPrimitive(prim(g, matDe(e.mat, e))); }
  const porCal = new Map(); for (const d of p.decals ?? []) { const g = prim(marca(p.sdf, d, k, mag ? 2.4 : p.alcance ?? 2.45), M[d.m]); if (d.cal) { if (!porCal.has(d.cal)) porCal.set(d.cal, doc.createMesh(`cal_${d.cal}`)); porCal.get(d.cal).addPrimitive(g); } else me.addPrimitive(g); }
  for (const [c, m] of porCal) node.addChild(doc.createNode(`cal_${c}`).addChild(doc.createNode(`cal_${c}_malla`).setMesh(m))); scene.addChild(node.addChild(doc.createNode(`${p.id}_malla`).setMesh(me))); console.log(p.id.padEnd(18), String(r.m.idx.length / 3).padStart(8), '->', r.idx.length / 3, `${((Date.now() - t0) / 1000).toFixed(1)} s`);
}));
await doc.transform(quantize({ pattern: /^(POSITION|NORMAL|COLOR_0)$/, quantizePosition: 16, quantizeNormal: 12, quantizeColor: 8 }));
const glb = await new NodeIO().registerExtensions(ALL_EXTENSIONS).writeBinary(doc); await writeFile(`${id}/recursos/${id}.glb`, glb); await Promise.all(hilos.map((h) => h.terminate())); console.log('triángulos', Math.round(total), 'GLB', (glb.length / 1e6).toFixed(1), 'MB');
