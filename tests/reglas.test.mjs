import test from 'node:test'; import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { evaluar, precision, puntuar, reloj, DIFICULTADES } from '../src/modes/score.js';
import { PART_DATA, PRECOLOCADAS } from '../19x/datos/piezas.js';
import { estampido } from '../src/core/estampido.js';
import { CARGADORES, PIEZAS, BALA, cartuchosDe, enTorre, reposo, medioHueco, hondura, vueltas } from '../19x/datos/cargadores.js';

test('encaja solo con distancia y giro dentro del margen', () => {
  assert.equal(evaluar({ dist: 1, ang: 10 }, 'estandar'), 'encaja'); assert.equal(evaluar({ dist: 1, ang: 60 }, 'estandar'), 'girar');
  assert.equal(evaluar({ dist: 9, ang: 0 }, 'estandar'), 'fuera'); assert.equal(evaluar({ dist: 9, ang: 0, otra: 1 }, 'estandar'), 'zona-ajena'); assert.equal(evaluar({ dist: 1, ang: 170 }, 'aprendiz'), 'encaja');
});
test('la precisión baja con el error', () => { assert.equal(precision({ dist: 0, ang: 0 }, 'experto'), 1); assert.ok(precision({ dist: 1, ang: 9 }, 'experto') < 0.6); });
test('la puntuación premia terminar, acertar y ser rápido', () => {
  const b = { precisiones: [1, 1], total: 2, errores: 0, segundos: 30, dif: 'aprendiz' }, r = puntuar(b);
  assert.equal(r.total, 10000); assert.ok(puntuar({ ...b, errores: 3 }).total < r.total); assert.ok(puntuar({ ...b, segundos: 200 }).total < r.total); assert.equal(puntuar({ ...b, cronometro: false }).tiempo, 0);
  assert.equal(puntuar({ precisiones: [], total: 5, errores: 9, segundos: 0, dif: 'experto' }).total, 0);
});
test('reloj', () => assert.equal(reloj(125.7), '2:05'));
test('el GLB contiene todas las piezas declaradas', async () => {
  const b = await readFile(new URL('../19x/recursos/19x.glb', import.meta.url)); assert.equal(b.toString('ascii', 0, 4), 'glTF');
  const j = JSON.parse(b.toString('utf8', 20, 20 + b.readUInt32LE(12))), n = new Set(j.nodes.map((x) => x.name)); for (const p of PART_DATA) assert.ok(n.has(p.id), p.id); assert.ok(j.images.every((i) => i.bufferView !== undefined), 'texturas incluidas');
});

test('cada pieza tiene función y datos', () => { for (const p of [...PART_DATA, ...PIEZAS]) { assert.ok(p.funcion?.length > 20, p.id); assert.ok(p.datos?.length >= 2, p.id); } for (const c of CARGADORES) assert.ok(c.datos.length >= 4, c.id); });
test('los cartuchos caben en cada cargador, sin pisarse', () => {
  for (const c of CARGADORES) { const f = cartuchosDe(c), k = enTorre(c, c.cap), r = reposo(k, c.largo, hondura(c)); assert.equal(f.length, c.cap); assert.ok(r.arriba - r.abajo > vueltas(c.largo) * 0.06, c.id);
    for (let i = 0; i < f.length; i++) { if (i >= k) assert.ok(c.tambor.centros.some((z) => Math.hypot(f[i][0] - c.tambor.v, f[i][1] - z) + BALA.r <= 4.2), c.id + i); else assert.ok(Math.abs(f[i][1]) + BALA.r <= medioHueco(f[i][0]) + 1e-6, c.id + i); for (let j = 0; j < i; j++) assert.ok(Math.hypot(f[i][0] - f[j][0], f[i][1] - f[j][1]) > 2 * BALA.r - 0.01, c.id + i + j); } }
});
test('cargadores.glb contiene todas las piezas', async () => {
  const b = await readFile(new URL('../19x/recursos/cargadores.glb', import.meta.url)), n = new Set(JSON.parse(b.toString('utf8', 20, 20 + b.readUInt32LE(12))).nodes.map((x) => x.name));
  for (const id of ['elevador', 'placa', 'muelle', 'espiral', 'cartucho', ...CARGADORES.flatMap((c) => [c.cuerpo, c.base, c.placa ?? 'placa'])]) assert.ok(n.has(id), id);
});

