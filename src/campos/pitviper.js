// TTI Pit Viper: cañón de Simi Valley: cuatro bahías de competición separadas por paneles negros y rojos, tierra seca y colinas doradas.
import { S, mesa, mats, talud, azar, neumaticos, cara, copa } from './piezas.js';
import LOGO from '../escenarios/logos/tti.js';
export default function (o) {
  o.cielo('golden_gate_hills', { giro: 2.9, radio: 9000 }); mats(o, { tierra: ['dry_ground_01', 0xd8b88c, { escala: 340, sinSombra: true }], grava: ['gravel_floor_02', 0xd8c4a4, 240], negro: [null, 0x151517, { rough: 0.55 }], rojo: [null, 0xb3161c, { rough: 0.5 }], acero: [null, 0x4a4d52, { rough: 0.4, metal: 0.8 }], madera: ['plywood', 0xc8a070, 200], blanco: [null, 0xf2efe8, { rough: 0.6 }], salvia: ['forest_leaves_02', 0x98a070, 80], malla: ['oriented_strand_board', 0xc09868, 200] });
  talud(o, 'tierra', { x: 1500, z: 600, alto: 340, falda: 260, grano: 60 }); o.caja('grava', [560, S - 1, 0], [1960, 2, 1160], { sin: 'y-' });
  // Paneles que separan las estaciones, con troneras
  for (const [z, x0, x1] of [[-205, 710, 1160], [205, 710, 1160]]) { for (let x = x0; x < x1; x += 150) { o.caja('negro', [x + 75, S + 92, z], [144, 176, 5]); o.caja('rojo', [x + 75, S + 184, z], [150, 8, 9]); o.caja('madera', [x, S + 95, z], [9, 190, 9]); o.viga('madera', [x, S, z + 34], [x, S + 110, z], 5); } o.caja('madera', [x1, S + 95, z], [9, 190, 9]); }
  // Pórtico de salida, barriles y suelo de falta
  for (const z of [-300, 300]) o.viga('negro', [240, S, z], [240, 226, z], 20); o.viga('negro', [240, 216, -310], [240, 216, 310], 20, 34); cara(o, [228, 216, 0], () => o.logo('rojo', LOGO, [0, 0, 2], 108, { grueso: 3 })); mesa(o, 'negro', 'acero', { w: 200 }); for (const z of [-330, 330]) o.caja('rojo', [500, S + 1, z * 0.32], [560, 2, 5]); o.caja('rojo', [220, S + 1, 0], [5, 2, 215]);
  for (const [x, z, n] of [[620, -290, 5], [640, 300, 4], [1240, -330, 6], [1250, 340, 5], [440, -420, 3]]) neumaticos(o, [x, S, z], n, z); for (const [x, z] of [[760, 300], [830, 330], [980, -320]]) { o.obj('Barrel_01', [x, S, z], x); } o.caja('malla', [1360, S + 70, 0], [16, 140, 420]); for (const z of [-205, 0, 205]) o.caja('madera', [1352, S + 76, z], [10, 152, 10]); cara(o, [1350, S + 70, 0], () => o.logo('negro', LOGO, [0, 0, 0], 120, { grueso: 3 }));
  for (let i = 0; i < 46; i++) { const s = i % 2 ? 1 : -1, x = 300 + azar(i, 1) * 1500, z = s * (680 + azar(i, 2) * 260); copa(o, 'salvia', [x, S + Math.min(330, (Math.abs(z) - 600) * 1.05) + 60, z], 34 + azar(i, 5) * 40, i, 0.7); } cara(o, [1180, S, -520], () => o.bandera('us', [0, 0, 0], 180, { mastil: 470 })); cara(o, [1180, S, 480], () => o.bandera('us', [0, 0, 0], 180, { mastil: 470, viento: 0.2 }));
  return { exterior: true, fondo: 0xb9c8d4, lejos: 40000 };
}
