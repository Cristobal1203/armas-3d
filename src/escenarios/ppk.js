// Walther PPK: galería de tiro de Ulm en los años sesenta, con listones de nogal, terrazo, techo de casetones luminosos y cabinas de cristal.
import * as THREE from 'three';
import { SUELO as S, polvo } from './obra.js';
import MARCA from './logos/walther.js';
export default function (o) {
  o.ambiente = [0x6d6a64, 0x2f2b28, 1]; const C = 0xffdfb0, F = 0xf2f4ee;
  o.mat('suelo', { color: 0x8a867c, tex: 'pulido', escala: 260, rough: 0.35, env: 1.1 }); o.mat('nogal', { color: 0x4b3022, tex: 'tablas', escala: 220, rough: 0.5, env: 0.8 }); o.mat('fondo', { color: 0x1f2322, rough: 0.9 }); o.mat('yeso', { color: 0xa9a598, tex: 'hormigon', escala: 420, relieve: 0.3 }); o.mat('acero', { color: 0x9a9c9c, metal: 0.85, rough: 0.3, env: 1.4 }); o.mat('verde', { color: 0x2d463e, rough: 0.6 }); o.mat('cristal', { color: 0x9fb8b4, rough: 0.05, env: 1.6, opaco: 0.16, doble: true }); o.mat('luz', { color: F, luz: 1.7 }); o.mat('calida', { color: C, luz: 2.6 }); o.mat('blanco', { color: 0xe4dfcf }); o.mat('tinta', { color: 0x1d1d1d }); o.mat('cuero', { color: 0x5a2f22, rough: 0.6 });
  o.caja('suelo', [0, S - 6, 480], [960, 12, 1700], { paso: 40 }); o.caja('acero', [0, S + 0.4, 196], [900, 0.8, 3], { paso: 60 });
  // Costados: listones verticales de nogal sobre fondo oscuro y zócalo verde
  for (const s of [-1, 1]) {
    o.caja('fondo', [s * 478, 90, 480], [12, 380, 1700], { paso: 120 }); o.caja('verde', [s * 468, S + 22, 480], [10, 44, 1700], { paso: 80 }); o.caja('acero', [s * 464, S + 46, 480], [5, 3, 1700], { paso: 90 });
    for (let i = 0; i < 84; i++) o.caja('nogal', [s * 466, 96, -330 + i * 19.5], [12, 280, 9], { paso: 90 });
    for (let i = 0; i < 6; i++) { const z = -210 + i * 270; o.caja('acero', [s * 456, 92, z], [8, 74, 14]); for (const d of [-1, 1]) o.caja('calida', [s * 455, 92 + d * 41, z], [9, 7, 11]); o.lampara([s * 425, 92, z], { color: C, i: 2.1, radio: 120 }); }
  }
  o.caja('nogal', [0, 90, -356], [960, 380, 14], { paso: 45 }); for (const x of [-320, 320]) { o.caja('verde', [x, 50, -346], [150, 200, 6]); o.caja('acero', [x, 50, -343], [154, 3, 3]); o.tubo('acero', [x - 58, 24, -340], [3, 40]); }
  // Techo de casetones con paneles luminosos alternos
  o.caja('yeso', [0, 262, 480], [960, 10, 1700], { paso: 60 });
  for (let i = 0; i <= 8; i++) o.caja('yeso', [-480 + i * 120, 246, 480], [12, 30, 1700], { paso: 80 }); for (let j = 0; j <= 14; j++) o.caja('yeso', [0, 246, -350 + j * 120], [960, 30, 12], { paso: 80 });
  for (let i = 0; i < 8; i++) for (let j = 0; j < 14; j++) if ((i + j) % 2) { const p = [-420 + i * 120, 254, -290 + j * 120]; o.caja('luz', p, [84, 4, 84], { paso: 300 }); if (i % 3 === 1) o.lampara([p[0], 225, p[2]], { color: F, i: 1.5, radio: 170 }); }
  // Cabinas: mamparas de cristal con marco de acero y mostrador corrido
  o.caja('nogal', [0, -56, 236], [880, 88, 42], { paso: 30 }); o.caja('verde', [0, -9, 232], [900, 7, 58], { paso: 40 }); o.caja('acero', [0, -9, 202], [900, 3, 2.5], { paso: 60 });
  for (let i = -3; i <= 3; i++) { const x = i * 126; o.caja('cristal', [x, 52, 232], [1.6, 112, 70], { paso: 300 }); for (const z of [196, 268]) o.caja('acero', [x, 52, z], [4, 116, 4]); o.caja('acero', [x, 111, 232], [4, 4, 76]); }
  for (const x of [-190, 190]) { o.tubo('acero', [x, S + 30, -30], [3, 60]); o.tubo('acero', [x, S + 2, -30], [24, 4], { lados: 28 }); o.tubo('cuero', [x, S + 64, -30], [22, 9, 21], { lados: 28 }); }
  // Fondo con las siluetas de tiro y su luz
  o.caja('fondo', [0, 90, 1318], [960, 380, 16], { paso: 120 }); for (const x of [-252, -126, 0, 126, 252]) { o.caja('yeso', [x, 28, 1286], [92, 92, 6]); o.diana('blanco', 'tinta', x, 28, 1281, 1.8); for (const d of [-1, 1]) o.caja('acero', [x + d * 50, 60, 1290], [3, 250, 4]); o.lampara([x, 120, 1210], { color: F, i: 2, radio: 120 }); }
  for (let i = 1; i < 5; i++) o.caja('nogal', [0, 214, 260 + i * 210], [940, 58, 8], { paso: 50 });
  for (const s of [-1, 1]) for (const z of [-1, 1]) o.tubo('acero', [s * 30, -53, z * 17], [1.8, 95, 2.4], { bajo: true, r: [z * 0.05, 0, -s * 0.05], lados: 14 }); o.caja('nogal', [0, -8.5, 0], [70, 7, 42], { bajo: true }); polvo(o, { color: 0xfff0d8, fuerza: 0.4 });
  // Logotipo de la casa
  o.letrero({ svg: MARCA, panel: 'verde', marco: 'acero', logo: 'blanco', p: [0, 146, 560], ancho: 120, cuelga: 246 });
  o.letrero({ svg: MARCA, panel: 'verde', marco: 'acero', logo: 'acero', p: [0, 62, -344], ancho: 170, mira: 1 });
  return { fondo: 0x2b2926, niebla: [800, 2600], lejos: 2600, limites: [-300, 300, -88, 215, -300, 180] };
}
