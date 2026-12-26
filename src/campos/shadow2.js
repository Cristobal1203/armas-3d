// CZ Shadow 2 Carry: campo de tiro deportivo imaginado en un claro de los Cárpatos Blancos, la sierra que se alza junto a Uherský Brod: vallas de pista, taludes de hierba y hayas.
import { S, cara, mesa, mats, azar, talud, arbol, conifera, neumaticos, cubierta } from './piezas.js';
import LOGO from '../escenarios/logos/cz.js';
export default function (o) {
  o.cielo('immenstadter_horn', { giro: 1.1, k: 1, radio: 5200 });
  mats(o, { hierba: ['sparse_grass', 0x7f9250, 320], grava: ['gravel_floor_02', 0xb8b2a4, 260], pino: ['brown_planks_03', 0xb28a5c, 180], tronco: ['weathered_planks', 0x6d5a46, 120], hoja: ['aerial_grass_rock', 0x86ac3a, 150], abeto: ['aerial_grass_rock', 0x3f7a30, 150], teja: ['roof_tiles_14', 0x9a4a34, 220], blanco: [null, 0xf1f2f0, { rough: 0.75 }], azul: [null, 0x11457e, { rough: 0.6 }], rojo: [null, 0xc8171d, { rough: 0.6 }], negro: [null, 0x1c1f23, { rough: 0.55 }], acero: [null, 0x9aa0a6, { rough: 0.35, metal: 0.8 }], malla: [null, 0xe9e6da, { rough: 0.9 }] });
  talud(o, 'hierba', { x: 1470, z: 560, alto: 250, falda: 330 }); o.caja('grava', [640, S + 0.6, 0], [1500, 3, 760], { sin: 'y-' });
  // Vallas de pista en blanco, rojo y azul, con aberturas de distinta forma
  const valla = (x, z, w, h, m, hueco) => cara(o, [x, S, z], () => { const [a, b, c, d] = hueco ?? [0, 0, 0, 0]; o.caja('negro', [0, 4, 0], [w + 10, 8, 40]); for (const s of [-1, 1]) o.caja('pino', [s * w / 2, h / 2, 0], [7, h, 9]); if (!hueco) o.caja('malla', [0, h / 2 + 4, 0], [w, h - 8, 2]); else { o.caja('malla', [0, (b - d / 2) / 2 + 2, 0], [w, b - d / 2 - 4, 2]); o.caja('malla', [0, (b + d / 2 + h) / 2, 0], [w, h - b - d / 2, 2]); for (const s of [-1, 1]) { const q = w / 2 + s * a - c / 2; o.caja('malla', [-s * (w / 2 - q / 2) , b, 0], [q, d, 2]); } o.caja('pino', [-a, b - d / 2, 1], [c + 8, 5, 8]); o.caja('pino', [-a, b + d / 2, 1], [c + 8, 5, 8]); } o.caja(m, [0, h - 9, 2], [w - 6, 18, 2]); o.caja('pino', [0, h, 0], [w + 7, 6, 9]); });
  valla(620, -380, 220, 170, 'rojo'); valla(620, 380, 220, 170, 'azul'); valla(960, -470, 150, 150, 'azul'); valla(960, 470, 150, 150, 'rojo'); valla(1330, -300, 170, 128, 'rojo'); valla(1330, 300, 170, 128, 'azul');
  // Arco de las placas colgantes, con la insignia
  for (const s of [-1, 1]) { o.viga('pino', [1262, S, s * 190], [1262, 332, s * 190], 16); o.viga('pino', [1262, 262, s * 190], [1262, 330, s * 130], 9); } o.viga('pino', [1262, 328, -210], [1262, 328, 210], 18, 16); cara(o, [1262, 372, 0], () => { o.caja('blanco', [0, 0, 0], [230, 66, 5]); o.caja('azul', [-104, 0, 2.8], [22, 66, 1]); o.caja('rojo', [104, 0, 2.8], [22, 66, 1]); o.logo('negro', LOGO, [0, 0, 3], 54, { grueso: 2 }); });
  // Bastidor de las seis placas
  for (const z of [-218, 202]) { o.caja('acero', [1052, S + 18, z], [12, 8, 190]); for (const s of [-1, 1]) o.caja('negro', [1052, S + 7, z + s * 80], [60, 14, 9]); }
  // Casa del club, cubierta de teja, y línea de tiro techada
  cubierta(o, 'teja', 'pino', { x0: -250, x1: 150, z: 400, y: 190, cae: 34 }); mesa(o, 'pino', 'tronco', { w: 250 });
  for (const [x, z] of [[400, -300], [430, 310], [1160, -420], [1190, 400]]) neumaticos(o, [x, S, z], 3 + (x % 3), z); for (const [x, z] of [[760, 330], [790, -330], [1100, 330]]) o.obj('Barrel_01', [x, S, z], x); o.obj('wooden_crate_02', [500, S, 370], 0.4); o.obj('wooden_crate_02', [860, S, -390], 1.2);
  o.barra('blanco', [520, S, -590], [520, 330, -590], 4); o.bandera('cz', [580, 280, -588], 116);
  for (let i = 0; i < 15; i++) { const s = i % 2 ? 1 : -1, x = 260 + i * 105, z = s * (850 + azar(i, 2) * 220); arbol(o, 'tronco', 'hoja', [x, 90, z], 330 + azar(i, 5) * 160, i); } for (let i = 0; i < 16; i++) { const z = -900 + i * 120; (i % 3 ? conifera : arbol)(o, 'tronco', i % 3 ? 'abeto' : 'hoja', [1880 + azar(i, 7) * 160, 120, z], 360 + azar(i, 9) * 170, i); }
  return { fondo: 0xb4c4d2, exposicion: 0.5, sala: [-250, 1500, S, 400, -560, 560] };
}
