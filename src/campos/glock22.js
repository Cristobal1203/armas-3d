// Glock 22: calles de academia: bloque visto pintado en dos tonos, puertas azules, reloj, bancos y un carro de blancos giratorios en el techo.
import { S, cara, mesa, mats, galeria, lamas, pantallas } from './piezas.js';
import LOGO from '../escenarios/logos/glock.js';
export default function (o) {
  mats(o, { suelo: ['concrete_floor_worn_001', 0xb4b6b8, 280], claro: ['painted_brick', 0xe6e4dc, 210], azul: ['painted_brick', 0x2c5a96, 210], techo: ['corrugated_iron', 0x9a9ea2, 260], goma: ['rubber_tiles', 0x5a5c60, 150], acero: [null, 0x5b6067, { rough: 0.4, metal: 0.8 }], negro: [null, 0x1a1c1f, { rough: 0.6 }], blanco: [null, 0xf2f2ee, { rough: 0.6 }], luz: [null, 0xfbfdff, { luz: 7 }], oro: [null, 0xd9a02e, { rough: 0.5 }], madera: ['oak_veneer_01', 0xc09468, 180] });
  galeria(o, { suelo: 'suelo', pared: 'claro', techo: 'techo', fondo: 'goma' }, { x1: 1450, z: 460, alto: 360 }); for (const s of [-1, 1]) { o.caja('azul', [610, S + 55, s * 455], [1700, 110, 12]); o.caja('oro', [610, S + 113, s * 456], [1700, 5, 12]); } lamas(o, 'acero', 1390, 460, S, S + 360, 10, 0.55);
  for (let i = 0; i < 7; i++) { const x = -60 + i * 220; o.viga('acero', [x, 244, -460], [x, 244, 460], 12, 26); for (const z of [-260, 0, 260]) o.tira('luz', [x + 110, 232, z], [120, 4, 16], { i: 26 }); }
  // Carro de los blancos: vigueta con sus motores
  for (const x of [830, 1130]) { o.caja('acero', [x + 9, 212, 0], [14, 14, 800]); for (let i = 0; i < 6; i++) o.caja('negro', [x + 9, 198, -300 + i * 120], [18, 16, 26]); }
  for (let i = -3; i <= 3; i++) { o.caja('oro', [420, S + 0.4, i * 120], [820, 0.8, 4], { sin: 'y-' }); if (i < 3) o.texto('oro', String(i + 4), [250, S + 0.6, i * 120 + 60], 30, { r: [-Math.PI / 2, 0, -Math.PI / 2], grueso: 0.3 }); } mesa(o, 'madera', 'acero', { w: 420 });
  for (const s of [-1, 1]) { o.en([330, S, s * 447], s > 0 ? Math.PI : 0, () => { o.caja('negro', [0, 108, 0], [116, 216, 6]); o.caja('azul', [0, 106, 3], [102, 208, 5]); o.caja('acero', [38, 100, 8], [4, 22, 6]); }); o.caja('madera', [560, S + 44, s * 420], [180, 6, 40]); for (const k of [-70, 70]) o.caja('acero', [560 + k, S + 21, s * 420], [6, 42, 34]); } o.obj('wall_clock', [440, 110, -446], 0, 1.6); o.obj('korean_fire_extinguisher_01', [230, S, 430], 2);
  cara(o, [1378, 170, 0], () => { o.caja('azul', [0, 0, 0], [240, 70, 5]); o.logo('blanco', LOGO, [0, 0, 2.5], 88, { grueso: 3 }); }); o.bandera('us', [900, 80, -446], 200); o.bandera('ga', [900, 80, 446], 200, { r: Math.PI });
  return { fondo: 0x1b1d20, sala: [-260, 1450, S, 260, -460, 460] };
}
