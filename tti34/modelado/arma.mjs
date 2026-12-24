// Aspecto exterior de la TTI Combat Master sobre Glock 34, la de John Wick 2. Volúmenes visuales: el interior es macizo y simplificado, sin mecanismo.
// Parte de los contornos de la 18C (misma familia y mismas medidas de armazón), con corredera, cañón, empuñadura, embudo, gatillo y miras propios, medidos en las fotos.
import { abs, max, min, hypot, atan2, sin, cos, PI, span, cylX, extrude, smin, smax, clamp, pz, capsula, rect, hunde, alza, rot } from '../../tools/util.mjs';
import { smoothstep } from '../../tools/sdf.mjs';
import { modelosDe } from '../../tools/cargador-curvo.mjs';
import { exterior } from '../../src/data/curvo.js';
import { PARTS as G18, X, Y, px, cada, HU, RTN, PAL, BT, EJES, EJE, lobulo, hombro, hueco, muelle as muelle18 } from '../../glock18/modelado/arma.mjs';
import { PARTS as PV } from '../../pitviper/modelado/arma.mjs';
import { CARGADORES, INCL, ORIGEN, LOGO, TTI } from '../datos/arma.js';
export const ESCALA = 1;
const FIN = 20.7, CI = cos(INCL), SI = sin(INCL), Z9 = exterior('9mm') + 0.05, enMag = (x, y) => { const a = x - ORIGEN[0], b = y - ORIGEN[1]; return [a * CI - b * SI, -a * SI - b * CI]; };

