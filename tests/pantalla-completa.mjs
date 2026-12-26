// Pulsa «Pantalla completa» con un clic real en un Edge sin ventana y con perfil temporal: node tests/pantalla-completa.mjs [url]
import { spawn } from 'node:child_process';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const url = process.argv[2] ?? 'http://localhost:8080/?arma=19x', perfil = await mkdtemp(join(tmpdir(), 'sim19x-')), w = (ms) => new Promise((r) => setTimeout(r, ms));
const edge = spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', ['--headless=new', '--remote-debugging-port=9333', `--user-data-dir=${perfil}`, '--no-first-run', '--window-size=1100,700', '--screen-info={1600x900}', url], { stdio: 'ignore' });
let mal = 1;
try {
  let p; for (let i = 0; i < 40 && !p; i++) { await w(300); p = await fetch('http://127.0.0.1:9333/json').then((r) => r.json()).then((l) => l.find((x) => x.type === 'page' && x.url.startsWith(url)), () => null); }
  const ws = new WebSocket(p.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r)); let n = 0; const esp = new Map(); ws.onmessage = (e) => { const m = JSON.parse(e.data); esp.get(m.id)?.(m.result); };
  const cdp = (method, params = {}) => new Promise((r) => { esp.set(++n, r); ws.send(JSON.stringify({ id: n, method, params })); }), js = async (expression) => (await cdp('Runtime.evaluate', { expression, returnByValue: true })).result.value;
  for (let i = 0; i < 100 && !(await js("!!document.querySelector('#carga.fuera')")); i++) await w(300);
  await js("document.querySelector('[data-ir=exhibicion]').click()"); await w(1500);
  const clic = async () => { const [x, y] = await js("(()=>{const r=document.querySelector('#completa').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()"); for (const type of ['mousePressed', 'mouseReleased']) await cdp('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 }); await w(2500); };
  const est = () => js("(()=>{const r=document.querySelector('canvas').getBoundingClientRect();return {completa:!!document.fullscreenElement,ventana:[innerWidth,innerHeight],pantalla:[screen.width,screen.height],lienzo:[Math.round(r.width),Math.round(r.height)],boton:document.querySelector('#completa').textContent}})()");
  const a = await est(); await clic(); const b = await est(); const { data } = await cdp('Page.captureScreenshot', { format: 'png' }); if (process.argv[3]) await writeFile(process.argv[3], Buffer.from(data, 'base64')); await clic(); const c = await est();
  console.log(JSON.stringify({ antes: a, dentro: b, despues: c }, null, 1)); const llena = (e) => e.lienzo[0] === e.ventana[0] && Math.abs(e.lienzo[1] - e.ventana[1]) < 2;
  mal = !a.completa && b.completa && !c.completa && b.boton.startsWith('Salir') && !c.boton.startsWith('Salir') && llena(b) && llena(c) ? 0 : 1; console.log(mal ? 'FALLA' : 'BIEN'); await cdp('Browser.close');
} finally { edge.kill(); await w(800); await rm(perfil, { recursive: true, force: true, maxRetries: 5 }).catch(() => {}); }
process.exit(mal);
