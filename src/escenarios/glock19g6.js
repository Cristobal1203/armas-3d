// Glock 19 Gen6: azotea de Viena al anochecer, con pérgola de acero, suelo de madera, jardineras y la ciudad encendida alrededor.
import * as THREE from 'three';
import { SUELO as S, relieve, cielo, polvo, esfera } from './obra.js';
import MARCA from './logos/glock.js';
export default function (o) {
  const T = 0x3fa6ad, SOL = [0.55, 0.12, 0.8]; o.ambiente = [0x6a7a9c, 0x3b3a44, 0.95]; o.sol(SOL, { color: 0xffa070, i: 1.1 });
  o.mat('tarima', { color: 0x7c6047, tex: 'tablas', escala: 260, rough: 0.75 }); o.mat('losa', { color: 0x76797e, tex: 'hormigon', escala: 420 }); o.mat('acero', { color: 0x2b2e33, metal: 0.5, rough: 0.55, tex: 'metal', escala: 200 }); o.mat('vidrio', { color: 0xa9c4d0, opaco: 0.14, rough: 0.03, env: 1.5 }); o.mat('luz', { color: 0xffe1b8, luz: 2.6 }); o.mat('turquesa', { color: T, luz: 2.2 }); o.mat('blanco', { color: 0xe6e8ea, rough: 0.6 }); o.mat('negro', { color: 0x1d1f22, rough: 0.7 }); o.mat('mata', { color: 0x43583f, tex: 'tierra', escala: 70, rough: 0.95, env: 0.15 }); o.mat('fachada', { color: 0x8c8276, tex: 'hormigon', escala: 700 }); o.mat('fachadaB', { color: 0x6d7079, tex: 'hormigon', escala: 700 }); o.mat('teja', { color: 0x6b4236, tex: 'tablas', escala: 320 }); o.mat('cobre', { color: 0x5f9488, rough: 0.7, tex: 'metal', escala: 400 }); o.mat('ventana', { color: 0xffc67a, luz: 1.5 }); o.mat('oscura', { color: 0x20262e, rough: 0.2, env: 1.2 }); o.mat('calle', { color: 0x3a3c42, tex: 'hormigon', escala: 800 });
  const azar = (n) => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); }, B = S - 1500;
  o.terreno('calle', -9000, 9000, -8000, 11000, 10, 10, () => B);
  // La ciudad: manzanas con cornisa, tejado y ventanas, unas encendidas y otras no
  let n = 0; for (let i = -7; i <= 7; i++) for (let j = -5; j <= 8; j++) {
    const x = i * 1050 + (azar(i * 9 + j) - 0.5) * 160, z = j * 1050 + 300 + (azar(i + j * 13) - 0.5) * 160; if (Math.abs(x) < 900 && Math.abs(z) < 1200) continue; const k = i * 17 + j * 31, w = 700 + azar(k) * 170, d = 700 + azar(k + 5) * 170, a = 900 + azar(k + 9) * 520 + (Math.abs(i) > 5 ? 160 : 0), m = k % 2 ? 'fachada' : 'fachadaB';
    o.caja(m, [x, B + a / 2, z], [w, a, d], { paso: 400 }); o.caja('blanco', [x, B + a + 8, z], [w + 34, 18, d + 34], { paso: 500 });
    const g = new THREE.ConeGeometry(Math.hypot(w, d) * 0.5, 190 + azar(k + 3) * 130, 4, 1); g.rotateY(Math.PI / 4); o.pon(k % 5 === 0 ? 'cobre' : 'teja', g, [x, B + a + 105, z]);
    const lejos = Math.hypot(x, z) > 5200, cx = x > 0 ? -1 : 1, cz = z > 0 ? -1 : 1; for (let f = lejos ? 2 : 0; f < 6; f++) for (let c = -3; c <= 3; c += lejos ? 2 : 1) { const y = B + a - 90 - f * 125; if (y < B + 260) break; const e = azar(++n * 1.7) > 0.52 ? 'ventana' : 'oscura', e2 = azar(n * 2.9) > 0.55 ? 'ventana' : 'oscura'; o.caja(e, [x + c * w * 0.128, y, z + cz * (d / 2 + 2)], [42, 72, 4], { paso: 400 }); o.caja(e2, [x + cx * (w / 2 + 2), y, z + c * d * 0.128], [4, 72, 42], { paso: 400 }); }
  }
  // Una torre de piedra con aguja y una cúpula de cobre, para dar perfil al fondo
  { const x = -1500, z = 5200; for (const [r, h, y] of [[210, 1500, 0], [165, 620, 1500], [120, 380, 2120]]) o.tubo('fachada', [x, B + y + h / 2, z], [r, h, r * 0.9], { lados: 8 }); const g = new THREE.ConeGeometry(120, 1250, 8, 6); o.pon('fachadaB', g, [x, B + 3120, z]); for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, c = new THREE.ConeGeometry(26, 330, 5, 1); o.pon('fachada', c, [x + Math.cos(a) * 175, B + 1660, z + Math.sin(a) * 175]); } o.tira('luz', [x, B + 2300, z], [30, 60, 30], { i: 1, radio: 300 }); }
  { const x = 2100, z = 4700; o.tubo('blanco', [x, B + 800, z], [430, 1600, 430], { lados: 28 }); const g = esfera(420, 28, 12); g.scale(1, 1.15, 1); o.pon('cobre', g, [x, B + 1600, z]); o.tubo('blanco', [x, B + 2140, z], [70, 190, 60], { lados: 12 }); for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; o.caja('ventana', [x + Math.cos(a) * 432, B + 1320, z + Math.sin(a) * 432], [40, 170, 40], { r: [0, -a, 0], paso: 400 }); } }
  // Nuestro edificio y su azotea
  o.caja('losa', [0, S - 710, 60], [1160, 1380, 1000], { paso: 300 }); o.caja('losa', [0, S - 14, 60], [1220, 24, 1060]); o.caja('tarima', [0, S - 1, 20], [980, 6, 700]); for (const s of [-1, 1]) o.tira('turquesa', [s * 493, S + 1, 20], [3, 3, 700], { color: T, i: 0.7, radio: 60 });
  for (const s of [-1, 1]) { for (let i = 0; i < 7; i++) { o.caja('vidrio', [s * 590, S + 58, -390 + i * 145], [3, 104, 134], { paso: 400 }); o.caja('acero', [s * 590, S + 58, -462 + i * 145], [7, 116, 7]); } o.caja('acero', [s * 590, S + 114, 45], [11, 6, 1030]); } for (let i = 0; i < 8; i++) { o.caja('vidrio', [-507 + i * 145, S + 58, 572], [134, 104, 3], { paso: 400 }); o.caja('acero', [-580 + i * 145, S + 58, 572], [7, 116, 7]); } o.caja('acero', [0, S + 114, 572], [1180, 6, 11]);
  // Pérgola con lamas y líneas de luz
  for (const x of [-440, 0, 440]) for (const z of [-300, 300]) if (x || z < 0) { o.caja('acero', [x, 60, z], [18, 320, 18]); o.caja('losa', [x, S + 8, z], [42, 18, 42]); } for (const z of [-300, 300]) o.caja('acero', [0, 226, z], [940, 26, 16]); for (const x of [-440, 0, 440]) o.caja('acero', [x, 226, 0], [16, 26, 620]); for (let i = 0; i < 23; i++) o.caja('tarima', [-418 + i * 38, 246, 0], [6, 20, 640], { r: [0, 0, 0.35], paso: 90 });
  for (const x of [-220, 220]) for (const z of [-170, 130]) { o.caja('acero', [x, 214, z], [160, 7, 12]); o.tira('luz', [x, 209, z], [152, 2, 6], { color: 0xffe1b8, i: 1.45, radio: 125 }); }
  // Pared del fondo, jardineras y bancos
  o.caja('losa', [0, S + 130, -372], [980, 260, 30]); for (let i = 0; i < 40; i++) o.caja('tarima', [-468 + i * 24, S + 130, -354], [12, 236, 8], { paso: 90 }); o.tira('turquesa', [0, S + 256, -346], [940, 3, 4], { color: T, i: 0.9, radio: 90 });
  for (const s of [-1, 1]) for (const z of [-180, 60, 290]) { o.caja('acero', [s * 535, S + 26, z], [62, 52, 190]); for (let i = 0; i < 9; i++) o.pon('mata', esfera(22 + azar(i + z) * 13, 7, 5).toNonIndexed(), [s * 535 + (azar(i * 3 + z) - 0.5) * 34, S + 62 + azar(i * 7) * 20, z - 82 + i * 20], [i, i * 2, 0]); }
  for (const s of [-1, 1]) { o.caja('tarima', [s * 330, S + 44, -270], [190, 8, 54]); for (const d of [-70, 70]) o.caja('acero', [s * 330 + d, S + 20, -270], [8, 40, 46]); }
  // Dianas al otro lado de la calle de tiro y peana
  for (const [x, z, k] of [[-240, 440, 0.75], [0, 505, 0.85], [240, 440, 0.75]]) { for (const s of [-1, 1]) o.caja('acero', [x + s * 34, S + 60 * k, z + 8], [5, 124 * k, 5]); o.caja('acero', [x, S + 124 * k, z + 8], [78, 5, 6]); o.diana('blanco', 'negro', x, S + 92 * k, z, 1.35 * k); }
  for (const s of [-1, 1]) o.caja('acero', [s * 28, -54, 0], [6, 92, 30], { bajo: true }); o.caja('losa', [0, -82, 0], [60, 6, 24], { bajo: true });
  o.letrero({ svg: MARCA, panel: 'acero', marco: 'losa', logo: 'blanco', p: [0, 78, -344], ancho: 92, mira: 1 });
  cielo(o, { sol: SOL, alto: 0x1f2c55, bajo: 0xd98a68, brillo: 0xff9a66, nubes: 0.6, fuerza: 0.6, radio: 12500 }); polvo(o, { color: 0xffd6a8, fuerza: 0.2 });
  return { fondo: 0x6f6478, niebla: [3200, 14500], lejos: 17000, limites: [-350, 350, -88, 192, -300, 300] };
}
