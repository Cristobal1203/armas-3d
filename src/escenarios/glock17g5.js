// Glock 17 Gen5: la sede de Glock, Inc. en Smyrna (Georgia): ladrillo rojo, marquesina en cúpula, monolito con el número 6000 y verja negra.
import { SUELO as S } from './obra.js';
import { patas, verja, mata } from './piezas.js';
import MARCA from './logos/glock.js';
export default function (o) {
  o.cielo('pine_picnic', { giro: 2.4, k: 0.95, ojo: 160, radio: 4200 });
  o.mat('cesped', { tex: 'sparse_grass', tono: 0x6d8443, escala: 280, funde: [1500, 2300] }); o.mat('acera', { tex: 'concrete_tiles', tono: 0xb5aea3, escala: 260 }); o.mat('asfalto', { tex: 'asphalt_04', tono: 0x6f7072, escala: 340 }); o.mat('ladrillo', { tex: 'red_brick_03', color: 0xffd8c4, escala: 190 }); o.mat('piedra', { tex: 'beige_wall_001', tono: 0xcdc2ae, escala: 260 }); o.mat('lona', { color: 0x2c2e30, rough: 0.75 }); o.mat('negro', { color: 0x141516, rough: 0.5, metal: 0.3 }); o.mat('blanco', { color: 0xf0eee6, rough: 0.6 }); o.mat('vidrio', { color: 0x5b6b74, opaco: 0.62, rough: 0.04, env: 1.5 }); o.mat('dentro', { color: 0x2a251f, rough: 1 }); o.mat('calida', { color: 0xffd9a0, luz: 1.4, alumbra: true }); o.mat('mata', { tex: 'aerial_grass_rock', tono: 0x4c6630, escala: 160, env: 0.2 });
  o.terreno('cesped', -2300, 2300, -2300, 2300, 6, 6, () => S); o.caja('acera', [0, S + 1, 0], [760, 4, 1500]); o.caja('asfalto', [0, S + 0.8, -780], [4400, 3, 520]); for (let i = -7; i < 8; i++) o.caja('blanco', [i * 280, S + 2.6, -780], [130, 0.6, 10]);
  // Edificio: muro de ladrillo con banda clara, ventanales corridos y entrada con marquesina de lona
  o.en([0, 0, 830], Math.PI, () => {
    o.muro('ladrillo', -1900, 1900, S, S + 640, 50, [[-1500, S + 80, 980, 260], [540, S + 80, 980, 260], [-190, S, 380, 330]]); o.caja('piedra', [0, S + 650, -20], [3820, 26, 90]);
    for (const x of [-1500, 540]) { o.caja('piedra', [x + 490, S + 385, 3], [1000, 88, 10]); o.caja('piedra', [x + 490, S + 74, 6], [1000, 12, 18]); for (let i = 0; i <= 8; i++) o.caja('negro', [x + (i * 980) / 8, S + 210, -22], [7, 260, 10]); o.plano('vidrio', [x, S + 80, -24], [980, 0, 0], [0, 260, 0]); o.plano('dentro', [x, S + 80, -90], [980, 0, 0], [0, 260, 0]); for (let i = 0; i < 4; i++) o.caja('calida', [x + 130 + i * 240, S + 310, -70], [130, 4, 30]); }
    for (let i = 0; i <= 4; i++) o.caja('negro', [-190 + i * 95, S + 165, -30], [8, 330, 12]); o.caja('negro', [0, S + 235, -30], [380, 9, 12]); o.plano('vidrio', [-190, S, -31], [380, 0, 0], [0, 330, 0]); o.plano('dentro', [-190, S, -190], [380, 0, 0], [0, 330, 0]); o.caja('calida', [0, S + 322, -110], [300, 4, 90]);
    o.lamina('lona', (u, v) => { const a = Math.PI * u, b = (v * Math.PI) / 2; return new o.V(-Math.cos(a) * 215 * Math.cos(b * 0.96), S + 262 + Math.sin(b) * 128, 6 + Math.sin(a) * 250 * Math.cos(b * 0.96)); }, 560, 220, 26, 12); o.lamina('lona', (u, v) => { const a = Math.PI * u; return new o.V(-Math.cos(a) * 215, S + 222 + v * 40, 6 + Math.sin(a) * 250); }, 620, 40, 30, 1); o.texto('blanco', 'GLOCK, INC.', [0, S + 242, 257], 17, { grueso: 2 }); for (const s of [-1, 1]) o.tubo('negro', [s * 150, S + 112, 178], [3.4, 224]);
    o.logo('negro', MARCA, [-760, S + 525, 2], 190, { grueso: 9 }); for (const x of [-1300, -900, -620, 640, 1000, 1400]) mata(o, 'mata', [x, S, 70], 70, 9);
  });
  // Monolito de la entrada, verja y banderas
  o.en([-330, 0, 400], Math.PI + 0.28, () => { o.caja('piedra', [0, S + 118, 0], [128, 236, 44]); o.caja('acera', [0, S + 5, 0], [170, 10, 80]); o.logo('negro', MARCA, [0, S + 172, 22], 84, { grueso: 3 }); o.texto('negro', 'GLOCK, INC.', [0, S + 92, 22], 10, { grueso: 2 }); o.texto('negro', '6000', [0, S + 66, 22], 12, { grueso: 2 }); }); for (let i = 0; i < 12; i++) o.bola('piedra', [-430 + i * 18, S + 8, 350 + Math.sin(i * 2) * 10], 11 + (i % 3) * 3, 9, 7);
  for (const s of [-1, 1]) { verja(o, 'negro', s * 430, s * 1500, 520, 210, 16); for (const x of [430, 960, 1500]) { o.caja('ladrillo', [s * x, S + 120, 520], [60, 240, 60]); o.caja('piedra', [s * x, S + 246, 520], [72, 12, 72]); } }
  for (const [x, c] of [[250, 'us'], [430, 'ga'], [610, 'at']]) o.bandera(c, [x, S, 700], 150, { mastil: 310, viento: 0.35 });
  for (const [x, r] of [[-700, Math.PI / 2], [560, -Math.PI / 2]]) o.obj('covered_car', [x, S + 2, -690], r); o.obj('street_lamp_01', [330, S, -440], 0, 1.3); patas(o, 'negro');
  return { exterior: true, fondo: 0xb9c1c4, limites: [-340, 340, -88, 210, -340, 340] };
}
