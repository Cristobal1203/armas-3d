// Colt 1911: fábrica de armas de Nueva Inglaterra a principios del siglo XX, con ladrillo, ventanales, cubierta en dientes de sierra y ejes de transmisión.
import * as THREE from 'three';
import { SUELO as S, polvo } from './obra.js';
import MARCA from './logos/colt.js';
export default function (o) {
  o.ambiente = [0x7d8288, 0x3c3128, 1]; const D = 0xe4edf5, C = 0xffc98a;
  o.mat('suelo', { color: 0x73553b, tex: 'tablas', escala: 210, rough: 0.75, env: 0.6 }); o.mat('ladrillo', { color: 0x6b3d30, tex: 'ladrillo', escala: 160 }); o.mat('zocalo', { color: 0x3d4a44, tex: 'tablas', escala: 240, rough: 0.7 }); o.mat('dintel', { color: 0x9a9184, tex: 'hormigon', escala: 260 }); o.mat('hierro', { color: 0x2b3130, metal: 0.45, rough: 0.6 }); o.mat('acero', { color: 0x868b8f, metal: 0.8, rough: 0.35, env: 1.3 }); o.mat('roble', { color: 0x80603c, tex: 'tablas', escala: 230, rough: 0.6 }); o.mat('cuero', { color: 0x6a4226, rough: 0.8, doble: true }); o.mat('techo', { color: 0x8a7a63, tex: 'tablas', escala: 300 }); o.mat('cristal', { color: 0xcfdce6, luz: 1.25 }); o.mat('luz', { color: C, luz: 3.2 }); o.mat('esmalte', { color: 0x274a3c, rough: 0.35, env: 1 }); o.mat('blanco', { color: 0xe2dac4 }); o.mat('tinta', { color: 0x22201e }); o.mat('azul', { color: 0x1d3a63, rough: 0.5 });
  o.caja('suelo', [0, S - 6, 480], [1000, 12, 1720], { paso: 40 });
  // Costados: pilastras de ladrillo y ventanales de cuarterones
  for (const s of [-1, 1]) {
    o.caja('ladrillo', [s * 492, S + 42, 480], [24, 84, 1720]); o.caja('zocalo', [s * 478, S + 38, 480], [5, 76, 1720]); o.caja('dintel', [s * 484, S + 87, 480], [34, 8, 1720], { paso: 80 }); o.caja('ladrillo', [s * 492, 240, 480], [24, 90, 1720]);
    for (let i = 0; i < 7; i++) { const z = -250 + i * 240; o.caja('ladrillo', [s * 482, 60, z], [44, 320, 52], { paso: 30 }); if (i === 6) break; const c = z + 120; o.caja('cristal', [s * 497, 91, c], [2, 208, 188], { paso: 400 }); o.caja('dintel', [s * 484, 200, c], [30, 14, 200]); for (let k = 0; k <= 6; k++) o.caja('hierro', [s * 492, 91, c - 94 + k * 31.3], [4, 208, k % 3 ? 2.4 : 5]); for (let k = 1; k < 6; k++) o.caja('hierro', [s * 492, -13 + k * 34.6, c], [4, 2.4, 188]); o.lampara([s * 440, 110, c], { color: D, i: 1.9, radio: 150 }); }
  }
  for (const s of [-1, 1]) o.caja('ladrillo', [s * 488, 60, -318], [30, 320, 100], { paso: 30 });
  o.caja('ladrillo', [0, 90, -372], [1000, 390, 24]); o.caja('zocalo', [0, S + 38, -358], [980, 76, 5]); o.caja('dintel', [0, S + 80, -356], [980, 7, 12]);
  // Cubierta en dientes de sierra, con los lucernarios mirando al norte
  for (let i = 0; i < 7; i++) { const z = -330 + i * 250; o.caja('techo', [0, 338, z + 136], [980, 8, 258], { r: [0.42, 0, 0], paso: 60 }); o.caja('cristal', [0, 338, z + 12], [960, 88, 2], { paso: 500, r: [-0.12, 0, 0] }); for (let k = 0; k < 17; k++) o.caja('hierro', [-480 + k * 60, 338, z + 9], [k % 4 ? 2.4 : 6, 92, 4], { r: [-0.12, 0, 0] }); o.caja('hierro', [0, 290, z], [980, 14, 12]); o.caja('hierro', [0, 283, z], [980, 3, 22]); for (const x of [-250, 250]) for (const d of [-1, 1]) o.caja('hierro', [x + d * 40, 262, z], [4, 74, 6], { r: [0, 0, -d * 0.9] }); o.lampara([0, 300, z + 40], { color: D, i: 1.5, radio: 200 }); }
  for (let i = 0; i < 7; i++) for (const x of [-250, 250]) { const z = -330 + i * 250; o.tubo('hierro', [x, 90, z], [8, 380, 6.5], { lados: 16 }); o.tubo('hierro', [x, S + 8, z], [17, 16, 12], { lados: 16 }); o.tubo('hierro', [x, 274, z], [8, 12, 18], { lados: 16 }); }
  // Eje de transmisión con poleas y correas, y tornos debajo
  for (const s of [-1, 1]) { o.tubo('acero', [s * 330, 236, 420], [3, 1500], { r: [Math.PI / 2, 0, 0], lados: 14 }); for (let i = 0; i < 6; i++) { const z = -130 + i * 230; o.caja('hierro', [s * 330, 262, z + 60], [8, 54, 8]); o.tubo('hierro', [s * 330, 236, z], [26, 12], { r: [Math.PI / 2, 0, 0], lados: 32 }); if (z < 60) continue; for (const d of [-1, 1]) o.caja('cuero', [s * 341 + d * 21, 100, z], [0.8, 274, 9], { r: [0, 0, d * 0.032 + s * 0.08], paso: 60 }); o.caja('esmalte', [s * 352, S + 24, z], [40, 48, 150]); o.caja('hierro', [s * 352, S + 56, z], [30, 16, 170]); o.tubo('acero', [s * 352, S + 78, z - 24], [13, 40, 13], { r: [Math.PI / 2, 0, 0], lados: 24 }); o.caja('esmalte', [s * 352, S + 78, z - 60], [36, 40, 34]); o.caja('acero', [s * 352, S + 72, z + 52], [22, 20, 26]); o.tubo('acero', [s * 328, S + 72, z + 34], [9, 3], { r: [0, 0, Math.PI / 2], lados: 24 }); } }
  // Pantallas esmaltadas
  for (const [x, z] of [[-130, -150], [130, -150], [-130, 180], [130, 180], [0, 500], [0, 820]]) { o.tubo('hierro', [x, 232, z], [0.8, 110]); o.tubo('esmalte', [x, 172, z], [27, 14, 7], { lados: 28 }); o.pon('luz', new THREE.SphereGeometry(7, 16, 12), [x, 166, z]); o.lampara([x, 152, z], { color: C, i: 2.4, radio: 120 }); }
  // Mostrador de prueba, cajas y blancos
  o.caja('roble', [0, -56, 236], [470, 88, 46], { paso: 26 }); o.caja('roble', [0, -9, 232], [488, 7, 60], { paso: 26 }); for (let i = 0; i < 5; i++) o.caja('zocalo', [-188 + i * 94, -58, 212], [76, 62, 3]); for (const x of [-120, 0, 120]) o.caja('roble', [x * 1.34, 24, 242], [5, 66, 34]);
  for (const [x, z, a] of [[-190, -290, 0.1], [-140, -300, -0.2], [-168, -292, 0.05]]) { const y = z === -292 ? 62 : 22; o.caja('roble', [x, S + y, z], [46, 38, 34], { r: [0, a, 0] }); for (const d of [-14, 14]) o.caja('hierro', [x, S + y + d, z - 0], [47.5, 2.4, 35.5], { r: [0, a, 0] }); }
  o.caja('ladrillo', [0, 90, 1330], [1000, 390, 26]); for (const x of [-180, 0, 180]) { o.caja('roble', [x, 30, 1290], [128, 150, 14], { paso: 30 }); o.caja('hierro', [x, 30, 1282], [112, 134, 3]); o.diana('blanco', 'tinta', x, 32, 1278, 2.1); o.lampara([x, 130, 1200], { color: C, i: 2.2, radio: 130 }); }
  for (const s of [-1, 1]) for (const z of [-1, 1]) o.caja('roble', [s * 32, -52, z * 18], [6, 97, 6], { bajo: true }); o.caja('roble', [0, -9, 0], [72, 8, 44], { bajo: true }); o.caja('roble', [0, -80, 0], [60, 5, 5], { bajo: true }); polvo(o, { color: 0xfff0d2, fuerza: 0.55 });
  // Logotipo de la casa
  o.letrero({ svg: MARCA, panel: 'azul', marco: 'hierro', logo: 'blanco', p: [0, 104, 600], ancho: 100, cuelga: 290 });
  o.letrero({ svg: MARCA, panel: 'roble', marco: 'hierro', logo: 'tinta', p: [110, 44, -350], ancho: 120, mira: 1 });
  return { fondo: 0x4a4a48, niebla: [800, 2700], lejos: 2700, limites: [-300, 300, -88, 215, -310, 195] };
}
