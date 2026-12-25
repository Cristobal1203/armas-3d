// Staccato HD: la galería cubierta del Staccato Ranch, en Florence (Texas): muretes de caliza blanca con canto de luz, techo de listones de madera y suelo de tarima con los números de calle.
import { SUELO as S } from './obra.js';
import { patas, blanco, estrella } from './piezas.js';
import MARCA from './logos/staccato.js';
export default function (o) {
  o.mat('tarima', { tex: 'laminate_floor_02', color: 0xe0b48c, escala: 260, rough: 0.75, gira: true }); o.mat('caliza', { tex: 'white_bricks', color: 0xfffaf0, escala: 190, relieve: 1.6 }); o.mat('acero', { color: 0x17181a, rough: 0.42, metal: 0.6 }); o.mat('listones', { tex: 'oak_veneer_01', color: 0x8a5638, escala: 180, rough: 0.8 }); o.mat('negro', { color: 0x101113, rough: 0.9 }); o.mat('hormigon', { tex: 'concrete_floor_worn_001', color: 0xd8d6d2, escala: 300 }); o.mat('pared', { color: 0xd9d4c8, rough: 0.92 }); o.mat('goma', { tex: 'rubber_tiles', color: 0x4a4a4c, escala: 160 }); o.mat('luz', { color: 0xfff6ea, luz: 7 }); o.mat('canto', { color: 0xfff4e6, luz: 4 }); o.mat('blanco', { color: 0xf2f0ea, rough: 0.6 }); o.mat('papel', { color: 0xb98d5e, rough: 0.9 }); o.mat('tinta', { color: 0x15161a, rough: 0.8 }); o.mat('vidrio', { color: 0xaebcc0, opaco: 0.16, rough: 0.04, metal: 0, env: 1.6 }); o.mat('pantalla', { color: 0x9fc0e6, luz: 1.1, alumbra: true });
  const X = 760, T = 232, L = 330;
  o.suelo('tarima', -X, X, -560, L + 70, S); o.suelo('hormigon', -X, X, L + 70, 2300, S); o.suelo('negro', -X, X, -560, 2300, T + 34, -1);
  for (let i = 0; i < 76; i++) o.caja('listones', [-X + 10 + i * 20, T + 8, -90], [11, 15, 1040], { sin: 'z-z+y+' });
  // Tubos de luz oblicuos entre los listones, como los de la galería real
  for (const [x, z] of [[-560, -330], [-330, -120], [-560, 130], [-90, -360], [120, -130], [-120, 130], [350, -350], [580, -120], [350, 120], [590, 180]]) { o.caja('acero', [x, T - 2, z], [10, 6, 170]); o.tira('luz', [x, T - 6, z], [6, 2, 166]); }
  // Calles: muretes de piedra con canto luminoso, postes negros, mesa y monitor
  for (let i = -3; i <= 3; i++) { const x = i * 190; o.caja('caliza', [x, S + 130, L + 40], [30, 260, 250]); for (const s of [-1, 1]) { o.caja('acero', [x + s * 19, S + 165, L - 92], [8, 330, 14]); o.caja('canto', [x + s * 16.2, S + 128, L - 82], [1.6, 250, 3]); } o.caja('acero', [x, S + 165, L - 97], [31, 330, 5]); }
  for (let i = -3; i < 3; i++) { const x = i * 190 + 95; o.caja('acero', [x, -6, L + 62], [150, 5, 52]); o.caja('acero', [x, -52, L + 80], [150, 90, 5]); o.caja('acero', [x - 48, 38, L + 40], [26, 18, 2.4], { r: [-0.15, 0, 0] }); o.plano('pantalla', [x - 37, 30.5, L + 37.6], [-22, 0, 0], [0, 14, 2.1]); o.caja('acero', [x - 48, 12, L + 46], [3, 36, 3]); o.tira('luz', [x, T - 24, L + 120], [120, 2, 8]); blanco(o, { papel: 'papel', tinta: 'tinta', marco: 'acero' }, [x, 42, [900, 620, 1150, 780, 560, 980][i + 3]], 190); o.caja('acero', [x, 196, 1250], [6, 5, 1900]);
    // número de calle en el suelo
    o.aro('blanco', [x, S + 0.1, L - 190], 27, 30); o.texto('blanco', String(i + 4), [x, S + 0.15, L - 190], 27, { r: [-Math.PI / 2, 0, Math.PI], grueso: 0.3 }); }
  // Galería: muros claros, pantallas de techo y parabalas
  for (const s of [-1, 1]) { o.caja('pared', [s * (X + 10), 66, 870], [20, 340, 2900]); o.caja('caliza', [s * (X - 6), -20, -200], [14, 160, 700]); }
  for (let i = 0; i < 6; i++) { const z = 620 + i * 280; o.caja('pared', [0, 205, z], [2 * X, 5, 150], { r: [0.42, 0, 0] }); o.tira('luz', [0, 214, z + 130], [1100, 2, 10], { i: 9 }); } o.caja('goma', [0, 60, 2290], [2 * X, 330, 20]); for (let i = 0; i < 9; i++) o.caja('acero', [0, S + 20 + i * 36, 2240], [2 * X, 3, 60], { r: [0.5, 0, 0] });
  // Salón de socios al otro lado del cristal
  o.en([0, 0, -560], 0, () => { o.muro('pared', -X, X, S, T + 34, 20, [[-680, -62, 420, 200], [260, -62, 420, 200]]); for (const x of [-680, 260]) { for (let i = 0; i <= 3; i++) o.caja('acero', [x + i * 140, 38, -6], [6, 200, 10]); for (const y of [-62, 138]) o.caja('acero', [x + 210, y, -6], [426, 6, 10]); o.plano('vidrio', [x, -62, -4], [420, 0, 0], [0, 200, 0]); } o.caja('listones', [0, 20, 6], [440, 240, 12]); o.caja('acero', [0, 20, 13.5], [300, 150, 3]); o.logo('blanco', MARCA, [0, 34, 15], 92, { grueso: 5 }); o.texto('blanco', 'STACCATO RANCH', [0, -38, 15], 15, { grueso: 3 }); });
  o.foco([-120, 190, -400], [-10, 30, -545], { i: 14, color: 0xfff0dc, cono: 0.7 }); o.foco([120, 190, -400], [10, 30, -545], { i: 14, color: 0xfff0dc, cono: 0.7 });
  o.suelo('tarima', -X, X, -1200, -580, S); o.suelo('negro', -X, X, -1200, -580, 220, -1); o.caja('caliza', [0, 60, -1200], [2 * X, 340, 20]); for (const s of [-1, 1]) { o.caja('pared', [s * X, 60, -890], [16, 340, 620]); o.tira('luz', [s * 470, 214, -860], [300, 2, 12]); o.obj('sofa_02', [s * 470, S, -900], 0); o.obj('modern_coffee_table_01', [s * 470, S, -780], Math.PI / 2); o.obj('mid_century_lounge_chair', [s * 630, S, -760], -s * 1.2); o.caja('pantalla', [s * 470, 70, -1187], [170, 96, 3]); }
  // Banco corrido de cuero y armas en la pared lateral
  for (const s of [-1, 1]) { o.caja('acero', [s * (X - 60), S + 20, -180], [56, 40, 380]); o.caja('listones', [s * (X - 60), S + 44, -180], [62, 8, 392]); }
  // Texas, la casa de la marca: su bandera en un costado, y la estrella solitaria de acero en el otro
  o.caja('acero', [-X + 4, 100, -150], [4, 232, 344]); o.bandera('tx', [-X + 7, 100, -150], 336, { r: Math.PI / 2 }); o.foco([-X + 230, 205, -150], [-X, 90, -150], { i: 20, color: 0xfff2e0, cono: 1 });
  o.caja('listones', [X - 4, 95, -150], [8, 230, 420]); o.aro('acero', [X - 8, 100, -150], 88, 100, 5, [0, 0, Math.PI / 2], 60); estrella(o, 'acero', [X - 12, 100, -150], 88, { giro: [0, -Math.PI / 2, 0], grueso: 5 }); o.foco([X - 230, 205, -150], [X, 90, -150], { i: 20, color: 0xfff2e0, cono: 1 });
  patas(o, 'acero'); return { fondo: 0x1b1a19, sala: [-X, X, S, T, -560, 1200], limites: [-300, 300, -88, 205, -300, 300] };
}
