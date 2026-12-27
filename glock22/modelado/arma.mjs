// Aspecto exterior de la Glock 22 Gen5. Volúmenes visuales: el interior es macizo y simplificado, sin mecanismo.
// Reutiliza las piezas de la 17 Gen5; cambian la corredera, más ancha, el ánima del cañón y las marcas.
import { abs, max, hypot, smax, rot } from '../../tools/util.mjs';
import { smoothstep } from '../../tools/sdf.mjs';
import { modelosDe } from '../../tools/cargador-curvo.mjs';
import { PARTS as G5, ESCALA } from '../../glock17g5/modelado/arma.mjs';
import { CARGADORES, LOGO } from '../datos/arma.js';
const de = (id) => G5.find((p) => p.id === id), g = 'grabado_fino', fino = { peso: 400 }, logo = { svg: LOGO, vb: [0, 0, 104, 86] };
/** Ensancha por fuera, 1 mm por lado, sin tocar el interior: el hueco del cañón y el del armazón quedan igual. */
const ancha = (f) => (x, y, z) => f(x, y, z - Math.sign(z) * 0.1 * smoothstep(0.98, 1.36, abs(z)));
const corredera = ancha(de('corredera').sdf), canon0 = de('canon').sdf, canon = (x, y, z) => { const r = hypot(y, z); return smax(canon0(x, y, z), -max(r - 0.505, 15.6 - x), 0.012); };
const CAMBIA = {
  corredera: { sdf: corredera, b: [-0.1, 18.8, -2.1, 1.25, -1.5, 1.5], decals: [rot('', 12.2, -0.1, 1.1, 0.91, -1, g, logo), rot('22', 10.66, -0.14, 0.62, 0.52, -1, g, fino), rot('Gen5', 9.8, -0.25, 0.86, 0.3, -1, g, fino), rot('AUSTRIA', 8.25, -0.18, 1.42, 0.3, -1, g, fino), rot('.40', 6.5, -0.16, 0.5, 0.36, -1, g, fino), rot('', 5.1, -0.35, 0.44, 0.36, 1, g, logo)] },
  canon: { sdf: canon, decals: [rot('.40', 9, 0.3, 0.42, 0.24, 1, g, fino)] },
};
export const PARTS = G5.map((p) => ({ ...p, ...CAMBIA[p.id] }));
export const MODELOS = modelosDe(CARGADORES);
export { ESCALA };
export { FUENTE, MATERIALES } from '../../glock17g5/modelado/arma.mjs'; // mismo acabado de fábrica que la 17 Gen5