test('el estampido es seco, sin saturar y se apaga', () => {
  const sr = 48000, d = estampido(sr), rms = (a, b) => Math.sqrt(d.slice(a * sr, b * sr).reduce((s, x) => s + x * x, 0) / ((b - a) * sr)); let m = 0, im = 0; d.forEach((x, i) => { assert.ok(Number.isFinite(x)); if (Math.abs(x) > m) { m = Math.abs(x); im = i; } });
  assert.ok(m <= 0.96); assert.ok(d.slice(0, sr * 0.004).some((x) => Math.abs(x) > 0.5), 'ataque'); assert.ok(im / sr < 0.15, 'pico'); assert.ok(rms(0, 0.03) > 4 * rms(0.2, 0.3), 'seco'); assert.ok(rms(0.9, 1.1) < 0.02, 'cola');
});

// ---- Catálogo, muelle, sonidos y cadencias ----
const { SHADOW2 } = await import('../shadow2/datos/arma.js'); const { MC9 } = await import('../mc9/datos/arma.js'); const { TX22 } = await import('../tx22/datos/arma.js'); const { GLOCK19G6 } = await import('../glock19g6/datos/arma.js'), { FNX45 } = await import('../fnx45/datos/arma.js'), { P211 } = await import('../p211/datos/arma.js'), { DEAGLE } = await import('../deagle/datos/arma.js'), { DRACO } = await import('../draco/datos/arma.js'), { GLOCK22 } = await import('../glock22/datos/arma.js'), { GLOCK20 } = await import('../glock20/datos/arma.js'), { TTI34 } = await import('../tti34/datos/arma.js'), { PPSH41 } = await import('../ppsh41/datos/arma.js'), { AK47 } = await import('../ak47/datos/arma.js'), { PPK } = await import('../ppk/datos/arma.js'), { COLT1911 } = await import('../colt1911/datos/arma.js'), { MP40 } = await import('../mp40/datos/arma.js'), { BERETTA93R } = await import('../beretta93r/datos/arma.js'), { SCAR } = await import('../scar/datos/arma.js'), { M4A1 } = await import('../m4a1/datos/arma.js'), { KUNA } = await import('../kuna/datos/arma.js'), { SCORPION } = await import('../scorpion/datos/arma.js'), { FIVESEVEN } = await import('../fiveseven/datos/arma.js'), { M82 } = await import('../m82/datos/arma.js'), { PITVIPER } = await import('../pitviper/datos/arma.js'), { GLOCK18 } = await import('../glock18/datos/arma.js'), { GLOCK17G6 } = await import('../glock17g6/datos/arma.js'), { GLOCK17G5 } = await import('../glock17g5/datos/arma.js'), { KIMBER } = await import('../kimber/datos/arma.js'), { LUGER } = await import('../luger/datos/arma.js'), { STACCATO } = await import('../staccato/datos/arma.js'), { MUNICIONES, energia } = await import('../src/data/municiones.js'), { GLOCK } = await import('../src/data/activa.js'), { ARMAS } = await import('../src/data/armas.js'), { foley, RECETAS } = await import('../src/core/foley.js'), { Muelle } = await import('../src/core/muelle.js'), curvo = await import('../src/data/curvo.js');
const nombres = async (f) => { const b = await readFile(new URL(`..${f}`, import.meta.url)), j = JSON.parse(b.toString('utf8', 20, 20 + b.readUInt32LE(12))); return { n: new Set(j.nodes.map((x) => x.name)), j, b }; };
for (const a of [KUNA, SCORPION, FIVESEVEN, M82, PITVIPER, TTI34, GLOCK18, GLOCK17G6, GLOCK19G6, GLOCK17G5, GLOCK22, GLOCK20, PPSH41, KIMBER, LUGER, STACCATO, FNX45, P211, M4A1, SCAR, BERETTA93R, COLT1911, DEAGLE, MP40, PPK, AK47, DRACO, TX22, MC9, SHADOW2]) test(`${a.titulo}: datos y modelo completos`, async () => {
  const { n, j, b } = await nombres(a.modeloGLB); for (const p of a.piezas) { if (!['cargador', 'base'].includes(p.id)) assert.ok(n.has(p.id), p.id); assert.ok(p.funcion?.length > 15 && p.texto?.length > 10, p.id); }
  for (const c of a.CARGADORES) { for (const k of ['cuerpo', 'base', 'placa', 'elevador']) assert.ok(n.has(c[k]), `${c.id}: ${c[k]}`); const l = curvo.cartuchosDe(c); assert.equal(l.length, c.cap); const { r } = curvo.CARTUCHOS[c.cal]; for (let i = 0; i < l.length; i++) for (let k = i + 1; k < l.length; k++) assert.ok(Math.hypot(l[i].x - l[k].x, l[i].y - l[k].y, l[i].z - l[k].z) > 2 * r - 0.02, `${c.id}: ${i} pisa ${k}`); assert.ok(a.municion[c.cal].length >= 1); }
  for (const e of a.equipo) assert.ok(e.opciones.some(([v]) => v === e.valor), e.id); for (const id of [...a.precolocadas, ...a.planas, ...a.moviles, ...a.tira]) assert.ok(a.piezas.some((p) => p.id === id), id);
  // Una normal nula pinta la pantalla de negro
  const bin = 20 + b.readUInt32LE(12) + 8; let malas = 0; for (const m of j.meshes) for (const p of m.primitives) { const x = j.accessors[p.attributes.NORMAL], v = j.bufferViews[x.bufferView], t = { 5120: 1, 5122: 2, 5126: 4 }[x.componentType], paso = v.byteStride ?? t * 3; for (let i = 0; i < x.count; i++) { const o = bin + (v.byteOffset ?? 0) + (x.byteOffset ?? 0) + i * paso, q = [0, 1, 2].map((k) => (t === 1 ? b.readInt8(o + k) : t === 2 ? b.readInt16LE(o + 2 * k) : b.readFloatLE(o + 4 * k))); if (!q.some(Boolean)) malas++; } } assert.equal(malas, 0);
});
test('la cadencia coincide con la publicada', () => { for (const [a, rpm] of [[GLOCK, 1200], [KUNA, 750], [SCORPION, 1150], [GLOCK18, 1200], [GLOCK17G5, 1200], [GLOCK22, 1200], [M4A1, 800], [SCAR, 600], [MP40, 500], [AK47, 600], [DRACO, 600]]) { assert.equal(a.rpm, rpm); assert.ok(Math.abs(60 / a.TIRO.auto.cadencia - rpm) < 1); for (const m of Object.keys(a.MODOS)) assert.ok(m === 'seguro' || a.TIRO[m], m); } assert.ok(Math.abs(60 / BERETTA93R.TIRO.rafaga.cadencia - 1100) < 1); assert.equal(BERETTA93R.TIRO.auto, undefined); });
test('orden de armado: cada pieza está en un solo paso y hay fuentes', async () => {
  const { MONTAJES } = await import('../src/data/montajes.js'), { PIEZAS } = await import('../19x/datos/piezas.js');
  for (const a of [GLOCK, KUNA, SCORPION, FIVESEVEN, M82, PITVIPER, TTI34, GLOCK18, GLOCK17G6, GLOCK19G6, GLOCK17G5, GLOCK22, GLOCK20, PPSH41, KIMBER, LUGER, STACCATO, FNX45, P211, M4A1, SCAR, BERETTA93R, COLT1911, DEAGLE, MP40, PPK, AK47, DRACO, TX22, MC9, SHADOW2]) {
    const m = MONTAJES[a.id], ids = (a.piezas ?? PIEZAS).filter((p) => !p.opcional).map((p) => p.id), en = m.pasos.flatMap((s) => s.p ?? []); assert.ok(m, a.id);
    assert.deepEqual(ids.filter((i) => en.filter((e) => e === i).length !== 1), [], `${a.id}: piezas sin paso o repetidas`); assert.deepEqual(en.filter((i) => !(a.piezas ?? PIEZAS).some((p) => p.id === i)), [], `${a.id}: piezas que no existen`);
    assert.equal(m.pasos.filter((s) => s.une).length, 1); const u = m.pasos.findIndex((s) => s.une); for (const i of m.aparte.piezas) assert.ok(m.pasos.findIndex((s) => s.p?.includes(i)) < u, `${a.id}: ${i} va antes de unir`);
    assert.ok(m.fuentes.every(([n, url]) => n && url.startsWith('https://')) && m.fuentes.length); for (const s of m.pasos) assert.ok(s.t && s.x);
  }
});
test('las pistolas dejan ver a través del hueco del cargador', async () => { const { pozo, PISTOLAS } = await import('../tools/pozo.mjs'); for (const id of PISTOLAS) { const r = await pozo(id); assert.ok(r.libres >= 90, JSON.stringify(r)); } });
test('el catálogo dice cuántos cargadores hay', () => { for (const [i, a] of [GLOCK, KUNA, SCORPION, FIVESEVEN, M82, PITVIPER, TTI34, GLOCK18, GLOCK17G6, GLOCK19G6, GLOCK17G5, GLOCK22, GLOCK20, KIMBER, LUGER, STACCATO, FNX45, P211, M4A1, SCAR, BERETTA93R, COLT1911, DEAGLE, MP40, PPSH41, PPK, AK47, DRACO, TX22, MC9, SHADOW2].entries()) { assert.equal(ARMAS[i].id, a.id); assert.equal(ARMAS[i].cargadores, a.CARGADORES.length); } });
test('cada sonido se genera limpio', () => { for (const k in RECETAS) { const d = foley(k, 44100); let m = 0; for (const x of d) m = Math.max(m, Math.abs(x)); assert.ok(m > 0.04 && m <= 1, k); } });
test('el muelle empuja, rebota y se detiene', () => { const m = new Muelle(); m.empujar(0.4); let sube = 0, n = 0; while (m.paso(1 / 60) && n++ < 400) sube = Math.max(sube, m.x); assert.ok(sube > 0 && sube <= 0.05); assert.ok(n > 10 && n < 120); assert.equal(m.x, 0); });
test('cada arma informa de su munición', () => {
  for (const a of [GLOCK, KUNA, SCORPION, FIVESEVEN, M82, PITVIPER, TTI34, GLOCK18, GLOCK17G6, GLOCK19G6, GLOCK17G5, GLOCK22, GLOCK20, PPSH41, KIMBER, LUGER, STACCATO, FNX45, P211, M4A1, SCAR, BERETTA93R, COLT1911, DEAGLE, MP40, PPK, AK47, DRACO, TX22, MC9, SHADOW2]) for (const cal of new Set(a.CARGADORES.map((c) => c.cal ?? '9mm'))) { assert.ok(a.calibres[cal] && MUNICIONES[cal], cal); for (const b of a.municion[cal]) { assert.ok(b.gr && b.vel && b.texto, `${a.id} ${b.nombre}`); assert.ok(energia(b) > 80 && energia(b) < 20000); } }
  for (const [cal, m] of Object.entries(MUNICIONES)) { const { r, largo } = curvo.CARTUCHOS[cal], p = curvo.perfiles(cal, 'fmj'), v = (p.vaina.at(-1)[1] - p.vaina[0][1]) * 10; assert.ok(Math.abs(largo * 10 - m.total) < 0.6, `${cal} largo ${largo}`); assert.ok(Math.abs(2 * r * 10 - m.base) < 0.6, `${cal} base ${r}`); assert.ok(Math.abs(v - m.vaina) < 0.6, `${cal} vaina ${v}`); }
});

