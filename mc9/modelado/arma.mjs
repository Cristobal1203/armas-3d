// Aspecto exterior de la familia Canik METE MC9. Volúmenes visuales sacados de fotos: el interior es macizo y simplificado, sin mecanismo.
import { abs, max, min, hypot, atan2, sin, cos, PI, span, cylX, extrude, smin, smax, pz, discoZ, discoY, capsula, rect, hunde, alza, resorteX, rot } from '../../tools/util.mjs';
import { modelosDe } from '../../tools/cargador-curvo.mjs';
import { exterior } from '../../src/data/curvo.js';
import { CARGADORES, INCL, ORIGEN } from '../datos/arma.js';
const CI = cos(INCL), SI = sin(INCL), ZM = exterior('9mm') + 0.04;
const enMag = (x, y) => { const a = x - ORIGEN[0], b = y - ORIGEN[1]; return [a * CI - b * SI, -a * SI - b * CI]; };
/** Contornos en píxeles de las fotos de referencia: la 5 (MC9) y la 1 (MC9L). Boca a la izquierda. */
const f5 = (l) => l.map(([a, b, r]) => [(611 - a) / 32.7, (87 - b) / 32.7, r ?? 0.08]), f1 = (l) => l.map(([a, b, r]) => [(434 - a) / 27.7, (66 - b) / 27.7, r ?? 0.08]);
const P5 = (l, c = 0.05) => pz(f5(l), c), P1 = (l, c = 0.05) => pz(f1(l), c);
/** Lo que se alargan la corredera y el armazón de la MC9LS y la Prime. */
export const DX = 1.17;

// ---- Letras en relieve de la empuñadura ----
const TRAZOS = [[1, 1, 0.15, 1], [0.15, 1, 0, 0.8], [0, 0.8, 0, 0.2], [0, 0.2, 0.15, 0], [0.15, 0, 1, 0], [1.3, 0, 1.75, 1], [1.75, 1, 2.2, 0], [1.5, 0.35, 2.0, 0.35], [2.5, 0, 2.5, 1], [2.5, 1, 3.3, 0], [3.3, 0, 3.3, 1], [3.65, 0, 3.65, 0.66], [3.65, 0.95, 3.65, 1], [4.0, 0, 4.0, 1], [4.0, 0.45, 4.8, 1], [4.3, 0.6, 4.85, 0]];
const letras = (u, v) => { if (u < -0.4 || u > 5.2 || v < -0.4 || v > 1.4) return 0.4; let d = 9; for (const [a, b, c, e] of TRAZOS) d = min(d, capsula(u, v, a, b, c, e, 0.075)); return d; };

// ---- Correderas ----
const PS = pz([[0, -1.53, 0.05], [0, 0.18, 0.1], [0.42, 0.76, 0.1], [15.36, 0.76, 0.1], [15.5, 0.5, 0.08], [15.5, -1.53, 0.08]], 0.05), PSL = pz([[0, -1.53, 0.05], [0, 0.18, 0.1], [0.42, 0.76, 0.1], [15.36 + DX, 0.76, 0.1], [15.5 + DX, 0.5, 0.08], [15.5 + DX, -1.53, 0.08]], 0.05);
function corre(tipo) {
  const D = tipo === 'ls' || tipo === 'prime' ? DX : 0, prime = tipo === 'prime', perfil = D ? PSL : PS;
  const cara = pz([[5.72, 0.34, 0.2], [5.98, -0.74, 0.18], [14.55 + D, -0.76, 0.5], [15.25 + D, -0.3, 0.3], [15.9 + D, 0.36, 0.1]], 0.05), frente = [13.7, 13.21, 12.72, 12.2].map((a) => a + D), detras = [4.22, 3.76, 3.3, 2.84, 2.36, 1.9, 1.42, 0.96];
  return (x, y, z) => {
    const az = abs(z), q = x - D; let d = extrude(perfil(x, y), z, prime && x < 1.2 ? 1.27 + 0.07 * (1.2 - x) / 1.2 : 1.27, 0.05);
    d = smax(d, (az - 1.27) * 0.68 + (y - 0.2) * 0.73, 0.03);                                                               // bisel superior
    d = hunde(d, max(cara(x, y), 0.8 - az), 0.075, 0.035);                                                                   // cara rebajada con las marcas
    const t = x - (y + 0.6) * 0.27; for (const a of prime ? detras.filter((_, i) => i % 1 === 0) : detras) d = hunde(d, max(abs(t - a) - (prime ? 0.17 : 0.13), y - 0.16, -1.5 - y, 0.8 - az), (prime ? 0.12 : 0.085) * min(1, max(0.15, (t - a + 0.2) / 0.3)), 0.012);
    for (const a of prime ? [...frente, 11.7 + D] : frente) d = hunde(d, max(abs(t - a) - 0.15, y - 0.34, -1.5 - y, 0.7 - az), prime ? 0.1 : 0.07, 0.015);
    // morro: bulbo que baja alrededor de la guía
    d = smin(d, max(rect(z, y, -0.82, 0.82, -2.42, -1.2, 0.55), abs(q - 15.27) - 0.23), 0.03);
    d = smax(d, -max(rect(x, y, 7.81, 10.74, -0.7, 3, 0.16), 0.12 - z - 9 * max(0, y - 0.42)), 0.02); d = smax(d, -max(rect(x, y, 7.81, 10.74, 0.5, 3, 0.1), az - 0.66), 0.02);  // ventana de expulsión
    d = smax(d, -max(rect(x, y, 3.56, 7.9, -0.76, -0.2, 0.26), 1.06 - z), 0.012);                                             // alojamiento del extractor
    d = smax(d, -span(x, y, z, 1.62, 5.6, 0.36, 2, -2, 2, 0.06), 0.02);                                                      // rebaje del visor
    d = smax(d, -max(hypot(x - 6.45, y - 0.52) - 0.12, 0.5 - az), 0.012); d = smax(d, -span(x, y, z, 6.55, 7.9, 0.68, 2, -0.09, 0.09, 0.02), 0.015); // testigo de recámara
    if (prime) { d = smax(d, -max(rect(x, z, 11.2, 13.15, -0.36, 0.36, 0.16), 0.1 - y), 0.02); for (const a of [15.55, 16.05]) d = smax(d, -max(hypot((x - a) * 1.25, z) - 0.2, 0.1 - y), 0.02); d = smax(d, -max(rect(x, y, 15.35, 16.3, -0.05, 0.3, 0.17), 0.3 - az), 0.02); }
    d = smax(d, -span(x, y, z, 0.9, 14.7 + D, -3, -0.55, -0.98, 0.98, 0.12), 0.03); d = smax(d, -cylX(x, y, z, 6.4, 16 + D, 0, 0, 0.705, 0.02), 0.02); d = smax(d, -cylX(x, y + 1.52, z, 10, 16 + D, 0, 0, 0.47, 0.02), 0.02);
    return d;
  };
}
const extractor = (x, y, z) => { let d = max(rect(x, y, 3.6, 7.84, -0.72, -0.24, 0.23), abs(z - 1.13) - 0.115); d = smax(d, -max(abs(x - 5.55) - 0.05, 1.21 - z), 0.02); return smax(d, z - 1.245 + max(0, y + 0.35) * 0.4, 0.02); };
const tapa = (x, y, z) => { let d = extrude(rect(z, y, -0.78, 0.78, -1.32, 0.12, 0.3), x + 0.0, 0.07, 0.03); const m = (y + 0.7) / 0.17, f = abs(m - Math.round(m)) * 0.17; d = hunde(d, max(f - 0.03, abs(z) - 0.62, x), 0.03, 0.01); return smax(d, -max(hypot(y + 0.42, z) - 0.17, x - 0.05), 0.02); };
const placa = (x, y, z) => { let d = span(x, y, z, 1.65, 5.57, 0.36, 0.77, -2, 2, 0.05); d = smax(d, (abs(z) - 1.27) * 0.68 + (y - 0.2) * 0.73, 0.03); for (const s of [-1, 1]) { d = smax(d, -max(hypot(x - 3.76, z - s * 0.42) - 0.23, 0.63 - y), 0.012); d = min(d, max(discoY(x, y, z, 3.76, s * 0.42, 0.19, 0.5, 0.71, 0.02), -max(abs(x - 3.76) - 0.035, 0.66 - y))); } return hunde(d, abs(x - 5.2) - 0.02, 0.025, 0.01); };

