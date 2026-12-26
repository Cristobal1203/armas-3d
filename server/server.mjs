// Servidor web sin dependencias: archivos estáticos + récords persistentes.
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir, stat, rename } from 'node:fs/promises';
import { pipeline } from 'node:stream';
import { createReadStream } from 'node:fs';
import { createGzip } from 'node:zlib';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.glb': 'model/gltf-binary', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.wasm': 'application/wasm' };
const NIVELES = ['aprendiz', 'estandar', 'experto'], ARMAS = ['19x', 'kuna', 'scorpion', 'fiveseven', 'm82', 'pitviper', 'glock18', 'glock17g6', 'glock19g6', 'glock17g5', 'glock22', 'glock20', 'tti34', 'ppsh41', 'kimber', 'luger', 'staccato', 'fnx45', 'p211', 'm4a1', 'scar', 'beretta93r', 'colt1911', 'deagle', 'mp40', 'ppk', 'ak47', 'draco', 'tx22', 'mc9', 'shadow2'];

export function validar(r) {
  const n = (v, a, b) => typeof v === 'number' && Number.isFinite(v) && v >= a && v <= b;
  if (!r || !NIVELES.includes(r.dif) || !n(r.puntos, 0, 1e5) || !n(r.precision, 0, 1) || (r.arma !== undefined && !ARMAS.includes(r.arma)) || !(r.tiempo === null || n(r.tiempo, 0, 1e6))) return null;
  return { arma: r.arma ?? '19x', dif: r.dif, puntos: r.puntos, precision: r.precision, tiempo: r.tiempo, fecha: new Date().toISOString() };
}

export function crear({ raiz, datos }) {
  const archivo = join(datos, 'records.json'), base = resolve(raiz); let cola = Promise.resolve();
  const leer = async () => { try { return JSON.parse(await readFile(archivo, 'utf8')); } catch (e) { if (e.code === 'ENOENT') return []; if (!(e instanceof SyntaxError)) throw e; await rename(archivo, `${archivo}.danado-${Date.now()}`).catch(() => {}); return []; } }; // un archivo dañado se aparta, no se borra
  const guardar = (rec) => (cola = cola.catch(() => {}).then(async () => {
    const l = await leer(); l.push(rec); l.sort((a, b) => b.puntos - a.puntos); const top = ARMAS.flatMap((a) => NIVELES.flatMap((d) => l.filter((x) => x.dif === d && (x.arma ?? '19x') === a).slice(0, 20))); // cada arma tiene su lista
    await mkdir(datos, { recursive: true }); await writeFile(`${archivo}.tmp`, JSON.stringify(top, null, 1)); await rename(`${archivo}.tmp`, archivo); return top;
  }));
  const json = (res, c, o) => { res.writeHead(c, { 'content-type': 'application/json', 'cache-control': 'no-store' }); res.end(JSON.stringify(o)); };
  return createServer(async (req, res) => {
    try {
      const ruta = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      if (ruta === '/api/salud') return json(res, 200, { ok: true });
      if (ruta === '/api/records') {
        if (req.method === 'GET') return json(res, 200, await leer());
        if (req.method !== 'POST') return json(res, 405, { error: 'Método no permitido' });
        if (['cross-site', 'same-site'].includes(req.headers['sec-fetch-site'])) return json(res, 403, { error: 'Origen no permitido' });
        let b = ''; for await (const c of req) { b += c; if (b.length > 2000) return json(res, 413, { error: 'Petición demasiado grande' }); }
        let r = null; try { r = validar(JSON.parse(b)); } catch { /* JSON inválido */ }
        return r ? json(res, 200, await guardar(r)) : json(res, 400, { error: 'Récord no válido' });
      }
      if (req.method !== 'GET' && req.method !== 'HEAD') return json(res, 405, { error: 'Método no permitido' });
      const f = resolve(base, `.${normalize(ruta === '/' ? '/index.html' : ruta)}`); if (!f.startsWith(base + sep)) return json(res, 403, { error: 'Ruta no permitida' });
      const s = await stat(f).catch(() => null); if (!s?.isFile()) return json(res, 404, { error: 'No encontrado' });
      const ext = extname(f), tag = `"${s.size.toString(36)}-${Math.floor(s.mtimeMs).toString(36)}"`, h = { 'content-type': TIPOS[ext] ?? 'application/octet-stream', etag: tag, 'x-content-type-options': 'nosniff', 'cache-control': ruta.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache' };
      if (req.headers['if-none-match'] === tag) { res.writeHead(304, h); return res.end(); }
      const gz = ['.js', '.css', '.html', '.glb', '.json'].includes(ext) && /\bgzip\b/.test(req.headers['accept-encoding'] ?? '');
      if (gz) { h['content-encoding'] = 'gzip'; h.vary = 'accept-encoding'; } else h['content-length'] = s.size;
      res.writeHead(200, h); if (req.method === 'HEAD') return res.end();
      pipeline([createReadStream(f), ...(gz ? [createGzip({ level: 5 })] : []), res], () => {}); // si el navegador corta, se cierra también el archivo
    } catch (e) { if (e instanceof URIError) return json(res, 400, { error: 'Dirección no válida' }); console.error(e); if (!res.headersSent) json(res, 500, { error: 'Error interno' }); else res.destroy(); }
  });
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const aqui = fileURLToPath(new URL('..', import.meta.url)), puerto = +(process.env.PORT ?? 8080), s = crear({ raiz: process.env.RAIZ ?? join(aqui, 'dist'), datos: process.env.DATOS ?? join(aqui, 'datos') });
  s.listen(puerto, process.env.HOST ?? '127.0.0.1', () => console.log(`Proyecto armas 3D en http://localhost:${puerto}`)); for (const q of ['SIGTERM', 'SIGINT']) process.on(q, () => { s.close(); s.closeAllConnections(); });
}
