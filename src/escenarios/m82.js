// Barrett M82A1: campo exterior de larga distancia entre montañas, con torre de observación y blancos de acero.
import * as THREE from 'three';
import { SUELO as S, relieve, cielo } from './obra.js';
import MARCA from './logos/barrett.js';
export default function (o) {
  const SOL = [-0.62, 0.5, 0.34]; o.ambiente = [0x8fa9c6, 0x6b5a44, 0.75]; o.sol(SOL, { color: 0xffe2b8, i: 2.1 });
  o.mat('tierra', { color: 0x8c7a58, tex: 'tierra', escala: 520, env: 0.25 }); o.mat('roca', { color: 0x77705f, tex: 'tierra', escala: 1700, env: 0.2 }); o.mat('losa', { color: 0x9a978f, tex: 'hormigon', escala: 360 }); o.mat('acero', { color: 0x4a4d4c, metal: 0.6, rough: 0.9, tex: 'metal', escala: 180 }); o.mat('madera', { color: 0x86653f, tex: 'tablas', escala: 190 }); o.mat('blanco', { color: 0xe4e2da, rough: 0.6 }); o.mat('chapa', { color: 0x59605c, tex: 'chapa', escala: 170, metal: 0.4 }); o.mat('saco', { color: 0xa08d66, tex: 'tierra', escala: 60 }); o.mat('vidrio', { color: 0x9db8c8, opaco: 0.3, rough: 0.05, env: 1.4 });
  const h = (x, z) => { const r = Math.hypot(x, z - 300), llano = THREE.MathUtils.smoothstep(r, 1500, 4200), calle = THREE.MathUtils.smoothstep(Math.abs(x + 120), 420, 1700); return S - 6 + relieve(x / 420, z / 420, 4) * 26 * Math.min(1, r / 900) + llano * calle * relieve(x / 1500 + 5, z / 1500, 5) * 900; };
  const monte = (x, z) => { const r = Math.hypot(x, z), k = THREE.MathUtils.smoothstep(r, 3000, 7200), a = relieve(x / 2300 + 3, z / 2300 + 8, 6), c = 1 - Math.abs(2 * relieve(x / 3100 + 1, z / 3100, 6) - 1); return -260 + k * (a * 900 + c * c * 2900) * (z > 2000 ? 0.8 : 1); };
  o.terreno('tierra', -3600, 3600, -2600, 5200, 88, 96, h); o.terreno('roca', -9500, 9500, -8500, 9800, 110, 110, monte);
  // Puesto de tiro: losa, murete, pérgola y sacos
  o.caja('losa', [0, S - 8, 40], [900, 16, 640]); o.caja('losa', [0, S + 22, 352], [900, 44, 16]); for (let i = 0; i < 9; i++) o.caja('losa', [-400 + i * 100, S + 0.4, 40], [1.5, 1, 640], { paso: 200 });
  for (const x of [-410, 410]) for (const z of [-250, 60]) { o.caja('acero', [x, 60, z], [14, 320, 14]); o.caja('losa', [x, S + 10, z], [40, 20, 40]); } for (const z of [-250, 60]) o.caja('acero', [0, 226, z], [850, 16, 12]); for (let i = 0; i < 9; i++) o.caja('madera', [-400 + i * 100, 240, -95], [9, 14, 400]); o.caja('chapa', [0, 251, -200], [880, 6, 210]);
  for (let i = 0; i < 7; i++) for (let j = 0; j < 2; j++) o.pon('saco', new THREE.SphereGeometry(1, 14, 10).scale(27, 9, 15), [-330 + i * 47 + j * 20, S + 52 + j * 15, 350], [0, (i % 3) * 0.08, 0]);
  for (const x of [250, 330]) { o.caja('madera', [x, -36, 215], [66, 6, 150]); for (const z of [155, 275]) o.caja('acero', [x, -68, z], [50, 60, 6]); }
  // Torre de observación
  { const X = -640, Z = 1150, y0 = h(X, Z); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) o.caja('acero', [X + a * 75, y0 + 210, Z + b * 75], [13, 440, 13]); for (let i = 0; i < 3; i++) for (const s of [-1, 1]) { o.caja('acero', [X + s * 75, y0 + 75 + i * 140, Z], [6, 206, 6], { r: [0.82, 0, 0] }); o.caja('acero', [X, y0 + 75 + i * 140, Z + s * 75], [206, 6, 6], { r: [0, 0, 0.75] }); }
    o.caja('madera', [X, y0 + 436, Z], [230, 12, 230]); o.caja('chapa', [X, y0 + 482, Z], [200, 80, 200]); o.caja('vidrio', [X, y0 + 558, Z], [192, 70, 192]); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) o.caja('acero', [X + a * 97, y0 + 556, Z + b * 97], [8, 80, 8]); o.caja('chapa', [X, y0 + 602, Z], [270, 12, 270], { r: [0.06, 0, 0] }); }
  // Blancos de acero, cada vez más lejos, y espaldones
  for (const [x, z, k] of [[-60, 950, 1], [170, 1500, 1.25], [-250, 2100, 1.5], [90, 2800, 1.8]]) { const y = h(x, z); for (const s of [-1, 1]) o.caja('acero', [x + s * 42 * k, y + 60 * k, z], [5, 125 * k, 5]); o.caja('acero', [x, y + 122 * k, z], [96 * k, 6, 6]); o.tubo('blanco', [x, y + 72 * k, z], [28 * k, 3], { r: [Math.PI / 2, 0, 0], lados: 32 }); for (const s of [-1, 1]) o.tubo('acero', [x + s * 14 * k, y + 108 * k, z], [0.9, 26 * k]); }
  for (let i = 0; i < 5; i++) { const z = 700 + i * 520; for (const s of [-1, 1]) o.caja('blanco', [-120 + s * 330, h(-120 + s * 330, z) + 24, z], [9, 60, 9]); }
  // Manga de viento
  { const m = new THREE.Mesh(new THREE.CylinderGeometry(5, 11, 78, 14, 4, true).rotateZ(-Math.PI / 2).translate(40, 0, 0), o.suelto(new THREE.MeshBasicMaterial({ color: 0xc8632a, side: THREE.DoubleSide }))); m.position.set(330, h(330, 560) + 250, 560); o.tubo('acero', [330, h(330, 560) + 125, 560], [2.4, 256]); o.mueve(m, (t, q) => q.rotation.set(0, 0.35 + Math.sin(t * 0.7) * 0.16, -0.14 + Math.sin(t * 1.6) * 0.05)); }
  for (const s of [-1, 1]) o.caja('acero', [s * 28, -52, 0], [7, 97, 30], { bajo: true }); o.caja('madera', [0, -80, 0], [66, 5, 34], { bajo: true });
  cielo(o, { sol: SOL, alto: 0x3d6ba6, bajo: 0xbfcbd2, brillo: 0xffe6c2, nubes: 0.55, fuerza: 0.85 });
  // Logotipo de la casa
  o.letrero({ svg: MARCA, panel: 'chapa', marco: 'acero', logo: 'blanco', p: [-215, 70, 470], ancho: 170, postes: S - 20 });
  o.letrero({ svg: MARCA, panel: 'chapa', marco: 'acero', logo: 'blanco', p: [0, 178, -240], ancho: 260, mira: 1, cuelga: 222 });
  return { fondo: 0xa9b7c0, niebla: [2200, 11500], lejos: 16000, limites: [-380, 380, -88, 200, -330, 320] };
}