// ---- Armazones ----
const techo = (D) => pz([[0, -1.56, 0.03], [15.02 + D, -1.56, 0.05], [15.0 + D, -2.2, 0.1], [14.95 + D, -2.55, 0.15], [11.5, -2.74, 0.2], [10.75, -3.25, 0.2], [7, -3.2, 0.3], [2.2, -3.7, 0.3], [0.7, -2.88, 0.3], [0.2, -2.7, 0.25], [0, -2.25, 0.2]], 0.05);
const GUARDA = P5([[258, 180], [250, 198, 0.2], [250, 258, 0.5], [254, 272, 0.4], [265, 283, 0.4], [283, 289, 0.4], [300, 286, 0.3], [350, 285, 0.4], [375, 277, 0.4], [394, 272, 0.2], [420, 262], [400, 180]]), HUECO = P5([[268, 214, 0.4], [271, 201, 0.3], [281, 192, 0.3], [368, 191, 0.3], [378, 199, 0.3], [383, 214, 0.4], [383, 246, 0.4], [379, 260, 0.35], [370, 269, 0.35], [354, 273, 0.4], [291, 273, 0.4], [278, 269, 0.35], [270, 260, 0.35], [268, 246, 0.4]]);
const CORTA = P5([[398, 165], [386, 190, 0.2], [384, 250, 0.2], [394, 272, 0.25], [409, 279, 0.4], [418, 294, 0.4], [430, 338, 0.8], [440, 370, 0.5], [449, 398, 0.08], [574, 401, 0.03], [578, 409, 0.05], [592, 409, 0.2], [606, 397, 0.15], [604, 366, 1], [592, 326, 1.2], [572, 281, 1], [557, 246, 0.5], [552, 225, 0.6], [557, 204, 0.6], [572, 189, 0.5], [590, 181, 0.3], [604, 176, 0.2], [611, 160]]);
const LARGA = P1([[258, 135], [244, 160, 0.2], [241, 200, 0.2], [245, 226, 0.25], [262, 232, 0.5], [272, 255, 0.6], [285, 300, 1], [298, 345, 0.8], [303, 366, 0.4], [302, 387, 0.08], [420, 388, 0.05], [427, 388, 0.2], [444, 382, 0.12], [441, 350, 1.2], [433, 318, 1.4], [420, 276, 1.4], [401, 228, 1], [390, 196, 0.5], [390, 176, 0.6], [404, 157, 0.7], [424, 147, 0.4], [441, 145, 0.12], [444, 138, 0.12], [434, 114, 0.1]]);
const LINEA_C = P5([[551, 238, 0.05], [563, 292], [585, 402], [589, 430], [680, 430], [680, 238]], 0.02), LINEA_L = P1([[384, 193, 0.05], [396, 240], [419, 330], [424, 388], [428, 410], [500, 410], [500, 193]], 0.02);
const PAN_C = P5([[438, 272, 0.12], [529, 256, 0.15], [537, 263, 0.12], [567, 382, 0.15], [560, 387, 0.12], [483, 387, 0.15], [474, 381, 0.15]]), PAN_L = P1([[289, 227, 0.12], [364, 210, 0.15], [372, 217, 0.15], [410, 362, 0.15], [403, 369, 0.15], [336, 369, 0.2], [326, 360, 0.2]]), PAN_P = P1([[277, 222, 0.2], [364, 205, 0.15], [374, 215, 0.15], [415, 372, 0.15], [403, 378, 0.15], [314, 378, 0.2], [304, 340, 0.4]]);
const FR_C = P5([[420, 318], [434, 318, 0.1], [452, 378, 0.1], [430, 384]]), FR_L = P1([[262, 262], [283, 262, 0.1], [308, 340, 0.1], [285, 350]]);
/** Punteado irregular: un grano por celda, de altura y sitio distintos. */
const az2 = (i, j) => { const h = sin(i * 127.1 + j * 311.7) * 43758.5453; return h - Math.floor(h); };
const grano = (x, y) => { const X = x / 0.118, Y = y / 0.118, i = Math.floor(X), j = Math.floor(Y); let v = 0; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const r = hypot(X - i - a - 0.2 - 0.6 * az2(i + a, j + b), Y - j - b - 0.2 - 0.6 * az2(j + b + 41, i + a + 17)); v = max(v, (0.55 + 0.45 * az2(i + a + 7, j + b + 3)) * max(0, 1 - r * r * 2.2)); } return v * 1.5 - 0.5; };
const PINES = [[10.03, -2.57], [2.35, -3.2]], EJE = [6.02, -5.1], BM = (x, y) => { const c = cos(0.16), s = sin(0.16), a = (x - EJE[0]) * c - (y - EJE[1]) * s, b = (x - EJE[0]) * s + (y - EJE[1]) * c; return rect(a, b, -0.47, 0.47, -0.34, 0.34, 0.2); };
const TIPOS = { mc9: { G: CORTA, L: LINEA_C, P: PAN_C, F: FR_C, D: 0, o: [2.62, -5.75], suelo: -9.6 }, mc9l: { G: LARGA, L: LINEA_L, P: PAN_L, F: FR_L, D: 0, o: [2.75, -7.35], suelo: -11.6 } }; TIPOS.mc9ls = { ...TIPOS.mc9l, D: DX }; TIPOS.prime = { ...TIPOS.mc9ls, P: PAN_P, prime: true };
const GP = 0.075;
/** Empuñadura entera, antes de separar el dorso. `h` la engorda por detrás. */
function puno(T, x, y, z, h = 0) { const az = abs(z), palma = 0.1 * max(0, 1 - ((y + 8.3) / 3.6) ** 2); return smax(T.G(x, y) - h, az - 1.31 - palma, 0.42); }
const letrasEn = (T, x, y, z) => { const s = z > 0 ? 1 : -1, c = cos(0.235), k = sin(0.235), a = x - T.o[0], b = y - T.o[1], largo = -(a * k + b * c), ancho = a * c - b * k; return s < 0 ? letras((largo + 0.0) / 0.56, (ancho + 0.3) / 0.56) * 0.56 : letras((2.7 - largo) / 0.56, (0.3 - ancho) / 0.56) * 0.56; };
export const rugosa = (T) => (x, y, z) => { if (y > (T.techoR ?? -4.6)) return 1; const az = abs(z), a = max(T.P(x, y) + 0.05, 0.9 - az, -letrasEn(T, x, y, z)), b = max(T.F(x, y) + 0.03, az - 1.18); return min(a, b); };
function armazon(T) {
  const U = techo(T.D), R = rugosa(T);
  return (x, y, z) => {
    const az = abs(z), q = x - T.D; let d = smin(extrude(U(x, y), z, 1.29, 0.09), extrude(GUARDA(x, y), z, 0.6, 0.16), 0.22);
    let g = puno(T, x, y, z); g = smax(g, -(T.L(x, y) - 0.012), 0.015); d = smin(d, g, 0.12); d = smax(d, -HUECO(x, y), 0.08); if (y < -7) d = smax(d, -(T.L(x, y) - 0.012), 0.015);
    if (T.prime) d = smax(d, 0.12 - hypot(x - 7.0, (y + 6.05) * 1.0), 0.15);
    // carril
    let r = span(x, y, z, 10.9, 15.05 + T.D, -3.12, -2.3, -1.05, 1.05, 0.05); for (const c of T.muescas ?? [12.38, 13.38, 14.38, 15.38]) r = smax(r, -max(abs(x - c) - 0.24, y + 2.88), 0.02); r = smax(r, (az + abs(y + 2.82) * 0.9 - 1.24) * 0.74, 0.02); d = smin(d, r, 0.05);
    d = hunde(d, max(rect(x, y, 11.6, 16 + T.D, -2.37, -2.02, 0.12), 0.9 - az), 0.16, 0.06);                               // canal largo sobre el carril
    d = hunde(d, max(pz5(x, y), 0.8 - az), 0.09, 0.12);                                                                        // vaciado para el dedo
    d = hunde(d, max(rect(x, y, 4.15, 7.4, -2.36, -1.5, 0.1), 1.1 - az), 0.09, 0.02);                                         // cajeado del retén
    if (T.radian && x > 11.6 && az < 0.5 && y < -3.55 && y > -5.35) d -= 0.035 * grano(z + 5, y); else if (!T.radian && x > 10.6 && x < 11.7 && az < 0.7) { const m = (y + 4.7) / 0.27, f = abs(m - Math.round(m)) * 0.27; if (y < -3.75 && y > -5.75) d = hunde(d, max(f - 0.055, 10.9 - x), 0.07, 0.02); }
    d = hunde(d, max(T.P(x, y), 0.85 - az), 0.05, 0.02); const w = R(x, y, z); if (w < 0.02) d -= 0.008 * min(1, max(0, 0.02 - w) * 14); /* el granulado lo pone la textura */ if (az > 0.85 && y < -4.6) d = alza(d, max(letrasEn(T, x, y, z), T.P(x, y) + 0.1, 0.85 - az), 0.035, 0.012);
    if (T.radian) { d = hunde(d, max(RI(x, y), 1.0 - az), 0.05, 0.015); d = hunde(d, max(abs(rect(x, y, 13.05, 14.75, -1.98, -1.74, 0.05)) - 0.012, 1.0 - az), 0.025, 0.008); d = alza(d, max(rect(x, y, 1.94, 3.9, -2.4, -1.78, 0.06), 1.1 - az), 0.02, 0.01); }
    if (T.D) { const m = max(T.radian ? RI(x, y) : rect(x, y, 10.5, 11.6, -2.3, -1.75, 0.1), 1.0 - az); if (m < 0) d -= 0.028 * min(1, -m * 14) * grano(x, y); }                                                                    // apoyo rugoso del índice
    d = alza(d, max(BM(x, y) - 0.12, 1.05 - az), T.radian ? 0.08 : 0.05, 0.05);
    const [u, s] = enMag(x, y); { const w = 0.98 + (ZM - 0.98) * min(1, max(0, T.radian ? s - 4.2 : (s - 1.5) / 0.8)); d = smax(d, -max(rect(u, z, -1.92, 1.92, -w, w, 0.3), 0.3 - s), 0.03); }
    d = smax(d, -span(x, y, z, 0.85, 11.3, -2.6, 0, -0.98, 0.98, 0.1), 0.03); d = smax(d, -max(rect(z, y, -0.88, 0.88, -2.5, 0, 0.5), 10.9 - x), 0.03);
    d = smax(d, -span(x, y, z, 7.3, 9.05, -3.35, -2, -0.45, 0.45, 0.08), 0.03); d = smax(d, -max(BM(x, y) - 0.03, 0.45 - az), 0.02); d = smax(d, -max(rect(x, y, 8.98, 9.68, -2.6, -1.4, 0.05), 0.8 - az), 0.02);
    for (const [a, b] of PINES) d = smax(d, -max(hypot(x - a, y - b) - 0.17, 1.0 - az), 0.02);
    return d;
  };
}
const pz5 = P5([[384, 186, 0.2], [410, 176, 0.5], [450, 174, 0.8], [500, 186, 0.8], [521, 208, 0.5], [512, 224, 0.4], [420, 240, 0.4], [386, 238, 0.4]]);
/** Dorso intercambiable: el trozo trasero de la empuñadura, en tres gruesos. */
function dorso(T, h, alto = 0) {
  const [cx, cy] = T === TIPOS.mc9 ? [0.9, -7.2] : [0.6, -8.6];
  return (x, y, z) => { const b = h * max(0, 1 - ((y - cy + alto) / 3.4) ** 2); let d = smax(puno(T, x, y, z, x < 3 ? b : 0), T.L(x, y) + 0.012, 0.02); d = smax(d, -max(hypot(x - (T === TIPOS.mc9 ? 0.61 : 0.32), y - (T === TIPOS.mc9 ? -8.53 : -9.78)) - 0.13, -9), 0.012);
    const [u, s] = enMag(x, y); d = smax(d, -max(rect(u, z, -1.92, 1.92, -ZM, ZM, 0.3), 0.3 - s), 0.03); const w = max(abs(z) - 0.8, y - (T === TIPOS.mc9 ? -4.95 : -4.8), (T === TIPOS.mc9 ? -7.1 : -8.6) - y); if (w < 0) d -= 0.03 * min(1, -w * 10) * grano(z, y); return d; };
}
const rugosoDorso = (T) => (x, y, z) => max(abs(z) - 0.8, y - (T === TIPOS.mc9 ? -4.95 : -4.8), (T === TIPOS.mc9 ? -7.1 : -8.6) - y);

