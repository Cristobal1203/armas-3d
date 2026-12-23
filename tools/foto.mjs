// Saca capturas del simulador con un Edge sin ventana: node tools/foto.mjs <url> <guion.js> <carpeta>
// El guion se evalúa dentro de la página; `await foto('nombre')` guarda la imagen y lo que devuelva se imprime.
import { spawn } from 'node:child_process'; import { mkdtemp, rm, writeFile, readFile } from 'node:fs/promises'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
const [url, guion, salida, tam = '1440,900'] = process.argv.slice(2), perfil = await mkdtemp(join(tmpdir(), 'sim19x-')), w = (ms) => new Promise((r) => setTimeout(r, ms)), puerto = 9400 + Math.floor(Math.random() * 400);
const edge = spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', ['--headless=new', `--remote-debugging-port=${puerto}`, `--user-data-dir=${perfil}`, '--no-first-run', '--autoplay-policy=no-user-gesture-required', '--mute-audio', `--window-size=${tam}`, 'about:blank'], { stdio: 'ignore' }); let mal = 0;
try {
  let p; for (let i = 0; i < 50 && !p; i++) { await w(300); p = await fetch(`http://127.0.0.1:${puerto}/json`).then((r) => r.json()).then((l) => l.find((x) => x.type === 'page'), () => null); }
  const ws = new WebSocket(p.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r)); let n = 0; const esp = new Map();
  const cdp = (method, params = {}) => new Promise((r) => { esp.set(++n, r); ws.send(JSON.stringify({ id: n, method, params })); }); const [an, al] = tam.split(',').map(Number);
  ws.onmessage = async (e) => {
    const m = JSON.parse(e.data); if (m.id) return esp.get(m.id)?.(m); if (m.method === 'Runtime.exceptionThrown') { mal = 1; console.log('ERROR', m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text); }
    if (m.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(m.params.type)) console.log(m.params.type, m.params.args.map((a) => a.value ?? a.description).join(' ').slice(0, 400));
    if (m.method === 'Runtime.bindingCalled') { const { id, nombre } = JSON.parse(m.params.payload); const { result } = await cdp('Page.captureScreenshot', { format: 'png' }); await writeFile(join(salida, `${nombre}.png`), Buffer.from(result.data, 'base64')); await cdp('Runtime.evaluate', { expression: `window.__f[${id}]()` }); }
  };
  await cdp('Runtime.enable'); await cdp('Page.enable'); await cdp('Runtime.addBinding', { name: '__foto' }); await cdp('Emulation.setDeviceMetricsOverride', { width: an, height: al, deviceScaleFactor: 1, mobile: false }); await cdp('Page.navigate', { url });
  let listo = false; for (let i = 0; i < 200 && !listo; i++) { await w(300); listo = (await cdp('Runtime.evaluate', { expression: "!!document.querySelector('#carga.fuera, #carga.error')", returnByValue: true })).result?.result?.value; }
  const pre = "window.__f={};window.foto=(nombre)=>new Promise(r=>{const id=Object.keys(__f).length;__f[id]=r;setTimeout(()=>__foto(JSON.stringify({id,nombre})),0)});window.espera=(ms)=>new Promise(r=>setTimeout(r,ms));";
  const r = await cdp('Runtime.evaluate', { expression: `${pre}(async()=>{${await readFile(guion, 'utf8')}\n})()`, awaitPromise: true, returnByValue: true });
  if (r.result.exceptionDetails) { mal = 1; console.log('FALLO', r.result.exceptionDetails.exception?.description); } else console.log(JSON.stringify(r.result.result.value ?? null)); await cdp('Browser.close');
} finally { edge.kill(); await w(600); await rm(perfil, { recursive: true, force: true, maxRetries: 5 }).catch(() => {}); }
process.exit(mal);