test('cada arma tiene su escenario, en un módulo independiente', async () => {
  const { ESCENARIOS } = await import('../src/escenarios/index.js'), { ARMAS } = await import('../src/data/armas.js'), { readFileSync, existsSync } = await import('node:fs');
  assert.deepEqual(Object.keys(ESCENARIOS).sort(), ARMAS.map((a) => a.id).sort()); assert.equal(new Set(Object.values(ESCENARIOS).map((e) => e.nombre)).size, ARMAS.length);
  for (const [id, e] of Object.entries(ESCENARIOS)) {
    const s = readFileSync(new URL(`../src/escenarios/${id}.js`, import.meta.url), 'utf8'), usa = [...s.matchAll(/from '([^']+)'/g)].map((m) => m[1]); assert.ok(e.nombre.length > 5, id);
    assert.ok(usa.every((u) => ['./obra.js', './piezas.js'].includes(u) || u.startsWith('./logos/')), `${id} depende de ${usa}`); assert.equal(typeof (await import(`../src/escenarios/${id}.js`)).default, 'function', id); // solo piezas comunes y logotipos, nunca otro escenario
    const b = readFileSync(new URL(`../${id}/recursos/escenario.glb`, import.meta.url)), g = JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12))), x = g.scenes[0].extras; assert.ok(existsSync(new URL(`../${id}/recursos/escenario_luz.webp`, import.meta.url)), id); assert.ok(b.length < 4e6 && x.cfg.limites.length === 6 && x.rango > 0, id);
    for (const [n, m] of Object.entries(x.mats)) { if (m.tex) for (const [q, t] of [['', 'dif'], ['n', 'nor'], ['a', 'arm']]) if (!q || !(m.faltan ?? '').includes(q)) assert.ok(existsSync(new URL(`../public/recursos/escenarios/${m.tex}_${t}.webp`, import.meta.url)), `${id}: falta ${m.tex}_${t}`); if (m.propia) assert.ok(existsSync(new URL(`../${id}/recursos/esc_${n}.webp`, import.meta.url)), `${id}: falta ${n}`); } if (x.cielo) assert.ok(existsSync(new URL(`../public/recursos/escenarios/${x.cielo.id}.webp`, import.meta.url)), id);
  }
});