// ---- Cañones e interior simplificado ----
function tubo(fin, o = {}) {
  return (x, y, z) => { const az = abs(z); let d = span(x, y, z, 7.45, 10.72, -0.78, 0.7, -0.98, 0.98, 0.1); d = smax(d, (az - 0.98) * 0.68 + (y - 0.28) * 0.73, 0.04); d = smin(d, cylX(x, y, z, 10.5, fin, 0, 0, 0.675, 0.05), 0.06); d = min(d, span(x, y, z, 7.45, 10, -1.35, -0.6, -0.5, 0.5, 0.08));
    if (o.prime) { d = hunde(d, max(11.1 - x, x - fin + 2.05, min(abs(z), abs(y)) - 0.42, 0.55 - max(abs(y), az)), 0.09, 0.02); for (const a of [-PI / 4, 0, PI / 4]) { const c = cos(a), s = sin(a), v = y * s - z * c * 1; d = smax(d, -max(hypot((x - fin + (a ? 1.05 : 1.2)) * 0.75, z * c - y * s) - 0.15, 0.2 - (y * c + z * s)), 0.015); void v; } for (let i = 0; i < 7; i++) d = hunde(d, max(abs(x - (y * 0.27) - 8.3 - i * 0.36) - 0.06, 0.8 - z), 0.04, 0.012); }
    if (o.rosca && x > 15.6) d = hunde(d, abs(((x * 5.5) % 1) - 0.5) - 0.24, 0.03, 0.02);
    return smax(d, -max(hypot(y, z) - 0.452 - max(0, x - fin + 0.12) * 0.9, 10.8 - x), 0.02); };
}
const muelle = (D) => (x, y, z) => { const Y = y + 1.52; return min(cylX(x, Y, z, 9.2, 15.3 + D, 0, 0, 0.17, 0.04), resorteX(x, Y, z, 9.4, 15.1 + D, 0.32, 0.065, 0.4), max(cylX(x, Y, z, 15.1 + D, 15.46 + D, 0, 0, 0.44, 0.05), -max(abs(hypot(Y, z) - 0.33) - 0.018, 15.42 + D - x)), cylX(x, Y, z, 9.1, 9.4, 0, 0, 0.42, 0.05)); };
const nucleo = (x, y, z) => { let d = span(x, y, z, 1.0, 2.1, -2.55, -1.3, -0.92, 0.92, 0.15); for (let i = 0; i < 2; i++) d = hunde(d, max(abs(y + 1.75 + i * 0.4) - 0.08, 0.6 - abs(z)), 0.08); return d; };