// ---- Corredera de 207 mm: paneles en ángulo, estrías quebradas y una ventana a cada lado ----
const PC = pz([[0, -1.128, 0.03], [0, 1.085, 0.24], [FIN, 1.085, 0.14], [FIN, -1.128, 0.04]]), INC = 0.47, sesga = (x, y) => x - INC * clamp(y, -0.72, 0.62);
/** Zonas de cada costado: marco trasero, panel central, marco delantero y ventana. En la derecha el panel es más largo, por la expulsión. */
const L = (z) => (z < 0 ? { p: [5.13, 11.5], f: 12.25, v: [13.7, 16.1], e: 16.35 } : { p: [4.8, 13.2], f: 13.85, v: [14.3, 16.6], e: 16.8 });
const banda = (x, y, z) => { const q = x - INC * y, l = L(z), F = max(l.f - q, q - 18.9), T = max(1.0 - x, q - 4.62), P = rect(q, y, ...l.p, -0.74, 0.64, 0.14); return max(-min(F, T, P), 0.95 - abs(z), y - 0.86); };
function corredera(x, y, z) {
  const az = abs(z); let d = smax(extrude(PC(x, y), z, 1.275, 0.05), hombro(y, z), 0.05); d = smax(d, (az + (x - 19.7) * 0.42 - 1.275) * 0.92, 0.04); d = smax(d, (y + (x - 20.35) * 0.8 - 1.085) * 0.78, 0.03);
  if (x > 17) d = min(d, smax(lobulo(y, z), max(17.95 - x, x - FIN + 0.05, y + 0.9, ((x - 20.6) * 0.95 - (y + 1.05) * 1.55) / 1.82), 0.05)); if (d > 0.4) return d;
  const l = L(z), q = sesga(x, y), abajo = y < -0.74;
  d = hunde(d, banda(x, y, z), 0.045, 0.012); { const P = rect(x - INC * y, y, ...l.p, -0.74, 0.64, 0.14); d = hunde(d, max(abs(P) - 0.02, 0.95 - az), 0.075, 0.012); }
  // Estrías: arriba finas y quebradas; en el borde de abajo, muescas anchas
  if (az > 0.8 && y < 0.98) { const w = q - 0.63 * Math.round(q / 0.63), r = q > 1.15 && q < 4.5, f = q > l.e && q < 18.75; if (r || f) d = hunde(d, max(abs(w) - (abajo ? 0.165 : r ? 0.12 : 0.05), -1.2 - y), abajo ? 0.1 : 0.075, 0.014); else if (abajo && q > l.f + 0.3 && q < 18.75) d = hunde(d, abs(w) - 0.165, 0.1, 0.014); }
  d = smax(d, -max(rect(x - INC * y, y, ...l.v, -0.34, 0.6, 0.12), 0.45 - az), 0.02); d = hunde(d, max(abs(rect(x - INC * y, y, ...l.v, -0.34, 0.6, 0.12) - 0.05) - 0.05, 0.9 - az), 0.04, 0.02);                    // ventanas: dejan ver el cañón
  d = hunde(d, max(rect(x, z, 11.3, 18.7, -0.42, 0.42, 0.12), 0.7 - y), 0.06, 0.02); for (let i = 0; i < 3; i++) d = hunde(d, max(abs(z - (i - 1) * 0.24) - 0.022, 11.6 - x, x - 18.4, 0.7 - y), 0.085, 0.008);                         // techo aligerado, con tres líneas contra el brillo
  d = smax(d, -max(rect(x, y, 7.6, 10.42, 0.02, 3, 0.1), -0.6 - z), 0.015); d = hunde(d, max(rect(x, y, 7.4, 10.62, -0.12, 3, 0.16), 0.9 - z), 0.03, 0.012);
  d = smax(d, -max(cylX(x, y, z, 7.6, 22, 0, 0, 0.7)), 0.02); d = smax(d, -span(x, y, z, 7.62, 17.7, -2, 0.42, -0.94, 0.94, 0.08), 0.03); d = smax(d, -cylX(x, y, z, 16, 22, -1.36, 0, 0.36), 0.015);
  d = smax(d, -max(rect(x, y, 5.62, 7.72, 0.29, 0.62, 0.03), 1.1 - z), 0.01); d = smax(d, -span(x, y, z, -0.5, 0.13, -1.3, 0.8, -0.78, 0.78, 0.06), 0.01);
  if (y < -0.9) { d = smax(d, -max(rect(x, y, X(955), X(868), -2, Y(271), 0.03), 0.98 - az), 0.02); d = smax(d, -max((Y(283) + clamp((x - X(868)) * -0.075 + 0.12, 0, 0.12)) - y, X(868) - x, x - X(700), 0.98 - az), 0.02); }
  return d;
}
// ---- Cañón cobrizo, con la boca rebajada ----
function canon(x, y, z) {
  const r = hypot(y, z); let d = cylX(x, y, z, 8, 20.95, 0, 0, 0.662, 0.05); let b = smax(span(x, y, z, 7.64, 10.38, -0.75, 1.075, -0.84, 1.16, 0.05), hombro(y, z), 0.05); b = smax(b, -max(rect(x, y, 7, 7.9, 0.5, 2, 0.05), abs(z) - 0.08), 0.02); b = hunde(b, max(abs(x - 10.12) - 0.018, 0.6 - y), 0.02, 0.006); d = smin(d, b, 0.06);
  const th = atan2(z, y); d = smax(d, -max(r - 0.44 - 0.018 * cos(6 * (th + x * 0.25)), 14.6 - x), 0.012); return smax(d, -(r - 0.54 + (20.95 - x) * 0.55) * 0.87, 0.02);
}
const muelle = (x, y, z) => muelle18(9.8 + (x - 9.8) / 1.2, y, z);