test('los cartuchos de fusil tienen las medidas publicadas', () => {
  const R = { '556': [9.6, 8.43, 6.43, 5.7, 44.7], '300blk': [9.6, 8.43, 8.48, 7.82, 34.75], '762': [12.01, 10.39, 8.72, 7.82, 51.18], '65cm': [12.01, 10.39, 7.49, 6.72, 48.77] };
  for (const a of [M4A1, SCAR]) for (const [cal, l] of Object.entries(a.municion)) for (const b of l) {
    const [borde, ranura, cuello, bala, vaina] = R[cal], p = curvo.perfiles(cal, b.tipo, b), y0 = Math.min(...p.vaina.map(([, y]) => y)), en = (d) => p.vaina.some(([r]) => Math.abs(r * 20 - d) < 0.02), punta = Math.max(...p.bala.map(([, y]) => y));
    for (const d of [borde, ranura, cuello]) assert.ok(en(d), `${b.id}: ${d}`); assert.ok(Math.abs(p.bala[0][0] * 20 - bala) < 0.02, b.id); assert.ok(Math.abs((p.vaina.at(-1)[1] - y0) * 10 - vaina) < 0.02, b.id); assert.ok(Math.abs((punta - y0) * 10 - b.bala.total) < 0.2, b.id); assert.ok(b.bala.total <= curvo.CARTUCHOS[cal].largo * 10 + 0.01, b.id);
    for (let i = 4; i < p.bala.length && p.bala[i][1] < punta - 0.03; i++) assert.ok(p.bala[i][0] <= p.bala[i - 1][0] + 1e-9, `${b.id}: la ojiva se estrecha`);
  }
});