// ---- Mandos ----
const PT = P5([[312, 172, 0.1], [313, 189, 0.3], [322, 206, 0.6], [327, 222, 0.6], [326, 245, 0.8], [321, 264, 0.1], [326, 270, 0.12], [336, 266, 0.5], [349, 249, 0.6], [355, 226, 0.15], [361, 218, 0.05], [362, 211, 0.05], [373, 206, 0.05], [373, 199, 0.1], [370, 172]], 0.03), PTP = P5([[312, 172, 0.1], [316, 192, 0.3], [321, 206, 0.3], [321, 266, 0.08], [326, 271, 0.1], [337, 267, 0.3], [346, 249, 0.6], [354, 226, 0.2], [362, 211, 0.1], [373, 199, 0.1], [370, 172]], 0.03);
const HO = P5([[324, 212, 0.1], [323.5, 240, 0.8], [317, 264, 0.06], [326, 266, 0.1], [334, 240, 0.8], [334, 212, 0.1]], 0.02), HOP = P5([[318, 208, 0.08], [317.5, 264, 0.06], [327, 265, 0.1], [331, 240, 0.4], [331, 208, 0.1]], 0.02);
const gatillo = (P, H) => (x, y, z) => { const az = abs(z); let d = extrude(P(x, y), z, 0.42, 0.1); d = smax(d, -max(H(x, y) - 0.04, az - 0.14), 0.01); for (const [a, b] of [[8.53, -3.33], [8.29, -3.75]]) d = smax(d, -max(hypot(x - a, y - b) - 0.055, -9), 0.012); return hunde(d, max(P(x, y) + 0.16, 0.3 - az, -6 - y), 0.04, 0.03); };
const CORTE = -3.62, soloAlto = (x, y, z) => { const d = gatillo(PT, HO)(x, y, z); return smax(d, CORTE - y, 0.01); }, soloHoja = (P, H) => (x, y, z) => smax(gatillo(P, H)(x, y, z), y - CORTE - 0.02, 0.01);
const lengua = (H) => (x, y, z) => extrude(H(x, y), z, 0.11, 0.04);
const RET = P5([[320, 158, 0.25], [323, 170, 0.25], [338, 175, 0.2], [386, 162, 0.2], [472, 163, 0.1], [472, 143, 0.08], [386, 141, 0.2], [372, 141, 0.3], [336, 149, 0.3]], 0.03), REB = P5([[333, 160, 0.3], [340, 171, 0.2], [386, 160, 0.2], [386, 141], [372, 141, 0.3], [345, 148, 0.3]], 0.03);
function reten(x, y, z) {
  const az = abs(z); let d = extrude(RET(x, y), az - 1.35, 0.075, 0.03); d = smin(d, extrude(REB(x, y), az - 1.42, 0.09, 0.05), 0.05); if (x < 6.9) for (const b of [-1.72, -1.86, -2.0]) d = hunde(d, max(abs(y - b) - 0.035, 1.38 - az), 0.045, 0.012);
  const r = hypot(x - 8.62, y + 2.32); if (z > 0) d = smax(d, -max(r - 0.17, 1.47 - z), 0.012), d = min(d, max(r - 0.14, z - 1.5, 1.3 - z)), d = smax(d, -max(min(abs(x - 8.62), abs(y + 2.32)) - 0.025, r - 0.1, 1.46 - z), 0.01); return smax(d, 1.24 - az, 0.02);
}
const desmontaje = (x, y, z) => { const az = abs(z); let d = extrude(rect(x, y, 9.04, 9.62, -2.32, -1.6, 0.05), z, 1.37, 0.05); for (let i = 0; i < 5; i++) d = hunde(d, max(abs(y + 1.7 + i * 0.13) - 0.03, 1.25 - az), 0.05, 0.01); return smax(d, 0.95 - az, 0.02); };
function boton(x, y, z) { const az = abs(z); let d = extrude(BM(x, y), z, 1.46, 0.08); const b = (x - EJE[0]) * sin(0.16) + (y - EJE[1]) * cos(0.16); if (z < 0) for (let i = 0; i < 5; i++) d = hunde(d, max(abs(b + 0.24 - i * 0.12) - 0.03, 1.3 - az), 0.06, 0.01); else d = smax(d, z - 1.4, 0.04); return smax(d, 1.22 - az, 0.02); }
const pasadores = (x, y, z) => { let d = 99; const az = abs(z); for (const [a, b] of PINES) { const r = hypot(x - a, y - b); d = min(d, max(discoZ(x, y, z, a, b, 0.155, -1.32, 1.32, 0.04), -max(r - 0.06, 1.24 - az))); } return max(d, 1.2 - az); };

// ---- Miras, visores y accesorios ----
const miraDel = (c) => (x, y, z) => { const q = x - c; let d = extrude(rect(q, y, -0.62, 0.62, 0.72, 1.27, 0.12), z, 0.17, 0.04); d = smax(d, (q - 0.2) * 0.35 + (y - 1.27) * 0.94, 0.04); d = smin(d, span(q, y, z, -0.62, 0.5, 0.6, 0.86, -0.42, 0.42, 0.05), 0.03); return d; };
const PR = pz([[0.42, 0.72, 0.04], [0.5, 1.24, 0.05], [1.62, 1.3, 0.05], [1.74, 1.05, 0.08], [1.62, 0.72, 0.04]]);
function miraTra(x, y, z) { let d = extrude(PR(x, y), z, 0.92, 0.06); d = smax(d, -max(abs(z) - 0.175, 1.0 - y), 0.015); d = smin(d, span(x, y, z, 0.6, 1.45, 0.58, 0.86, -1.0, 1.0, 0.04), 0.03); for (let i = 0; i < 5; i++) d = hunde(d, max(abs(y - 0.82 - i * 0.09) - 0.02, x - 0.62), 0.03, 0.01); d = smax(d, -max(hypot(x - 1.15, z - 0.5) - 0.12, 1.15 - y), 0.01); return d; }
const VEN = pz([[-1.0, 1.42, 0.2], [-1.0, 2.3, 0.4], [-0.6, 2.72, 0.3], [0.6, 2.72, 0.3], [1.0, 2.3, 0.4], [1.0, 1.42, 0.2]]), MAR = pz([[-1.24, 0.5, 0.1], [-1.24, 2.4, 0.45], [-0.74, 2.98, 0.35], [0.74, 2.98, 0.35], [1.24, 2.4, 0.45], [1.24, 0.5, 0.1]]), LAD = pz([[4.1, 0.6, 0.05], [4.35, 2.2, 0.4], [4.6, 3.05, 0.15], [5.35, 3.05, 0.2], [5.56, 0.6, 0.05]]);
function visor(x, y, z) { const az = abs(z); let d = smin(span(x, y, z, 1.66, 5.56, 0.37, 1.32, -1.2, 1.2, 0.12), max(LAD(x, y), MAR(z, y)), 0.12); d = smax(d, (az - 1.27) * 0.68 + (0.42 - y) * 0.5 - 0.06, 0.03); d = smax(d, -max(VEN(z, y), 3.9 - x), 0.04); d = smax(d, -span(x, y, z, 2.2, 4.3, 1.2, 3, -0.8, 0.8, 0.2), 0.05); d = hunde(d, max(rect(x, y, 1.9, 4.1, 0.86, 0.92, 0.02), 1.08 - az), 0.04, 0.02); for (let i = 0; i < 4; i++) d = hunde(d, max(abs(x - 1.95 - i * 0.16) - 0.035, abs(z) - 0.7, 1.2 - y), 0.05, 0.012); const r = hypot(x - 3.0, y - 1.05); return min(d, max(discoZ(x, y, z, 3.0, 1.05, 0.21, 1.1, 1.29, 0.03), -max(abs(x - 3.0) - 0.03, 1.24 - z))); }
const VC = (z, y) => rect(z, y, -0.98, 0.98, 1.3, 2.72, 0.3);
function cerrado(x, y, z) { const az = abs(z); let d = span(x, y, z, 1.66, 5.9, 0.37, 3.0, -1.24, 1.24, 0.28); d = smax(d, (az + (y - 2.6)) * 0.71 - 0.82, 0.05); d = smax(d, -max(VC(z, y), -9), 0.03); d = hunde(d, max(rect(x, y, 2.1, 5.4, 1.35, 2.35, 0.2), 0.9 - az), 0.05, 0.03); d = hunde(d, abs(x - 5.55) - 0.03, 0.04, 0.02); const r = hypot(x - 2.6, y - 1.85); return min(d, max(discoZ(x, y, z, 2.6, 1.85, 0.26, 1.1, 1.34, 0.03), -max(abs(x - 2.6) - 0.035, 1.28 - z))); }
const goma = (s) => (x, y, z) => { const w = z * s; let d = extrude(rect(x, y, -0.38, 0.38, -0.18, 0.18, 0.16), w, 0.1, 0.05); if (s > 0) d = alza(d, max(abs(x) - 0.03, abs(y) - 0.1), 0.03, 0.01); return alza(d, max(abs(y) - 0.03, abs(x) - 0.1), 0.03, 0.01); };
const botones = (x, y) => [1, -1].map((s) => ({ nodo: s > 0 ? 'brillo_mas' : 'brillo_menos', pivote: [x, y, 1.27 * s], sdf: goma(s), b: [-0.45, 0.45, -0.25, 0.25, -0.2, 0.2], cell: 0.016, tris: 3000, mat: 'goma' }));
function compensador(x, y, z) { const az = abs(z), r = hypot(y, z); let d = span(x, y, z, 15.62, 18.0, -1.5, 0.76, -1.24, 1.24, 0.08); d = smax(d, (az - 1.24) * 0.68 + (y - 0.2) * 0.73, 0.03); d = smax(d, (az - 1.24) * 0.68 - (y + 1.1) * 0.73, 0.03); d = smax(d, -max(r - 0.5, 9 - x), 0.03); d = smax(d, -max(r - 0.7, x - 16.45), 0.02); for (const a of [16.75, 17.4]) d = smax(d, -max(rect(x, z, a - 0.2, a + 0.2, -0.55, 0.55, 0.15), -y), 0.02); d = smax(d, -max(rect(x, y, 16.6, 17.55, -0.35, 0.05, 0.18), 0.3 - az), 0.02); return hunde(d, max(abs(x - y * 0.27 - 16.15) - 0.06, 0.7 - az), 0.05, 0.02); }
function silenciador(x, y, z) { const r = hypot(y, z), a = atan2(z, y), n = (k) => abs(((((a * k) / (2 * PI)) % 1) + 1) % 1 - 0.5); let d = cylX(x, y, z, 15.65, 32.2, 0, 0, 1.45, 0.1); if (x > 15.9 && x < 17.7) d = hunde(d, max(n(20) - 0.2, 1.2 - r), 0.07, 0.02); for (const c of [18.1, 31.4]) d = hunde(d, abs(x - c) - 0.05, 0.06, 0.02); d = smax(d, -max(r - 0.7, x - 16.45), 0.02); return smax(d, -max(r - 0.5, -9), 0.04); }
const LY = -4.02;
function linterna(x, y, z) { const Y = y - LY, r = hypot(Y, z), a = atan2(z, Y), n = (k) => abs(((((a * k) / (2 * PI)) % 1) + 1) % 1 - 0.5); let d = cylX(x, Y, z, 11.9, 16.0, 0, 0, 0.88, 0.12); d = smin(d, cylX(x, Y, z, 14.7, 16.2, 0, 0, 1.08, 0.1), 0.1); d = smin(d, span(x, y, z, 11.8, 14.9, LY, -3.12, -0.95, 0.95, 0.15), 0.1); d = smax(d, -cylX(x, Y, z, 15.85, 17, 0, 0, 0.93, 0), 0.02); if (x > 14.9 && x < 15.8) d = hunde(d, max(n(14) - 0.22, 0.9 - r), 0.05, 0.02); for (const s of [-1, 1]) d = smin(d, extrude(capsula(x, y, 11.72, LY + 0.4, 12.05, LY + 0.05, 0.26, 0.34), z - s * 0.6, 0.34, 0.1), 0.08); return d; }
/** Embudo bajo de la boca del cargador, para los armazones largos. */
function embudo(x, y, z) { const [u, s] = enMag(x, y), az = abs(z), k = max(0, -11.35 - y); let d = max(rect(x, z, -0.35, 4.95 + k * 0.2, -1.5 - k * 0.14, 1.5 + k * 0.14, 0.5), abs(y + 11.62) - 0.34); d = smax(d, -max(rect(u, z, -2.0 - k * 0.35, 2.0 + k * 0.35, -ZM - 0.05 - k * 0.28, ZM + 0.05 + k * 0.28, 0.35), -9), 0.05); d = smax(d, -max(rect(x, y, -9, 1.0, -11.9, -11.0, 0.1), -9, az - 9, x - 0.05), 0.05); return smax(d, -max(puno(TIPOS.mc9l, x, y, z) - 0.015, -11.58 - y), 0.02); }

