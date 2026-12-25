// Staccato HD: bahía de acero al aire libre del rancho de Florence (Texas): línea cubierta de vigas, muros de caliza y taludes de tierra clara bajo el cielo del Hill Country.
import { S, cara, mesa, marca, talud, traviesas, cubierta, azar } from './piezas.js';
import { estrella, mata } from '../escenarios/piezas.js';
import MARCA from '../escenarios/logos/staccato.js';
export default function (o) {
  o.cielo('goegap', { giro: 2.2, ojo: 200, radio: 9000 }); o.mat('tierra', { tex: 'dry_ground_01', color: 0xe8d2b0, escala: 330, sinSombra: true }); o.mat('grava', { tex: 'gravel_floor_02', color: 0xf0e2c8, escala: 260 }); o.mat('caliza', { tex: 'white_bricks', color: 0xfff4e0, escala: 200, relieve: 1.6 }); o.mat('madera', { tex: 'weathered_planks', color: 0xc99a6c, escala: 240 }); o.mat('acero', { color: 0x17181a, rough: 0.45, metal: 0.6 }); o.mat('chapa', { tex: 'corrugated_iron', color: 0x8d9296, escala: 220 }); o.mat('blanco', { color: 0xf2efe6, rough: 0.7 }); o.mat('goma', { color: 0x1c1d1f, rough: 0.9 }); o.mat('verde', { tex: 'forest_leaves_02', color: 0x9aa868, escala: 90 }); o.mat('oxido', { tex: 'rusty_metal_02', color: 0xc98a5c, escala: 160 });
  talud(o, 'tierra', { x: 1430, z: 500, alto: 300 }); o.caja('grava', [620, S - 1, 0], [1620, 2, 960], { sin: 'y-' }); o.suelo('grava', -700, -190, -900, 900);
  cubierta(o, 'chapa', 'madera', { z: 400, y: 182 }); mesa(o, 'madera', 'acero', { w: 340 }); for (const s of [-1, 1]) { o.caja('caliza', [40, S + 55, s * 330], [260, 110, 34]); o.caja('madera', [40, S + 114, s * 330], [270, 8, 46]); }
  // Muros bajos de piedra que cierran la bahía, con la marca y la estrella solitaria
  for (const s of [-1, 1]) { o.caja('caliza', [760, S + 75, s * 470], [1000, 150, 30]); o.caja('madera', [760, S + 154, s * 470], [1010, 8, 42]); for (let i = 0; i < 4; i++) mata(o, 'verde', [420 + i * 260 + azar(i, s) * 80, S + 150, s * 540], 34 + azar(s, i) * 22); }
  traviesas(o, 'madera', 1400, -330, 330, 168, { poste: 'acero' }); cara(o, [1384, 14, 0], () => { o.caja('acero', [0, 0, 0], [250, 84, 4]); o.logo('blanco', MARCA, [0, 0, 2], 190, { grueso: 3 }); });
  cara(o, [1200, S, 430], () => { o.bandera('tx', [0, 0, 0], 190, { mastil: 460 }); }); cara(o, [1200, S, -430], () => { o.bandera('us', [0, 0, 0], 190, { mastil: 460, viento: 0.2 }); });
  // Soporte de la estrella giratoria y pórtico del gong
  o.barra('acero', [912, S, 250], [912, 90, 250], 5); o.barra('acero', [912, S + 4, 210], [912, S + 4, 290], 4); o.tubo('acero', [908, 90, 250], [11, 10], { r: [0, 0, Math.PI / 2] }); for (const z of [-150, -30]) o.barra('oxido', [1360, S, z], [1360, 262, z], 5); o.barra('oxido', [1360, 258, -156], [1360, 258, -24], 5);
  for (const [x, t] of [[400, '4'], [760, '7'], [1100, '11']]) marca(o, 'blanco', x, -300, 300, { poste: 'acero', cartel: 'blanco', texto: t, lado: 330 });
  cara(o, [1090, S + 76, -455], () => {}); estrella(o, 'oxido', [700, 30, -452], 46, { grueso: 5 }); estrella(o, 'oxido', [700, 30, 452], 46, { giro: [0, Math.PI, 0], grueso: 5 });
  o.obj('Barrel_01', [560, S, -330], 0.4); o.obj('Barrel_01', [598, S, -376], 1.7); o.obj('barrel_03', [640, S, 350], 2); o.obj('wooden_picnic_table', [-90, S, 640], 0.3); o.obj('ammo_box', [66, -5.4, 96], 0.5); o.obj('ammo_box', [84, -5.4, 116], 0.2);
  return { exterior: true, exposicion: 1, fondo: 0xb9cbd8, lejos: 40000 };
}
