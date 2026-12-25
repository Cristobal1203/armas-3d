// CZ Scorpion EVO 3: pabellón checo de hormigón visto: aletas en abanico, óculos de luz y un muro cubista de facetas al fondo.
import { S, cara, mesa, mats, azar } from './piezas.js';
import LOGO from '../escenarios/logos/cz.js';
export default function (o) {
  mats(o, { suelo: ['concrete_tiles', 0xc8c6c2, 380], hormigon: ['concrete_wall_008', 0xd2d0cc, 420], oscuro: ['concrete_wall_003', 0x5c5e62, 420], azul: [null, 0x1d4e89, { rough: 0.55 }], rojo: [null, 0xc4202c, { rough: 0.55 }], negro: [null, 0x17181a, { rough: 0.5, metal: 0.3 }], blanco: [null, 0xf2f1ee, { rough: 0.6 }], luz: [null, 0xfffaf0, { luz: 7 }], roble: ['oak_veneer_01', 0xc8a070, 200] });
  o.suelo('suelo', -320, 1560, -640, 640); o.suelo('hormigon', -320, 1560, -640, 640, 300, -1); o.caja('hormigon', [-332, S + 200, 0], [24, 400, 1300]);
  for (const s of [-1, 1]) { o.caja('oscuro', [620, S + 200, s * 652], [1900, 400, 24]); for (let i = 0; i < 9; i++) { const x = 90 + i * 165; o.perfil('hormigon', [[0, 0], [150, 0], [210, 400], [0, 400]], 22, [x, S, s * 640], { r: [0, s > 0 ? Math.PI / 2 : -Math.PI / 2, 0] }); if (i < 8) o.tira('luz', [x + 82, S + 392, s * 560], [10, 3, 130], { i: 20 }); } }
  // Óculos del techo
  for (let i = 0; i < 4; i++) for (const z of [-170, 170]) { const x = 190 + i * 330 + (z > 0 ? 165 : 0); o.torno('hormigon', [[92, 0], [92, -34], [104, -34], [104, 0]], [x, 300, z]); o.tubo('luz', [x, 297, z], [90, 3], { lados: 32 }); o.area([x, 294, z], [150, 0, 0], [0, 0, 150], { i: 9 }); }
  // Fondo cubista: pirámides rebajadas
  for (let i = 0; i < 13; i++) for (let j = 0; j < 4; j++) { const z = -600 + i * 100, y = S + 50 + j * 100, k = 26 + azar(i, j) * 46; o.pon(azar(j, i * 3) > 0.86 ? 'azul' : azar(i, j * 7) > 0.9 ? 'rojo' : 'hormigon', cono(o, 70.7, k), [1548 - k / 2, y, z], [0, 0, Math.PI / 2]); } o.caja('oscuro', [1562, S + 200, 0], [24, 400, 1300]);
  mesa(o, 'roble', 'negro', { w: 300 }); o.perfil('azul', [[-14, 0], [14, 0], [0, 30]], 720, [360, S, 0]); for (const s of [-1, 1]) { o.caja('hormigon', [250, S + 50, s * 330], [240, 100, 60]); o.caja('roble', [250, S + 103, s * 330], [250, 6, 70]); } cara(o, [1330, 232, 0], () => { o.caja('negro', [0, 0, 0], [170, 78, 5]); o.logo('blanco', LOGO, [0, 0, 2.5], 74, { grueso: 3 }); }); for (const z of [-70, 70]) o.barra('negro', [1333, 270, z], [1333, 300, z], 2);
  o.bandera('cz', [-60, 60, -639], 200); return { fondo: 0x2a2b2d, exposicion: 1.05, sala: [-320, 1540, S, 300, -640, 640] };
}
const cono = (o, r, h) => { const g = new o.Cono(r, h, 4, 1, true); g.rotateY(Math.PI / 4); return g; };