// ---- Prime Radian: contornos calcados de su foto lateral, ya en centímetros ----
const RG = pz([[6.35, -2.3], [7.0, -3.4, 0.2], [7.28, -4.6, 0.3], [6.9, -5.6, 0.35], [6.35, -5.95, 0.4], [6.05, -6.9, 0.6], [5.62, -8.8, 1], [5.2, -10.6, 0.6], [5.12, -11.4, 0.06], [0.55, -11.45, 0.06], [0.16, -11.3, 0.1], [0.1, -10.3, 0.8], [0.24, -9.0, 1.4], [0.55, -7.6, 1.4], [1.0, -6.6, 1], [1.6, -5.8, 0.6], [1.86, -4.6, 0.5], [1.86, -4.0, 0.6], [1.35, -3.15, 0.6], [0.6, -2.72, 0.3], [-0.14, -2.66, 0.14], [-0.2, -2.35, 0.15], [0, -1.72, 0.1]], 0.05);
const RL = pz([[2.2, -4.55, 0.1], [2.12, -5.2, 0.2], [1.75, -6.9, 0.3], [1.1, -9.2, 0.3], [0.55, -11.5], [0.5, -13], [-2, -13], [-2, -4.55]], 0.02), RP = pz([[3.0, -3.4, 0.4], [4.6, -2.85, 0.6], [6.35, -2.85, 0.1], [6.05, -4.35, 0.2], [5.5, -4.6, 0.3], [5.22, -5.1, 0.3], [5.5, -5.6, 0.3], [5.75, -5.95, 0.15], [5.45, -7.3], [4.5, -10.6, 0.12], [4.36, -10.8, 0.1], [0.86, -10.75, 0.12], [0.88, -10.4, 0.1], [1.55, -8.2], [2.35, -4.9], [2.5, -3.95, 0.4]], 0.04), RF = pz([[7.2, -6.05], [5.92, -6.05, 0.1], [4.68, -10.75, 0.1], [5.8, -11]], 0.03);
const RI = pz([[9.86, -1.75, 0.08], [11.5, -1.8, 0.1], [11.42, -2.55, 0.12], [10.4, -2.56, 0.1], [10.12, -2.28, 0.1], [9.76, -2.2, 0.1]], 0.02);
TIPOS.radian = { G: RG, L: RL, P: RP, F: RF, D: 1.62, o: [2.36, -7.62], suelo: -11.45, prime: true, techoR: -2.8, muescas: [13.2, 14.2, 15.2], radian: true };
/** Triángulo de tres aspas de la marca, para grabarlo en las piezas. */
const TRI = '<path d="M46 4L60 40 45 56 30 48ZM34 54L49 62 40 84H4ZM62 46L96 92 62 80 52 62Z" fill="#fff"/>';
const tri = (x, y, w, s, m, o = {}) => rot('', x, y, w, w, s, m, { svg: TRI, vb: [0, 0, 100, 96], ...o });
const PSR = pz([[0, -1.53, 0.05], [0, 0.18, 0.1], [0.42, 0.76, 0.1], [15.46, 0.76, 0.04], [15.46, 0.42, 0.1], [15.34, -0.4, 0.3], [15.16, -0.72, 0.1], [15.16, -1.53, 0.05]], 0.05), REALCE = [7.95, 10.75].map((c) => pz([[5.55, -0.02, 0.1], [5.95, 0.34, 0.1], [6.3, 0.9, 0.1], [c, 0.9], [c - (c > 8 ? 0.35 : 0), -0.55, 0.1], [5.9, -0.55, 0.1]], 0.04));
function corrRadian(x, y, z) {
  const az = abs(z); let d = extrude(PSR(x, y), z, 1.27, 0.05); d = smax(d, (az - 1.27) * 0.68 + (y - 0.2) * 0.73, 0.03);
  if (y < -0.98) d -= 0.028; d = hunde(d, max(abs(y + 1.0) - 0.018, 0.8 - az, x - 15.0), 0.03, 0.01);                                            // escalón corrido
  const t = x - (min(y, 0.36) - 0.36) * 0.245, g = (a, w, h, alto, bajo) => { const u = (t - a) / w; if (abs(u) < 1.6) d = hunde(d, max(abs(t - a) - w, y - alto, bajo - y), h * (0.62 - 0.38 * max(-1, min(1, u))), 0.012); };
  for (let i = 0; i < 6; i++) g(11.6 + i * 0.634, 0.185, 0.1, i < 4 ? 2 : 0.56, -0.95);                                                        // estrías delanteras, dobladas en el bisel
  for (let i = 0; i < 6; i++) g(2.2 + i * 0.52, 0.16, 0.1, 2, -0.95); g(0.98, 0.3, 0.07, 0.3, -0.95);
  d = alza(d, max(REALCE[z > 0 ? 0 : 1](x, y), 0.8 - az), 0.035, 0.03);
  d = smin(d, max(rect(z, y, -0.82, 0.82, -2.42, -1.2, 0.55), abs(x - 14.9) - 0.23), 0.03);
  d = smax(d, -max(rect(x, y, 7.81, 10.74, -0.7, 3, 0.16), 0.12 - z - 9 * max(0, y - 0.42)), 0.02); d = smax(d, -max(rect(x, y, 7.81, 10.74, 0.5, 3, 0.1), az - 0.66), 0.02);
  d = smax(d, -max(rect(x, y, 3.56, 7.9, -0.76, -0.2, 0.26), 1.06 - z), 0.012); d = smax(d, -span(x, y, z, 1.62, 5.6, 0.36, 2, -2, 2, 0.06), 0.02);
  d = smax(d, -max(hypot(x - 6.35, y - 0.5) - 0.12, 0.5 - az), 0.012); d = smax(d, -max(rect(x, z, 11.35, 13.75, -0.36, 0.36, 0.1), 0.1 - y), 0.02);
  d = smax(d, -span(x, y, z, 0.9, 14.4, -3, -0.55, -0.98, 0.98, 0.12), 0.03); d = smax(d, -cylX(x, y, z, 6.4, 18, 0, 0, 0.705, 0.02), 0.02); return smax(d, -cylX(x, y + 1.52, z, 10, 18, 0, 0, 0.47, 0.02), 0.02);
}
/** Tapa del visor con las estrías de la corredera, que siguen por encima. */
const placaRa = (x, y, z) => { let d = placa(x, y, z); for (let i = 0; i < 6; i++) d = hunde(d, max(abs(x - 2.2 - i * 0.52) - 0.16, 0.62 - abs(z)), 0.07, 0.012); return hunde(d, max(rect(x, z, 1.9, 5.3, -0.3, 0.3, 0.1), 0.6 - y), 0.03, 0.02); };
// Cañón con planos y corona, y compensador de una sola cámara unido a su punta
function canonRa(x, y, z) {
  const az = abs(z), r = hypot(y, z), a = atan2(z, y); let d = span(x, y, z, 7.45, 10.72, -0.78, 0.7, -0.98, 0.98, 0.1); d = smax(d, (az - 0.98) * 0.68 + (y - 0.28) * 0.73, 0.04); d = smin(d, cylX(x, y, z, 10.5, 15.85, 0, 0, 0.675, 0.05), 0.06); d = min(d, span(x, y, z, 7.45, 10, -1.35, -0.6, -0.5, 0.5, 0.08));
  const m = (((a / (PI / 3)) % 1) + 1.5) % 1 - 0.5; if (r > 0.3) d = hunde(d, max(abs(m) * (PI / 3) * 0.62 - 0.17, 11.2 - x, x - 14.6, 0.4 - r), 0.07, 0.03);                  // seis planos
  d = min(d, cylX(x, y, z, 15.7, 17.05, 0, 0, 0.56, 0.02)); d = smax(d, -max(rect(x, z, 15.92, 16.76, -3, 3, 0.08), 0.12 - y), 0.02);                                // abierto bajo la cámara
  let c = cylX(x, y, z, 16.95, 17.36, 0, 0, 0.68, 0.06); for (let i = 0; i < 3; i++) c = smax(c, abs(y * cos(i * PI / 3 + 0.26) + z * sin(i * PI / 3 + 0.26)) - 0.635, 0.01); d = min(d, c); d = hunde(d, max(abs(x - 17.2) - 0.02, 0.5 - r), 0.03, 0.01);
  return smax(d, -max(r - 0.452 - max(0, x - 17.22) * 0.9, 10.8 - x), 0.02);
}
const RC = pz([[15.52, 0.76, 0.05], [15.52, 0.4, 0.1], [15.4, -0.4, 0.3], [15.22, -0.75, 0.1], [15.22, -1.52, 0.04], [17.19, -1.52, 0.04], [17.2, -1.35, 0.1], [17.16, 0.45, 0.1], [17.0, 0.72, 0.08]], 0.03);
const RLE = pz([[16.2, -1.3], [16.2, -2.42, 0.06], [16.9, -2.36, 0.12], [17.18, -1.45, 0.1], [17.18, -1.3]], 0.03);
function compRadian(x, y, z) {
  const az = abs(z); let d = extrude(RC(x, y), z, 1.27, 0.04); d = smax(d, (az - 1.27) * 0.68 + (y - 0.2) * 0.73, 0.03); 
  d = smax(d, (x - 0.12 * (y - 0.4) - 16.97) * 0.79 + (az - 1.27) * 0.616, 0.015);                                                               // chaflán del frente
  d = smax(d, (az - 1.27) * 0.88 - (y + 0.62 + (17.1 - x) * 0.75) * 0.3 * (x > 15.9 ? 1 : 0) - 0.12, 0.02);                                      // faceta baja del costado
  d = smax(d, -max(rect(x, y, 15.8, 16.86, 0.32, 3, 0.1), -9), 0.02); d = smax(d, -max(rect(x, y, 15.8, 16.86, -0.62, 3, 0.1), az - 0.8), 0.03);        // cámara abierta por arriba y a los lados
  d = smax(d, -max(hypot(y, z) - 0.6, x - 17), 0.02); d = smax(d, -max(hypot(y, z) - 0.7, 16.95 - x), 0.015); d = smax(d, -max(hypot(y, z) - 0.7, x - 15.7), 0.02);
  d = smin(d, max(RLE(x, y), rect(z, y, -0.84, 0.84, -2.4, -1.0, 0.54)), 0.03);                                                                       // lengua que llena la punta del armazón
  const r = hypot(x - 16.32, y + 0.86); if (z > 0) { d = smax(d, -max(r - 0.27, 1.12 - z), 0.012); } return d;
}
const tornilloRa = (x, y, z) => { const a = x - 16.32, b = y + 0.86, r = hypot(a, b), t = atan2(b, a); return max(r - 0.235, z - 1.2, 1.05 - z, -max(r - 0.1 - 0.025 * cos(t * 6), 1.13 - z)); };
const muelleRa = (x, y, z) => { const Y = y + 1.52; return min(cylX(x, Y, z, 9.2, 14.95, 0, 0, 0.17, 0.04), resorteX(x, Y, z, 9.4, 14.75, 0.32, 0.065, 0.4), max(cylX(x, Y, z, 14.75, 15.1, 0, 0, 0.44, 0.05), -max(abs(hypot(Y, z) - 0.33) - 0.018, 15.06 - x)), cylX(x, Y, z, 9.1, 9.4, 0, 0, 0.42, 0.05)); };
// Gatillo de costados vaciados con la zapata plana delante, que hace de lengüeta
const RT = pz([[7.32, -3.36, 0.1], [7.5, -3.18, 0.2], [7.72, -3.02, 0.15], [7.8, -2.5], [9.2, -2.5], [9.2, -3.05, 0.1], [9.02, -3.4, 0.2], [8.98, -4.0, 0.15], [9.42, -5.36, 0.06], [9.4, -5.52, 0.06], [9.2, -5.5, 0.08], [7.93, -4.0, 0.08], [7.86, -3.72, 0.08]], 0.03), RTI = pz([[7.96, -3.42, 0.08], [8.9, -3.36, 0.08], [8.86, -4.02, 0.1], [9.22, -5.2, 0.1], [9.12, -5.28, 0.08], [7.92, -3.86, 0.1]], 0.02), RZ = pz([[9.1, -3.96, 0.05], [9.24, -3.93, 0.05], [10.02, -4.98, 0.06], [9.88, -5.2, 0.06], [9.68, -5.22, 0.06], [9.2, -4.5, 0.2]], 0.02);
function gatRa(x, y, z) { const az = abs(z); let d = extrude(RT(x, y), z, 0.46, 0.07); d = hunde(d, max(abs(RTI(x, y)) - 0.02, 0.3 - az), 0.03, 0.01); d = smax(d, -(capsula(x, y, 8.92, -4.72, 9.04, -4.98, 0.1)), 0.012); d = smax(d, -max(hypot(x - 8.4, y + 3.66) - 0.1, 0.42 - az), 0.01); if (x > 8.75 && y < -3.8) d = smax(d, -max(az - 0.13, 8.95 - x - (y + 4) * 0.33), 0.015); return d; }
function zapata(x, y, z) { let d = extrude(RZ(x, y), z, 0.4, 0.04); const u = (x - 9.24) * 0.596 - (y + 3.93) * 0.803, v = (x - 9.24) * 0.803 + (y + 3.93) * 0.596, m = u / 0.085, f = abs(m - Math.round(m)) * 0.085; if (u > 0.04 && u < 1.28) d = hunde(d, max(f - 0.02, -0.06 - v), 0.03, 0.008); return min(d, extrude(capsula(x, y, 9.12, -4.3, 8.88, -3.75, 0.09), z, 0.11, 0.02)); }
// Dorso de metal con escalones y embudo facetado
function dorsoRa(x, y, z) {
  const az = abs(z); let d = smax(puno(TIPOS.radian, x, y, z), RL(x, y) + 0.012, 0.02); d = smax(d, (az - 1.28) * 0.85 + (0.9 - x - (y + 8.5) * 0.12) * 0.42 - 0.2, 0.03);
  if (y < -5.9 && y > -10.9) { const k = 0.32 + (y + 6.5) * 0.15, v = (-(y - k * (x - 1)) - 6.55) / 0.445, f = v - Math.floor(v); if (v > 0 && v < 8) d += 0.13 * min(1, max(0, (1.75 + (y + 6.5) * 0.24 - x) * 3)) * (f < 0.8 ? f / 0.8 : (1 - f) / 0.2) * 0.9; }
  d = hunde(d, max(abs(y + 10.42 + (x - 0.4) * 0.12) - 0.02, 0.2 - az), 0.03, 0.01); const [u, s] = enMag(x, y); return smax(d, -max(rect(u, z, -1.92, 1.92, -ZM, ZM, 0.3), 0.3 - s), 0.03);
}
const RE = pz([[-0.04, -11.16, 0.06], [0.5, -11.3, 0.2], [1.05, -11.42, 0.2], [2.6, -10.93, 0.3], [4.4, -10.86, 0.3], [5.18, -10.66, 0.06], [5.44, -10.86, 0.25], [6.0, -11.42, 0.05], [6.0, -11.6, 0.06], [5.55, -12.07, 0.08], [4.44, -12.12, 0.1], [4.0, -11.9, 0.15], [0.9, -11.86, 0.15], [0.34, -12.08, 0.12], [-0.02, -11.7, 0.12]], 0.03);
function embudoRa(x, y, z) {
  const az = abs(z), fr = max(0, x - 4.1), lab = -11.68 - 0.1 * min(1, fr); let w = y > -11.4 ? 1.44 + 0.16 * min(1, max(0, (-10.95 - y) / 0.12)) : y > lab ? 1.6 - 0.14 * min(1, (-11.4 - y) / 0.12) : 1.46 + 0.17 * min(1, (lab - y) / 0.07);
  w -= 0.55 * max(0, x - 5.0) ** 1.2; w -= 0.5 * max(0, 0.75 - x) ** 1.4; let d = smax(RE(x, y), (az - w) * 0.75, 0.02); if (x > 4.2) d = smax(d, 0.42 - hypot(y + 10.6, max(0, 5.95 - x) * 0.55), 0.05);   // pico delantero cóncavo
  const [u, s] = enMag(x, y), k = max(0, -11.45 - y); d = smax(d, -max(rect(u, z, -1.88, 1.98 + k * 0.5, -ZM - 0.04 - k * 0.32, ZM + 0.04 + k * 0.32, 0.35), 0.3 - s), 0.03);
  return smax(d, -max(puno(TIPOS.radian, x, y, z) - 0.012, -11.47 - y), 0.02);
}