test('cada arma tiene su propio objetivo en primera persona', async () => {
  const { OBJETIVOS, puntos, enHoja } = await import('../src/data/objetivos.js'), { ARMAS } = await import('../src/data/armas.js');
  assert.deepEqual(Object.keys(OBJETIVOS).sort(), ARMAS.map((a) => a.id).sort()); assert.equal(new Set(Object.values(OBJETIVOS).map((o) => o.nombre)).size, ARMAS.length);
  for (const [id, o] of Object.entries(OBJETIVOS)) { assert.equal(puntos(o, 0, 0), 10, id); assert.ok(enHoja(o, 0, 0) && !enHoja(o, 1.5, 0), id); for (let a = 0; a < 6.28; a += 0.4) { let n = 10; for (let r = 0; r < 1; r += 0.02) { const p = puntos(o, r * Math.cos(a), r * Math.sin(a)); assert.ok(p <= n && p >= 0, `${id} a ${r}`); n = p; } } }
});

test('las cargas comunes completan las de cada arma sin repetirse', async () => {
  const { CARGAS, conCargas } = await import('../src/data/cargas.js');
  for (const cal of Object.keys(CARGAS)) assert.ok(MUNICIONES[cal], cal);
  for (const a of [GLOCK, KUNA, SCORPION, FIVESEVEN, M82, PITVIPER, TTI34, GLOCK18, GLOCK17G6, GLOCK19G6, GLOCK17G5, GLOCK22, GLOCK20, PPSH41, KIMBER, LUGER, STACCATO, FNX45, P211, M4A1, SCAR, BERETTA93R, COLT1911, DEAGLE, MP40, PPK, AK47, DRACO, TX22, MC9, SHADOW2]) for (const [cal, l] of Object.entries(conCargas(a).municion)) {
    assert.equal(new Set(l.map((b) => b.id)).size, l.length, `${a.id} ${cal}`); assert.deepEqual(l.slice(0, a.municion[cal].length), a.municion[cal]); assert.ok(l.length >= (cal === '416' ? 1 : cal === '429de' ? 2 : 4), `${a.id} ${cal}`);
    for (const b of l) { assert.ok(b.nombre && b.texto && b.golpe > 0 && b.tono > 0 && b.vol > 0, `${a.id} ${b.id}`); assert.ok(energia(b) > 25 && energia(b) < 21000, `${a.id} ${cal} ${b.id}`); if (a.sinPresion) assert.ok(!b.presion); }
  }
});

