// Glock 17 Gen6: sala técnica de última generación, con techo de retícula luminosa, lamas claras y suelo negro pulido.
import { SUELO as S } from './obra.js';
import MARCA from './logos/glock.js';
export default function (o) {
  o.ambiente = [0x6d7680, 0x2b2e33, 1]; const L = 0xf0f5ff;
  o.mat('suelo', { color: 0x2a2c30, tex: 'pulido', escala: 500, rough: 0.34, env: 1.5 }); o.mat('lama', { color: 0xb3b8bd, rough: 0.55 }); o.mat('panel', { color: 0x7d838a, rough: 0.7, tex: 'hormigon', escala: 420, relieve: 0.5 }); o.mat('grafito', { color: 0x34373c, rough: 0.55, metal: 0.35 }); o.mat('luz', { color: L, luz: 2.1 }); o.mat('borde', { color: 0xcfe2ff, luz: 1.5 }); o.mat('vidrio', { color: 0xc4d6e4, opaco: 0.1, rough: 0.03, env: 1.8 }); o.mat('blanco', { color: 0xe6e7e8, rough: 0.8 }); o.mat('tinta', { color: 0x202226, rough: 0.8 });
  o.caja('suelo', [0, S - 6, 560], [1140, 12, 1840]); o.caja('grafito', [0, 268, 560], [1140, 10, 1840], { paso: 70 }); for (const s of [-1, 1]) o.caja('panel', [s * 560, 85, 560], [20, 370, 1840]); o.caja('panel', [0, 85, -350], [1140, 370, 20]);
  for (let i = 0; i < 9; i++) for (let j = -2; j <= 2; j++) { const z = -230 + i * 190, x = j * 200; o.caja('luz', [x, 252, z], [122, 3, 112], { paso: 400 }); for (const s of [-1, 1]) { o.caja('lama', [x + s * 66, 250, z], [6, 26, 132]); o.caja('lama', [x, 250, z + s * 61], [132, 26, 6]); } if (j % 2 === 0) o.lampara([x, 230, z], { color: L, i: 1.5, radio: 150 }); }
  for (const s of [-1, 1]) { for (let i = 0; i < 46; i++) o.caja('lama', [s * 538, 85, -320 + i * 38], [24, 340, 7], { paso: 70 }); o.caja('borde', [s * 527, S + 4, 560], [3, 3, 1780], { paso: 400 }); }
  for (let i = 0; i < 28; i++) o.caja('lama', [-513 + i * 38, 85, -328], [7, 340, 22], { paso: 70 });
  // Cabinas de vidrio con el canto encendido
  for (const x of [-420, -210, 0, 210, 420].map((v) => v + 105).slice(0, 4).concat(-315)) { o.caja('vidrio', [x, 36, 260], [2.4, 272, 220]); o.caja('borde', [x, 36, 149], [2.4, 272, 1.6], { paso: 400 }); o.caja('grafito', [x, S + 3, 260], [14, 6, 226]); o.lampara([x, 36, 140], { color: 0xcfe2ff, i: 0.5, radio: 70 }); }
  for (const x of [-210, 0, 210]) { o.caja('grafito', [x, -46, 196], [120, 100, 36], { paso: 25 }); o.caja('lama', [x, 6, 196], [128, 5, 42]); o.caja('tinta', [x, 40, 210], [58, 34, 2.6], { r: [-0.18, 0, 0] }); o.caja('grafito', [x, 16, 212], [5, 22, 4]); o.caja('borde', [x, 40, 208], [46, 1.2, 0.8], { r: [-0.18, 0, 0] }); }
  // Pórticos que se alejan hasta el fondo
  for (let i = 0; i < 6; i++) { const z = 520 + i * 160; for (const s of [-1, 1]) o.caja('grafito', [s * (470 - i * 14), 80, z], [26, 360, 22]); o.caja('grafito', [0, 236 - i * 5, z], [960, 24, 22]); o.caja('borde', [0, 222 - i * 5, z - 8], [900, 2.4, 2.4], { paso: 400 }); }
  for (const [x, z] of [[-210, 760], [0, 940], [210, 620]]) { o.tubo('grafito', [x, 128, z], [1.4, 190]); o.caja('blanco', [x, 28, z], [56, 78, 2], { paso: 20 }); o.diana('tinta', 'blanco', x, 30, z, 0.95); } o.caja('grafito', [0, 80, 1470], [1130, 360, 14]); for (let i = 0; i < 12; i++) o.caja('panel', [0, S + 18 + i * 30, 1452 - i * 3], [1120, 25, 6], { r: [-0.5, 0, 0] });
  o.caja('grafito', [0, -51, 0], [30, 96, 20], { bajo: true, paso: 16 }); o.caja('lama', [0, S + 2, 0], [70, 4, 44], { bajo: true }); o.caja('borde', [0, S + 5, 0], [71, 1.2, 45], { bajo: true });
  // Logotipo de la casa
  o.letrero({ svg: MARCA, panel: 'blanco', marco: 'grafito', logo: 'tinta', p: [-395, 96, 420], ancho: 66, cuelga: 240 });
  o.letrero({ svg: MARCA, panel: 'blanco', marco: 'grafito', logo: 'tinta', p: [130, 56, -310], ancho: 120, mira: 1 });
  return { fondo: 0x2b2f35, niebla: [800, 2600], lejos: 2600, limites: [-330, 330, -90, 215, -300, 165] };
}
