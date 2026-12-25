// Glock 18C: túnel de pruebas de hormigón: bóveda de anillos, rejillas de extracción y dos guías rojas que llevan la vista al panel de ráfaga.
import { S, cara, mesa, mats, lamas } from './piezas.js';
import { arco } from '../escenarios/obra.js';
import LOGO from '../escenarios/logos/glock.js';
export default function (o) {
  mats(o, { hormigon: ['concrete_wall_003', 0xa8abb0, 380], suelo: ['concrete_floor_worn_001', 0x8a8d92, 300], acero: ['metal_plate', 0x6a6e74, 170], negro: [null, 0x101113, { rough: 0.7 }], goma: ['rubber_tiles', 0x4a4c50, 160], rojo: [null, 0xff3a30, { luz: 2.2 }], luz: [null, 0xe8f0ff, { luz: 9 }], blanco: [null, 0xe8e8e6, { rough: 0.6 }], amarillo: [null, 0xd9a62e, { rough: 0.6 }] });
  o.suelo('suelo', -300, 1700, -330, 330); for (const s of [-1, 1]) o.caja('hormigon', [700, S + 80, s * 342], [2000, 160, 24]);
  o.lamina('hormigon', (u, v) => { const a = v * Math.PI; return new o.V(-300 + u * 2000, 60 + Math.sin(a) * 190, Math.cos(a) * -330); }, 2000, 900, 40, 28); for (let i = 0; i < 9; i++) o.perfil('acero', arco(300, 330, 0, 24).map(([a, b]) => [a, b * 0.576]), 16, [60 + i * 200, 60, 0], { r: [0, Math.PI / 2, 0] });
  o.caja('hormigon', [1712, S + 180, 0], [24, 380, 700]); o.caja('hormigon', [-312, S + 180, 0], [24, 380, 700]); lamas(o, 'acero', 1660, 330, S, S + 330, 11, 0.5);
  for (const s of [-1, 1]) { o.caja('rojo', [720, 44, s * 327], [1900, 5, 3]); for (let i = 0; i < 9; i++) { o.caja('negro', [60 + i * 200, S + 74, s * 329], [90, 64, 4]); for (let k = 0; k < 6; k++) o.caja('acero', [60 + i * 200, S + 48 + k * 11, s * 326], [84, 3, 5], { r: [s * 0.5, 0, 0] }); } } for (let i = 0; i < 8; i++) o.tira('luz', [160 + i * 200, 236, 0], [110, 4, 14], { i: 30 });
  mesa(o, 'acero', 'negro', { w: 200 }); for (let i = 0; i < 12; i++) o.caja('amarillo', [200, S + 0.4, -310 + i * 56], [26, 0.8, 26], { r: [0, 0.78, 0], sin: 'y-' }); cara(o, [1500, 130, 0], () => { o.caja('negro', [0, 10, 0], [200, 56, 5]); o.logo('blanco', LOGO, [0, 10, 2.5], 74, { grueso: 3 }); }); 
  return { fondo: 0x0f1012, sala: [-300, 1700, S, 250, -330, 330] };
}
