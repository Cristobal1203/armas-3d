// Genera 19x/recursos/cargadores.glb: piezas sueltas que la aplicación combina en cada cargador.
import { writeFile } from 'node:fs/promises';
import { availableParallelism } from 'node:os';
import { Worker } from 'node:worker_threads';
import { Document, NodeIO } from '@gltf-transform/core';
import sharp from 'sharp';
import { MODELOS, filas } from './cargadores.mjs';
import { helice, reposo, vueltas, PERFIL } from '../datos/cargadores.js';

const doc = new Document(), buf = doc.createBuffer(), scene = doc.createScene('cargadores'); doc.getRoot().getAsset().copyright = 'Modelo visual no funcional generado por código';
const lin = (hex) => [16, 8, 0].map((s) => { const c = ((hex >> s) & 255) / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
const mat = (n, hex, me, ro, a = 1) => { const m = doc.createMaterial(n).setBaseColorFactor([...lin(hex), a]).setMetallicFactor(me).setRoughnessFactor(ro); if (a < 1) m.setAlphaMode('BLEND').setDoubleSided(true); return m; };
// Los materiales «polimero_*» y «acero_claro» los sustituye la aplicación por los del arma, con sus texturas
const M = { polimero_coyote: mat('polimero_coyote', 0x997c4b, 0, 0.6), polimero_negro: mat('polimero_negro', 0x242527, 0, 0.55), acero_claro: mat('acero_claro', 0x9b9da1, 1, 0.34), naranja: mat('naranja', 0xf0541c, 0, 0.5), laton: mat('laton', 0xc79a4b, 1, 0.27), cobre: mat('cobre', 0xb4683c, 1, 0.3), transparente: mat('transparente', 0xb9c2c4, 0, 0.1, 0.24) };

// Atlas propio: números 4 a 33, calibre, referencia y logotipo
const W = 1024, H = 512, capas = [], svg = (w, h, c) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${c}</svg>`);
const texto = async (x, y, w, h, t) => { const r = await sharp(svg(1600, 420, `<text x="40" y="300" font-size="260" font-family="Arial, Helvetica, sans-serif" fill="#fff">${t}</text>`)).png().toBuffer(); capas.push({ input: await sharp(await sharp(r).trim().toBuffer()).resize(w, h, { fit: 'fill' }).png().toBuffer(), left: x, top: y }); };
const celda = (n) => [((n - 4) % 10) * 100, Math.floor((n - 4) / 10) * 70]; await Promise.all(Array.from({ length: 30 }, (_, i) => i + 4).map((n) => { const [x, y] = celda(n), w = n > 9 ? 80 : 38; return texto(x + (100 - w) / 2, y + 5, w, 58, String(n)); }));
await texto(10, 230, 330, 130, '9mm'); await texto(10, 390, 420, 90, '1587-01');
capas.push({ input: svg(240, 240, '<g transform="scale(2.4)"><path d="M92 34V20A12 12 0 0 0 80 8H20A12 12 0 0 0 8 20V80A12 12 0 0 0 20 92H80A12 12 0 0 0 92 80V66H27V33" fill="none" stroke="#fff" stroke-width="4.5"/></g>'), left: 600, top: 240 }); await texto(682, 329, 134, 50, 'OCK');
const atlas = await sharp({ create: { width: W, height: H, channels: 4, background: { r: 255, g: 255, b: 255, alpha: 0 } } }).composite(capas).png().toBuffer();
M.grabado = doc.createMaterial('grabado_cargador').setBaseColorTexture(doc.createTexture('marcas_cargador').setImage(atlas).setMimeType('image/png')).setBaseColorFactor([...lin(0x241c11), 0.95]).setAlphaMode('BLEND').setMetallicFactor(0).setRoughnessFactor(0.8);

const acc = (t, a) => doc.createAccessor().setType(t).setArray(a).setBuffer(buf);
const prim = (g, m) => { const p = doc.createPrimitive().setAttribute('POSITION', acc('VEC3', g.pos)).setAttribute('NORMAL', acc('VEC3', g.nor)).setIndices(acc('SCALAR', g.idx)).setMaterial(m); if (g.uv) p.setAttribute('TEXCOORD_0', acc('VEC2', g.uv)); if (g.col) p.setAttribute('COLOR_0', acc('VEC3', g.col)); return p; };
/** Suelda por eje dominante y proyecta las UV en caja, igual que el arma. */
function soldar({ m, ao, idx }) {
  const map = new Map(), pos = [], nor = [], col = [], uv = [], ix = [];
  for (let i = 0; i < idx.length; i += 3) {
    const t = [idx[i], idx[i + 1], idx[i + 2]], n = [0, 1, 2].map((k) => Math.abs(t.reduce((s, q) => s + m.nor[q * 3 + k], 0))), e = n[2] >= n[0] && n[2] >= n[1] ? 2 : n[1] >= n[0] ? 1 : 0;
    for (const q of t) { const k = q * 3 + e; let r = map.get(k); if (r === undefined) { r = pos.length / 3; map.set(k, r); const [x, y, z] = m.pos.subarray(q * 3, q * 3 + 3); pos.push(x, y, z); nor.push(...m.nor.subarray(q * 3, q * 3 + 3)); col.push(ao[q], ao[q], ao[q]); uv.push(...(e === 2 ? [x / 4, -y / 4] : e === 1 ? [x / 4, z / 4] : [z / 4, -y / 4])); } ix.push(r); }
  }
  return { pos: new Float32Array(pos), nor: new Float32Array(nor), col: new Float32Array(col), uv: new Float32Array(uv), idx: new Uint32Array(ix) };
}
/** Rótulos planos sobre la cara trasera (u = 2,7), leídos desde atrás. */
function rotulos({ L, cap }) {
  const R = [], pos = [], nor = [], uv = [], idx = [];
  filas(cap).forEach((v, i) => { for (const [n, z] of [[4 + i * 2, 0.42], [5 + i * 2, -0.42]]) if (n <= cap) R.push([v + 0.262, z, 0.14, 0.098, [...celda(n), 100, 70]]); });
  R.push([-1.72, 0, 0.34, 0.134, [10, 230, 330, 130]], [-8.62 - L, 0, 0.32, 0.32, [600, 240, 240, 240]]); if (cap === 17) R.push([-9.13, 0, 0.3, 0.064, [10, 390, 420, 90]]);
  for (const [v, z, a, b, [x, y, w, h]] of R) { const o = pos.length / 3; pos.push(2.692, v - b, z - a, 2.692, v - b, z + a, 2.692, v + b, z + a, 2.692, v + b, z - a); for (let i = 0; i < 4; i++) nor.push(-1, 0, 0); uv.push(x / W, (y + h) / H, (x + w) / W, (y + h) / H, (x + w) / W, y / H, x / W, y / H); idx.push(o, o + 1, o + 2, o, o + 2, o + 3); }
  return { pos: new Float32Array(pos), nor: new Float32Array(nor), uv: new Float32Array(uv), idx: new Uint32Array(idx) };
}
function torno(perfil, S = 28) {
  const pos = [], nor = [], idx = [], n = perfil.length;
  for (let i = 0; i < n; i++) { const a = perfil[Math.max(0, i - 1)], b = perfil[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let j = 0; j <= S; j++) { const t = (j / S) * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t), nr = (b[1] - a[1]) / l; pos.push(perfil[i][1], perfil[i][0] * c, perfil[i][0] * s); nor.push(-(b[0] - a[0]) / l, nr * c, nr * s); } }
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < S; j++) { const p = i * (S + 1) + j, q = p + S + 1; idx.push(p, p + 1, q, p + 1, q + 1, q); }
  return { pos: new Float32Array(pos), nor: new Float32Array(nor), idx: new Uint32Array(idx) };
}

/** Muelle de cinta enrollado, de sección rectangular. */
function espiral(V = 5.5, S = 40) {
  const pos = [], nor = [], idx = [], N = V * S; for (let i = 0; i <= N; i++) { const a = (i / S) * 2 * Math.PI, r = 0.6 + (1.75 * i) / N, c = Math.cos(a), s = Math.sin(a); for (const [q, e, m] of [[r + 0.03, 3.1, 1], [r + 0.03, 5.5, 1], [r - 0.03, 5.5, -1], [r - 0.03, 3.1, -1]]) { pos.push(e, q * s, q * c); nor.push(0, m * s, m * c); } if (i < N) for (let k = 0; k < 4; k++) { const p = i * 4 + k, t = i * 4 + ((k + 1) % 4); idx.push(p, p + 4, t, t, p + 4, t + 4); } }
  return { pos: new Float32Array(pos), nor: new Float32Array(nor), idx: new Uint32Array(idx) };
}
// Mallas en paralelo, sin ocupar todos los núcleos
const cola = MODELOS.flatMap((p, i) => [{ cargador: i, clave: p.id }, ...(p.extra ? [{ cargador: i, extra: 0, clave: `${p.id}:0` }] : [])]).sort((a, b) => (MODELOS[b.cargador].L ?? 0) - (MODELOS[a.cargador].L ?? 0)), R = {};
await Promise.all(Array.from({ length: Math.min(6, Math.max(1, availableParallelism() >> 1)) }, async () => { const w = new Worker(new URL('../../tools/worker.mjs', import.meta.url)); for (let t; (t = cola.shift()); ) R[t.clave] = await new Promise((ok, no) => { w.once('message', ok); w.once('error', no); w.postMessage(t); }); await w.terminate(); }));
let total = 0, x = 0; const nodo = (id, ps) => { const me = doc.createMesh(id); for (const [g, m] of ps) { me.addPrimitive(prim(g, m)); total += g.idx.length / 3; } scene.addChild(doc.createNode(id).setMesh(me).setTranslation([(x += 6) - 30, 0, 0])); };
for (const p of MODELOS) { const ps = [[soldar(R[p.id]), M[p.mat]]]; if (p.extra) ps.push([soldar(R[`${p.id}:0`]), M.acero_claro], [rotulos(p), M.grabado]); nodo(p.id, ps); }
const r = reposo(0, 0); nodo('muelle', [[helice(r.arriba, r.abajo, vueltas(0)), M.acero_claro]]); nodo('espiral', [[espiral(), M.acero_claro]]); nodo('cartucho', [[torno(PERFIL.vaina), M.laton], [torno(PERFIL.bala), M.cobre]]);
const glb = await new NodeIO().writeBinary(doc); await writeFile('19x/recursos/cargadores.glb', glb); console.log('cargadores.glb', Math.round(total), 'triángulos', (glb.length / 1e6).toFixed(1), 'MB');
