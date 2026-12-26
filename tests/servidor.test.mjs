import test from 'node:test'; import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readdir, writeFile, rm } from 'node:fs/promises'; import { tmpdir } from 'node:os'; import { join } from 'node:path'; import http from 'node:http';
import { crear } from '../server/server.mjs';
test('servidor: estáticos, récords y rutas inválidas', async (t) => {
  const d = await mkdtemp(join(tmpdir(), 'sim-')); await writeFile(join(d, 'index.html'), 'hola'); const s = crear({ raiz: d, datos: join(d, 'datos') }); await new Promise((r) => s.listen(0, '127.0.0.1', r));
  t.after(async () => { s.closeAllConnections(); s.close(); await rm(d, { recursive: true }); }); const u = `http://127.0.0.1:${s.address().port}`, post = (b) => fetch(`${u}/api/records`, { method: 'POST', body: b });
  assert.equal(await (await fetch(u)).text(), 'hola'); assert.deepEqual(await (await fetch(`${u}/api/records`)).json(), []);
  const rec = { dif: 'estandar', puntos: 500, precision: 0.9, tiempo: 60 }; await Promise.all([post(JSON.stringify(rec)), post(JSON.stringify({ ...rec, puntos: 900, tiempo: null }))]);
  assert.deepEqual((await (await fetch(`${u}/api/records`)).json()).map((r) => r.puntos), [900, 500]); assert.equal((await post('{x')).status, 400); assert.equal((await post('{"dif":"otro"}')).status, 400); assert.equal((await post('x'.repeat(5000))).status, 413);
  assert.equal((await fetch(`${u}/nada.js`)).status, 404); assert.equal((await fetch(`${u}/%E0%A4`)).status, 400);
  const crudo = await new Promise((ok) => http.get({ port: s.address().port, host: '127.0.0.1', path: '/..%5c..%2f..%2fpackage.json' }, (r) => { r.resume(); ok(r.statusCode); })); assert.ok([403, 404].includes(crudo));
});
test('servidor: 20 récords por arma y nivel, archivo dañado apartado y avisos de otras webs rechazados', async (t) => {
  const d = await mkdtemp(join(tmpdir(), 'sim-')), datos = join(d, 'datos'); await mkdir(datos); await writeFile(join(datos, 'records.json'), '[{"arma":'); const s = crear({ raiz: d, datos }); await new Promise((r) => s.listen(0, '127.0.0.1', r));
  t.after(async () => { s.closeAllConnections(); s.close(); await rm(d, { recursive: true }); }); const u = `http://127.0.0.1:${s.address().port}/api/records`, post = (b, headers = {}) => fetch(u, { method: 'POST', headers, body: JSON.stringify({ dif: 'experto', precision: 1, tiempo: 5, ...b }) });
  assert.deepEqual(await (await fetch(u)).json(), []); assert.ok((await readdir(datos)).some((f) => f.includes('danado')));
  for (let i = 0; i < 25; i++) await post({ arma: 'kuna', puntos: 900 + i }); await post({ arma: 'ppk', puntos: 10 });
  const l = await (await fetch(u)).json(); assert.equal(l.filter((r) => r.arma === 'kuna').length, 20); assert.equal(l.filter((r) => r.arma === 'ppk').length, 1);
  assert.equal((await post({ arma: 'ppk', puntos: 11 }, { 'sec-fetch-site': 'cross-site' })).status, 403);
});