test('cada arma tiene su campo de tiro y su misión, sin compartir nada', async () => {
  const { CAMPOS } = await import('../src/campos/index.js'), { MISIONES } = await import('../src/data/misiones.js'), { readFileSync, existsSync } = await import('node:fs'), ids = ARMAS.map((a) => a.id).sort();
  assert.deepEqual(Object.keys(CAMPOS).sort(), ids); assert.deepEqual(Object.keys(MISIONES).sort(), ids); for (const l of [Object.values(CAMPOS), Object.values(MISIONES)]) assert.equal(new Set(l.map((e) => e.nombre)).size, ids.length); assert.equal(new Set(Object.values(MISIONES).map((m) => JSON.stringify(m.principal))).size, ids.length);
  for (const id of ids) {
    const M = MISIONES[id], metas = [...M.principal.metas, ...M.secundarios], s = readFileSync(new URL(`../src/campos/${id}.js`, import.meta.url), 'utf8'); for (const [, de] of s.matchAll(/from '([^']+)'/g)) assert.ok(!ids.some((o) => de.endsWith(`/${o}.js`) && !de.includes('/logos/')), `${id} usa ${de}`);
    for (const f of ['campo.glb', 'campo_luz.webp']) assert.ok(existsSync(new URL(`../${id}/recursos/${f}`, import.meta.url)), `${id}: ${f}`);
    assert.ok(M.principal.metas.length >= 2 && M.secundarios.length >= 3 && M.nombre && M.lema && M.tiempo > 0, id); assert.equal(new Set(M.secundarios.map((x) => x.id)).size, M.secundarios.length); assert.ok(M.principal.metas[0].blancos.some((b) => b.forma === 'hoja' && b.p[1] === 160 && b.p[2] === 0), `${id}: diana central`);
    for (const m of metas) { assert.ok(m.texto.length > 8 && m.blancos.length, id); for (const b of m.blancos) assert.ok(b.r > 0 && b.p[0] > 300 && b.p[0] < M.tope[0], `${id}: ${m.texto}`); } for (const x of M.secundarios) assert.ok(x.bono > 0, `${id}: ${x.id}`);
  }
});
test('las misiones cuentan, exigen orden y premian los extras', async () => {
  const { Mision } = await import('../src/modes/mision.js'), b = (n) => Array.from({ length: n }, () => ({ forma: 'disco', r: 10, p: [500, 100, 0] })), def = { nombre: 'x', lema: 'x', tiempo: 60, principal: { metas: [{ texto: 'puntos', cuenta: 'puntos', pide: 15, blancos: b(1) }, { texto: 'orden', orden: true, blancos: b(2) }] }, secundarios: [{ id: 'v', texto: 'rápidos', bono: 100, ventana: 1, blancos: b(2) }, { id: 's', texto: 'seguidos', bono: 50, repite: true, seguidos: true, pide: 3, blancos: b(1) }] }, m = new Mision(def), [p, o] = m.principales, [v, s] = m.secundarias;
  m.dispara(); assert.equal(m.acierta(o, 1, 5).vacia.length, 1); m.acierta(o, 0, 5); m.acierta(o, 1, 5); assert.equal(o.hecha, true); m.acierta(p, 0, 9); assert.equal(p.hecha, false); const fin = m.acierta(p, 0, 9); assert.equal(p.hecha, true); assert.equal(fin.cumplida, true); assert.equal(v.hecha, false);
  m.acierta(v, 0, 10); m.avanza(1.5); m.acierta(v, 1, 10); assert.equal(v.hecha, false); m.acierta(v, 0, 10); assert.equal(v.hecha, true); m.acierta(s, 0, 5); m.acierta(s, 0, 5); m.falla(); m.acierta(s, 0, 5); assert.equal(s.hecha, false); m.acierta(s, 0, 5); m.acierta(s, 0, 5); assert.equal(s.hecha, true); assert.ok(m.resultado(true).total > 0);
});
test('el gatillo de reinicio tiene su propio ritmo y se puede quitar', () => { const f = (m, g) => TX22.variante(m, { gatillo: g }); assert.equal(f('semi', 'frt'), 'frt'); assert.equal(f('semi', ''), 'semi'); assert.equal(f('seguro', 'frt'), 'seguro'); assert.equal(TX22.TIRO.frt.reinicia, true); assert.equal(TX22.TIRO.semi.tiros, 1); assert.match(TX22.rpmNota, /en el juego/); });

