import { parentPort } from 'node:worker_threads';
import { MeshoptSimplifier } from 'meshoptimizer';
import { PARTS } from '../19x/modelado/arma.mjs';
import { MODELOS } from '../19x/modelado/cargadores.mjs';
import { mesh, clamp, smoothstep } from './sdf.mjs';
import { makeTextures } from '../19x/modelado/texturas.mjs';

function malla(part) {
  const f = part.sdf, m = mesh(f, part.b, part.cell), nv = m.pos.length / 3;
  // Oclusión ambiental y desgaste de cantos, horneados desde el SDF
  const ao = new Float32Array(nv), attr = new Float32Array(nv * 4);
  const metal = /^(metal|acero|aluminio)/.test(part.mat);
  for (let i = 0; i < nv; i++) {
    const p = m.pos.subarray(i * 3, i * 3 + 3), n = m.nor.subarray(i * 3, i * 3 + 3);
    let occ = 0, w = 1;
    for (const h of [0.05, 0.12, 0.25, 0.5, 0.9]) { occ += (Math.max(0, h - f(p[0] + n[0] * h, p[1] + n[1] * h, p[2] + n[2] * h)) / h) * w; w *= 0.72; }
    const e = 0.05, inner = -f(p[0] - n[0] * e, p[1] - n[1] * e, p[2] - n[2] * e) / e;
    const wear = metal ? smoothstep(0.95, 0.5, inner) * 0.16 : smoothstep(0.95, 0.5, inner) * 0.05;
    ao[i] = clamp((1 - occ * 0.27) * 0.84 + wear, 0.12, 1);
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
