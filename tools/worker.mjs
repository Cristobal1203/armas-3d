import { parentPort } from 'node:worker_threads';
import { MeshoptSimplifier } from 'meshoptimizer';
import { PARTS } from '../19x/modelado/arma.mjs';
import { MODELOS } from '../19x/modelado/cargadores.mjs';
import { mesh, clamp, smoothstep, gradient } from './sdf.mjs';
import { makeTextures } from '../19x/modelado/texturas.mjs';

/** Ruido suave 3D de 0 a 1, para que el uso no quede uniforme. */
const az = (i, j, k) => { const h = Math.sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453; return h - Math.floor(h); }, su = (t) => t * t * (3 - 2 * t);
function ruido(x, y, z) { const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), u = su(x - i), v = su(y - j), w = su(z - k), m = (a, b, t) => a + (b - a) * t, q = (c) => m(m(az(i, j, k + c), az(i + 1, j, k + c), u), m(az(i, j + 1, k + c), az(i + 1, j + 1, k + c), u), v); return m(q(0), q(1), w); }
/** Margen de brillo de las piezas con `desgaste`: el material se aclara lo mismo que se oscurecen aquí los vértices. */
export const MARGEN = 1.5;
function malla(part) {
  const f = part.sdf, m = mesh(f, part.b, part.cell), nv = m.pos.length / 3;
  // Cantos vivos: la normal se promedia en algo más de media celda. Si no, los vértices de un borde miran al azar a una cara o a la otra y se ven puntos
  for (let i = 0; i < nv; i++) { const g = gradient(f, m.pos[i * 3], m.pos[i * 3 + 1], m.pos[i * 3 + 2], part.cell * 0.6), l = Math.hypot(...g); if (l > 0.35) for (let k = 0; k < 3; k++) m.nor[i * 3 + k] = g[k] / l; }
  // Oclusión ambiental y desgaste de cantos, horneados desde el SDF
  const ao = new Float32Array(nv), attr = new Float32Array(nv * 4);
  const metal = /^(metal|acero|aluminio)/.test(part.mat);
  for (let i = 0; i < nv; i++) {
    const p = m.pos.subarray(i * 3, i * 3 + 3), n = m.nor.subarray(i * 3, i * 3 + 3);
    let occ = 0, w = 1;
    for (const h of [0.05, 0.12, 0.25, 0.5, 0.9]) { occ += (Math.max(0, h - f(p[0] + n[0] * h, p[1] + n[1] * h, p[2] + n[2] * h)) / h) * w; w *= 0.72; }
    const e = 0.05, inner = -f(p[0] - n[0] * e, p[1] - n[1] * e, p[2] - n[2] * e) / e;
    const wear = metal ? smoothstep(0.95, 0.5, inner) * 0.16 : smoothstep(0.95, 0.5, inner) * 0.05;
    if (part.desgaste !== undefined) { const canto = smoothstep(0.93, 0.45, inner), n = ruido(p[0] * 0.9, p[1] * 0.9, p[2] * 0.9), f = ruido(p[0] * 3.1 + 9, p[1] * 3.1, p[2] * 3.1); ao[i] = clamp(((1 - occ * 0.27) * 0.84 * (0.95 + 0.1 * n) + part.desgaste * canto * (0.25 + 0.75 * n * f * 1.8)) / MARGEN, 0.08, 1); }
    else ao[i] = clamp((1 - occ * 0.27) * 0.84 + wear, 0.12, 1);
    attr.set([n[0], n[1], n[2], ao[i]], i * 4);
  }
  const [idx] = MeshoptSimplifier.simplifyWithAttributes(m.idx, m.pos, 3, attr, 4, [0.6, 0.6, 0.6, 0.25], null, part.tris * 3, 0.004, []);
  return { m, ao, idx };
}
const ARMAS = {}; const armaDe = async (id) => (ARMAS[id] ??= await import(`../${id}/modelado/arma.mjs`));
parentPort.on('message', async ({ pieza, extra, textura, cargador, arma, mag }) => {
  await MeshoptSimplifier.ready;
  if (arma) { const m = await armaDe(arma), p = (mag ? m.MODELOS : m.PARTS).find((q) => q.id === pieza); return parentPort.postMessage(malla(extra === undefined ? p : { mat: p.mat, ...p.extra[extra] })); }
  parentPort.postMessage(textura ? await makeTextures(textura) : malla(((p) => (extra === undefined ? p : p.extra[extra]))(cargador === undefined ? PARTS.find((p) => p.id === pieza) : MODELOS[cargador])));
});
