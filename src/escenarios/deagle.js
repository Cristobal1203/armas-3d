// Desert Eagle: puesto de tiro en un cañón del desierto al atardecer, con mesas de arenisca, un arco de roca, saguaros y sombrajo de madera.
import * as THREE from 'three';
import { SUELO as S, relieve, cielo, polvo, esfera } from './obra.js';
export default function (o) {
  const SOL = [0.72, 0.3, 0.36]; o.ambiente = [0x9a8fa8, 0x8a5434, 0.8]; o.sol(SOL, { color: 0xffc48a, i: 2.3 });
  o.mat('arena', { color: 0xb8794c, tex: 'tierra', escala: 460, env: 0.2 }); o.mat('roca', { color: 0xa8563a, tex: 'piedra', escala: 1500, env: 0.15, relieve: 0.7 }); o.mat('estrato', { color: 0x8a3f2c, tex: 'tierra', escala: 900, env: 0.15 }); o.mat('losa', { color: 0xb59a7c, tex: 'hormigon', escala: 340 }); o.mat('madera', { color: 0x7a5a3e, tex: 'tablas', escala: 190 }); o.mat('acero', { color: 0x4b4541, metal: 0.6, rough: 0.8, tex: 'metal', escala: 180 }); o.mat('cactus', { color: 0x56703f, rough: 0.8 }); o.mat('blanco', { color: 0xe9e0cf, rough: 0.6 }); o.mat('rojo', { color: 0xa53a22, rough: 0.6 }); o.mat('lona', { color: 0xcbb38c, rough: 0.9, doble: true });
  const suave = THREE.MathUtils.smoothstep, h = (x, z) => S - 6 + relieve(x / 420 + 2, z / 420, 4) * 34 * Math.min(1, Math.hypot(x, z - 60) / 900);
  o.terreno('arena', -5200, 5200, -4200, 8200, 84, 90, h);
  // Paredes del cañón: escalones de arenisca que se abren hacia el fondo
  const pared = (s) => (x, z) => { const d = s * x - 900 - relieve(z / 900 + s * 3, 2, 4) * 900 - Math.max(0, z) * 0.12, t = Math.max(0, d) / 260, e = Math.floor(t), f = suave(t - e, 0, 0.34); return h(x, z) - 30 + Math.min(4, e + f) * 330 * (0.75 + 0.5 * relieve(z / 1400, s * 7, 3)); };
  o.terreno('roca', 760, 4600, -3200, 7600, 70, 96, pared(1)); o.terreno('roca', -4600, -760, -3200, 7600, 70, 96, pared(-1));
  // Mesas y agujas al fondo
  const mesa = (x, z, r, a, k = 9) => { let y = h(x, z) - 40; for (const [q, w, m] of [[1.55, 0.22, 'arena'], [1.1, 0.2, 'estrato'], [0.96, 0.34, 'roca'], [0.86, 0.06, 'estrato'], [0.83, 0.2, 'roca']]) { const g = new THREE.CylinderGeometry(r * q * 0.94, r * q * (m === 'arena' ? 1.5 : 1.02), a * w, k * 3, 3), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const t = Math.atan2(p.getZ(i), p.getX(i)), b = 0.86 + 0.28 * relieve(Math.cos(t) * 2 + x, Math.sin(t) * 2 + z, 3); p.setX(i, p.getX(i) * b); p.setZ(i, p.getZ(i) * b); } g.computeVertexNormals(); y += (a * w) / 2; o.pon(m, g, [x, y, z]); y += (a * w) / 2; } };
  mesa(-900, 6400, 620, 1500); mesa(1100, 7400, 460, 1900); mesa(180, 9200, 900, 1300); mesa(-260, 5200, 90, 1050, 5); mesa(620, 5600, 70, 820, 5); mesa(-1500, -5200, 800, 1500); mesa(900, -5600, 520, 1800);
  // Arco de roca sobre la calle de tiro
  { const z = 2700, n = 26, g = new THREE.TorusGeometry(620, 120, 12, 48, Math.PI), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), w = p.getZ(i), b = 0.8 + 0.42 * relieve(x / 170 + 4, y / 170 + w / 200, 4), t = Math.atan2(y, x), cx = Math.cos(t) * 620, cy = Math.sin(t) * 620, ancho = 1 + 0.7 * (1 - Math.sin(t)); p.setXYZ(i, cx + (x - cx) * b * ancho, (cy + (y - cy) * b) * 1.05, w * b * 1.7 * ancho); } g.computeVertexNormals(); o.pon('roca', g, [40, h(0, z) - 60, z]); for (let i = 0; i < n; i++) { const a = i * 2.4, r = 380 + (i % 5) * 110; o.pon('estrato', esfera(26 + (i % 4) * 15, 7, 5).toNonIndexed(), [40 + Math.cos(a) * r, h(0, z) + 4, z + Math.sin(a) * 240], [a, a * 2, 0]); } }
  // Saguaros
  const saguaro = (x, z, k) => { const y = h(x, z), b = (px, py, l, r) => { o.tubo('cactus', [px, py + l / 2, z], [r, l, r * 0.94], { lados: 12 }); o.pon('cactus', esfera(r * 0.94, 12, 6), [px, py + l, z]); }; b(x, y - 6, 250 * k, 17 * k); for (const [s, a, l] of [[1, 95, 95], [-1, 130, 70]]) { const ex = x + s * 52 * k; o.tubo('cactus', [x + s * 28 * k, y + a * k, z], [11 * k, 52 * k], { r: [0, 0, Math.PI / 2], lados: 10 }); o.pon('cactus', esfera(11.5 * k, 10, 8), [ex, y + a * k, z]); b(ex, y + a * k, l * k, 11 * k); } };
  for (const [x, z, k] of [[-560, 420, 1.25], [610, 640, 1.05], [-430, 1180, 0.95], [700, 1500, 1.2], [-760, 2000, 1.1], [420, -620, 1.15], [-620, -760, 1.3], [250, 2050, 0.8]]) saguaro(x, z, k);
  for (let i = 0; i < 40; i++) { const x = (i % 2 ? 1 : -1) * (300 + ((i * 197) % 700)), z = -900 + ((i * 331) % 3600), k = 10 + ((i * 7) % 22); o.pon(i % 3 ? 'roca' : 'estrato', esfera(k, 7, 5).toNonIndexed(), [x, h(x, z) + k * 0.2, z], [i, i * 2, 0]); }
  // Puesto: losa, murete, sombrajo de troncos y lona
  o.caja('losa', [0, S - 8, 20], [760, 16, 600]); o.caja('losa', [0, S + 20, 312], [760, 40, 26]); o.caja('madera', [0, S + 42, 312], [770, 5, 34]);
  for (const x of [-350, 350]) for (const z of [-240, 40, 290]) { o.tubo('madera', [x, 60, z], [9, 320, 7.5], { lados: 12 }); o.caja('losa', [x, S + 8, z], [34, 16, 34]); }
  for (const z of [-240, 40, 290]) o.tubo('madera', [0, 224, z], [8, 780, 8], { r: [0, 0, Math.PI / 2], lados: 12 }); for (let i = 0; i < 15; i++) o.tubo('madera', [-350 + i * 50, 238, 25], [4.5, 620, 4.5], { r: [Math.PI / 2, 0, 0], lados: 8 });
  for (let i = 0; i < 5; i++) o.terreno('lona', -340 + i * 140, -230 + i * 140, -260, 300, 6, 18, (x, z) => 246 + Math.sin((z + 260) / 62) * 7 + Math.cos(((x + 285 - i * 140) / 55) * 1.4) * 4);
  for (const s of [-1, 1]) { o.caja('madera', [s * 262, -36, 190], [92, 6, 64], { paso: 30 }); for (const d of [-36, 36]) o.caja('madera', [s * 262 + d, -68, 190], [8, 62, 52]); }
  for (const [x, y, w] of [[-275, -21, 34], [-240, -22, 24], [255, -20, 40]]) o.caja('acero', [x, y, 188], [w, 22, 26]);
  // Blancos de acero en la calle
  for (const [x, z, k] of [[-90, 620, 0.8], [110, 900, 0.95], [-170, 1300, 1.2], [140, 1750, 1.4]]) { const y = h(x, z); for (const s of [-1, 1]) o.caja('acero', [x + s * 40 * k, y + 55 * k, z], [5, 118 * k, 5]); o.caja('acero', [x, y + 114 * k, z], [92 * k, 6, 6]); o.diana('blanco', 'rojo', x, y + 66 * k, z, 1.25 * k); for (const s of [-1, 1]) o.tubo('acero', [x + s * 14 * k, y + 102 * k, z], [0.9, 24 * k]); }
  for (const s of [-1, 1]) o.caja('madera', [s * 30, -54, 0], [8, 92, 32], { bajo: true }); o.caja('madera', [0, -80, 0], [62, 6, 26], { bajo: true });
  cielo(o, { sol: SOL, alto: 0x35588f, bajo: 0xe3b48a, brillo: 0xffd09a, nubes: 0.5, fuerza: 0.85, radio: 12500 }); polvo(o, { color: 0xffcf9a, fuerza: 0.3 });
  return { fondo: 0xc79a78, niebla: [2600, 13500], lejos: 17000, limites: [-320, 320, -88, 195, -300, 285] };
}