import { existsSync } from 'node:fs';
import * as FE from '../src/data/estudio.js';
test('estudio: los ambientes y las texturas existen, y lo guardado se sanea', () => {
  for (const [k, p] of Object.entries(FE.PRESETS)) { const c = FE.sanear({ ...FE.BASE, ...p.v, preset: k }); for (const q in p.v) assert.deepEqual(c[q], p.v[q], `${k}.${q}`); }
  for (const s of [...Object.values(FE.FONDOS), ...Object.values(FE.SUPERFICIES)]) if (s.tex) for (const q of ['dif', 'nor', 'arm']) assert.ok(existsSync(new URL(`../public/recursos/escenarios/${s.tex}_${q}.webp`, import.meta.url)), s.tex);
  assert.deepEqual(FE.sanear(null), FE.BASE); assert.deepEqual(FE.sanear({ fondo: 'constructor', luz: 7, color1: 'url(x)', giro: 9999, lente: NaN, sigue: 'no' }), { ...FE.BASE, giro: 180, preset: null });
});
test('estudio: nombres de archivo, medidas y trozos', () => {
  assert.equal(FE.nombreArchivo('a/b:c*?.png'), 'a b c.png'); assert.equal(FE.nombreArchivo('  .. ', 'x'), 'x.png'); assert.equal(FE.nombreArchivo('CON', 'x'), 'x.png'); assert.equal(FE.nombreArchivo('Glock 19X ñ'), 'Glock 19X ñ.png');
  assert.deepEqual(FE.medidas(16 / 9, 3840), [3840, 2160]); assert.deepEqual(FE.medidas(0.8, 1920), [1536, 1920]);
  const l = FE.trozos(7680, 4320, 3840); assert.equal(l.reduce((s, t) => s + t[2] * t[3], 0), 7680 * 4320); assert.ok(l.every((t) => t[2] <= 3840 && t[3] <= 3840)); assert.equal(FE.trozos(1920, 1080, 3840).length, 1);
});
