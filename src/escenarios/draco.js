// Draco: galería de tiro en el sótano de una fortaleza de Transilvania, con bóveda de piedra, arcos ojivales, faroles y vigas de roble.
import * as THREE from 'three';
import { SUELO as S, polvo } from './obra.js';
/** Medio contorno ojival: puntos de un arco apuntado de ancho `w`, que arranca en `y0`. */
const ojiva = (w, y0, k = 1.25, n = 14) => { const R = w * k, a = Math.acos((R - w / 2) / R), q = Array.from({ length: n + 1 }, (_, i) => { const t = (a * i) / n; return [w / 2 - R + Math.cos(t) * R, y0 + Math.sin(t) * R]; }); return [...q, ...q.slice(0, -1).reverse().map(([x, y]) => [-x, y])]; };
export default function (o) {
  const C = 0xffb066, N = 0x9fc0e8; o.ambiente = [0x4a4d57, 0x2a2420, 1];
  o.mat('piedra', { color: 0x77726a, tex: 'piedra', escala: 330, env: 0.35 }); o.mat('sillar', { color: 0x918a7d, tex: 'hormigon', escala: 260, relieve: 1.2 }); o.mat('losa', { color: 0x5e5a55, tex: 'piedra', escala: 240, rough: 0.55, env: 0.9 }); o.mat('roble', { color: 0x4a3222, tex: 'tablas', escala: 170, rough: 0.65 }); o.mat('hierro', { color: 0x2c2d2f, metal: 0.7, rough: 0.55, tex: 'metal', escala: 120 }); o.mat('laton', { color: 0x9b7b3f, metal: 0.8, rough: 0.35, env: 1.2 }); o.mat('fuego', { color: C, luz: 3 }); o.mat('noche', { color: 0x4d6c98, luz: 0.9 }); o.mat('blanco', { color: 0xd9d2c0 }); o.mat('tinta', { color: 0x1c1b1a }); o.mat('granate', { color: 0x54201f, rough: 0.95 }); o.mat('negro', { color: 0x151414, rough: 0.95 });
  o.caja('losa', [0, S - 6, 480], [980, 12, 1720], { paso: 38 });
  // Bóveda apuntada con nervios de sillar
  const B = 880, Y = 20; const dentro = ojiva(B, Y, 0.72), fuera = [[520, Y], [520, 440], [-520, 440], [-520, Y]];
  o.perfil('piedra', [...dentro, [-B / 2, Y], [-520, Y], [-520, 440], [520, 440], [520, Y], [B / 2, Y]], 1720, [0, 0, 480], { tramos: 34 });
  for (const s of [-1, 1]) o.caja('piedra', [s * 480, -40, 480], [80, 120, 1720], { paso: 48 });
  for (let i = 0; i < 8; i++) { const z = -330 + i * 230, a = ojiva(B - 6, Y, 0.72), b = ojiva(B - 62, Y, 0.72); o.perfil('sillar', [...a, ...b.reverse()], 40, [0, 0, z]); for (const s of [-1, 1]) { o.caja('sillar', [s * 416, -34, z], [54, 132, 54]); o.caja('sillar', [s * 414, 26, z], [66, 14, 66]); o.caja('sillar', [s * 414, S + 8, z], [70, 18, 70]); } }
  // Entre pilares: a la izquierda, ventanas ojivales con luz de noche; a la derecha, toneles y armeros
  for (let i = 0; i < 7; i++) { const z = -215 + i * 230;
    { const v = ojiva(74, 44, 1.1); o.perfil('noche', [...v, [-37, -26], [37, -26]], 3, [-436, 0, z], { r: [0, Math.PI / 2, 0] }); o.perfil('sillar', [...ojiva(98, 44, 1.1), [-49, -38], [49, -38]], 14, [-436, 0, z], { r: [0, Math.PI / 2, 0], huecos: [[...v, [-37, -26], [37, -26]]] }); for (const d of [-1, 0, 1]) o.caja('hierro', [-428, 16, z + d * 18], [2.4, 92, 2.4]); for (const y of [-6, 28, 60]) o.caja('hierro', [-428, y, z], [2.4, 2.4, 72]); o.lampara([-385, 20, z], { color: N, i: 1.5, radio: 105 }); }
    if (i % 2) { for (const d of [-1, 1]) o.tubo('roble', [404, S + 34, z + d * 40], [32, 66, 32], { lados: 22 }), [8, 34, 60].forEach((y) => o.tubo('hierro', [404, S + y, z + d * 40], [33.4, 4], { lados: 22 })); }
    else { o.caja('roble', [424, -20, z], [18, 150, 132]); for (const y of [-60, 20]) o.caja('hierro', [413, y, z], [5, 5, 126]); for (let k = 0; k < 5; k++) o.caja('laton', [409, -58, z - 48 + k * 24], [5, 10, 5]); } }
  // Faroles colgados de cadenas, con luz cálida
  for (let i = 0; i < 7; i++) for (const s of [-1, 1]) { const x = s * 205, z = -215 + i * 230; o.tubo('hierro', [x, 218, z], [0.9, 170], { lados: 6 }); o.tubo('hierro', [x, 131, z], [20, 7, 7], { lados: 6 }); o.tubo('hierro', [x, 92, z], [17, 4], { lados: 6 }); for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 + Math.PI / 6; o.caja('hierro', [x + Math.cos(a) * 16, 110, z + Math.sin(a) * 16], [2, 36, 2]); } o.tubo('fuego', [x, 107, z], [4.5, 20, 2], { lados: 12 }); o.lampara([x, 100, z], { color: C, i: 2.4, radio: 135 }); }
  // Fondo de la sala, detrás de quien mira: portón de roble con herrajes y estandartes lisos
  o.caja('piedra', [0, 130, -372], [1040, 620, 30], { paso: 48 }); o.perfil('roble', [...ojiva(230, 40, 0.95), [-115, S], [115, S]], 10, [0, 0, -352]); o.perfil('sillar', [...ojiva(286, 40, 0.95), [-143, S], [143, S]], 22, [0, 0, -350], { huecos: [[...ojiva(232, 40, 0.95), [-116, S + 1], [116, S + 1]]] }); for (const y of [-62, 12, 78]) o.caja('hierro', [0, y, -345], [218, 9, 4]); o.caja('hierro', [0, 10, -345], [3, 210, 5]); for (const s of [-1, 1]) { o.tubo('laton', [s * 14, -24, -342], [6, 3], { r: [Math.PI / 2, 0, 0] }); o.caja('granate', [s * 262, 70, -350], [92, 220, 3]); o.perfil('granate', [[-46, 0], [46, 0], [0, -46]], 3, [s * 262, -40, -350]); o.tubo('laton', [s * 262, 183, -347], [2.6, 116], { r: [0, 0, Math.PI / 2] }); o.lampara([s * 200, 120, -250], { color: C, i: 1.6, radio: 120 }); }
  // Mostrador de roble y separadores de hierro forjado
  o.caja('sillar', [0, -58, 238], [820, 84, 44], { paso: 32 }); o.caja('roble', [0, -12, 234], [850, 9, 64], { paso: 40 });
  for (let i = -3; i <= 3; i++) { const x = i * 128; for (const z of [206, 262]) o.tubo('hierro', [x, 34, z], [2.2, 88], { lados: 8 }); for (const y of [6, 40, 74]) o.caja('hierro', [x, y, 234], [2, 3, 56]); for (let k = 0; k < 4; k++) o.tubo('hierro', [x, 34, 214 + k * 13], [0.9, 84], { lados: 6 }); }
  // Espaldón y blancos
  o.caja('negro', [0, 120, 1326], [1040, 600, 20], { paso: 120 }); for (const x of [-256, -128, 0, 128, 256]) { o.caja('roble', [x, 18, 1296], [86, 120, 6]); o.diana('blanco', 'tinta', x, 26, 1290, 1.8); o.tubo('hierro', [x, 130, 1290], [1.4, 110], { lados: 6 }); o.lampara([x, 110, 1210], { color: 0xffe0b8, i: 2.2, radio: 120 }); }
  for (const s of [-1, 1]) for (const z of [-1, 1]) o.caja('roble', [s * 30, -54, z * 16], [8, 92, 8], { bajo: true }); o.caja('roble', [0, -9, 0], [76, 7, 44], { bajo: true }); o.caja('hierro', [0, -80, 0], [60, 4, 4], { bajo: true }); polvo(o, { color: 0xffd6a4, fuerza: 0.45 });
  return { fondo: 0x201d1c, niebla: [800, 2500], lejos: 2600, limites: [-300, 300, -88, 225, -300, 175] };
}
