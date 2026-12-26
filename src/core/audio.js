// Sonidos: grabaciones reales de cada arma (tools/sonidos.mjs, CREDITOS.md). Lo que no tiene grabación, o si no cargan, se genera por código (estampido.js y foley.js).
import { estampido } from './estampido.js';
import { foley, RECETAS } from './foley.js';
import { SONIDOS } from '../data/sonidos.js';
import { W } from '../data/activa.js';
import { ruta } from './ruta.js';
const real = new Map(), previo = new Map();
/** Descarga las grabaciones del arma; no hace falta esperar a que terminen para jugar. */
export async function cargarSonidos() {
  const oc = new OfflineAudioContext(1, 1, 48000);
  await Promise.all([['comun', '/recursos/sonidos'], [W.id, `/${W.id}/recursos/sonidos`]].flatMap(([g, dir]) => Object.entries(SONIDOS[g]).filter(([k]) => g !== 'comun' || !SONIDOS[W.id][k]).flatMap(([k, n]) => Array.from({ length: n }, async (_, i) => {
    try { const r = await fetch(ruta(`${dir}/${k}_${i + 1}.wav`)); if (!r.ok) return; const b = await oc.decodeAudioData(await r.arrayBuffer()); real.has(k) ? real.get(k).push(b) : real.set(k, [b]); } catch { /* queda el sonido generado */ }
  })))); return real;
}
/** Una grabación al azar, sin repetir la última. */
function toma(k) { const l = real.get(k); if (!l) return null; let i = Math.floor(Math.random() * l.length); if (l.length > 1 && l[i] === previo.get(k)) i = (i + 1) % l.length; previo.set(k, l[i]); return l[i]; }
let ctx, bus, sala, activo = true, ultimo = 0; const banco = new Map();
export const setSound = (v) => { activo = v; sonido.ambiente(lugar); }; // el fondo del campo de tiro se calla y vuelve con el ajuste
const listo = () => {
  ctx ??= new AudioContext(); if (ctx.state === 'suspended') ctx.resume(); if (bus) return;
  // El compresor evita que la ráfaga sature al sumarse los ecos
  bus = ctx.createDynamicsCompressor(); bus.threshold.value = -10; bus.ratio.value = 8; bus.attack.value = 0.002; bus.release.value = 0.12; bus.connect(ctx.destination);
  const n = Math.floor(ctx.sampleRate * 0.9), b = ctx.createBuffer(2, n, ctx.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let q = 0; for (let i = 0; i < n; i++) { const t = i / n; q += ((Math.random() * 2 - 1) - q) * (0.55 - 0.45 * t); d[i] = i < ctx.sampleRate * 0.012 ? 0 : q * (1 - t) ** 3; } }
  sala = ctx.createConvolver(); sala.buffer = b; const v = ctx.createGain(); v.gain.value = 0.32; sala.connect(v).connect(bus); // reverberación corta de galería
};
/** Cuatro versiones de cada sonido, para que repetirlo no suene a máquina. */
function versiones(k, crea) { const id = `${k}|${ctx.sampleRate}`; if (!banco.has(id)) banco.set(id, Array.from({ length: 4 }, () => { const m = crea(ctx.sampleRate), b = ctx.createBuffer(1, m.length, ctx.sampleRate); b.getChannelData(0).set(m); return b; })); return banco.get(id)[Math.floor(Math.random() * 4)]; }
function suena(buf, vol, tono = 1, { corte, eco = 0.15, t = 0, lado = 0, desde = 0, varia = 0.025 } = {}) {
  const f = ctx.createBufferSource(), g = ctx.createGain(); f.buffer = buf; f.playbackRate.value = tono * (1 - varia + Math.random() * 2 * varia); g.gain.value = vol; let s = f;
  if (corte) { const q = ctx.createBiquadFilter(); q.type = 'lowpass'; q.frequency.value = corte; q.Q.value = 0.4; s.connect(q); s = q; } if (lado) { const p = ctx.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, lado)); s.connect(p); s = p; }
  s.connect(g).connect(bus); if (eco) { const e = ctx.createGain(); e.gain.value = eco; g.connect(e).connect(sala); } f.start(ctx.currentTime + t, desde); return g;
}
/** Momento del golpe más fuerte de una grabación, para que coincida con el de la animación. */
const picos = new WeakMap(); function pico(b) { if (!picos.has(b)) { const d = b.getChannelData(0); let m = 0, n = 0; for (let i = 0; i < d.length; i++) { const v = Math.abs(d[i]); if (v > m) { m = v; n = i; } } picos.set(b, n / b.sampleRate); } return picos.get(b); }
let cola = null;
const pieza = (k, vol = 0.5, tono = 1, o) => { if (!activo) return; listo(); const b = toma(k); if (b) { if (o?.golpe !== undefined) { const d = o.golpe - pico(b) / tono; o = { ...o, t: Math.max(0, d), desde: Math.max(0, -d) * tono }; } return suena(b, vol * 0.8, tono, o); } if (!RECETAS[k]) return; suena(versiones(k, (sr) => foley(k, sr)), vol, tono, o); };
function nota(f, dur, vol, tipo = 'sine', f2 = f, t = 0) {
  if (!activo) return; listo();
  const o = ctx.createOscillator(), g = ctx.createGain(), n = ctx.currentTime + t; o.type = tipo;
  o.frequency.setValueAtTime(f, n); o.frequency.exponentialRampToValueAtTime(f2, n + dur); g.gain.setValueAtTime(vol, n); g.gain.exponentialRampToValueAtTime(0.0001, n + dur);
  o.connect(g).connect(ctx.destination); o.start(n); o.stop(n + dur);
}
let fondo = null, lugar = null;
/** Ruido de fondo suave del campo de tiro, generado: aire al raso, sala con ventilación o nave. */
const AMBIENTES = { viento: { f: 420, q: 0.5, vol: 0.05, s: 7 }, sala: { f: 170, q: 0.7, vol: 0.06, s: 19 }, nave: { f: 260, q: 1.4, vol: 0.05, s: 13 }, nieve: { f: 640, q: 0.8, vol: 0.045, s: 5 } };
export const sonido = {
  get conAmbiente() { return !!fondo; },
  ambiente(k) { lugar = k; if (fondo) { const { g, f, o } = fondo, n = ctx.currentTime; g.gain.cancelScheduledValues(n); g.gain.setTargetAtTime(0, n, 0.25); f.stop(n + 1.5); o.stop(n + 1.5); fondo = null; } const A = AMBIENTES[k]; if (!A || !activo) return; listo(); const n = ctx.sampleRate * 4, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0); let q = 0; for (let i = 0; i < n; i++) { q += (Math.random() * 2 - 1 - q) * 0.12; d[i] = q * 3; } for (let i = 0; i < 9600; i++) { const t = i / 9600; d[i] = d[i] * t + d[n - 9600 + i] * (1 - t); } const f = ctx.createBufferSource(), c = ctx.createBiquadFilter(), g = ctx.createGain(), o = ctx.createOscillator(), m = ctx.createGain(); f.buffer = b; f.loop = true; f.loopEnd = 4 - 0.2; c.type = 'bandpass'; c.frequency.value = A.f; c.Q.value = A.q; g.gain.value = 0; g.gain.setTargetAtTime(A.vol, ctx.currentTime, 0.8); o.frequency.value = 1 / A.s; m.gain.value = A.f * 0.35; o.connect(m).connect(c.frequency); f.connect(c).connect(g).connect(ctx.destination); f.start(); o.start(); fondo = { g, f, o }; },
  meta: () => [523, 784].forEach((f, i) => nota(f, 0.35, 0.05, 'sine', f, i * 0.09)),
  /** Deja los sonidos preparados para que el primero no llegue tarde. */
  preparar() { if (!activo) return; listo(); for (const k in RECETAS) versiones(k, (sr) => foley(k, sr)); versiones('tiro', (sr) => estampido(sr)); },
  tomar: () => nota(320, 0.07, 0.05, 'triangle', 420),
  encaje: () => { nota(190, 0.09, 0.16, 'triangle', 90); nota(660, 0.22, 0.05, 'sine', 880, 0.05); },
  fallo: () => nota(150, 0.2, 0.09, 'triangle', 95),
  golpe: () => { const n = performance.now(); if (n - ultimo < 90) return; ultimo = n; nota(130 + Math.random() * 50, 0.06, 0.05, 'triangle', 70); },
  final: () => [392, 494, 587, 784].forEach((f, i) => nota(f, 0.5, 0.06, 'sine', f, i * 0.11)),
  /** `tono` y `vol` cambian con el cartucho; el silenciador apaga los agudos y deja oír el mecanismo; `t`: retraso dentro del fotograma. */
  disparo: ({ tono = 1, vol = 1, silenciado = false, t = 0, cal = '9mm', auto = false } = {}) => {
    if (!activo) return; listo(); const r = (auto && toma(`disparo_${cal}_auto`)) || toma(`disparo_${cal}`), b = r ?? versiones('tiro', (sr) => estampido(sr));
    if (r) tono = 1; // la grabación ya es del calibre
    // En ráfaga, cada tiro tapa la cola del anterior, como al oído
    if (cola) { const n = ctx.currentTime + t; cola.gain.setTargetAtTime(cola.gain.value * 0.3, n, 0.03); }
    const s = silenciado && toma(`disparo_${cal}_sil`); if (s) { suena(s, 0.42 * vol, 1, { eco: 0.3, t, varia: 0.006 }); pieza('adelante', 0.3, 1.05, { t: t + 0.03 }); } else if (silenciado) { suena(b, 0.3 * vol, tono * 0.86, { corte: 950, eco: 0.35, t, varia: 0.006 }); pieza('adelante', 0.3, 1.15, { t: t + 0.012 }); } else cola = suena(b, (r ? 0.75 : 0.6) * vol, tono, { eco: r ? 0.45 : 1, t, varia: 0.006 });
  },
  gatillo: () => pieza('gatillo', 0.4), rearme: () => pieza('rearme', 0.4), vacio: () => pieza(real.has('vacio') ? 'vacio' : 'percutor', 0.8), /** Cartuchos entrando uno a uno en el cargador: el latón resbala y el labio lo sujeta. */
  cargar: (n = 1) => { if (real.has('cargar')) { for (let i = 0; i < n; i++) pieza('cargar', 0.6, 0.94 + Math.random() * 0.12, { t: i * 0.16 }); return; } for (let i = 0; i < n; i++) { const t = i * 0.13 + Math.random() * 0.02, k = 0.9 + Math.random() * 0.2; pieza(real.has('casquillo_c') ? 'casquillo_c' : 'cartucho', 0.12, 0.7 * k, { t, corte: 6000 }); pieza(real.has('traba') ? 'traba' : 'tope', 0.4, 1.15 * k, { t: t + 0.045 }); } },
  traba: (v = 0.6) => pieza(real.has('traba') ? 'traba' : 'tope', v), boton: () => pieza('boton', 0.55), reten: (t = 0, v = 0.6) => pieza('reten', v, 1, { t }), selector: () => pieza('selector', 0.6), pliegue: () => pieza('pliegue', 0.6), roce: () => pieza('roce', 0.5),
  sacar: () => pieza('sacar', 0.6), meter: () => pieza('meter', 0.75, 1, { eco: 0.3 }), atras: (k = 1) => pieza('atras', 0.55 * k), tope: () => pieza('tope', 0.55), /** `golpe`: segundos hasta que cierra. */
  /** Roce de los carriles: un trozo corto cada pocos milímetros, más fuerte y agudo cuanto más rápido se mueve la mano. */
  riel: (v = 1) => real.has('riel') && pieza('riel', 0.1 + 0.3 * v, 0.88 + 0.22 * v, { eco: 0.08, varia: 0.06 }), martillo: () => pieza(real.has('martillo') ? 'martillo' : 'traba', 0.5),
  adelante: (k = 1, golpe) => pieza('adelante', 0.7 * k, 1, { eco: 0.3, golpe }),
  cae: (k = 1, lado = 0) => pieza('cae', 0.7 * k, 0.95 + Math.random() * 0.1, { lado }), cartucho: (k = 1, lado = 0) => pieza(real.has('casquillo_b') ? 'casquillo_b' : 'cartucho', 0.4 * k, 0.72, { lado, corte: 5000 }),
  /** Cada bote suena distinto: el primero, lleno; los siguientes, más cortos; al final rueda. `blando`: sobre el tapete. */
  casquillo: (k = 1, lado = 0, tono = 1, bote = 0, blando = false) => {
    const o = { lado, eco: blando ? 0.12 : 0.4, corte: blando ? 6500 : 0 }, v = blando ? 0.7 : 1, a = tono * (0.94 + Math.random() * 0.12); if (!real.has('casquillo_a')) return pieza('casquillo', 0.2 * k, a, o);
    pieza(bote === 0 ? 'casquillo_a' : bote < 3 ? 'casquillo_b' : 'casquillo_c', (0.1 + 0.32 * k) * v * (bote ? 0.75 : 1), a, o);
  },
  /** La vaina se tumba y rueda hasta pararse. */
  rueda: (lado = 0, tono = 1, blando = false) => pieza('casquillo_rueda', blando ? 0.07 : 0.13, tono * (0.94 + Math.random() * 0.12), { lado, eco: 0.2, corte: blando ? 6500 : 0 }),
  /** Lanzagranadas: golpe hueco y grave al salir, y el estallido lejano. */
  lanza: () => { if (!activo) return; listo(); suena(versiones('lanza', (sr) => { const n = Math.floor(sr * 0.5), d = new Float32Array(n); let a = 0, f = 0; for (let i = 0; i < n; i++) { const t = i / sr; a += (Math.random() * 2 - 1 - a) * 0.09; f += (2 * Math.PI * (62 + 95 * Math.exp(-t / 0.03))) / sr; d[i] = Math.tanh(Math.sin(f) * Math.exp(-t / 0.075) * 1.5 + a * Math.exp(-t / 0.05) * 3) * Math.min(1, t * 900) * Math.min(1, (n - i) / (sr * 0.05)) * 0.9; } return d; }), 0.85, 1, { eco: 0.5 }); },
  estalla: (k = 1) => { if (!activo) return; listo(); suena(versiones('estalla', (sr) => { const n = Math.floor(sr * 1.8), d = new Float32Array(n); let a = 0, b = 0, f = 0; for (let i = 0; i < n; i++) { const t = i / sr, w = Math.random() * 2 - 1; a += (w - a) * 0.16; b += (w - b) * 0.02; f += (2 * Math.PI * (34 + 70 * Math.exp(-t / 0.05))) / sr; d[i] = Math.tanh(a * Math.exp(-t / 0.07) * 4 + b * Math.exp(-t / 0.5) * 9 + Math.sin(f) * Math.exp(-t / 0.2) * 1.4) * Math.min(1, (n - i) / (sr * 0.3)) * 0.92; } return d; }), 0.8 * k, k < 1 ? 1.5 : 1, { eco: 0.8 }); },
  diana: (k = 1) => pieza('diana', 0.35 * k, 0.94 + Math.random() * 0.12, { eco: 0.8, t: 0.03 }),
};
