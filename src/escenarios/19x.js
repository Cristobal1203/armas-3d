// Glock 19X: búnker abovedado de hormigón en grafito, con costillas, luz cálida y parabalas de tierra.
import { SUELO as S, arco, polvo, relieve } from './obra.js';
import MARCA from './logos/glock.js';
export default function (o) {
  o.ambiente = [0x4a4d52, 0x26241f, 1]; const L = 0xffe2b8;
  o.mat('suelo', { color: 0x55585b, tex: 'pulido', escala: 380, rough: 0.8, env: 0.5 }); o.mat('boveda', { color: 0x6c6f72, tex: 'hormigon', escala: 300 }); o.mat('costilla', { color: 0x4c4f53, tex: 'hormigon', escala: 260 }); o.mat('grafito', { color: 0x3c3d3e, metal: 0.4, rough: 0.9, tex: 'metal', escala: 150 }); o.mat('coyote', { color: 0x8b7452, tex: 'goma', escala: 120 }); o.mat('arena', { color: 0x6f6654, tex: 'tierra', escala: 260 }); o.mat('papel', { color: 0xd8d0bb, rough: 0.95 }); o.mat('tinta', { color: 0x2b2824, rough: 0.95 }); o.mat('luz', { color: L, luz: 2.4 });
  o.caja('suelo', [0, S - 6, 500], [920, 12, 1700]); o.perfil('boveda', arco(400, 440, -60, 28, 60), 1700, [0, 0, 500], { tramos: 34 }); o.perfil('boveda', [[-440, S], [440, S], [440, 390], [-440, 390]], 20, [0, 0, -340]);
  for (let i = 0; i < 9; i++) { const z = -290 + i * 200; o.perfil('costilla', arco(376, 402, -60, 28, 42), 34, [0, 0, z]); for (const s of [-1, 1]) { o.caja('grafito', [s * 352, 108, z], [22, 34, 16]); o.tira('luz', [s * 340, 108, z], [3, 26, 9], { color: L, i: 2.3, radio: 95, baja: 0 }); } }
  for (let i = 0; i < 5; i++) o.tira('luz', [0, 262, -200 + i * 300], [9, 4, 150], { color: L, i: 2.4, radio: 170 }); for (let i = 0; i < 5; i++) { o.caja('grafito', [0, 267, -200 + i * 300], [18, 7, 162]); for (const s of [-60, 60]) o.tubo('grafito', [0, 302, -200 + i * 300 + s], [1, 70]); }
  // Puestos separados por muretes bajos con remate coyote
  for (const x of [-270, -90, 90, 270]) { o.caja('boveda', [x, S + 62, 260], [26, 124, 230], { paso: 26 }); o.caja('coyote', [x, S + 127, 260], [32, 7, 236]); } for (const x of [-180, 0, 180]) { o.caja('grafito', [x, -14, 172], [150, 6, 40]); o.caja('coyote', [x, -10.4, 172], [146, 1.6, 37]); }
  for (const [x, z] of [[-180, 780], [0, 620], [180, 900]]) { o.caja('grafito', [x, S + 5, z], [70, 10, 40]); for (const s of [-1, 1]) o.caja('grafito', [x + s * 27, -28, z], [4, 144, 4]); o.caja('papel', [x, 10, z], [58, 96, 1.4], { paso: 20 }); o.diana('tinta', 'papel', x, 16, z, 1); }
  o.terreno('arena', -420, 420, 1000, 1340, 44, 22, (x, z) => S - 4 + ((z - 1000) / 340) ** 1.4 * 300 + relieve(x / 60, z / 60, 4) * 34); for (let i = 0; i < 6; i++) o.caja('grafito', [-370, S + 34 + i * 0.2, -260 + i * 62], [40, 68, 50]);
  o.caja('costilla', [0, -52, 0], [44, 96, 26], { bajo: true, paso: 16 }); o.caja('grafito', [0, S + 3, 0], [62, 6, 40], { bajo: true }); polvo(o, { color: 0xffe0b0, fuerza: 0.45 });
  // Logotipo de la casa
  o.letrero({ svg: MARCA, panel: 'grafito', marco: 'coyote', logo: 'luz', p: [-322, 50, 350], ancho: 62, cuelga: 300 });
  o.letrero({ svg: MARCA, panel: 'grafito', marco: 'coyote', logo: 'luz', p: [120, 52, -324], ancho: 120, mira: 1 });
  return { fondo: 0x232425, niebla: [600, 2300], lejos: 2600, limites: [-300, 300, -90, 225, -290, 290] };
}
