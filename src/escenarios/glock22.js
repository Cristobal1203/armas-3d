// Glock 22 Gen5: pabellón de una academia de policía, con módulos de madera, gradas, blancos de acero y ventanas altas.
import { SUELO as S, polvo } from './obra.js';
import MARCA from './logos/glock.js';
export default function (o) {
  o.ambiente = [0x56616f, 0x2b2c30, 1];
  o.mat('suelo', { color: 0x434e5a, tex: 'pulido', escala: 460, rough: 0.5, env: 0.85 }); o.mat('muro', { color: 0x9aa0a6, tex: 'hormigon', escala: 360 }); o.mat('zocalo', { color: 0x1f3a5c, rough: 0.7 }); o.mat('madera', { color: 0xa98a5e, tex: 'tablas', escala: 190, rough: 0.85 }); o.mat('liston', { color: 0x7c6341, tex: 'tablas', escala: 120, rough: 0.9 });
  o.mat('acero', { color: 0x3b4047, metal: 0.55, rough: 0.8, tex: 'metal', escala: 160, env: 0.9 }); o.mat('goma', { color: 0x17181a, tex: 'goma', escala: 90 }); o.mat('blanco', { color: 0xdadcdd, rough: 0.7 }); o.mat('azul', { color: 0x2c62a3, rough: 0.6 }); o.mat('ambar', { color: 0xd9a02e, rough: 0.7 }); o.mat('cielo', { color: 0xcfe0f5, luz: 2.1 }); o.mat('tubo', { color: 0xf0f4ff, luz: 2.6 });
  // Nave, zócalo azul y líneas del suelo
  o.caja('suelo', [0, S - 6, 560], [1360, 12, 1900]); o.caja('muro', [0, 330, 560], [1360, 16, 1900], { paso: 80 }); for (const s of [-1, 1]) { o.caja('muro', [s * 672, 115, 560], [24, 430, 1900]); o.caja('zocalo', [s * 658, S + 60, 560], [8, 120, 1900]); o.caja('blanco', [s * 657, S + 123, 560], [10, 5, 1900]); }
  o.caja('muro', [0, 115, -385], [1360, 430, 20]); o.caja('zocalo', [0, S + 60, -373], [1330, 120, 8]); o.caja('blanco', [0, S + 123, -372], [1330, 5, 10]); o.caja('muro', [0, 115, 1500], [1360, 430, 20]); o.caja('zocalo', [0, S + 60, 1488], [1330, 120, 8]);
  o.caja('goma', [0, S + 0.7, 0], [620, 1.4, 260], { paso: 25 }); for (const z of [170, 420, 670, 920]) o.caja(z === 170 ? 'ambar' : 'blanco', [0, S + 0.8, z], [1180, 1, 5], { paso: 60 }); for (const x of [-590, 590]) o.caja('blanco', [x, S + 0.8, 640], [5, 1, 940], { paso: 60 });
  // Ventanas altas y cerchas
  for (const s of [-1, 1]) for (let i = 0; i < 7; i++) { const z = -260 + i * 260; o.caja('cielo', [s * 661, 225, z], [3, 96, 176]); for (const k of [-1, 0, 1]) o.caja('acero', [s * 658, 225, z + k * 60], [6, 98, 4]); o.caja('acero', [s * 658, 225, z], [6, 4, 180]); o.lampara([s * 560, 215, z], { color: 0xcfe0f5, i: 1.7, radio: 170 }); }
  for (let i = 0; i < 8; i++) { const z = -250 + i * 230; o.caja('acero', [0, 296, z], [1330, 8, 8]); o.caja('acero', [0, 258, z], [1330, 6, 6]); for (let k = -6; k < 6; k++) o.caja('acero', [k * 105 + 52, 277, z], [108, 4, 4], { r: [0, 0, k % 2 ? 0.36 : -0.36] }); }
  for (const z of [-90, 90, 400, 720, 1040]) for (const x of [-300, 300]) { o.caja('acero', [x, 249, z], [250, 10, 20]); o.caja('tubo', [x, 243, z], [238, 2.5, 11]); o.lampara([x, 232, z], { color: 0xeaf0ff, i: z < 200 ? 2.5 : 1.9, radio: 150 }); }
  // Recorrido: módulos de tablero con puerta y ventana
  const modulo = (x, z, ry, hueco) => { const c = Math.cos(ry), n = Math.sin(ry), p = (u, y, w) => [x + u * c + w * n, y, z - u * n + w * c], r = { r: [0, ry, 0] };
    for (const [u, y, w, h] of hueco === 'puerta' ? [[-62, -5, 56, 190], [62, -5, 56, 190], [0, 74, 68, 32]] : hueco === 'ventana' ? [[-62, -5, 56, 190], [62, -5, 56, 190], [0, 68, 68, 44], [0, -62, 68, 76]] : [[0, -5, 180, 190]]) o.caja('madera', p(u, y, 0), [w, h, 3], r);
    for (const u of [-88, -36, 36, 88]) o.caja('liston', p(u, -5, 4), [6, 190, 6], r); for (const y of [-97, 87]) o.caja('liston', p(0, y, 4), [180, 6, 6], r); for (const u of [-70, 70]) o.caja('liston', p(u, -70, 26), [5, 78, 5], { r: [-0.62, ry, 0] }); };
  modulo(-330, 470, 0.32, 'puerta'); modulo(-160, 620, -0.15, 'ventana'); modulo(330, 500, -0.36, 'ventana'); modulo(150, 760, 0.12, 'puerta'); modulo(-420, 830, 0.7); modulo(430, 850, -0.75);
  // Blancos de acero sobre pie, conos y barriles
  for (const [x, z, m] of [[-60, 560, 'azul'], [40, 700, 'blanco'], [215, 640, 'ambar'], [-255, 740, 'blanco'], [-20, 900, 'azul'], [300, 960, 'blanco']]) { o.caja('acero', [x, S + 2, z], [46, 4, 34]); o.caja('acero', [x, -52, z], [6, 92, 6]); o.tubo('acero', [x, 14, z], [24, 2.4], { r: [Math.PI / 2, 0, 0], lados: 8 }); o.tubo(m, [x, 14, z - 1.6], [21, 1.6], { r: [Math.PI / 2, 0, 0], lados: 8 }); }
  for (const [x, z] of [[-470, 330], [470, 330], [-240, 330], [240, 330]]) { o.caja('goma', [x, S + 2, z], [34, 3, 34]); o.tubo('ambar', [x, S + 28, z], [13, 50, 2.5]); o.tubo('blanco', [x, S + 32, z], [10.6, 9, 8.6]); } for (const [x, z] of [[-540, 560], [-500, 600], [520, 590]]) { o.tubo('azul', [x, S + 44, z], [29, 88], { lados: 28 }); for (const y of [18, 44, 70]) o.tubo('acero', [x, S + y, z], [30.4, 3], { lados: 28 }); }
  // Gradas a los lados y taquillas detrás
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { o.caja('madera', [s * (470 + i * 44), S + 40 + i * 34, 30], [36, 5, 420], { paso: 40 }); o.caja('acero', [s * (470 + i * 44), S + 20 + i * 17, 30], [6, 36 + i * 34, 400]); }
  for (let i = 0; i < 16; i++) { const x = -375 + i * 50; if (Math.abs(x) < 130) continue; o.caja('azul', [x, S + 100, -352], [47, 196, 36]); for (const k of [0, 1, 2]) o.caja('acero', [x, S + 172 - k * 6, -333.6], [26, 2, 1]); o.caja('blanco', [x + 16, S + 104, -333], [3, 12, 2]); }
  // Fondo parabalas de goma, en franjas
  for (let i = 0; i < 12; i++) o.caja('goma', [-600 + i * 109, 40, 1440 + (i % 2) * 10], [104, 280, 14], { paso: 40 });
  // Pie de la mesa
  for (const s of [-1, 1]) { o.caja('acero', [s * 30, -52, 0], [6, 97, 30], { bajo: true }); o.caja('azul', [s * 30, S + 3, 0], [9, 5, 50], { bajo: true }); } o.caja('acero', [0, -30, 0], [56, 6, 4], { bajo: true });
  polvo(o, { color: 0xdbe8ff });
  o.letrero({ svg: MARCA, panel: 'zocalo', marco: 'blanco', logo: 'tubo', p: [-60, 128, -366], ancho: 92, mira: 1 });
  o.letrero({ svg: MARCA, panel: 'zocalo', marco: 'blanco', logo: 'tubo', p: [0, 150, 1100], ancho: 120, cuelga: 290 });
  return { fondo: 0x252b33, niebla: [800, 2300], lejos: 2600, limites: [-400, 400, -90, 225, -315, 320] };
}