// ---- Armazón: empuñadura sin surcos, punteada entera a mano ----
const FT = px([[1826, 285, 0.02], [87, 285, 0.03], [86, 330, 0.5], [97, 390, 0.4], [135, 416, 0.25], [330, 419, 0.3], [600, 430, 0.5], [695, 432, 0.5], [735, 455, 0.4], [753, 495, 0.4], [753, 640, 0.4], [738, 682, 0.12], [747, 700, 0.1], [1092, 708, 0.5], [1160, 684, 0.6], [1212, 655, 0.5], [1246, 700, 0.5], [1300, 860, 2], [1396, 1100, 2], [1455, 1240, 0.1], [1880, 1238, 0.5], [1943, 1185, 0.4], [1937, 1108, 0.6], [1850, 900, 3], [1752, 715, 2], [1704, 590, 1], [1688, 490, 0.8], [1702, 420, 0.8], [1765, 364, 0.6], [1818, 354, 0.2], [1842, 325, 0.2], [1840, 290, 0.08]]);
const azar = (i, j, k) => { const s = sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
/** Punteado hecho con soldador: hoyos juntos e irregulares. */
const puntos = (a, b) => { const u = a / 0.105, v = b / 0.105, i = Math.floor(u), j = Math.floor(v); let m = 9; for (let p = -1; p < 2; p++) for (let q = -1; q < 2; q++) m = min(m, hypot(i + p + 0.15 + azar(i + p, j + q, 1) * 0.7 - u, j + q + 0.15 + azar(i + p, j + q, 2) * 0.7 - v)); return 1 - min(1, m * 1.5) * 2; };
const ZG = pz([[6.05, -2.55, 0.3], [2.15, -2.4, 0.45], [1.95, -3.9, 0.6], [0.7, -5.0, 0.3], [-3, -8.8, 0.1], [-3, -10.3, 0.1], [7, -10.3, 0.1], [7, -6.1, 0.2], [5.95, -5.5, 0.3]]), LG = [X(1690), Y(1016)], logoP = (x, y) => rect(x, y, LG[0] - 0.5, LG[0] + 0.5, LG[1] - 0.42, LG[1] + 0.42, 0.16), chapa = (x, y) => rect(x, y, X(1770), X(1540), Y(1140), Y(1070), 0.14);
const pulgar = (x, y) => pz4(x, y), pz4 = pz([[12.7, -1.42, 0.12], [10.75, -1.42, 0.12], [10.5, -2.05, 0.15], [12.7, -2.36, 0.15]]);
const punteo = (x, y, z) => { const az = abs(z), [a, b] = BT(x, y); return max(min(max(ZG(x, y), -(max(abs(a) - 0.5, abs(b) - 0.58)), 0.02 - (z < 0 ? logoP(x, y) : chapa(x, y))), max(pz4(x, y), 0.95 - az)), -FT(x, y) - 1.3 > 0 ? 0.9 - az : -9); };
const agarre = (x, y) => smoothstep(-2.6, -3.9, y) * smoothstep(7.2, 6.0, x);
function armazon(x, y, z) {
  const az = abs(z), f = FT(x, y); if (f > 0.7) return f; const t = agarre(x, y), g = smoothstep(6.5, 7.3, x) * smoothstep(-2.75, -3.2, y), w = 1.27 + 0.2 * t - 0.45 * g;
  let d = extrude(f, z, w, 0.09 + 0.42 * t * smoothstep(-2.9, -4.4, y)); d = smax(d, -(HU(x, y) - 0.05 * smoothstep(0.5, 0.82, az)), 0.05); if (d > 0.5) return d;
  if (x > 11.5) { d = hunde(d, max(X(590) - x, Y(399) - y, 0.7 - az), 0.075, 0.03); d = hunde(d, max(X(588) - x, abs(y - Y(352)) - 0.015, 0.7 - az), 0.115, 0.01); d = hunde(d, max(X(584) - x, x - X(112), abs(y - Y(384)) - 0.13, 0.6 - az), 0.24, 0.02); d = smax(d, -max(abs(x - X(306)) - 0.17, y - Y(400)), 0.015); }
  d = alza(d, max(rect(x, y, X(1404), X(1243), Y(389), Y(347), 0.05), z + 0.9), 0.1, 0.05); d = smax(d, -max(RTN(x, y) - 0.035, z + 1.14), 0.015);
  { const p = punteo(x, y, z); d = hunde(d, max(abs(p) - 0.03, -9), 0.03, 0.02); if (p < 0 && f < 0.1) { const borde = f > -0.35, k = smoothstep(0, -0.06, p); d -= 0.022 * k * (borde ? puntos(z + 9, y * 1.05) : puntos(x, y)); } }
  if (z < 0) d = hunde(d, max(abs(logoP(x, y)) - 0.02, 0.9 - az), 0.03, 0.01); else d = hunde(d, max(abs(chapa(x, y)) - 0.02, 0.9 - az), 0.03, 0.01);
  d = smax(d, -span(x, y, z, 0.7, 17.4, -1.95, 0, -0.86, 0.86, 0.1), 0.02); if (x > 16) { d = smax(d, -max(lobulo(y, z) - 0.03, 17.9 - x), 0.015); d = smax(d, -cylX(x, y, z, 15, 20, -1.36, 0, 0.42), 0.015); }
  d = smax(d, -hueco(x, y, z), 0.02); { const [u, s] = enMag(x, y); if (s > 10.6) d = smax(d, -(rect(u, z, -1.93, 1.93, -Z9, Z9, 0.2) - (s - 10.7) * 0.28) * 0.95, 0.03); }
  { const [a, b] = PAL(x, y); d = smax(d, -max(rect(a, b, -0.17, 0.17, -0.46, 0.46, 0.04)), 0.012); } { const [a, b] = BT(x, y); d = smax(d, -max(rect(a, b, -0.31, 0.31, -0.43, 0.43, 0.05), z + 0.9), 0.012); }
  d = smax(d, -max(rect(x, y, X(1312), X(1205), Y(663), Y(578), 0.05), 1.18 - z), 0.012); d = smax(d, -extrude(TP(x, y) - 0.05, z, 0.42, 0.04), 0.012); for (const [a, b, r] of EJES) d = smax(d, -max(abs(hypot(x - a, y - b)) - r - 0.02, 1.0 - az), 0.02);
  return min(d, max(rect(x, y, 8.3, 17.3, -1.5, -1.0, 0.02), abs(az - 0.885) - 0.04));
}
/** Embudo de recarga: collar que abraza el final de la empuñadura y se abre hacia abajo. */
function brocal(x, y, z) {
  const [u, s] = enMag(x, y), k = smoothstep(-10.35, -11.75, y), e = 0.1 + 0.34 * k; let d = smax(rect(u, z, -2.62 - e, 2.44 + e * 1.15, -1.52 - e, 1.52 + e, 0.5), max(y + 10.3 + (x - 1.2) * 0.03, -11.95 - y), 0.09); if (d > 0.4) return d;
  d = hunde(d, max(abs(y + 10.95 + (x - 1.2) * 0.03) - 0.025, 1.2 - max(abs(z), abs(u) - 1)), 0.03, 0.012); d = smax(d, -max(FT(x, y) - 0.02, abs(z) - 1.49), 0.02); return smax(d, -(rect(u, z, -1.95, 1.95, -Z9 - 0.02, Z9 + 0.02, 0.2) - max(0, -y - 10.75) * 0.42) * 0.9, 0.03);
}
// ---- Gatillo plano, con el seguro en rojo ----
const TP = px([[1090, 440, 0.05], [1160, 440, 0.05], [1160, 505, 0.1], [1152, 565, 0.4], [1120, 640, 0.2], [1098, 656, 0.08], [1080, 652, 0.06]]);
function gatillo(x, y, z) { const az = abs(z), p = TP(x, y); let d = extrude(p, z, 0.36, 0.05); d = smax(d, -max(p + 0.13, 0.325 - az, y + 3.15), 0.02); d = smax(d, -max(az - 0.15, y + 3.0, -0.4 - p, 7.55 - x), 0.012); for (const [a, b] of [[7.35, -3.3], [7.5, -4.3]]) d = smax(d, -max(hypot(x - a, y - b) - 0.07, 0.29 - az), 0.01); return d; }
const seguro = (X0, Y0, z) => { const x = X0 + EJE[0], y = Y0 + EJE[1], q = TP(x - 0.13, y); return extrude(max(q, y + 3.05, -4.85 - y, 7.62 - x), z, 0.115, 0.035); };
// ---- Miras: fibra verde delante, muesca negra detrás ----
const miraDel = (x, y, z) => { let d = extrude(pz1(x, y), z, 0.19, 0.03); d = smax(d, -max(rect(x, y, 19.55, 20.02, 1.36, 3, 0.05), 0), 0.02); return smax(d, -cylX(x, y, z, 19, 21, 1.52, 0, 0.085), 0.008); }, pz1 = pz([[19.2, 0.98, 0.02], [19.32, 1.68, 0.05], [20.12, 1.68, 0.05], [20.38, 0.98, 0.02]]);
const fibra = (x, y, z) => cylX(x, y, z, 19.24, 20.24, 1.52, 0, 0.08, 0.02);
const PT = pz([[0.35, 0.98, 0.02], [0.35, 1.72, 0.05], [1.35, 1.72, 0.05], [1.6, 1.45, 0.05], [2.35, 1.4, 0.05], [2.4, 0.98, 0.02]]), miraTra = (x, y, z) => { let d = extrude(PT(x, y), z, 0.86, 0.04); d = smax(d, (abs(z) + y - 2.4) * 0.7071, 0.03); d = smax(d, -max(rect(z, y, -0.17, 0.17, 1.32, 3, 0.05), x - 1.7), 0.012); d = hunde(d, max(cada(y, 0.1) - 0.018, x - 0.4, 1.1 - y), 0.03, 0.006); return smax(d, -max(hypot(x - 2.0, z) - 0.16, 1.3 - y), 0.012); };

const C = (id, sdf, b, cell, tris, mat, o = {}) => ({ id, sdf, b, cell, tris, mat, ...o }), T = 'acero_negro', N = 'polimero_negro', g = 'grabado_fino', B = 'pintura', LEMA = (t) => `<text x="2" y="34" transform="scale(1.5 1)" font-family="Bahnschrift, Arial, sans-serif" font-weight="500" font-size="44" fill="#fff">${t}</text>`, marca = { svg: TTI, vb: [0, 0, 100, 100] }, glock = { svg: LOGO, vb: [0, 0, 104, 86] };
const de18 = (id, o = {}) => ({ ...G18.find((p) => p.id === id), ...o }), SRO = PV.find((p) => p.id === 'visor'), VX = 1.6, VY = -0.63;
export const PARTS = [
  C('armazon', armazon, [-1.4, 18.7, -11.5, -0.9, -1.75, 1.75], 0.03, 340000, N, { rugoso: punteo, matRugoso: 'polimero_rugoso', decals: [rot('', ...LG, 0.74, 0.61, -1, g, glock), rot('MADE IN AUSTRIA', (X(1770) + X(1540)) / 2, (Y(1140) + Y(1070)) / 2, 1.9, 0.2, 1, g, { peso: 400 })] }),
  C('corredera', corredera, [-0.1, 20.8, -2.1, 1.2, -1.4, 1.4], 0.024, 240000, 'corredera_tti', { rugoso: banda, matRugoso: 'negro_tti', decals: [rot('', 10.65, 0.0, 1.25, 1.02, -1, B, marca), rot('', 7.65, 0.1, 4.0, 0.34, -1, B, { svg: LEMA('TARAN TACTICAL'), vb: [0, 0, 500, 40] }), rot('', 7.65, -0.34, 2.4, 0.22, -1, B, { svg: LEMA('INNOVATIONS'), vb: [0, 0, 420, 40] }), rot('', 11.95, 0.02, 1.15, 0.98, 1, B, marca), rot('', 7.75, -0.44, 5.0, 0.38, 1, B, { svg: LEMA('COMBAT MASTER'), vb: [0, 0, 500, 40] })] }),
  C('canon', canon, [7.5, 21.1, -0.9, 1.2, -0.95, 1.25], 0.022, 60000, 'cobre_dlc', { decals: [rot('', 9.35, 0.62, 0.62, 0.56, 1, g, marca), rot('9x19', 8.35, 0.5, 0.62, 0.22, 1, g, { peso: 400 })] }),
  C('muelle', muelle, [9.6, 20.5, -1.85, -0.85, -0.5, 0.5], 0.022, 18000, 'acero_claro'), de18('nucleo'), C('brocal', brocal, [-2.4, 6.6, -12.1, -10.1, -2.1, 2.1], 0.03, 40000, 'aluminio_negro'),
  C('gatillo', gatillo, [6.8, 8.25, -5.3, -2.7, -0.45, 0.45], 0.015, 20000, 'aluminio_negro', { extra: [{ nodo: 'gatillo_seguro', pivote: [...EJE, 0], sdf: seguro, b: [-0.2, 0.75, -1.4, 0.6, -0.16, 0.16], cell: 0.012, tris: 9000, mat: 'rojo_tti' }] }),
  de18('tapa'), de18('extractor'), de18('reten'), de18('palanca'), de18('boton', { mat: 'aluminio_negro' }), de18('pasadores'),
  C('mira_delantera', miraDel, [19.1, 20.5, 0.95, 1.75, -0.28, 0.28], 0.014, 8000, T, { extra: [{ sdf: fibra, b: [19.15, 20.3, 1.4, 1.65, -0.12, 0.12], cell: 0.014, tris: 3000, mat: 'fibra_verde' }] }), C('mira_trasera', miraTra, [0.25, 2.5, 0.95, 1.8, -0.95, 0.95], 0.015, 14000, T),
  { ...SRO, sdf: (x, y, z) => SRO.sdf(x - VX, y - VY, z), b: SRO.b.map((v, i) => v + (i < 2 ? VX : i < 4 ? VY : 0)), extra: SRO.extra.map((q) => ({ ...q, plano: { ...q.plano, x: q.plano.x + VX, y: q.plano.y + VY } })), decals: SRO.decals.map((q) => ({ ...q, x: q.x + VX, y: q.y + VY })) },
];
export const MODELOS = modelosDe(CARGADORES);
