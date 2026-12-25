// Glock 19X: galería de hormigón abierta a los Karawanken, la sierra que se ve desde Ferlach. Techo volado, muros laterales escalonados y el prado alpino al fondo.
import { S, cara, mesa, marca, mats } from './piezas.js';
import LOGO from '../escenarios/logos/glock.js';
export default function (o) {
  o.cielo('immenstadter_horn', { giro: 0.4, ojo: 190, radio: 9000 }); mats(o, { hormigon: ['concrete_wall_008', 0xddd2c0, 420], suelo: ['concrete_floor_worn_001', 0xd8ccb8, 320], prado: ['sparse_grass', 0xc9cf9c, { escala: 300, funde: [2600, 5200] }], madera: ['oak_veneer_01', 0xb98a5a, 200], negro: [null, 0x1a1b1d, { rough: 0.5, metal: 0.4 }], coyote: [null, 0xb89a6c, { rough: 0.6 }], rojo: [null, 0xc8102e, { rough: 0.5 }], blanco: [null, 0xefece4, { rough: 0.7 }], luz: [null, 0xfff1dc, { luz: 5 }], tierra: ['grass_path_2', 0xd8c8a0, 340] });
  o.suelo('prado', -900, 6000, -4500, 4500, S - 4); o.suelo('suelo', -340, 460, -420, 420); o.caja('tierra', [980, S - 1, 0], [1050, 2, 760], { sin: 'y-' });
  o.caja('hormigon', [20, 190, 0], [720, 26, 900]); for (let i = 0; i < 9; i++) o.caja('madera', [20, 172, -400 + i * 100], [700, 10, 8]); for (const z of [-200, 200]) o.tira('luz', [120, 170, z], [8, 3, 300], { i: 5 }); for (const s of [-1, 1]) { o.caja('hormigon', [-60, S + 145, s * 435], [560, 290, 30]); for (let i = 0; i < 4; i++) o.caja('hormigon', [340 + i * 270, S + (230 - i * 48) / 2, s * (400 + i * 6)], [250, 230 - i * 48, 26]); }
  mesa(o, 'madera', 'negro', { w: 360 }); o.caja('coyote', [300, S + 4, 0], [16, 8, 780]);
  // Parabalas de gaviones de madera con la cumbre recortada en acero
  for (let i = 0; i < 7; i++) { const h = [120, 165, 230, 290, 215, 175, 130][i]; o.caja('madera', [1420, S + h / 2, -360 + i * 120], [60, h, 112]); o.caja('negro', [1420, S + h + 3, -360 + i * 120], [68, 6, 118]); } cara(o, [1386, 40, 0], () => o.logo('blanco', LOGO, [0, 60, 0], 104, { grueso: 3 }));
  cara(o, [1250, S, -430], () => o.bandera('at', [0, 0, 0], 180, { mastil: 430 })); for (const [x, t] of [[500, '5'], [900, '9'], [1300, '13']]) marca(o, 'blanco', x, -350, 350, { poste: 'negro', cartel: 'blanco', texto: t, lado: 372, alto: 40 }); o.obj('planter_box_01', [330, S, -360], 0); o.obj('planter_box_01', [330, S, 360], 0); o.obj('wooden_crate_02', [420, S, -330], 0.5);
  return { exterior: true, fondo: 0xb8c9d6 };
}
