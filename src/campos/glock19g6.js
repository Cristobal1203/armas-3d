// Glock 19 Gen6: sala hexagonal de abedul y turquesa: paredes de panal acústico, lucernarios de seis lados y suelo claro.
import { S, cara, mesa, mats, lamas } from './piezas.js';
import LOGO from '../escenarios/logos/glock.js';
const hexa = (r) => Array.from({ length: 6 }, (_, i) => [Math.cos((i * Math.PI) / 3) * r, Math.sin((i * Math.PI) / 3) * r]);
export default function (o) {
  mats(o, { suelo: ['large_grey_tiles', 0xe8f0f0, 360], abedul: ['plywood', 0xf0d8b0, 260], turquesa: [null, 0x3f929a, { rough: 0.7 }], claro: [null, 0xdfeaea, { rough: 0.8 }], oscuro: [null, 0x1f4f55, { rough: 0.6 }], techo: [null, 0xe6ecec, { rough: 0.9 }], goma: ['rubber_tiles', 0x66777a, 180], luz: [null, 0xffffff, { luz: 6 }], acero: [null, 0x8c989a, { rough: 0.35, metal: 0.9 }], blanco: [null, 0xf7fafa, { rough: 0.5 }] });
  o.suelo('suelo', -300, 1400, -520, 520); o.suelo('techo', -300, 1400, -520, 520, 250, -1); o.caja('goma', [1412, 75, 0], [24, 350, 1100]); o.caja('claro', [-312, 75, 0], [24, 350, 1100]); for (const s of [-1, 1]) { o.caja('claro', [300, 75, s * 532], [1220, 350, 24]); o.en([1130, 75, s * 430], s * -0.42, () => o.caja('abedul', [0, 0, 0], [620, 350, 20])); }
  // Panal en relieve en los costados: celdas a distinta profundidad
  for (const s of [-1, 1]) for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) { const x = 130 + i * 90, y = S + 60 + j * 104 + (i % 2) * 52, k = (i * 5 + j * 3) % 4; if (y > 235) continue; o.perfil(['abedul', 'turquesa', 'claro', 'abedul'][k], hexa(56), 10 + k * 9, [x, y, s * (520 - (10 + k * 9) / 2)]); }
  for (let i = 0; i < 5; i++) for (const z of [-250, 0, 250]) { const x = 120 + i * 250 + (z ? 0 : 120); o.perfil('oscuro', hexa(74), 8, [x, 246, z], { r: [Math.PI / 2, 0, 0], huecos: [hexa(66)] }); o.perfil('luz', hexa(64), 3, [x, 248, z], { r: [Math.PI / 2, 0, 0] }); o.area([x, 244, z], [110, 0, 0], [0, 0, 100], { i: 7 }); }
  mesa(o, 'abedul', 'acero', { w: 300 }); lamas(o, 'acero', 1370, 330, S, S + 110, 4); for (const x of [420, 800, 1180]) o.caja('turquesa', [x, S + 0.4, 0], [8, 0.8, 820], { sin: 'y-' }); cara(o, [1398, 205, 0], () => o.logo('blanco', LOGO, [0, 0, 0], 84, { grueso: 4 })); o.bandera('at', [-70, 90, -518], 120); 
  return { fondo: 0xc9d6d8, exposicion: 1.25, sala: [-300, 1400, S, 250, -520, 520] };
}
