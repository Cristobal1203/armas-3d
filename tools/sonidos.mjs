// Recorta las grabaciones reales y las guarda como WAV: node tools/sonidos.mjs <carpeta con las grabaciones en .f32, mono, 48 kHz>
// Disparos: una sola toma por arma y calibre, para que todos los tiros suenen igual, y de un tiro suelto (nunca un trozo de ráfaga).
// Los originales y sus licencias están en CREDITOS.md. Cada recorte: [grabación, segundo, duración]; en una mezcla, además, volumen y retraso; el inicio se ajusta solo al golpe.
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
// Manejo de Glock 17 reales, para las dos Glock negras
const G17 = {
  boton: [['g17', 0, 0.075], ['g19', 26.94, 0.1]], sacar: [['g17r', 0.19, 0.24]], meter: [['g17r', 2.13, 0.3]], vacio: [['g17t', 19.76, 0.09], ['g17t', 26.63, 0.08]],
  atras: [['g17t', 8.79, 0.11], ['g17t', 22.73, 0.09]], tope: [['g17t', 15.13, 0.09], ['g17t', 22.81, 0.07]], adelante: [['g17t', 23.06, 0.12], ['g17t', 15.38, 0.11], ['g17t', 9.14, 0.12]],
};
// Percutor en seco de armas largas de martillo, de una AR-15 de .300 Blackout real
const SECO = { vacio: [['bandry', 0.01, 0.09]] };
const ARMAS = {
  '19x': {
    vacio: G17.vacio,
    boton: [['g17', 0, 0.075], ['g19', 26.94, 0.1]], atras: [['g19', 17.22, 0.12], ['g19', 2.24, 0.13]], tope: [['g19', 20.95, 0.12], ['g19', 22.81, 0.14]], adelante: [['g19', 15.67, 0.3], ['g19', 24.83, 0.3], ['g19', 21.11, 0.3]],
    // La grabación propia (g19x) satura durante 0,1 s y sonaba plana: el tiro sale de la PPQ y la Glock 17, también 9 mm
    disparo_9mm: [[['ppqa', 1.07, 0.5, 1], ['g17a', 3.7, 0.4, 0.45], ['g17b', 7.2, 0.8, 0.2]]], disparo_9mm_auto: [[['ppqa', 1.07, 0.2, 1], ['g17a', 3.7, 0.1, 0.7], ['g17t', 23.06, 0.12, 0.12, 0.03]]],
  },
  kuna: {
    ...SECO,
    boton: [['g19', 26.94, 0.1]], atras: [['evo', 77.14, 0.2]], tope: [['evo', 74.77, 0.12]], adelante: [['evo', 77.47, 0.24], ['mp9', 47.35, 0.34]],
    disparo_9mm: [[['m45a', 2.24, 0.15, 1], ['ppqb', 6.43, 0.5, 0.7]]], disparo_40sw: [[['c45b', 0.93, 0.7, 1]]],
  },
  scorpion: {
    ...SECO,
    boton: [['g19', 26.94, 0.1]], atras: [['evo', 77.14, 0.2]], tope: [['evo', 74.77, 0.12]], adelante: [['evo', 77.47, 0.24]],
    disparo_9mm: [[['evo', 9.28, 1.1, 0.8], ['m45a', 2.24, 0.15, 0.6]]], disparo_22lr: [[['r22', 0.47, 0.8, 1]]],
  },
  fiveseven: {
    vacio: [['p38dry', 0, 0.05]],
    boton: [['g19', 26.94, 0.1]], atras: [['g19', 17.22, 0.12], ['g19', 2.24, 0.13]], tope: [['g19', 22.81, 0.14]], adelante: [['g19', 24.83, 0.3], ['g19', 15.67, 0.3]],
    disparo_57: [[['fn57', 0, 0.28, 1], ['ppqa', 1.07, 0.6, 0.4]]],
  },
  // De una 1911 real, de su misma familia y con armazón de metal; lo que está aquí sustituye al sonido común
  pitviper: {
    boton: [['s1911', 40.2, 0.1], ['s1911', 41.59, 0.1]], sacar: [['s1911', 268.09, 0.3], ['s1911', 276.7, 0.28], ['s1911', 255.92, 0.3]], meter: [['s1911', 268.95, 0.28], ['s1911', 277.71, 0.3], ['m1911', 9.42, 0.3]],
    atras: [['s1911', 164.43, 0.1], ['s1911', 167.76, 0.1], ['s1911', 175.2, 0.1]], riel: [['s1911', 164.53, 0.1], ['s1911', 164.6, 0.1], ['s1911', 164.7, 0.09], ['s1911', 133.74, 0.06], ['s1911', 129.24, 0.05]],
    tope: [['s1911', 387.58, 0.2], ['s1911', 380.49, 0.18]], adelante: [['s1911', 434.76, 0.26], ['s1911', 384.16, 0.24], ['s1911', 440.45, 0.24], ['s1911', 451.03, 0.24]],
    martillo: [['s1911', 350.51, 0.12], ['s1911', 66.9, 0.12]], vacio: [['s1911', 343.03, 0.2], ['s1911', 353.92, 0.2], ['s1911', 359.81, 0.2], ['s1911', 372.08, 0.2]],
    rearme: [['s1911', 350.41, 0.05]], selector: [['s1911', 24.74, 0.16], ['s1911', 19.22, 0.16]], reten: [['s1911', 391.44, 0.07]], traba: [['s1911', 254.75, 0.14]],
    disparo_9mm: [[['ppqb', 6.43, 0.9, 1], ['c45a', 1.53, 0.085, 0.5], ['s1911', 434.78, 0.22, 0.16, 0.03]]],
  },
  // Semi: el tiro entero, con su eco. Automático: el mismo estampido, seco, porque a 20 por segundo el siguiente tapa la cola
  glock18: { ...G17, disparo_9mm: [[['g17b', 7.2, 0.8, 0.8], ['g17a', 3.7, 0.4, 0.75]]], disparo_9mm_auto: [[['g17a', 3.7, 0.24, 0.9], ['g17b', 7.2, 0.12, 0.7], ['g17t', 23.06, 0.12, 0.16, 0.03]]] },
  glock19g6: { ...G17, disparo_9mm: [[['g17b', 19.15, 0.8, 0.6], ['g17a', 3.7, 0.4, 0.75], ['ppqa', 1.07, 0.5, 0.35]]] }, // cañón más corto: algo más seco
  glock17g6: { ...G17, disparo_9mm: [[['g17b', 19.15, 0.8, 0.7], ['g17a', 3.7, 0.4, 0.9]]] },
  glock17g5: { ...G17, disparo_9mm: [[['g17b', 7.2, 0.8, 0.7], ['g17a', 3.7, 0.4, 0.9]]], disparo_9mm_auto: [[['g17a', 3.7, 0.24, 0.9], ['g17b', 7.2, 0.12, 0.7], ['g17t', 23.06, 0.12, 0.16, 0.03]]] },
  // Tampoco la hay de un 10 mm: el .45 y la Glock 17 reales, con más pegada
  tti34: { ...G17 },
  glock20: { ...G17, disparo_10mm: [[['c45b', 0.93, 0.85, 1], ['g17b', 19.15, 0.6, 0.65]]] },
  // Sin grabación libre de un disparo de .40: el golpe de una Glock 17 real con el cuerpo, más grave, de un .45
  glock22: { ...G17, disparo_40sw: [[['c45b', 0.93, 0.75, 1], ['g17b', 7.2, 0.5, 0.5]]], disparo_40sw_auto: [[['c45b', 0.93, 0.2, 1], ['g17a', 3.7, 0.2, 0.6], ['g17t', 23.06, 0.12, 0.16, 0.03]]] },
  m82: {
    ...SECO,
    boton: [['g19', 26.94, 0.1]], atras: [['barm', 0.06, 0.12]], tope: [['barm', 0.18, 0.14]], adelante: [['barm', 0.45, 0.34]], cargar: [['bmgm', 0, 0.3]],
    disparo_50bmg: [[['c50', 0, 0.5, 1]]], disparo_416: [[['c50', 0, 0.5, 1], ['m45a', 2.24, 0.15, 0.3]]],
  },
};
// La Kimber es de la misma familia que la Pit Viper: mismo manejo de 1911 y un disparo propio
const { disparo_9mm: _, ...M1911 } = ARMAS.pitviper;
ARMAS.kimber = { ...M1911, disparo_9mm: [[['ppqa', 1.07, 0.75, 1], ['c45a', 1.53, 0.085, 0.4], ['s1911', 384.18, 0.2, 0.18, 0.03]]] };
// La Luger no tiene grabaciones libres: manejo de 1911, sin martillo ni retén, y su propia mezcla de 9 mm
const { martillo: _m, ...MANEJO } = M1911;
ARMAS.luger = { ...MANEJO, vacio: [['g17t', 19.76, 0.09]], disparo_9mm: [[['g17b', 19.15, 0.8, 0.8], ['ppqb', 6.43, 0.5, 0.6], ['s1911', 384.18, 0.2, 0.22, 0.03]]] };
// M4A1: disparo de una AR-15 real; el manejo, de las otras armas largas y pistolas de armazón metálico
ARMAS.m4a1 = { vacio: [['bandry', 0.01, 0.09], ['arh', 37, 0.1], ['arh', 57, 0.1]], boton: [['s1911', 40.2, 0.1], ['g19', 26.94, 0.1]], atras: [['evo', 77.14, 0.2]], tope: [['evo', 74.77, 0.12]], adelante: [['barm', 0.45, 0.3], ['evo', 77.47, 0.24]], selector: [['s1911', 24.74, 0.16], ['s1911', 19.22, 0.16]], disparo_556: [[['ar15b', 5.65, 0.9, 1], ['ar15a', 3.91, 0.5, 0.5]]], disparo_556_auto: [[['ar15b', 5.65, 0.26, 1], ['ar15a', 3.91, 0.12, 0.5]]] };
// FN SCAR, un disparo por calibre: 7,62 de una SCAR-H real; .300 Blackout, de un rifle Savage real; 5,56, de una AR-15 real; 6,5 Creedmoor, sin grabación libre, de un .30-06 real
{ const { disparo_556, disparo_556_auto, ...MANEJO_L } = ARMAS.m4a1; ARMAS.scar = { ...MANEJO_L, vacio: [['bandry', 0.01, 0.09], ['arh', 64.68, 0.1]], disparo_762: [[['sch2', 0.02, 0.85, 1], ['tika', 0.57, 0.6, 0.6]]], disparo_762_auto: [[['sch2', 0.02, 0.24, 1], ['tika', 0.57, 0.16, 0.6]]], disparo_65cm: [[['tika', 5.65, 1.1, 1]]], disparo_556: [[['ar15a', 3.91, 0.5, 1], ['ar15b', 5.65, 0.6, 0.6]]], disparo_556_auto: [[['ar15a', 3.91, 0.24, 1], ['ar15b', 5.65, 0.14, 0.6]]], disparo_300blk: [[['blka', 4.95, 0.5, 1], ['blkb', 0.85, 0.5, 0.55]]], disparo_300blk_auto: [[['blka', 4.95, 0.2, 1], ['blkb', 0.85, 0.2, 0.5]]] }; }
// La Staccato HD es una 2011: manejo de 1911 y su propia mezcla de 9 mm
ARMAS.staccato = { ...M1911, disparo_9mm: [[['ppqa', 1.07, 0.75, 0.85], ['g17b', 19.15, 0.6, 0.35], ['c45a', 1.53, 0.085, 0.45], ['s1911', 384.18, 0.2, 0.22, 0.03]]] };
// Beretta 93R: disparo, martillo y recarga de Beretta de 9 mm reales; el resto del manejo, de 1911
// P211-GTO: pistola de acero con compensador; estampido seco de tres pistolas reales y manejo de una 1911
ARMAS.fnx45 = { ...M1911, disparo_45acp: [[['fnxa', 11.79, 0.85, 1], ['usp', 0.04, 0.5, 0.4]]], disparo_45acp_sil: [[['fnxs', 0.03, 0.19, 1]]] };
ARMAS.tx22 = { ...G17, disparo_22lr: [[['r22', 0.47, 0.8, 1]]], disparo_22lr_auto: [[['r22', 0.47, 0.3, 1]]] };
// Canik METE MC9: sin grabación libre de la propia pistola; manejo de pistolas de polímero reales y mezcla de tres disparos de 9 mm
ARMAS.mc9 = { ...G17, disparo_9mm: [[['ppqb', 6.43, 0.75, 0.9], ['g17b', 19.15, 0.55, 0.45], ['c45a', 1.53, 0.085, 0.35]]] };
ARMAS.p211 = { ...M1911, disparo_9mm: [[['ppqa', 1.07, 0.75, 0.7], ['g17b', 19.15, 0.6, 0.5], ['c45a', 1.53, 0.085, 0.55], ['s1911', 384.18, 0.2, 0.2, 0.03]]] };
ARMAS.beretta93r = { ...M1911, vacio: [['m9dry', 0, 0.18]], meter: [['berr', 4.58, 0.26], ['berr', 5.31, 0.13]], adelante: [['berr', 6.41, 0.42]], martillo: [['berh', 0.07, 0.11]], disparo_9mm: [[['berd', 0.2, 0.85, 1], ['ppqa', 1.07, 0.5, 0.35]]], disparo_9mm_auto: [[['berd', 0.2, 0.2, 1], ['ppqa', 1.07, 0.12, 0.4]]] };
// Colt 1911: manejo y disparo de 1911 reales del .45
ARMAS.colt1911 = { ...M1911, disparo_45acp: [[['c45a', 1.53, 0.95, 1], ['c45b', 0.93, 0.5, 0.45]]] };
// Desert Eagle, un disparo por calibre: .50 AE de dos Desert Eagle reales, .44 y .357 de revólveres reales; el .429, sin grabación libre, mezcla el .50 y el .44
ARMAS.deagle = { ...M1911, disparo_50ae: [[['de50b', 0, 0.9, 1], ['de50a', 0.07, 0.6, 0.35]]], disparo_44mag: [[['m44', 0.58, 1.1, 1]]], disparo_357mag: [[['m357', 0.04, 0.42, 1], ['m44', 0.58, 0.9, 0.18]]], disparo_429de: [[['de50b', 0, 0.8, 0.75], ['m44', 0.58, 1, 0.7]]] };
// MP40: sin grabaciones libres verificadas; disparo de otro subfusil de 9 mm a cerrojo abierto (Carl Gustav M45) y manejo de armas parecidas
// PPSh-41: disparos de una PPSh real; el cerrojo, de los mismos subfusiles que la MP40
ARMAS.ppsh41 = { boton: [['g19', 26.94, 0.1]], atras: [['evo', 77.14, 0.2]], tope: [['evo', 74.77, 0.12]], adelante: [['evo', 77.47, 0.24]], reten: [['s1911', 391.44, 0.07]], disparo_762x25: [[['pp1', 0.965, 0.9, 1]]], disparo_762x25_auto: [[['pp1', 0.965, 0.3, 1]]] };
ARMAS.mp40 = { boton: [['g19', 26.94, 0.1]], atras: [['evo', 77.14, 0.2]], tope: [['evo', 74.77, 0.12]], adelante: [['evo', 77.47, 0.24]], reten: [['s1911', 391.44, 0.07]], disparo_9mm: [[['m45a', 2.24, 0.75, 1]]], disparo_9mm_auto: [[['m45a', 2.24, 0.3, 1]]] };
// Walther PPK, un disparo por calibre: .380, .22 y 7,65 de pistolas reales de esos calibres; el 6,35, sin grabación libre, se saca del 7,65
{ const { reten: _r, ...M } = M1911; ARMAS.ppk = { ...M, vacio: [['p38dry', 0, 0.16]], disparo_380: [[['berb', 4.41, 0.33, 1]]], disparo_32acp: [[['mau', 0.66, 0.6, 1]]], disparo_22lr: [[['r22', 0.48, 0.7, 1]]], disparo_25acp: [[['mau', 0.66, 0.22, 1], ['r22', 0.48, 0.4, 0.5]]] }; }
// AK-47 y Draco: disparos de un AK-47 y un SKS reales de 7,62×39; el manejo, de otras armas largas
{ const { disparo_556, disparo_556_auto, boton, ...MANEJO_L } = ARMAS.m4a1, B = { ...MANEJO_L, boton: [['s1911', 40.2, 0.1]], vacio: [['arh', 57, 0.1], ['bandry', 0.01, 0.09]] }; ARMAS.ak47 = { ...B, disparo_762x39: [[['c_28p', 3.26, 0.95, 1], ['c_31p', 4.4, 0.7, 0.3]]], disparo_762x39_auto: [[['c_28p', 3.26, 0.24, 1], ['c_31p', 4.4, 0.16, 0.3]]] }; ARMAS.draco = { ...B, disparo_762x39: [[['c_28p', 9.16, 0.8, 1], ['u_14p', 3.58, 0.6, 0.6]]], disparo_762x39_auto: [[['c_28p', 9.16, 0.24, 1], ['u_14p', 3.58, 0.18, 0.55]]] }; }
// CZ Shadow 2 Carry: sin grabación libre de la propia pistola; manejo de una pistola metálica real, martillo de una Beretta, percutor en seco de una P38 y una 1911, y mezcla de tres disparos de 9 mm
ARMAS.shadow2 = { ...M1911, martillo: [['berh', 0.07, 0.11]], vacio: [['p38dry', 0, 0.1], ['s1911', 343.03, 0.12], ['s1911', 359.81, 0.12]], disparo_9mm: [[['berd', 0.2, 0.85, 0.7], ['g17b', 19.15, 0.6, 0.55], ['c45a', 1.53, 0.085, 0.4]]] };
/** Un trozo que empieza 2 ms antes del primer golpe, sin graves de manipulación y con final suave. */
function trozo([n, t, dur], disparo) {
  const x = graba(n), a = Math.max(0, Math.round(t * SR)), len = Math.round((dur + 0.03) * SR), s = new Float32Array(len), k = Math.exp((-2 * Math.PI * (disparo ? 35 : 110)) / SR); let y = 0, u = x[a] ?? 0, p = 0;
  for (let i = 0; i < len; i++) { const v = x[a + i] ?? 0; y = k * (y + v - u); u = v; s[i] = y; p = Math.max(p, Math.abs(y)); }
  let i0 = 0; while (i0 < SR * 0.05 && i0 < len - 1 && Math.abs(s[i0]) < p * (disparo ? 0.12 : 0.1)) i0++; i0 = Math.max(0, i0 - Math.round(SR * 0.002));
  const m = Math.min(len - i0, Math.round(dur * SR)), o = new Float32Array(m), sube = SR * 0.0015, baja = m * (disparo ? 0.6 : 0.45); for (let i = 0; i < m; i++) o[i] = (s[i0 + i] / p) * Math.min(1, i / sube) * Math.min(1, (m - i) / baja) ** 1.6; return o;
}
function mezcla(r) { if (typeof r[0] === 'string') return trozo(r); const l = r.map((q) => [trozo(q, true), q[3], Math.round((q[4] ?? 0) * SR)]), o = new Float32Array(Math.max(...l.map(([a, , n]) => a.length + n))); for (const [a, g, n] of l) for (let i = 0; i < a.length; i++) o[i + n] += a[i] * g; let p = 0; for (let i = 0; i < o.length; i++) p = Math.max(p, Math.abs((o[i] = Math.tanh(o[i] * 1.25)))); return o.map((v) => v / p); }
function wav(o) { const b = Buffer.alloc(44 + o.length * 2); b.write('RIFF', 0); b.writeUInt32LE(36 + o.length * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(o.length * 2, 40); for (let i = 0; i < o.length; i++) b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, o[i] * 0.94)) * 32767), 44 + i * 2); return b; }
const SOLO = process.argv[3]; // con un id, solo se rehacen los sonidos de esa arma
const lista = {}; for (const [id, grupo, dir] of [['comun', COMUN, 'public/recursos/sonidos'], ...Object.entries(ARMAS).map(([k, g]) => [k, g, `${k}/recursos/sonidos`])]) {
  lista[id] = Object.fromEntries(Object.entries(grupo).map(([k, l]) => [k, l.length])); if (SOLO && id !== SOLO) continue;
  rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true }); let tot = 0; for (const [k, l] of Object.entries(grupo)) { l.forEach((r, i) => { const b = wav(mezcla(r)); tot += b.length; writeFileSync(`${dir}/${k}_${i + 1}.wav`, b); }); } console.log(id, Object.values(lista[id]).reduce((a, b) => a + b), 'sonidos', (tot / 1024).toFixed(0), 'KB');
}
writeFileSync('src/data/sonidos.js', `// Generado por tools/sonidos.mjs: cuántas grabaciones hay de cada sonido.\nexport const SONIDOS = ${JSON.stringify(lista, null, 2)};\n`);
