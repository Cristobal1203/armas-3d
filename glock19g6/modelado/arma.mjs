// Aspecto exterior de la Glock 19 Gen6. Volúmenes visuales: el interior es macizo y simplificado, sin mecanismo.
// Es la 17 Gen6 con la corredera 12 mm más corta y la empuñadura 11 mm más baja; por delante comparten armazón, como se ve en las fotos.
import { abs, max, min, cos, sin, smax, rect, rot } from '../../tools/util.mjs';
import { smoothstep } from '../../tools/sdf.mjs';
import { modelosDe } from '../../tools/cargador-curvo.mjs';
import { muelle, nucleo, extractor } from '../../glock18/modelado/arma.mjs';
import * as G from '../../glock17g6/modelado/arma.mjs';
import { CARGADORES, INCL, ORIGEN, LOGO } from '../datos/arma.js';
const CI = cos(INCL), SI = sin(INCL);
/** Lo que se quita a lo largo de la corredera, en su tramo liso, y a lo largo de la empuñadura. */
export const CORTO = 1.2, BAJO = 1.1, TRAMO = 11.5;
const largo = (x) => (x > TRAMO ? x + CORTO : x);
/** Profundidad de la empuñadura: entre 4,1 y 7,5 cm la forma se encoge poco a poco; la textura conserva su tamaño. */
const baja = (x, y) => BAJO * smoothstep(4.1, 7.5, -(x - ORIGEN[0]) * SI - (y - ORIGEN[1]) * CI), forma = (f) => (x, y, z) => { const t = y < -4 && x < 7.4 ? baja(x, y) : 0; return f(x - t * SI, y - t * CI, z, x, y); };
/** Por delante, el armazón abraza el frente redondo de la corredera, que queda casi a ras. */
const base = forma(G.armazon), armazon = (x, y, z) => { const d = base(x, y, z); return x > 15 ? smax(d, -max(G.lobulo(y, z) - 0.04, 16.0 - x), 0.02) : d; }, rugoso = forma(G.rugoso);
function corredera(x, y, z) { // la esquina baja de la ventana es más redonda que en la 17
  const d = G.corredera(largo(x), y, z); return x > 9.6 && x < 10.8 && y < 0.7 && z > 0.7 ? min(d, max(-rect(x, y, 5, 10.42, 0.04, 3, 0.42), rect(x, y, 9.8, 10.5, -0.05, 0.6, 0.02), 1.02 - z, z - 1.236)) : d;
}
const canon = (x, y, z) => G.canon(largo(x), y, z), miraDel = (x, y, z) => G.miraDel(x + CORTO, y, z);
const KM = 1.14, muelleC = (x, y, z) => muelle(9.7 + (x - 9.7) * KM, y, z) / KM;

const C = (id, sdf, b, cell, tris, mat, o = {}) => ({ id, sdf, b, cell, tris, mat, ...o }), T = 'acero_negro', N = 'polimero_negro', S = 'tenifer', g = 'grabado_fino', plano = (x, y, z, w, h, r) => ({ mat: 'punto_blanco', plano: { x, y, z, w, h, r } });
const fina = (t, x, w, h, o = {}) => rot(t, x, -0.12, w, h, -1, g, { peso: 400, ...o }), abajo = (x, y) => [x + BAJO * SI, y + BAJO * CI], logo = { svg: LOGO, vb: [0, 0, 104, 86] }, PL = abajo(1.75, -9.22), PM = abajo(1.75, -9.5);
export const PARTS = [
  C('armazon', armazon, [-1.3, 17.45, -10.65, -0.95, -1.75, 1.75], 0.03, 320000, N, { rugoso, matRugoso: 'goma', decals: [rot('', ...abajo(...G.LG), 0.84, 0.69, -1, g, logo), rot('MADE IN AUSTRIA', ...PL, 1.8, 0.17, 1, g, { peso: 400 }), rot('GLOCK Ges.m.b.H.', ...PM, 1.7, 0.17, 1, g, { peso: 400 })] }),
  C('corredera', corredera, [-0.1, 17.6, -2.35, 1.25, -1.4, 1.4], 0.021, 205000, S, { decals: [fina('', 11.45, 1.15, 0.95, logo), fina('19', 10.0, 0.42, 0.46), fina('Gen6', 9.2, 0.8, 0.28), fina('AUSTRIA', 7.5, 1.35, 0.28), fina('9x19', 5.62, 0.8, 0.38), rot('', 5.1, -0.35, 0.44, 0.36, 1, g, logo)] }),
  C('placa_optica', G.tapaOptica, [2, 7, 0.8, 1.25, -1.05, 1.05], 0.016, 14000, S),
  C('canon', canon, [7.5, 17.8, -0.9, 1.2, -0.95, 1.25], 0.022, 48000, T, { decals: [rot('9x19', 9, 0.4, 0.62, 0.22, 1, g, { peso: 400 })] }),
  C('muelle', muelleC, [9.6, 17.6, -1.85, -0.85, -0.5, 0.5], 0.022, 16000, 'acero_claro'), C('nucleo', nucleo, [0.8, 5.3, -1.85, -1.1, -0.85, 0.85], 0.03, 5000, N),
  C('gatillo', G.gatillo, [6.88, 8.9, -5.05, -2.6, -0.45, 0.45], 0.0115, 46000, 'polimero_liso', { extra: [{ nodo: 'gatillo_seguro', pivote: [...G.EJE, 0], sdf: G.seguro, b: [-1.0, 1.2, -1.65, 0.3, -0.2, 0.2], cell: 0.009, tris: 26000, mat: 'polimero_liso' }, { sdf: G.eje(G.EJE, 0.09, 0.365), b: [7.77, 8.07, -3.41, -3.11, -0.42, 0.42], cell: 0.014, tris: 1500, mat: 'acero_claro' }] }),
  C('tapa', G.tapa, [-0.12, 0.2, -1.2, 0.75, -0.9, 0.9], 0.012, 24000, S), C('extractor', extractor, [5.55, 7.8, 0.2, 0.7, 0.85, 1.35], 0.016, 5000, T),
  C('reten', G.reten, [4.7, 6.0, -1.95, -0.95, -1.62, 1.62], 0.018, 14000, T), C('palanca', G.palanca, [8.9, 10, -2.4, -1.2, -1.45, 1.45], 0.02, 8000, T), C('boton', G.boton, [4.7, 6.1, -5.1, -3.9, -1.75, -0.85], 0.016, 12000, N), C('pasadores', G.pasadores, [1.7, 8.6, -3.85, -1.85, -1.5, 1.5], 0.022, 6000, T),
  C('mira_delantera', miraDel, [16.0, 17.0, 0.95, 1.55, -0.3, 0.3], 0.015, 4000, N, { extra: [plano(17.42 - CORTO, 1.27, 0, 0.21, 0.21, 1)] }),
  C('mira_trasera', G.miraTra, [0.7, 2, 0.95, 1.65, -0.95, 0.95], 0.016, 8000, N, { extra: [plano(0.905, 1.17, 0, 0.58, 0.05, 0), plano(0.94, 1.33, 0.262, 0.05, 0.32, 0), plano(0.94, 1.33, -0.262, 0.05, 0.32, 0)] }),
];
export const MODELOS = modelosDe(CARGADORES);
export const ESCALA = 1;
export { FUENTE, MATERIALES } from '../../glock17g6/modelado/arma.mjs'; // mismo acabado de fábrica que la 17 Gen6
