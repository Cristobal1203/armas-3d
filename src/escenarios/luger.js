// Luger P08: galería de tiro alemana de 1900, con azulejo verde, columnas de fundición, arcos y lámparas de latón.
import * as THREE from 'three';
import { SUELO as S, arco, polvo } from './obra.js';
import MARCA from './logos/luger.js';
export default function (o) {
  o.ambiente = [0x6a6250, 0x3a3024, 1]; const C = 0xffcd8a;
  o.mat('suelo', { color: 0x6b4a30, tex: 'tablas', escala: 170, rough: 0.6, env: 0.9 }); o.mat('azulejo', { color: 0x2f5b4c, tex: 'azulejo', escala: 150, env: 1.1 }); o.mat('yeso', { color: 0xb8ab8f, tex: 'hormigon', escala: 420, relieve: 0.4 }); o.mat('cornisa', { color: 0x8f7f62, rough: 0.8 }); o.mat('hierro', { color: 0x2d3833, metal: 0.45, rough: 0.55 }); o.mat('laton', { color: 0xb18a45, metal: 0.9, rough: 0.3, env: 1.5 }); o.mat('nogal', { color: 0x5d3d27, tex: 'tablas', escala: 260, rough: 0.6 }); o.mat('ventana', { color: 0xd9cfae, luz: 1.15 }); o.mat('luz', { color: C, luz: 3 }); o.mat('opal', { color: 0xf4e3bd, luz: 1.6 }); o.mat('ladrillo', { color: 0x80503c, tex: 'ladrillo', escala: 150 }); o.mat('blanco', { color: 0xdcd2ba }); o.mat('tinta', { color: 0x26221d });
  o.caja('suelo', [0, S - 6, 480], [980, 12, 1700], { paso: 40 }); for (const s of [-1, 1]) { o.caja('azulejo', [s * 480, S + 75, 480], [20, 150, 1700]); o.caja('laton', [s * 468, S + 153, 480], [8, 6, 1700], { paso: 80 }); o.caja('yeso', [s * 482, 170, 480], [20, 250, 1700]); } o.caja('azulejo', [0, S + 75, -350], [980, 150, 20]); o.caja('yeso', [0, 170, -352], [980, 250, 20]); o.caja('laton', [0, S + 153, -339], [960, 6, 6]);
  // Ventanales de medio punto en los costados
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const z = -190 + i * 260; o.pon('ventana', new THREE.CircleGeometry(66, 24, 0, Math.PI), [s * 469, 148, z], [0, -s * Math.PI / 2, 0]); o.caja('ventana', [s * 470, 104, z], [2, 88, 132], { paso: 400 }); o.perfil('cornisa', arco(66, 80, 148, 18, 92), 10, [s * 467, 0, z], { r: [0, Math.PI / 2, 0] }); for (const d of [-22, 22]) o.caja('hierro', [s * 466, 130, z + d], [4, 150, 3]); for (const y of [78, 112, 148]) o.caja('hierro', [s * 466, y, z], [4, 3, 132]); o.lampara([s * 430, 130, z], { color: 0xf2dfb4, i: 1.5, radio: 120 }); }
  // Columnas y arcos de fundición
  for (let i = 0; i < 7; i++) { const z = -250 + i * 250; for (const s of [-1, 1]) { o.tubo('hierro', [s * 330, 40, z], [10, 280, 8], { lados: 16 }); o.tubo('hierro', [s * 330, S + 14, z], [20, 28, 14], { lados: 16 }); o.tubo('laton', [s * 330, 182, z], [12, 8, 20], { lados: 16 }); } o.perfil('hierro', arco(318, 332, 186, 30), 12, [0, -0, z]); }
  for (const s of [-1, 1]) o.caja('yeso', [s * 405, 300, 480], [170, 14, 1700]); for (let i = 0; i < 26; i++) { const a = Math.PI * (i + 0.5) / 26; o.caja(i % 2 ? 'yeso' : 'cornisa', [Math.cos(a) * 340, 186 + Math.sin(a) * 340 * 0.62, 480], [44, 6, 1700], { r: [0, 0, a + Math.PI / 2], paso: 70 }); }
  for (const [x, z] of [[-170, -140], [170, -140], [-170, 200], [170, 200], [0, 480], [0, 800]]) { o.tubo('laton', [x, 246, z], [1.4, 130]); o.tubo('laton', [x, 178, z], [30, 13, 9], { lados: 28 }); o.pon('opal', new THREE.SphereGeometry(12, 20, 14), [x, 166, z]); o.lampara([x, 150, z], { color: C, i: 2.7, radio: 125 }); }
  // Mostrador de nogal, barandilla y blancos de feria
  o.caja('nogal', [0, -58, 230], [900, 84, 44], { paso: 30 }); o.caja('nogal', [0, -12, 226], [916, 8, 58], { paso: 30 }); o.caja('laton', [0, -40, 206], [900, 3, 3], { paso: 60 }); for (let i = 0; i < 9; i++) o.caja('cornisa', [-400 + i * 100, -58, 207], [70, 58, 3]); for (const x of [-225, 0, 225]) for (const y of [20, 60]) o.caja('nogal', [x * 1.33, 26, 236], [6, 74, 34]);
  for (const x of [-240, 0, 240]) { o.caja('ladrillo', [x, 40, 1240], [210, 280, 24]); o.perfil('ladrillo', arco(84, 118, 90, 18, 190), 50, [x, 0, 1218]); o.caja('nogal', [x, 34, 1206], [104, 104, 5]); o.diana('blanco', 'tinta', x, 36, 1203, 2.1); o.lampara([x, 150, 1120], { color: C, i: 1.9, radio: 130 }); } o.caja('ladrillo', [0, 100, 1262], [980, 420, 16]);
  for (const s of [-1, 1]) for (const z of [-1, 1]) o.tubo('nogal', [s * 32, -52, z * 18], [3, 97, 4.4], { bajo: true, lados: 14 }); o.caja('nogal', [0, -8, 0], [70, 9, 42], { bajo: true }); polvo(o, { color: 0xffe0a8, fuerza: 0.6 });
  // Logotipo de la casa
  o.letrero({ svg: MARCA, panel: 'nogal', marco: 'laton', logo: 'laton', p: [-130, 74, 560], ancho: 80, cuelga: 330 });
  o.letrero({ svg: MARCA, panel: 'nogal', marco: 'laton', logo: 'laton', p: [120, 40, -334], ancho: 110, mira: 1 });
  return { fondo: 0x39301f, niebla: [700, 2500], lejos: 2500, limites: [-300, 300, -88, 215, -290, 195] };
}
