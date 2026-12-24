// CZ Scorpion EVO 3: galería de geometría facetada, inspirada en el cubismo checo, con hormigón claro y lucernario.
import { SUELO as S } from './obra.js';
import MARCA from './logos/cz.js';
export default function (o) {
  o.ambiente = [0x6a7078, 0x35322f, 1]; const L = 0xf4f3ee, h = (i, j) => ((i + j) % 2 ? 1 : 0.12) * (0.72 + 0.28 * Math.abs(Math.sin(i * 2.3 + j * 4.1)));
  o.mat('suelo', { color: 0x6b6a68, tex: 'pulido', escala: 520, rough: 0.6, env: 0.9 }); o.mat('faceta', { color: 0xa19d96, tex: 'hormigon', escala: 520, relieve: 0.6 }); o.mat('oscura', { color: 0x44474b, tex: 'hormigon', escala: 420, relieve: 0.6 }); o.mat('acero', { color: 0x33363a, metal: 0.5, rough: 0.8, tex: 'metal', escala: 180 }); o.mat('rojo', { color: 0x8c2f2a, rough: 0.6 }); o.mat('cielo', { color: 0xdfe8ee, luz: 1.7 }); o.mat('luz', { color: L, luz: 2.4 }); o.mat('vidrio', { color: 0xbfcfd6, opaco: 0.12, rough: 0.05, env: 1.6 }); o.mat('blanco', { color: 0xdcdad4, rough: 0.8 }); o.mat('tinta', { color: 0x25262a });
  o.caja('suelo', [0, S - 6, 560], [1200, 12, 1880]); for (const s of [-1, 1]) { o.facetas('faceta', 1880, 380, 18, 4, 62, [s * 570, 85, 560], [0, -s * Math.PI / 2, 0], h); o.caja('oscura', [s * 578, 85, 560], [10, 380, 1880]); } o.facetas('oscura', 1200, 380, 12, 4, 54, [0, 85, -352], [0, 0, 0], h); o.facetas('faceta', 1200, 380, 12, 4, 90, [0, 85, 1500], [0, Math.PI, 0], h);
  // Techo en pliegues con un lucernario a lo largo
  for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { const z = -250 + i * 210; o.caja('faceta', [s * 345, 288 + (i % 2) * 6, z], [450, 9, 216], { r: [i % 2 ? 0.2 : -0.2, 0, s * 0.16] }); } o.caja('cielo', [0, 322, 560], [230, 3, 1840], { paso: 400 }); for (let i = 0; i < 16; i++) { o.caja('acero', [0, 312, -300 + i * 120], [236, 16, 7]); if (i % 2) o.lampara([0, 300, -300 + i * 120], { color: 0xe4edf4, i: 2, radio: 170 }); } for (const s of [-1, 1]) o.caja('acero', [s * 118, 308, 560], [9, 30, 1860]);
  // Pilares prismáticos girados y separadores en rombo
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const z = -190 + i * 300; o.caja('faceta', [s * 440, 90, z], [44, 380, 44], { r: [0, Math.PI / 4, 0] }); o.caja('oscura', [s * 440, S + 22, z], [62, 44, 62], { r: [0, Math.PI / 4, 0] }); o.caja('oscura', [s * 440, 262, z], [66, 40, 66], { r: [0, Math.PI / 4, 0] }); }
  for (const x of [-255, -85, 85, 255]) { o.perfil('oscura', [[-105, S], [105, S], [80, 30], [0, 78], [-80, 30]], 9, [x, 0, 252], { r: [0, Math.PI / 2, 0] }); o.perfil('vidrio', [[-80, 30], [0, 78], [80, 30], [62, 150], [-62, 150]], 2, [x, 0, 252], { r: [0, Math.PI / 2, 0] }); o.caja('rojo', [x, 154, 252], [7, 6, 130]); } for (const x of [-170, 0, 170]) { o.perfil('faceta', [[-74, -20], [74, -20], [66, -12], [-66, -12]], 44, [x, 0, 184]); o.caja('acero', [x, -10, 184], [130, 3, 42]); }
  for (const [x, z] of [[-170, 700], [0, 880], [170, 620]]) { for (const s of [-1, 1]) o.caja('acero', [x + s * 24, -40, z], [4, 122, 4], { r: [0, 0, s * 0.1] }); o.perfil('blanco', [[-32, -30], [32, -30], [32, 40], [0, 66], [-32, 40]], 2, [x, 0, z]); o.diana('tinta', 'blanco', x, 6, z - 1, 0.9); o.tira('luz', [x, 214, z - 60], [110, 3, 7], { color: L, i: 1.7, radio: 130 }); }
  o.perfil('faceta', [[-34, -4], [34, -4], [12, -52], [26, S], [-26, S], [-12, -52]], 26, [0, 0, 0], { bajo: true, tramos: 3 });
  // Logotipo de la casa
  o.letrero({ svg: MARCA, panel: 'oscura', marco: 'rojo', logo: 'blanco', p: [-215, 84, 470], ancho: 62, cuelga: 290 });
  o.letrero({ svg: MARCA, panel: 'oscura', marco: 'rojo', logo: 'blanco', p: [130, 58, -286], ancho: 100, mira: 1 });
  return { fondo: 0x3a3b3d, niebla: [800, 2700], lejos: 2700, limites: [-330, 330, -90, 225, -285, 300] };
}
