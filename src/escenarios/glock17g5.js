// Glock 17 Gen5: galería cubierta de cinco calles, con mamparas de vidrio, techo deflector y luz técnica fría.
import { SUELO as S, polvo } from './obra.js';
import MARCA from './logos/glock.js';
export default function (o) {
  o.ambiente = [0x515a66, 0x2a2d33, 1];
  o.mat('suelo', { color: 0x565a60, tex: 'pulido', escala: 420, rough: 0.55, env: 0.8 }); o.mat('muro', { color: 0x74787d, tex: 'hormigon', escala: 330 }); o.mat('espuma', { color: 0x3a3e45, tex: 'espuma', escala: 120, rough: 1 }); o.mat('acero', { color: 0x3d4147, metal: 0.55, rough: 0.9, tex: 'metal', escala: 160, env: 0.9 });
  o.mat('claro', { color: 0xa4a8ad, rough: 0.6, metal: 0.2 }); o.mat('goma', { color: 0x17181a, tex: 'goma', escala: 90 }); o.mat('papel', { color: 0xd9d6cb, rough: 0.95 }); o.mat('tinta', { color: 0x24262a, rough: 0.95 }); o.mat('tubo', { color: 0xdce8ff, luz: 2.6 }); o.mat('piloto', { color: 0x7fd0a0, luz: 1.4 }); o.mat('vidrio', { color: 0xa9c4d6, rough: 0.08, opaco: 0.13, env: 1.6 });
  // Sala y fondo
  o.caja('suelo', [0, S - 6, 600], [1160, 12, 1900]); o.caja('goma', [0, S + 0.6, 0], [760, 1.4, 250], { paso: 25 }); o.caja('muro', [0, 262, 600], [1160, 20, 1900], { paso: 60 }); for (const s of [-1, 1]) o.caja('muro', [s * 575, 80, 600], [30, 380, 1900]); o.caja('muro', [0, 80, -345], [1160, 380, 20]);
  for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { const z = -230 + i * 200; o.caja('espuma', [s * 556, 105, z], [12, 230, 178], { paso: 30 }); o.caja('acero', [s * 554, S + 46, z], [10, 88, 190]); o.caja('claro', [s * 557, -18, z], [14, 5, 200]); }
  for (let i = 0; i < 4; i++) o.caja('espuma', [-405 + i * 270, 110, -330], [240, 210, 12], { paso: 30 }); o.caja('acero', [0, -30, -300], [820, 6, 52]); for (const x of [-380, 0, 380]) o.caja('acero', [x, -66, -300], [10, 68, 44]);
  // Mamparas de las calles
  for (let i = 0; i < 6; i++) { const x = -375 + i * 150; for (const z of [150, 330]) o.caja('acero', [x, 60, z], [7, 320, 9]); o.caja('acero', [x, -28, 240], [5, 6, 180]); o.caja('acero', [x, 96, 240], [5, 5, 180]); o.caja('espuma', [x, -66, 240], [9, 70, 172], { paso: 25 }); o.caja('vidrio', [x, 34, 240], [1.6, 118, 172]); o.caja('claro', [x, 121, 147], [16, 44, 4]); o.caja('piloto', [x, 121, 144.4], [8, 2.2, 1]); }
  for (let i = 0; i < 5; i++) { const x = -300 + i * 150; o.caja('acero', [x, -12, 178], [142, 5, 46]); o.caja('goma', [x, -8.8, 178], [136, 1.4, 42]); o.caja('acero', [x, 214, 760], [5, 7, 1200]); const z = [820, 620, 980, 700, 880][i]; o.caja('acero', [x, 196, z], [30, 12, 20]); for (const s of [-1, 1]) o.tubo('acero', [x + s * 20, 150, z], [0.8, 90]); o.caja('papel', [x, 62, z], [52, 86, 1], { paso: 20 }); for (const [r, m] of [[21, 'tinta'], [16, 'papel'], [11, 'tinta'], [6, 'papel']]) o.tubo(m, [x, 66, z - 0.8 - (22 - r) * 0.03], [r, 0.4], { r: [Math.PI / 2, 0, 0], lados: 40 }); }
  // Techo deflector y parabalas
  for (let i = 0; i < 6; i++) { const z = 420 + i * 190; o.caja('acero', [0, 206, z], [1110, 92, 6], { r: [0.62, 0, 0] }); o.caja('tubo', [0, 236, z + 84], [900, 3, 9]); o.lampara([0, 222, z + 84], { color: 0xdce8ff, i: 2.6, radio: 150 }); o.lampara([-330, 222, z + 84], { color: 0xdce8ff, i: 1.7, radio: 130 }); o.lampara([330, 222, z + 84], { color: 0xdce8ff, i: 1.7, radio: 130 }); }
  for (let i = 0; i < 9; i++) o.caja('acero', [0, -84 + i * 38, 1500 - i * 6], [1130, 40, 5], { r: [-0.55, 0, 0] });
  // Luz sobre los tiradores
  for (const [x, l] of [[-190, 300], [190, 300]]) for (const z of [-170, 40]) { o.caja('acero', [x, 240, z], [l + 14, 12, 18]); o.caja('tubo', [x, 232.6, z], [l, 2.4, 9]); o.lampara([x, 222, z], { color: 0xe6eeff, i: 2.6, radio: 135 }); }
  // Pie de la mesa
  for (const s of [-1, 1]) { o.caja('acero', [s * 30, -52, 0], [5, 97, 34], { bajo: true }); o.caja('acero', [s * 30, S + 3, 0], [8, 5, 48], { bajo: true }); } o.caja('acero', [0, -30, 0], [56, 6, 4], { bajo: true });
  polvo(o, { color: 0xcfe0ff });
  // Logotipo de la casa
  o.letrero({ svg: MARCA, panel: 'acero', marco: 'claro', logo: 'tubo', p: [-395, 82, 420], ancho: 72, cuelga: 250 });
  o.letrero({ svg: MARCA, panel: 'acero', marco: 'claro', logo: 'tubo', p: [130, 56, -318], ancho: 120, mira: 1 });
  return { fondo: 0x1d2024, niebla: [700, 2300], lejos: 2600, limites: [-330, 330, -90, 205, -285, 300] };
}
