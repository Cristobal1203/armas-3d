// Glock 17 Gen5: sala de tiro moderna en Georgia: ladrillo oscuro, vigas azules, calles con guías de luz y el fondo de lamas de acero.
import { S, cara, mesa, mats, galeria, lamas, pantallas } from './piezas.js';
import LOGO from '../escenarios/logos/glock.js';
export default function (o) {
  mats(o, { suelo: ['concrete_floor_worn_001', 0x9aa0a8, 320], ladrillo: ['red_brick_03', 0x9a6a58, 230], techo: [null, 0x24272d, { rough: 0.95 }], goma: ['rubber_tiles', 0x55585e, 180], acero: [null, 0x3a3f47, { rough: 0.4, metal: 0.8 }], azul: [null, 0x0a3161, { rough: 0.5 }], negro: [null, 0x141518, { rough: 0.6 }], blanco: [null, 0xf4f2ec, { rough: 0.6 }], luz: [null, 0xeef4ff, { luz: 7 }], neon: [null, 0x5a9dff, { luz: 2.4 }], rojo: [null, 0xff5a4a, { luz: 1.8 }] });
  galeria(o, { suelo: 'suelo', pared: 'ladrillo', techo: 'techo', fondo: 'goma' }, { x1: 1500, z: 430, alto: 350 }); lamas(o, 'acero', 1440, 430, S, S + 150, 6); mesa(o, 'negro', 'acero', { w: 170 });
  for (let i = 0; i < 6; i++) { const x = 60 + i * 250; for (const s of [-1, 1]) { o.viga('azul', [x, S, s * 424], [x, 200, s * 424], 18, 26); o.viga('azul', [x, 200, s * 424], [x, 236, s * 330], 14, 20); } o.viga('azul', [x, 238, -430], [x, 238, 430], 14, 22); }
  for (const z of [-300, -100, 100, 300]) { o.caja('neon', [780, S + 0.6, z], [1240, 1.2, 3], { sin: 'y-' }); o.caja('acero', [700, 214, z + (z > 0 ? 100 : -100)], [1500, 6, 6]); } for (const s of [-1, 1]) { o.caja('negro', [66, S + 105, s * 110], [150, 210, 7]); o.caja('neon', [142, S + 105, s * 110], [2, 200, 3]); o.caja('rojo', [760, 120, s * 419], [1200, 4, 2]); }
  pantallas(o, 'negro', 'luz', [260, 560, 860, 1160], 430, 236, { i: 60, tira: 14 }); o.tira('luz', [20, 220, 0], [14, 3, 420], { i: 30 }); o.tira('luz', [1330, 232, 0], [16, 3, 780], { i: 60 });
  cara(o, [1486, 20, -270], () => { o.caja('azul', [0, 60, 0], [300, 90, 6]); o.logo('blanco', LOGO, [0, 60, 3], 92, { grueso: 4 }); }); o.bandera('ga', [900, 70, -417], 210, { r: 0 }); o.bandera('us', [900, 70, 417], 210, { r: Math.PI });
  return { fondo: 0x14161a, sala: [-260, 1500, S, 250, -430, 430] };
}
