// Recorta las grabaciones reales y las guarda como WAV: node tools/sonidos.mjs <carpeta con las grabaciones en .f32, mono, 48 kHz>
// Los originales y sus licencias están en CREDITOS.md. Cada recorte: [grabación, segundo, duración]; el inicio se ajusta solo al golpe.
import { readFileSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
const D = process.argv[2], SR = 48000, G = new Map(), graba = (n) => { if (!G.has(n)) { const b = readFileSync(`${D}/${n}.f32`); G.set(n, new Float32Array(b.buffer, b.byteOffset, b.length >> 2)); } return G.get(n); };
const COMUN = {
  meter: [['mp9', 31.2, 0.3], ['mp9', 34.83, 0.3], ['mp9', 39.47, 0.3]], sacar: [['mp9', 29.56, 0.24], ['mp9', 33.26, 0.22], ['mp9', 37.6, 0.24]],
  vacio: [['mp9', 142.45, 0.2], ['mp9', 147.85, 0.2], ['mp9', 152.1, 0.2], ['mp9', 158.18, 0.2]], gatillo: [['mp9', 87.87, 0.07], ['mp9', 90.82, 0.06]], rearme: [['mp9', 88.15, 0.05], ['mp9', 92.79, 0.07]],
  reten: [['g19', 27.29, 0.09], ['g19', 27.4, 0.1]], traba: [['mp9', 144.12, 0.12], ['g19', 9.05, 0.12]], selector: [['mp9', 144.33, 0.09], ['g19', 13.06, 0.09]], roce: [['mp9', 39.32, 0.14], ['mp9', 34.67, 0.16]],
  casquillo_a: [['casq', 4.49, 0.13], ['casq', 6.82, 0.13], ['casq', 8.3, 0.13], ['casq', 2.475, 0.12], ['casq', 39.29, 0.17], ['casq', 36.93, 0.12], ['casq', 31.91, 0.06]],
  casquillo_b: [['casq', 4.65, 0.11], ['casq', 2.635, 0.11], ['casq', 39.56, 0.14], ['casq', 39.71, 0.15], ['casq', 15.32, 0.09], ['casq', 8.67, 0.09]],
  casquillo_c: [['casq', 2.765, 0.07], ['casq', 39.88, 0.1], ['casq', 4.93, 0.06], ['casq', 2.94, 0.05]], casquillo_rueda: [['casq', 5.0, 0.3], ['casq', 7.28, 0.3], ['casq', 2.94, 0.26], ['casq', 15.67, 0.24]],
};
const ARMAS = {
  '19x': {
    boton: [['g17', 0, 0.075], ['g19', 26.94, 0.1]], atras: [['g19', 5.73, 0.13], ['g19', 17.22, 0.12], ['g19', 2.24, 0.13]], tope: [['g19', 20.95, 0.12], ['g19', 22.81, 0.14]], adelante: [['g19', 15.67, 0.3], ['g19', 24.83, 0.3], ['g19', 21.11, 0.3]],
    disparo_9mm: [[['g19x', 0, 1.05, 0.55], ['ppqa', 1.07, 0.5, 0.95]], [['g19x', 0, 1.05, 0.5], ['ppqa', 5.23, 0.5, 0.95]], [['g19x', 0, 1.05, 0.55], ['ppqb', 6.43, 0.3, 0.9]]],
  },
  kuna: {
    boton: [['g19', 26.94, 0.1]], atras: [['evo', 77.14, 0.2]], tope: [['evo', 74.77, 0.12]], adelante: [['evo', 77.47, 0.24], ['mp9', 47.35, 0.34]],
    disparo_9mm: [[['m45b', 0.26, 0.9, 1]], [['m45b', 3.9, 0.9, 1]], [['m45a', 2.24, 0.8, 1]]], disparo_40sw: [[['c45a', 1.53, 1.1, 1]], [['c45a', 6.65, 1.1, 1]], [['c45b', 0.93, 0.7, 1]]],
  },
  scorpion: {
    boton: [['g19', 26.94, 0.1]], atras: [['evo', 77.14, 0.2]], tope: [['evo', 74.77, 0.12]], adelante: [['evo', 77.47, 0.24]],
    disparo_9mm: [[['evo', 9.28, 1.1, 0.8], ['m45b', 0.26, 0.3, 0.6]], [['evo', 11.37, 1.1, 0.8], ['m45b', 3.9, 0.3, 0.6]], [['evo', 84.84, 1.1, 0.8], ['m45a', 2.24, 0.3, 0.6]]], disparo_22lr: [[['r22', 0.47, 0.8, 1]], [['r22', 4.47, 0.8, 1]]],
  },
  fiveseven: {
    boton: [['g19', 26.94, 0.1]], atras: [['g19', 17.22, 0.12], ['g19', 5.73, 0.13]], tope: [['g19', 22.81, 0.14]], adelante: [['g19', 24.83, 0.3], ['g19', 15.67, 0.3]],
    disparo_57: [[['fn57', 0, 0.28, 1], ['ppqa', 1.07, 0.6, 0.4]], [['fn57', 0, 0.28, 1], ['ppqa', 5.23, 0.6, 0.4]], [['fn57', 0, 0.28, 0.95], ['ppqb', 6.43, 0.4, 0.45]]],
  },
  m82: {
    boton: [['g19', 26.94, 0.1]], atras: [['barm', 0.06, 0.12]], tope: [['barm', 0.18, 0.14]], adelante: [['barm', 0.45, 0.34]], cargar: [['bmgm', 0, 0.3]],
    disparo_50bmg: [[['c50', 0, 0.72, 1]], [['c50', 0, 0.72, 1], ['m45a', 2.24, 0.8, 0.22]]], disparo_416: [[['c50', 0, 0.6, 1], ['m45b', 0.26, 0.9, 0.3]]],
  },
};
/** Un trozo que empieza 2 ms antes del primer golpe, sin graves de manipulación y con final suave. */
function trozo([n, t, dur], disparo) {
  const x = graba(n), a = Math.max(0, Math.round(t * SR)), len = Math.round((dur + 0.03) * SR), s = new Float32Array(len), k = Math.exp((-2 * Math.PI * (disparo ? 35 : 110)) / SR); let y = 0, u = x[a] ?? 0, p = 0;
  for (let i = 0; i < len; i++) { const v = x[a + i] ?? 0; y = k * (y + v - u); u = v; s[i] = y; p = Math.max(p, Math.abs(y)); }
  let i0 = 0; while (i0 < SR * 0.05 && i0 < len - 1 && Math.abs(s[i0]) < p * (disparo ? 0.12 : 0.1)) i0++; i0 = Math.max(0, i0 - Math.round(SR * 0.002));
  const m = Math.min(len - i0, Math.round(dur * SR)), o = new Float32Array(m), sube = SR * 0.0015, baja = m * (disparo ? 0.6 : 0.45); for (let i = 0; i < m; i++) o[i] = (s[i0 + i] / p) * Math.min(1, i / sube) * Math.min(1, (m - i) / baja) ** 1.6; return o;
}
function mezcla(r) { if (typeof r[0] === 'string') return trozo(r); const l = r.map((q) => [trozo(q, true), q[3]]), o = new Float32Array(Math.max(...l.map(([a]) => a.length))); for (const [a, g] of l) for (let i = 0; i < a.length; i++) o[i] += a[i] * g; let p = 0; for (let i = 0; i < o.length; i++) p = Math.max(p, Math.abs((o[i] = Math.tanh(o[i] * 1.25)))); return o.map((v) => v / p); }
function wav(o) { const b = Buffer.alloc(44 + o.length * 2); b.write('RIFF', 0); b.writeUInt32LE(36 + o.length * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(o.length * 2, 40); for (let i = 0; i < o.length; i++) b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, o[i] * 0.94)) * 32767), 44 + i * 2); return b; }
const lista = {}; for (const [id, grupo, dir] of [['comun', COMUN, 'public/recursos/sonidos'], ...Object.entries(ARMAS).map(([k, g]) => [k, g, `${k}/recursos/sonidos`])]) {
  rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true }); let tot = 0; lista[id] = {}; for (const [k, l] of Object.entries(grupo)) { lista[id][k] = l.length; l.forEach((r, i) => { const b = wav(mezcla(r)); tot += b.length; writeFileSync(`${dir}/${k}_${i + 1}.wav`, b); }); } console.log(id, Object.values(lista[id]).reduce((a, b) => a + b), 'sonidos', (tot / 1024).toFixed(0), 'KB');
}
writeFileSync('src/data/sonidos.js', `// Generado por tools/sonidos.mjs: cuántas grabaciones hay de cada sonido.\nexport const SONIDOS = ${JSON.stringify(lista, null, 2)};\n`);
