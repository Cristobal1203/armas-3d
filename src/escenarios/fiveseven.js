// FN Five-seveN: galería tecnológica belga, con pórticos curvos, vidrio y luz azulada.
import { SUELO as S, arco } from './obra.js';
import MARCA from './logos/fn.js';
export default function (o) {
  o.ambiente = [0x4d5866, 0x23272e, 1]; const A = 0x86b8f5, F = 0xd3e6ff;
  o.mat('suelo', { color: 0x2f3742, tex: 'pulido', escala: 520, rough: 0.36, env: 1.5 }); o.mat('casco', { color: 0x767f8a, rough: 0.5, metal: 0.25 }); o.mat('portico', { color: 0x9eabb8, rough: 0.42, metal: 0.35 }); o.mat('oscuro', { color: 0x2b333e, rough: 0.5, metal: 0.4 }); o.mat('azul', { color: A, luz: 2 }); o.mat('fria', { color: F, luz: 2.2 }); o.mat('vidrio', { color: 0x9cc4ee, opaco: 0.13, rough: 0.03, env: 1.8 }); o.mat('blanco', { color: 0xdfe5ea, rough: 0.7 }); o.mat('tinta', { color: 0x1d2530 });
  o.caja('suelo', [0, S - 6, 560], [1080, 12, 1880]); o.perfil('casco', arco(490, 520, S + 20, 30, 20), 1880, [0, 0, 560], { tramos: 34 }); o.perfil('casco', [[-515, S], [515, S], [515, 420], [-515, 420]], 14, [0, 0, -360]);
  for (let i = 0; i < 10; i++) { const z = -300 + i * 190; o.perfil('portico', arco(446, 488, S + 20, 34, 20), 26, [0, 0, z]); o.perfil('azul', arco(443, 446.5, S + 20, 34, 20), 5, [0, 0, z]); for (const s of [-1, 1]) o.lampara([s * 400, 20, z], { color: A, i: 1.3, radio: 120 }); if (i % 2) o.tira('fria', [0, 306, z + 95], [260, 4, 14], { color: F, i: 2.4, radio: 180 }); }
  // Mamparas curvas de vidrio con zócalo encendido
  for (const x of [-300, -100, 100, 300]) { o.caja('vidrio', [x, 28, 260], [3, 250, 230]); o.caja('oscuro', [x, S + 14, 260], [26, 28, 236]); o.caja('azul', [x, S + 29, 260], [6, 1.6, 230], { paso: 400 }); o.caja('portico', [x, 28, 144], [9, 254, 8]); o.caja('portico', [x, 154, 260], [9, 6, 236]); o.lampara([x, S + 44, 260], { color: A, i: 0.6, radio: 60 }); }
  for (const x of [-200, 0, 200]) { o.perfil('portico', [[-86, -12], [86, -12], [78, -26], [40, -34], [-40, -34], [-78, -26]], 46, [x, 0, 196]); o.caja('oscuro', [x, -66, 200], [40, 68, 26]); o.caja('tinta', [x + 40, 22, 206], [46, 30, 2], { r: [-0.2, -0.2, 0] }); o.caja('azul', [x + 39, 22, 204], [34, 1.4, 0.8], { r: [-0.2, -0.2, 0] }); }
  for (const [x, z] of [[-200, 640], [0, 860], [200, 740]]) { o.tubo('portico', [x, S + 3, z], [30, 6]); o.tubo('portico', [x, -56, z], [2.4, 90]); o.tubo('blanco', [x, 20, z], [36, 3], { r: [Math.PI / 2, 0, 0], lados: 44 }); o.diana('tinta', 'blanco', x, 20, z - 1.4, 1.3); o.tubo('azul', [x, S + 6.6, z], [24, 0.8]); o.lampara([x, 190, z - 120], { color: F, i: 1.5, radio: 150 }); }
  o.caja('oscuro', [0, 100, 1470], [1000, 400, 10]); for (let i = 0; i < 14; i++) o.caja('casco', [-442 + i * 68, 90, 1450], [54, 380, 14], { r: [0, 0.4, 0] }); o.lampara([0, 160, 1330], { color: A, i: 2.2, radio: 260 });
  o.tubo('portico', [0, -50, 0], [15, 94, 9], { bajo: true, lados: 32 }); o.tubo('oscuro', [0, S + 3, 0], [36, 6, 30], { bajo: true, lados: 40 }); o.tubo('azul', [0, S + 6.4, 0], [30.4, 1], { bajo: true, lados: 40 });
  // Logotipo de la casa
  o.letrero({ svg: MARCA, panel: 'oscuro', marco: 'portico', logo: 'fria', p: [-352, 60, 400], ancho: 104, cuelga: 300 });
  o.letrero({ svg: MARCA, panel: 'oscuro', marco: 'portico', logo: 'fria', p: [130, 60, -340], ancho: 170, mira: 1 });
  return { fondo: 0x1c2531, niebla: [700, 2500], lejos: 2600, limites: [-320, 320, -90, 225, -300, 300] };
}
