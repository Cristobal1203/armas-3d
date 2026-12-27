import { writeFile, readFile, mkdir } from 'node:fs/promises';
import { Document, NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { quantize } from '@gltf-transform/functions';
import { Worker } from 'node:worker_threads';
import { availableParallelism } from 'node:os';
import { PARTS, gripMask, patchMask, gripUV } from './arma.mjs';
import { gradient } from '../../tools/sdf.mjs';
import { hundir } from '../../tools/grabado.mjs';

const only = process.argv.includes('--solo-modelo');
/** Las texturas comunes van a `public`; las propias de la 19X, a su carpeta. */
const RUTA = (k) => `${/^(grip|marcas)/.test(k) ? '19x' : 'public'}/recursos/texturas/${k}.${k === 'marcas' ? 'png' : 'jpg'}`;
for (const a of ['19x', 'public']) await mkdir(`${a}/recursos/texturas`, { recursive: true });

// Reparte el trabajo pesado entre pocos hilos para no saturar el equipo
const cola = [], libres = [], hilos = Array.from({ length: Math.min(6, Math.max(1, availableParallelism() >> 1)) }, () => {
  const w = new Worker(new URL('../../tools/worker.mjs', import.meta.url));
  w.on('message', (r) => { const fin = w.fin; libres.push(w); despachar(); fin.ok(r); }); w.on('error', (e) => { throw e; });
  libres.push(w); return w;
});
function despachar() { while (libres.length && cola.length) { const w = libres.pop(), t = cola.shift(); w.fin = t; w.postMessage(t.msg); } }
const tarea = (msg) => new Promise((ok) => { cola.push({ msg, ok }); despachar(); });

console.time('texturas');
let T = {};
if (only) for (const k of ['polimero', 'grip', 'metal'].flatMap((m) => ['color', 'orm', 'normal'].map((s) => `${m}_${s}`)).concat('marcas')) T[k] = await readFile(RUTA(k));
else {
  T = Object.assign({}, ...(await Promise.all(['polimero', 'grip', 'metal', 'tapete', 'aluminio', 'marcas'].map((g) => tarea({ textura: g })))));
  for (const [k, b] of Object.entries(T)) await writeFile(RUTA(k), b);
}
T.marcas_normal = await hundir(T.marcas);
console.timeEnd('texturas');

const doc = new Document(); const buf = doc.createBuffer(); const scene = doc.createScene('simulador_19x');
doc.getRoot().getAsset().copyright = 'Modelo visual no funcional generado por código'; 
const tex = {}; const getTex = (n) => (tex[n] ??= doc.createTexture(n).setImage(T[n]).setMimeType(n.startsWith('marcas') ? 'image/png' : 'image/jpeg'));
const lin = (hex) => [16, 8, 0].map((s) => { const c = ((hex >> s) & 255) / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
function mat(name, hex, metal, rough, set, normal = 1) {
  const m = doc.createMaterial(name).setBaseColorFactor([...lin(hex), 1]).setMetallicFactor(metal).setRoughnessFactor(rough);
  if (set) m.setBaseColorTexture(getTex(`${set}_color`)).setMetallicRoughnessTexture(getTex(`${set}_orm`)).setNormalTexture(getTex(`${set}_normal`)).setNormalScale(normal);
  if (set === 'grip') m.setOcclusionTexture(getTex('grip_orm'));
  return m;
}
const M = {
  polimero_coyote: mat('polimero_coyote', 0x997c4b, 0, 0.6, 'polimero', 1),
  grip_coyote: mat('grip_coyote', 0x997c4b, 0, 0.66, 'grip', 1.15),
  metal_coyote: mat('metal_coyote', 0x997c4b, 0.12, 0.5, 'metal', 0.45),
  acero_negro: mat('acero_negro', 0x35363a, 0.9, 0.42, 'metal', 0.5),
  acero_claro: mat('acero_claro', 0x9b9da1, 1, 0.34, 'metal', 0.35),
  polimero_negro: mat('polimero_negro', 0x242527, 0, 0.55, 'polimero', 0.3),
  punto_blanco: mat('punto_blanco', 0xf2f2ea, 0, 0.5),
  punto_verde: mat('punto_verde', 0x9be08a, 0, 0.35).setEmissiveFactor([0.08, 0.2, 0.06]),
};
M.grabado = doc.createMaterial('grabado').setBaseColorTexture(getTex('marcas')).setBaseColorFactor([...lin(0x3f3323), 0.85]).setAlphaMode('BLEND').setMetallicFactor(0.2).setRoughnessFactor(0.68).setNormalTexture(getTex('marcas_normal'));
M.pintura = doc.createMaterial('pintura').setBaseColorTexture(getTex('marcas')).setBaseColorFactor([...lin(0xe9e9e4), 0.95]).setAlphaMode('BLEND').setMetallicFactor(0).setRoughnessFactor(0.5);
M.vidrio = doc.createMaterial('vidrio').setBaseColorFactor([...lin(0x5d86a8), 0.22]).setAlphaMode('BLEND').setMetallicFactor(0).setRoughnessFactor(0.04);
M.lente = doc.createMaterial('lente').setBaseColorFactor([...lin(0xdfe8f2), 0.2]).setAlphaMode('BLEND').setMetallicFactor(0).setRoughnessFactor(0.03);
M.led = mat('led', 0xe8d27a, 0, 0.4); M.reticula = mat('reticula', 0xff2a1a, 0, 0.4).setEmissiveFactor([1, 0.05, 0.02]);

const acc = (type, arr) => doc.createAccessor().setType(type).setArray(arr).setBuffer(buf);
function prim(g, material) {
  const p = doc.createPrimitive().setAttribute('POSITION', acc('VEC3', g.pos)).setAttribute('NORMAL', acc('VEC3', g.nor)).setAttribute('TEXCOORD_0', acc('VEC2', g.uv)).setIndices(acc('SCALAR', g.idx)).setMaterial(material);
  if (g.col) p.setAttribute('COLOR_0', acc('VEC3', g.col));
  return p;
}

/** Recorta cada triángulo por la isolínea de `field` y devuelve [dentro, fuera] como sopas de vértices. */
function clip(tris, field) {
  const IN = [], OUT_ = [], lerp = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  for (const t of tris) {
    const d = t.map(field), s = d.map((v) => v < 0), n = s.filter(Boolean).length;
    if (n === 3) { IN.push(t); continue; } if (n === 0) { OUT_.push(t); continue; }
    const i = n === 1 ? s.indexOf(true) : s.indexOf(false), a = t[i], b = t[(i + 1) % 3], c = t[(i + 2) % 3], da = d[i], db = d[(i + 1) % 3], dc = d[(i + 2) % 3];
    const ab = lerp(a, b, da / (da - db)), ac = lerp(a, c, da / (da - dc));
    const [one, two] = n === 1 ? [IN, OUT_] : [OUT_, IN];
    one.push([a, ab, ac]); two.push([ab, b, c], [ab, c, ac]);
  }
  return [IN, OUT_];
}
/** Suelda vértices y calcula UV por proyección de caja. */
function weld(tris, mode) {
  const map = new Map(), pos = [], nor = [], col = [], uv = [], idx = [];
  for (const t of tris) {
    const n = [0, 1, 2].map((k) => t[0][3 + k] + t[1][3 + k] + t[2][3 + k]);
    let axis;
    if (mode === 'grip') axis = Math.abs(n[2]) > Math.hypot(n[0], n[1]) ? 2 : 0;
    else { const a = n.map(Math.abs); axis = a[2] >= a[0] && a[2] >= a[1] ? 2 : a[1] >= a[0] ? 1 : 0; }
    for (const v of t) {
      const [x, y, z] = v, key = `${axis}|${x.toFixed(4)},${y.toFixed(4)},${z.toFixed(4)}`;
      let q = map.get(key);
      if (q === undefined) {
        q = pos.length / 3; map.set(key, q);
        const l = Math.hypot(v[3], v[4], v[5]) || 1;
        pos.push(x, y, z); nor.push(v[3] / l, v[4] / l, v[5] / l); col.push(v[6], v[6], v[6]);
        if (mode === 'grip') { const [u, w] = gripUV(x, y); const c = 0.819, s = 0.574, a = u * Math.sign(z || 1); uv.push(...(axis === 2 ? [(a * c - w * s) / 2.4, -(a * s + w * c) / 2.4] : [z / 2.4, -w / 2.4])); }
        else uv.push(...(axis === 2 ? [x / 4, -y / 4] : axis === 1 ? [x / 4, z / 4] : [z / 4, -y / 4]));
      }
      idx.push(q);
    }
  }
  return { pos: new Float32Array(pos), nor: new Float32Array(nor), col: new Float32Array(col), uv: new Float32Array(uv), idx: new Uint32Array(idx) };
}

const mallas = new Map(PARTS.flatMap((p) => [[p.id, tarea({ pieza: p.id })], ...(p.extra ?? []).map((_, i) => [`${p.id}:${i}`, tarea({ pieza: p.id, extra: i })])]));
let total = 0;
/** Rectángulo mirando hacia atrás (-X). */
const cara = (x, y0, y1, z0, z1, [u, v, w, h] = [0, 0, 1, 1]) => ({ pos: new Float32Array([x, y0, z0, x, y0, z1, x, y1, z1, x, y1, z0]), nor: new Float32Array([-1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0]), uv: new Float32Array([u, v + h, u + w, v + h, u + w, v, u, v].map((q) => q / 2048)), idx: new Uint32Array([0, 1, 2, 0, 2, 3]) });
for (const part of PARTS) {
  const t0 = Date.now(), f = part.sdf, { m, ao, idx } = await mallas.get(part.id);
  const vert = (i) => [...m.pos.subarray(i * 3, i * 3 + 3), ...m.nor.subarray(i * 3, i * 3 + 3), ao[i]];
  let tris = []; for (let i = 0; i < idx.length; i += 3) tris.push([vert(idx[i]), vert(idx[i + 1]), vert(idx[i + 2])]);
  const node = doc.createNode(part.id), me = doc.createMesh(part.id);
  if (part.grip) {
    const surf = (v) => Math.min(gripMask(v[0], v[1], v[2]), part.id === 'armazon' ? patchMask(v[0], v[1], v[2]) : 9);
    const [inside, outside] = clip(tris, surf);
    // Solo la piel exterior lleva textura antideslizante, no el interior del hueco
    const skin = [], rest = outside;
    for (const t of inside) {
      const c = [0, 1, 2].map((k) => (t[0][k] + t[1][k] + t[2][k]) / 3), n = [0, 1, 2].map((k) => (t[0][3 + k] + t[1][3 + k] + t[2][3 + k]) / 3);
      const front = c[0] > (c[1] + 10) * 0.3 + 1.6, rear = !front && n[0] < 0;
      (Math.abs(c[2]) > 1.05 && Math.abs(n[2]) > 0.3) || (front && n[0] > 0.2 && c[1] < -5 && Math.abs(c[2]) < 0.95) || (rear && part.id === 'lomo') ? skin.push(t) : rest.push(t);
    }
    me.addPrimitive(prim(weld(rest), M[part.mat])); if (skin.length) me.addPrimitive(prim(weld(skin, 'grip'), M.grip_coyote));
  } else me.addPrimitive(prim(weld(tris), M[part.mat]));
  for (const d of part.dots ?? []) {
    for (const [r0, r1, off, mm] of [[0, d.r * 0.55, 0.012, M.punto_verde], [d.r * 0.55, d.r, 0.01, M.punto_blanco]]) {
      const S = 40, pos = [], nor = [], uv = [], ix = [];
      for (let i = 0; i <= S; i++) for (const r of [r0, r1]) { const a = (i / S) * 2 * Math.PI; pos.push(0, Math.cos(a) * r + d.y, Math.sin(a) * r + d.z); nor.push(-1, 0, 0); uv.push(0, 0); }
      // apoya el disco sobre la cara de la mira
      for (let i = 0; i < pos.length; i += 3) { let x = d.x - 0.3; for (let k = 0; k < 40; k++) { const s = f(x, pos[i + 1], pos[i + 2]); if (s < 0.002) break; x += s * 0.9; } pos[i] = x - off; }
      for (let i = 0; i < S; i++) { const a = i * 2; ix.push(a, a + 1, a + 3, a, a + 3, a + 2); }
      me.addPrimitive(prim({ pos: new Float32Array(pos), nor: new Float32Array(nor), uv: new Float32Array(uv), idx: new Uint32Array(ix) }, mm));
    }
  }
  for (const [i, e] of (part.extra ?? []).entries()) {
    const r = await mallas.get(`${part.id}:${i}`), P = r.m.pos, N = r.m.nor, v = (q) => [...P.subarray(q * 3, q * 3 + 3), ...N.subarray(q * 3, q * 3 + 3), r.ao[q]], l = [];
    for (let q = 0; q < r.idx.length; q += 3) l.push([v(r.idx[q]), v(r.idx[q + 1]), v(r.idx[q + 2])]);
    // un extra con `nodo` queda en su propia malla para poder moverlo en la app
    const destino = e.nodo ? doc.createMesh(e.nodo) : me; destino.addPrimitive(prim(weld(l), M[e.mat])); total += l.length;
    if (e.nodo) node.addChild(doc.createNode(e.nodo).setMesh(destino));
  }
  for (const [x, y, r, mm, s = 1] of part.discs ?? []) {
    const S = 48, pos = [x, y, 0], nor = [s, 0, 0], uv = [0, 0], ix = [];
    for (let i = 0; i <= S; i++) { const a = (i / S) * 2 * Math.PI; pos.push(x, y + Math.cos(a) * r, Math.sin(a) * r); nor.push(s, 0, 0); uv.push(0, 0); if (i < S) s > 0 ? ix.push(0, i + 1, i + 2) : ix.push(0, i + 2, i + 1); }
    me.addPrimitive(prim({ pos: new Float32Array(pos), nor: new Float32Array(nor), uv: new Float32Array(uv), idx: new Uint32Array(ix) }, M[mm]));
  }
  // Rótulos en la cara trasera
  for (const t of part.rotulos ?? []) {
    const g = cara(0, t.y - t.s, t.y + t.s, t.z - (t.ancho ?? t.s), t.z + (t.ancho ?? t.s), t.uv);
    for (let i = 0; i < 12; i += 3) { let x = -1.8; for (let k = 0; k < 60; k++) { const q = f(x, g.pos[i + 1], g.pos[i + 2]); if (q < 0.001) break; x += q * 0.8; } g.pos[i] = x - 0.008; }
    me.addPrimitive(prim(g, M.pintura));
  }
  // Marcas proyectadas sobre la superficie
  for (const d of part.decals ?? []) {
    const G = 16, pos = [], nor = [], uv = [], ix = [], [u0, v0, uw, vh] = d.uv;
    for (let j = 0; j <= G; j++) for (let i = 0; i <= G; i++) {
      const x = d.x[0] + ((d.x[1] - d.x[0]) * i) / G, y = d.y[0] + ((d.y[1] - d.y[0]) * j) / G; let z = 2.2;
      for (let k = 0; k < 60; k++) { const q = f(x, y, z * d.s); if (q < 0.001) break; z -= q * 0.8; }
      const g = gradient(f, x, y, z * d.s, 0.03), l = Math.hypot(...g) || 1; pos.push(x, y, (z + 0.006) * d.s); nor.push(...g.map((q) => q / l));
      const k = d.s > 0 ? i / G : 1 - i / G; uv.push((u0 + uw * k) / 2048, (v0 + vh * (1 - j / G)) / 2048);
      if (i < G && j < G) { const a = j * (G + 1) + i, b = a + 1, c = a + G + 1, e = c + 1; d.s > 0 ? ix.push(a, b, e, a, e, c) : ix.push(a, e, b, a, c, e); }
    }
    me.addPrimitive(prim({ pos: new Float32Array(pos), nor: new Float32Array(nor), uv: new Float32Array(uv), idx: new Uint32Array(ix) }, M[d.m]));
  }
  scene.addChild(node.setMesh(me)); total += tris.length;
  console.log(part.id.padEnd(16), String(m.idx.length / 3).padStart(7), '->', tris.length, `${Date.now() - t0} ms`);
}
await doc.transform(quantize({ pattern: /^(POSITION|NORMAL|COLOR_0)$/, quantizePosition: 16, quantizeNormal: 12, quantizeTexcoord: 16, quantizeColor: 8 }));
const glb = await new NodeIO().registerExtensions(ALL_EXTENSIONS).writeBinary(doc);
await writeFile('19x/recursos/19x.glb', glb);
await Promise.all(hilos.map((h) => h.terminate()));
console.log('triángulos', total, 'GLB', (glb.length / 1e6).toFixed(1), 'MB');