// ---- Lista de piezas ----
const plano = (x, y, z, w, h, mat, o = {}) => ({ mat, plano: { x, y, z, w, h, r: o.r ?? 0.2, ...(o.del && { delante: 1 }) } }), C = (id, sdf, b, cell, tris, mat, o = {}) => ({ id, sdf, b, cell, tris, mat, ...o });
const N = 'negro_mc', P = 'polimero_negro', G = 'grab_mc';
const MARCA = '<g fill="none" stroke="#fff" stroke-width="5"><path d="M62 9H20Q8 9 8 21V39Q8 51 20 51H62V38H26Q22 38 22 34V26Q22 22 26 22H62Z"/><path d="M68 51L96 9H112L128 51H113L110 42H93L87 51ZM100 31H108L105 21Z"/><path d="M136 51V9H151L176 32V9H190V51H176L150 27V51Z"/><path d="M199 51V22H213V51ZM199 16V9H213V16Z"/><path d="M222 51V9H236V24L262 9H284L250 29 286 51H264L236 35V51Z"/></g>';
const marcaS = (x, y, w, s, m = G) => rot('', x, y, w, w * 0.2, s, m, { svg: MARCA, vb: [0, 0, 292, 60] });
const METE = (t) => `<text x="4" y="46" font-family="Arial" font-size="46" letter-spacing="5" fill="#fff">METE</text><text x="176" y="26" font-family="Arial" font-size="24" letter-spacing="2" fill="#fff">${t}</text>`;
const FLORIDA = '<text x="8" y="36" font-family="Arial" font-size="28" letter-spacing="2" fill="#fff">CANIK USA</text><text x="8" y="74" font-family="Arial" font-size="28" fill="#fff">West Palm Beach, FL</text>', NOMBRE = '<g font-family="Arial" font-size="36" font-weight="600" fill="#fff"><text x="4" y="34" letter-spacing="12">PRIME</text><text x="4" y="74" letter-spacing="5">RADIAN</text></g>';
const rotulos = (D, t) => [marcaS(9.75 + D, -0.18, 2.3, -1), rot('', 6.85 + D * 0.7, -0.18, 2.15, 0.42, -1, G, { svg: METE(t), vb: [0, 0, 260, 52] }), rot('9x19', 11.2 + D, -1.12, 0.78, 0.2, 1, G, { peso: 600 })];
const marcasArm = (D) => [rot('Read Manual Before Use', 2.7, -1.9, 2.1, 0.15, -1, G, { peso: 400 }), rot('Made in Turkey', 2.7, -1.85, 1.6, 0.16, 1, G, { peso: 500 }), rot('CENTURY ARMS INC GEORGIA, VT', 12.9 + D, -1.8, 3.0, 0.15, 1, G, { peso: 400 })];
const arma = (id, k, D, atras, y0) => C(id, armazon(TIPOS[k]), [atras, 15.1 + D, y0, -1.5, -1.52, 1.52], 0.036, 100000, 'arm_mc', { rugoso: rugosa(TIPOS[k]), matRugoso: 'rug_mc', decals: marcasArm(D) });
const corr = (id, k, D, t) => C(id, corre(k), [-0.06, 15.6 + D, -2.5, 0.85, -1.4, 1.4], 0.027, 92000, 'corr_mc', { decals: k === 'prime' ? [marcaS(9.75 + D, -0.18, 2.3, -1), rot('', 6.85 + D * 0.7, -0.18, 2.4, 0.4, -1, G, { svg: METE('MC9 PRIME'), vb: [0, 0, 330, 52] }), rot('9x19', 11.0 + D, -1.12, 0.78, 0.2, 1, G)] : rotulos(D, t) });
const dor = (id, k, h, a) => C(id, dorso(TIPOS[k], h, a), k === 'mc9' ? [-0.5, 2.2, -10, -4.4, -1.52, 1.52] : [-0.9, 2.0, -11.8, -4.4, -1.52, 1.52], 0.034, 9000, 'arm_mc', { rugoso: rugosoDorso(TIPOS[k]), matRugoso: 'rug_mc' });
const hojaG = (id, seg, P, H, m) => [{ nodo: id, pivote: [0, 0, 0], sdf: soloHoja(P, H), b: [6.9, 9.35, -5.75, -3.5, -0.5, 0.5], cell: 0.018, tris: 7000, mat: 'gat_mc' }, { nodo: seg, pivote: [0, 0, 0], sdf: lengua(H), b: [8.2, 9.2, -5.6, -3.6, -0.18, 0.18], cell: 0.014, tris: 2600, mat: m }];
const punto = (x, y, z, w, m) => ({ mat: m, plano: { x, y, z, w, h: w, r: 1 } });
export const PARTS = [
  arma('armazon', 'mc9', 0, -0.1, -10), arma('armazon_l', 'mc9l', 0, -0.5, -11.85), arma('armazon_ls', 'mc9ls', DX, -0.5, -11.85), arma('armazon_prime', 'prime', DX, -0.5, -11.85),
  C('armazon_ra', armazon(TIPOS.radian), [-0.3, 16.75, -11.6, -1.5, -1.52, 1.52], 0.034, 125000, 'arm_mc', { rugoso: rugosa(TIPOS.radian), matRugoso: 'rug_mc', decals: [1, -1].map((l) => rot('', 2.92, -2.09, 1.86, 0.54, l, G, { svg: FLORIDA, vb: [0, 0, 300, 87] })) }),
  C('corredera_ra', corrRadian, [-0.06, 15.55, -2.5, 0.85, -1.4, 1.4], 0.025, 110000, 'corr_mc', { decals: [marcaS(9.05, -0.12, 2.1, -1), rot('', 7.12, -0.12, 1.35, 0.5, -1, G, { svg: NOMBRE, vb: [0, 0, 216, 80] }), tri(6.0, -0.1, 0.5, -1, G), rot('9x19', 10.52, -1.32, 0.66, 0.24, 1, G, { peso: 600 })] }),
  C('canon_ra', canonRa, [7.35, 17.45, -1.45, 0.8, -1.05, 1.05], 0.025, 34000, N, { decals: [tri(8.78, 0.18, 0.56, 1, 'grabado')] }), C('compensador_ra', compRadian, [15.1, 17.3, -2.5, 0.85, -1.35, 1.35], 0.022, 26000, 'corr_mc', { extra: [{ sdf: tornilloRa, b: [16.0, 16.65, -1.2, -0.5, 1.0, 1.25], cell: 0.013, tris: 3000, mat: N }] }), C('muelle_ra', muelleRa, [9, 15.2, -2.05, -1, -0.5, 0.5], 0.026, 13000, 'acero_claro'),
  C('dorso_ra', dorsoRa, [-0.3, 2.4, -11.6, -4.4, -1.5, 1.5], 0.026, 22000, 'arm_mc', { decals: [1, -1].map((l) => tri(0.42, -10.85, 0.42, l, G)) }), dor('dorso_rg', 'radian', 0.28, 0), dor('dorso_re', 'radian', 0.3, -1.8), C('embudo_ra', embudoRa, [0, 6.1, -12.25, -10.55, -1.75, 1.75], 0.026, 26000, 'bronce_mc'),
  C('mira_delantera_ra', miraDel(14.8), [14.08, 15.53, 0.55, 1.35, -0.5, 0.5], 0.016, 4000, N, { extra: [punto(14.165, 1.07, 0, 0.26, 'naranja'), punto(14.16, 1.07, 0, 0.12, 'punto_blanco')] }), C('mira_trasera_ra', miraTra, [0.3, 1.85, 0.5, 1.4, -1.1, 1.1], 0.018, 9000, N, { extra: [punto(0.46, 1.08, 0.48, 0.13, 'punto_blanco'), punto(0.46, 1.08, -0.48, 0.13, 'punto_blanco')] }), C('placa_ra', placaRa, [1.6, 5.65, 0.3, 0.85, -1.2, 1.2], 0.022, 14000, 'corr_mc'),
  corr('corredera', 'mc9', 0, 'MC9'), corr('corredera_l', 'mc9l', 0, 'MC9L'), corr('corredera_ls', 'ls', DX, 'MC9LS'), corr('corredera_prime', 'prime', DX),
  C('canon', tubo(15.55), [7.35, 15.65, -1.45, 0.8, -1.05, 1.05], 0.03, 15000, N), C('canon_ls', tubo(15.55 + DX), [7.35, 15.65 + DX, -1.45, 0.8, -1.05, 1.05], 0.03, 15000, N), C('canon_prime', tubo(15.55 + DX, { prime: true }), [7.35, 15.65 + DX, -1.45, 0.8, -1.05, 1.05], 0.027, 22000, N, { decals: [rot('PRIME', 12.18, 0, 1.45, 0.3, 1, 'grabado', { cara: 'arriba', peso: 700 })] }), C('canon_r', tubo(16.7, { rosca: true }), [7.35, 16.8, -1.45, 0.8, -1.05, 1.05], 0.03, 18000, N),
  C('muelle', muelle(0), [9, 15.6, -2.05, -1, -0.5, 0.5], 0.026, 13000, 'acero_claro'), C('muelle_l', muelle(DX), [9, 15.6 + DX, -2.05, -1, -0.5, 0.5], 0.026, 14000, 'acero_claro'), C('nucleo', nucleo, [0.9, 2.2, -2.65, -1.2, -1, 1], 0.035, 3000, P),
  C('extractor', extractor, [3.5, 7.95, -0.85, -0.1, 0.95, 1.3], 0.018, 5000, N), C('tapa', tapa, [-0.15, 0.15, -1.42, 0.2, -0.88, 0.88], 0.018, 5000, N, { extra: [{ mat: 'rojo_mc', plano: { x: -0.03, y: -0.42, z: 0, w: 0.18, h: 0.18, r: 1 } }] }),
  C('gatillo', soloAlto, [6.9, 9.35, -3.75, -2.5, -0.5, 0.5], 0.018, 5000, 'gat_mc', { extra: [...hojaG('gatillo_curvo', 'gatillo_seguro', PT, HO, 'rojo_mc'), ...hojaG('gatillo_plano', 'gatillo_seguro_p', PTP, HOP, 'oro_mc'), { nodo: 'gatillo_radian', pivote: [0, 0, 0], sdf: gatRa, b: [7.2, 9.6, -5.65, -2.5, -0.55, 0.55], cell: 0.017, tris: 12000, mat: 'gat_mc' }, { nodo: 'gatillo_seguro_r', pivote: [0, 0, 0], sdf: zapata, b: [8.7, 10.15, -5.35, -3.6, -0.5, 0.5], cell: 0.013, tris: 7000, mat: 'bronce_mc' }] }), C('reten', reten, [4.1, 9.05, -2.8, -1.5, -1.6, 1.6], 0.02, 13000, N), C('desmontaje', desmontaje, [8.95, 9.72, -2.42, -1.5, -1.45, 1.45], 0.02, 5000, N), C('boton', boton, [5.4, 6.65, -5.65, -4.55, -1.6, 1.6], 0.02, 7000, N), C('pasadores', pasadores, [2.1, 10.3, -3.45, -2.3, -1.4, 1.4], 0.024, 3500, N),
  dor('dorso', 'mc9', 0, 0), dor('dorso_g', 'mc9', 0.28, 0), dor('dorso_e', 'mc9', 0.3, -1.6), dor('dorso_l', 'mc9l', 0, 0), dor('dorso_lg', 'mc9l', 0.28, 0), dor('dorso_le', 'mc9l', 0.3, -1.8), C('embudo', embudo, [-0.6, 5.3, -12.1, -11.1, -1.75, 1.75], 0.03, 14000, 'gat_mc'),
  C('mira_delantera', miraDel(14.42), [13.7, 15.15, 0.55, 1.35, -0.5, 0.5], 0.016, 4000, N, { extra: [punto(13.785, 1.07, 0, 0.2, 'punto_blanco')] }), C('mira_delantera_l', miraDel(14.42 + DX), [13.7 + DX, 15.15 + DX, 0.55, 1.35, -0.5, 0.5], 0.016, 4000, N, { extra: [punto(13.785 + DX, 1.07, 0, 0.2, 'punto_blanco')] }), C('mira_delantera_p', miraDel(14.42), [13.7, 15.15, 0.55, 1.35, -0.5, 0.5], 0.016, 4000, N, { extra: [punto(13.785, 1.07, 0, 0.26, 'naranja'), punto(13.78, 1.07, 0, 0.12, 'punto_blanco')] }),
  C('mira_trasera', miraTra, [0.3, 1.85, 0.5, 1.4, -1.1, 1.1], 0.018, 9000, N), C('placa', placa, [1.6, 5.65, 0.3, 0.85, -1.2, 1.2], 0.024, 8000, 'corr_mc'),
  C('visor', visor, [1.55, 5.7, 0.3, 3.15, -1.35, 1.35], 0.025, 32000, 'aluminio_negro', { extra: [...botones(4.75, 1.62), plano(4.95, 2.08, 0, 1.96, 1.3, 'vidrio', { r: 0.5 }), plano(4.9, 2.1, 0, 0.05, 0.05, 'reticula', { r: 1 })], decals: [rot('MECANIK', 3.5, 0.62, 1.5, 0.2, -1, 'pintura', { peso: 700 }), rot('MO1', 2.1, 0.62, 0.6, 0.2, -1, 'pintura', { peso: 500 })] }),
  C('visor_c', cerrado, [1.55, 6.0, 0.3, 3.1, -1.4, 1.4], 0.028, 26000, 'aluminio_negro', { extra: [plano(5.6, 2.01, 0, 1.94, 1.4, 'vidrio', { r: 0.5 }), plano(1.95, 2.01, 0, 1.94, 1.4, 'vidrio', { r: 0.5 }), plano(5.55, 2.1, 0, 0.05, 0.05, 'reticula', { r: 1 })] }),
  C('compensador', compensador, [15.5, 18.1, -1.6, 0.85, -1.35, 1.35], 0.028, 18000, N), C('silenciador', silenciador, [15.5, 32.3, -1.6, 1.6, -1.6, 1.6], 0.042, 26000, N, { decals: [rot('9 MM', 24.5, 0.15, 1.8, 0.4, 1, 'grabado')] }),
  C('linterna', linterna, [11.2, 16.3, -5.2, -2.95, -1.2, 1.2], 0.034, 21000, 'aluminio_negro', { extra: [plano(15.96, LY, 0, 1.8, 1.8, 'lente', { r: 1, del: 1 }), plano(15.87, LY, 0, 0.5, 0.5, 'led', { r: 1, del: 1 })] }),
];
export const MODELOS = modelosDe(CARGADORES);
export const ESCALA = 1;
export const FUENTE = 'Bahnschrift, Arial';
export const GRANO = { celda: 0.1, hueco: 0.35 };
export const MATERIALES = { rug_mc: [0x806a4b, 0, 0.8, 'granulado', 1.3] };
