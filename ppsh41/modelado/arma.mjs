// Aspecto exterior de la PPSh-41. Volúmenes visuales: el interior es macizo y simplificado, sin mecanismo.
import { abs, max, min, hypot, atan2, cos, PI, span, cylX, extrude, smin, smax, clamp, pz, capsula, rect, hunde, alza, resorteX, rot } from '../../tools/util.mjs';
import { modelosDe } from '../../tools/cargador-curvo.mjs';
import { exterior, hu } from '../../src/data/curvo.js';
import { CARGADORES, ORIGEN } from '../datos/arma.js';
// Contornos en puntos de una foto lateral, escalada a los 843 mm del arma, con el eje del cañón en y = 0.
const K = 0.0593, X = (p) => (1447 - p) * K, Y = (q) => (87 - q) * K, px = (l, r = 0.1) => pz(l.map(([a, b, q = r]) => [X(a), Y(b), q]), r);
const ZM = exterior('762x25') + 0.07, HM = hu('762x25') + 0.08, RC = 1.6;
/** Hueco del cargador: atraviesa la caja de lado a lado hasta el labio lateral. */
const hueco = (x, y, z) => max(rect(x - ORIGEN[0], z, -HM, HM, -ZM, ZM, 0.15), y + 0.2);
/** Sección de la camisa: casi redonda, con los costados algo planos. */
const seccion = (y, z) => (abs(y) ** 2.6 + abs(z) ** 2.6) ** (1 / 2.6);
const tornillo = (x, y, w, cx, cy, r, z1, g) => { const a = x - cx, b = y - cy, h = hypot(a, b); return smax(smax(h - r, w - z1, 0.04), -max(abs(a * cos(g) + b * cos(g - PI / 2)) - 0.05, z1 - 0.12 - w), 0.01); };

// ---- Camisa: una sola chapa, del corte de la boca a la mira trasera ----
const VENT = [[105, 177], [195, 267], [283, 355], [373, 444]], RAN_Y = 0.22;
function camisa(x, y, z) {
  const az = abs(z), s = seccion(y, z), onda = x > X(480) && y < -1 ? 0.05 * cos((2 * PI * (x - X(186))) / (89 * K)) : 0; let d = smax((s - RC + onda) * 0.94, max(X(792) - x, x - X(25)), 0.05);
  d = smax(d, (x - X(25) + (1.6 - y) * 0.36) * 0.94, 0.05);                                                                     // boca cortada en diagonal
  d = alza(d, abs(x - X(480)) - 0.07, 0.05, 0.04); d = alza(d, max(abs(x - X(274)) - 0.13, -9), 0.09, 0.05);                      // costura y abrazadera de la correa
  if (x < X(478)) d = smax(d, -y - 0.9, 0.03);                                                                                    // detrás de la bisagra, la chapa se abre por debajo
  { const o = max(capsula(x, y, X(455), Y(100), X(496), Y(108), 0.62, 0.85), az - 1.72, 1.2 - az); d = smin(d, o, 0.08); }         // orejas de la bisagra
  d = smax(d, -max(s - 1.42, x - X(25) + (1.6 - y) * 0.36 + 0.24), 0.02);
  // Ventanas: cuatro a cada lado y tres arriba, con el borde hundido
  for (const [a, b] of VENT) { const c = Y(86.5), v = rect(x, y, X(b), X(a), c - 0.86, c + 0.86, 0.72); d = hunde(d, max(v - 0.12, 0.9 - az), 0.07, 0.06); d = smax(d, -max(v, 0.5 - az), 0.025); if (a > 190) { const t = rect(x, z, X(b) + 0.15, X(a) - 0.15, -0.6, 0.6, 0.55); d = hunde(d, max(t - 0.1, 0.8 - y), 0.05, 0.05); d = smax(d, -max(t, 0.5 - y), 0.025); } }
  { const c = Y(87), v = rect(x, y, X(88), X(55), c - 0.8, c + 0.8, 0.78); d = hunde(d, max(v - 0.1, 0.9 - az), 0.06, 0.05); d = smax(d, -max(v, 0.5 - az), 0.025); d = smax(d, -max(rect(x, z, X(84), X(52), -0.72, 0.72, 0.6), 0.5 - y), 0.025); }
  d = smax(d, -max(hypot(y, z) - 0.56, X(70) - x), 0.03);                                                                         // salida de la bala
  d = smax(d, -max(rect(x, z, 49.3, 53.7, -0.95, 0.95, 0.12), 0.3 - y), 0.025);                                                   // ventana de expulsión, encima
  d = smax(d, -max(rect(x, y, 39.4, 48.55, RAN_Y - 0.33, RAN_Y + 0.33, 0.3), 0.6 - z), 0.025);                                     // ranura de la palanca, a la derecha
  return d;
}
// ---- Tapa trasera: cierra el cajón con un extremo redondo ----
function tapon(x, y, z) {
  const az = abs(z), x0 = X(893), xi = max(x0 + 1.75 - x, 0); let d = smax((hypot(xi, max(y, -0.25), z) - 1.78) * 0.98, max(x - X(790), Y(93) - y), 0.06);
  d = smin(d, smax(extrude(rect(x, z, X(858), X(790) - 0.02, -0.78, 0.78, 0.12), y - 1.2, 0.9, 0.12), x - X(790), 0.04), 0.08); d = hunde(d, max(abs(z) - 0.34, X(856) - x, 1.8 - y), 0.09, 0.03);
  d = smax(d, -max(hypot(x - X(850), y - Y(80)) - 0.17, 1.2 - az), 0.02); return smax(d, -max(hypot(max(X(870) - x, 0), y, z) - 1.6, -y - 0.9), 0.02);
}
// ---- Caja inferior: alojamiento del cargador, con el gancho delantero ----
const CA = px([[484, 93, 0.3], [656, 92, 0.05], [656, 165, 0.1], [600, 164, 0.15], [599, 112, 0.1], [524, 110, 0.1], [523, 162, 0.2], [512, 157, 0.4], [506, 138, 0.5], [488, 129, 0.6], [481, 112, 0.6]]);
function cajon(x, y, z) {
  const az = abs(z), r = hypot(y, z); let d = extrude(CA(x, y), z, 1.84, 0.1); d = smax(d, -max(seccion(y, z) - RC - 0.02, x - X(500)), 0.02); d = smax(d, -max(rect(x, y, X(520), 70, -4, 3, 0.1), az - 1.5), 0.02);
  d = smax(d, -hueco(x, y, z), 0.02); d = smax(d, -max(r - 1.62, 0.2 - y - 3), 0.02);
  d = hunde(d, max(abs(x - X(650)) - 0.05, 1.5 - az), 0.05, 0.02); d = alza(d, max(abs(y - Y(107)) - 0.07, X(600) - x, x - X(522), 1.5 - az), 0.05, 0.04);
  d = smin(d, extrude(px2(x, y), z, 1.15, 0.05), 0.04);                                                                            // chapa bajo la madera
  return smin(d, max(capsula(x, y, X(893), Y(93), X(925), Y(109), 0.09, 0.09), az - 0.95), 0.05);                                  // rabillo sobre la madera
}
const PB = px([[652, 163, 0.05], [880, 165, 0.05], [880, 170, 0.04], [652, 170, 0.04]], 0.04), px2 = (x, y) => PB(x, y);
const pasadores = (x, y, z) => { const w = abs(z); return min(tornillo(x, y, w, X(493), Y(111), 0.62, 1.98, 0.5), tornillo(x, y, w, X(457), Y(112), 0.36, 1.82, 9), tornillo(x, y, w, X(640), Y(132), 0.17, 1.9, 0.2), tornillo(x, y, w, X(893), Y(118), 0.42, 2.14, 1.1), tornillo(x, y, w, X(850), Y(80), 0.15, 1.78, 0)); };

// ---- Culata de madera, en una pieza con el guardamanos ----
const CU = px([[656, 92, 0.05], [906, 93, 0.9], [936, 115, 3], [975, 140, 4], [1012, 153, 3], [1042, 155, 1.2], [1066, 144, 1], [1086, 141, 1.5], [1200, 150, 4], [1330, 160, 4], [1436, 170, 0.5], [1447, 186, 0.5], [1430, 360, 0.6], [1416, 368, 0.4], [1193, 312, 5], [1092, 270, 3], [1062, 262, 1.2], [1046, 270, 0.7], [1029, 274, 0.6], [1014, 264, 0.8], [1003, 238, 2], [974, 211, 4], [930, 184, 4], [884, 167, 1], [656, 167, 0.05]], 0.3);
const ANCHO = (x) => { const s = (a, b) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }; return 2.12 - 0.2 * s(X(900), X(985)) + 0.32 * s(X(1020), X(1250)); };
const PLACA = [X(1132), Y(216)];
function culata(x, y, z) {
  const az = abs(z), c = CU(x, y); if (c > 1) return c; const w = ANCHO(x), del = clamp((x - X(930)) / 3, 0, 1), R = 0.95 - 0.5 * del, q = [max(c + R, 0), max(az - w + R, 0)]; let d = (hypot(q[0], q[1]) + min(max(c + R, az - w + R), 0) - R) * 0.95;
  d = smax(d, -max(rect(z, y, -1.66, 1.66, -1.25, 9, 0.5), X(905) - x), 0.03); d = smax(d, -span(x, y, z, X(880), 60, -9, -1, -1.25, 1.25, 0.1), 0.02);
  if (z < -1) { const o = capsula(x, y, PLACA[0] - 0.85, PLACA[1], PLACA[0] + 0.85, PLACA[1], 1.14); d = hunde(d, max(o, z + 1), 0.16, 0.02); for (const s of [-1, 1]) d = smax(d, -max(rect(x, y, PLACA[0] + s * 0.42 - 0.24, PLACA[0] + s * 0.42 + 0.24, PLACA[1] - 0.82, PLACA[1] + 0.82, 0.1), z + 0.6), 0.03); }
  if (x < X(905) + 0.2 && y > -4) d = smax(d, -max(capsula(x, y, X(880), Y(93), X(927), Y(110), 0.14), az - 1), 0.02); return d;
}
/** Placa ovalada con dos ranuras, por donde pasa la correa. */
const escudo = (x, y, z) => { const a = x - PLACA[0], b = y - PLACA[1], z0 = -ANCHO(PLACA[0]) + 0.12; let d = extrude(capsula(a, b, -0.85, 0, 0.85, 0, 1.12), z - z0, 0.09, 0.03); for (const s of [-1, 1]) { d = smax(d, -rect(a, b, s * 0.42 - 0.24, s * 0.42 + 0.24, -0.82, 0.82, 0.1), 0.02); const t = hypot(a - s * 1.45, b); d = smin(d, max(t - 0.27, abs(z - z0) - 0.13), 0.02); d = smax(d, -max(abs(a - s * 1.45 + s * b) - 0.045, t - 0.24, z - z0 + 0.06), 0.01); } return d; };
/** Cantonera de acero con su trampilla. */
const cantonera = (x, y, z) => { const c = CU(x, y), az = abs(z), w = ANCHO(x), R = 0.95, L = x - X(1447) - (Y(186) - y) * 0.0977; let d = hypot(max(c + R, 0), max(az - w + R, 0)) + min(max(c + R, az - w + R), 0) - R - 0.035; d = smax(d, abs(L - 0.02) - 0.16, 0.05); d = smin(d, smax(max(c - 0.07, az - 0.9), max(L - 1.8, y - Y(170) - 0.12, Y(196) - y), 0.05), 0.05);
  const m = Y(262); d = hunde(d, max(abs(rect(z, y, -0.75, 0.75, m - 1.9, m + 1.9, 0.7)) - 0.03, L), 0.06, 0.02); for (const q of [Y(204), Y(335)]) d = hunde(d, max(hypot(z, y - q) - 0.3, L), 0.05, 0.02); return d; };

// ---- Cañón y miras ----
const canon = (x, y, z) => { const r = hypot(y, z), th = atan2(z, y); let d = min(cylX(x, y, z, 54.75, 81.6, 0, 0, 0.72, 0.06), cylX(x, y, z, 54.75, 56.1, 0, 0, 1.36, 0.05)); d = smax(d, -(r - 0.5 + (81.62 - x) * 1.1), 0.02); d = smax(d, -max(r - 0.392 - 0.016 * clamp(cos(4 * (th + x * 0.262)) * 2.5, -1, 1), 57.4 - x), 0.012); return smax(d, -max(r - 0.505, x - 57.4), 0.02); };
const YM = 3.02, XD = X(154), XT = X(740);
const miraDel = (x, y, z) => { const r = hypot(y - YM, z); let d = smax(extrude(rect(x, y, X(196), X(116), 1.0, 1.95, 0.3), z, 0.78, 0.1), 1.6 - y + abs(x - XD) * 0.02 - 0.12, 0.03); d = smax(d, y - 2.02 + max(abs(x - XD) - 0.8, 0) * 0.3, 0.05); d = smin(d, span(x, y, z, XD - 0.55, XD + 0.55, 1.6, 2.3, -0.4, 0.4, 0.08), 0.12); d = smin(d, max(abs(r - 0.92) - 0.11, abs(x - XD) - 0.55), 0.08); d = smax(d, -max(r - 0.81, y - 9), 0.01); for (const s of [-1, 1]) d = hunde(d, max(hypot(x - XD - s * 1.5, z) - 0.24, 1.5 - y), 0.06, 0.02); return min(d, max(hypot(z, x - XD) - 0.11 - max(0, YM - 0.4 - y) * 0.2, y - YM, 1.9 - y)); };
/** Mira trasera: base con dos orejas onduladas; la hoja en «L» gira sobre su eje. */
const OR = px([[700, 62, 0.05], [778, 62, 0.05], [778, 57, 0.2], [763, 55, 0.3], [752, 44, 0.4], [746, 36, 0.35], [734, 36, 0.35], [728, 44, 0.4], [716, 55, 0.3], [700, 57, 0.2]], 0.1);
const miraTra = (x, y, z) => { const az = abs(z); let d = smax(span(x, y, z, X(778), X(700), 1.2, 1.95, -1.02, 1.02, 0.08), -(seccion(y, z) - RC + 0.03), 0.02); d = smin(d, max(OR(x, y), abs(az - 0.9) - 0.13), 0.05); d = min(d, max(hypot(x - XT, y - 2.12) - 0.16, az - 1.1)); return smax(d, -max(rect(x, z, X(772), X(706), -0.74, 0.74, 0.1), 1.82 - y), 0.02); };
/** Hoja en «L», con el origen en su eje: una muesca para 100 m y otra para 200. */
const hojaL = (x, y, z) => { const una = (u, v) => { let d = max(rect(z, v, -0.62, 0.62, -0.1, 0.92, 0.08), abs(u) - 0.09); return smax(d, -max(abs(z) - 0.1 - max(0, v - 0.9) * 0.4, 0.66 - v), 0.01); }; return min(una(x, y), una(y, -x), max(hypot(x, y) - 0.2, abs(z) - 0.66)); };

// ---- Interior simplificado ----
const cerrojo = (x, y, z) => { const r = hypot(y, z); let d = cylX(x, y, z, 43.1, 54.7, 0, 0, 1.38, 0.06); d = smax(d, y - 1.22, 0.05); d = smax(d, -max(rect(x, z, 44.6, 60, -1.06, 1.06, 0.1), y + 0.5), 0.03); d = hunde(d, max(rect(x, y, 48.6, 53.8, 0.35, 0.8, 0.06), 0.8 - abs(z)), 0.16, 0.02); d = hunde(d, max(rect(x, y, 44, 47.2, -0.7, 0.4, 0.2), 0.8 - z), 0.12, 0.04); d = smax(d, -max(rect(x, z, 51.2, 60, -0.12, 0.12, 0.03), 0.4 - y), 0.02); return smax(d, -max(r - 0.51, 54.5 - x), 0.01); };
/** Palanca de montar: brazo a la derecha que baja en gancho, con la corredera del seguro encima. */
const PX = 48, manija = (x, y, z) => { let d = max(rect(x, y, PX - 0.42, PX + 0.42, RAN_Y - 0.26, RAN_Y + 0.26, 0.1), abs(z - 1.75) - 0.75); const g = capsula(z, y, 2.32, RAN_Y + 0.18, 2.5, RAN_Y - 1.35, 0.27, 0.24); d = smin(d, max(g, abs(x - PX) - 0.45), 0.08); d = smin(d, max(capsula(z, y, 2.5, RAN_Y - 1.35, 2.95, RAN_Y - 1.8, 0.24, 0.17), abs(x - PX) - 0.45), 0.06); return d; };
const seguro = (x, y, z) => { let d = max(rect(x, y, PX - 0.33, PX + 0.33, RAN_Y + 0.24, RAN_Y + 0.56, 0.07), abs(z - 2.12) - 0.42); const m = z - 0.14 * Math.round(z / 0.14); return hunde(d, max(abs(m) - 0.03, RAN_Y + 0.4 - y), 0.05, 0.01); };
const tope = (x, y, z) => { let d = smax(cylX(x, y, z, 34.0, 34.7, 0, 0, 1.12, 0.12), -y - 0.25, 0.08); return hunde(d, max(hypot(y, z) - 0.55, 34.4 - x), 0.1, 0.03); };
const muelle = (x, y, z) => { const yy = y + 0.05; return min(resorteX(x, yy, z, 34.7, 43.1, 0.42, 0.075, 0.36), cylX(x, yy, z, 34.6, 43.0, 0, 0, 0.26, 0.05)); };
const nucleo = (x, y, z) => { let d = span(x, y, z, 35.4, 45.6, -4.3, -1.35, -1.12, 1.12, 0.15); for (let i = 0; i < 4; i++) d = hunde(d, max(abs(x - 37 - i * 2.3) - 0.35, 0.8 - abs(z)), 0.12); return d; };

// ---- Mandos ----
const GU = [[733, 168], [733, 204], [746, 221], [849, 221], [862, 206], [863, 168]].map(([a, b]) => [X(a), Y(b)]);
const guardamonte = (x, y, z) => { let d = 9; for (let i = 0; i < GU.length - 1; i++) d = smin(d, capsula(x, y, ...GU[i], ...GU[i + 1], 0.13), 0.25); d = min(d, rect(x, y, X(870), X(728), Y(172.5), Y(168), 0.05)); return smax(d, abs(z) - 0.78, 0.07); };
const GT = px([[815, 168, 0.05], [834, 168, 0.05], [838, 184, 0.8], [833, 202, 0.7], [819, 217, 0.1], [815, 213, 0.1], [825, 199, 0.8], [826, 184, 0.6]]);
const gatillo = (x, y, z) => smax(extrude(GT(x, y), z, 0.34, 0.12), y + 4.7, 0.05);
const SX = X(775), selector = (x, y, z) => { const a = x, b = y + 14, r = hypot(a, z); let d = max(hypot(max(abs(a) - 0.62, 0), z) - 0.34, abs(b - Y(173.5)) - 0.09); d = smin(d, max(r - 0.13, b - Y(172), Y(200) - b), 0.06); d = smin(d, hypot(a, b - Y(200), z) - 0.24, 0.05); return smin(d, hypot(a, b - Y(186), z) - 0.17, 0.05); };
const chapaSel = (x, y, z) => { const d = max(rect(x, z, X(806), X(742), -0.55, 0.55, 0.15), abs(y - Y(171.5)) - 0.08); return smax(d, -rect(x, z, SX - 0.85, SX + 0.85, -0.17, 0.17, 0.1), 0.02); };
const boton = (x, y, z) => { let d = max(capsula(x, y, X(606), Y(170), X(668), Y(172), 0.16, 0.13), abs(z) - 0.62); d = smin(d, max(capsula(x, y, X(668), Y(172), X(692), Y(178), 0.13, 0.12), abs(z) - 0.62), 0.05); d = smin(d, max(hypot(x - X(616), y - Y(169)) - 0.32, abs(z) - 0.95), 0.05); return smax(d, -max(hypot(max(abs(x - X(658)) - 0.6, 0), z) - 0.26, -9), 0.02); };
// ---- Anilla y correa de lona ----
const anilla = (x, y, z) => { const a = x - X(274), b = y + 1.72; return min(max(abs(rect(z, b, -0.85, 0.85, -0.95, 0.25, 0.3)) - 0.09, abs(a) - 0.11), max(hypot(a, z) - 0.26, abs(b) - 0.14)); };
const CC = Array.from({ length: 21 }, (_, i) => { const t = i / 20; return [X(1132) + t * (X(274) - X(1132)), Y(216) * (1 - t) + -2.55 * t - 4 * t * (1 - t) * 11.5, -(ANCHO(X(1132)) + 0.32) * (1 - t) ** 2 - 2.1 * 2 * t * (1 - t) - 0.1 * t * t]; });
const correa = (x, y, z) => { let d = 9, b = 0; for (let i = 0; i < CC.length - 1; i++) { const q = capsula(x, y, ...CC[i].slice(0, 2), ...CC[i + 1].slice(0, 2), 0.12); if (q < d) { d = q; const e = CC[i + 1][0] - CC[i][0], t = clamp((x - CC[i][0]) / e, 0, 1); b = CC[i][2] + (CC[i + 1][2] - CC[i][2]) * t; } } const w = abs(z - b + 0.55); d = smax(d, w - 0.82, 0.06); d = hunde(d, abs(w - 0.68) - 0.03, 0.025, 0.01); return min(d, max(rect(x - CC[3][0], y - CC[3][1], -0.55, 0.55, -0.3, 0.3, 0.1), w - 0.95)); };

const C = (id, sdf, b, cell, tris, mat, o = {}) => ({ id, sdf, b, cell, tris, mat, ...o }), P = 'acero_pp', U = { desgaste: 0.42 }, f = { peso: 400 };
export const PARTS = [
  C('camisa', camisa, [38.6, 84.7, -2.7, 1.9, -2, 2], 0.042, 210000, P, { ...U, decals: [rot('1943', 46.6, 0, 1.5, 0.5, 1, 'grabado', { cara: 'arriba', peso: 700 }), rot('KA 2858', 57.2, 0, 2.3, 0.42, 1, 'grabado', { cara: 'arriba', ...f })] }),
  C('tapon', tapon, [32.6, 39.1, -0.6, 2.4, -2, 2], 0.036, 34000, P, U), C('cajon', cajon, [30.6, 57.6, -5.3, 0, -2.05, 2.05], 0.042, 90000, P, { ...U, decals: [rot('KA 2858', 48.4, -1.15, 1.9, 0.36, -1, 'grabado', f)] }),
  C('pasadores', pasadores, [32.4, 59.4, -3.3, 0.8, -2.2, 2.2], 0.034, 9000, 'acero_gris_ak'),
  C('culata', culata, [-0.1, 47, -16.9, 0, -2.6, 2.6], 0.055, 150000, 'madera_pp', { desgaste: 0.12, decals: [rot('KA 2858', X(1290), Y(225), 3.2, 0.6, -1, 'tinta_oscura', f)] }), C('escudo', escudo, [16.4, 21, -9.1, -6.1, -2.7, -1.5], 0.028, 14000, P, U), C('cantonera', cantonera, [-0.4, 3, -17.2, -4.6, -2.7, 2.7], 0.045, 26000, P, U),
  C('canon', canon, [54.6, 81.8, -1.5, 1.5, -1.5, 1.5], 0.034, 50000, 'acero_gris_ak'), C('mira_delantera', miraDel, [73.8, 79.2, 1.2, 4.2, -1.1, 1.1], 0.028, 24000, P, U),
  C('mira_trasera', miraTra, [39.4, 44.6, 1.1, 3.3, -1.2, 1.2], 0.028, 22000, P, { ...U, extra: [{ nodo: 'hoja_alza', pivote: [XT, 2.12, 0], sdf: hojaL, b: [-0.3, 1, -1, 1, -0.75, 0.75], cell: 0.022, tris: 8000, mat: 'acero_gris_ak' }] }),
  C('cerrojo', cerrojo, [42.9, 54.9, -1.6, 1.4, -1.6, 1.6], 0.042, 30000, 'acero_claro'), C('manija', manija, [47.3, 48.7, -2.1, 0.8, 0.8, 3.3], 0.026, 12000, 'acero_gris_ak', { ...U, extra: [{ sdf: seguro, b: [47.5, 48.5, 0.3, 1, 1.5, 2.7], cell: 0.022, tris: 5000, mat: 'acero_claro' }] }),
  C('tope', tope, [33.2, 34.9, -1.1, 1.5, -1.5, 1.5], 0.036, 6000, 'fibra_pp'), C('muelle', muelle, [34.5, 43.3, -0.7, 0.6, -0.6, 0.6], 0.03, 20000, 'acero_claro'), C('nucleo', nucleo, [35.2, 45.8, -4.5, -1.2, -1.3, 1.3], 0.07, 3500, 'polimero_negro'),
  C('guardamonte', guardamonte, [33.9, 42.9, -8.3, -4.6, -0.9, 0.9], 0.032, 16000, P, U), C('gatillo', gatillo, [35.8, 37.8, -8, -4.5, -0.5, 0.5], 0.026, 8000, P, U), C('boton', boton, [44.4, 50.3, -5.7, -4.4, -1.1, 1.1], 0.03, 12000, P, U),
  C('selector', chapaSel, [37.8, 42, -5.3, -4.7, -0.7, 0.7], 0.026, 4000, P, { extra: [{ nodo: 'giro_der', pivote: [SX, 14, 0], sdf: selector, b: [-1.1, 1.1, -21.3, -18.8, -0.5, 0.5], cell: 0.024, tris: 7000, mat: 'acero_gris_ak' }] }),
  C('anilla', anilla, [69, 70.1, -2.9, -1.3, -1.1, 1.1], 0.028, 6000, P, U), C('correa', correa, [17.6, 70.6, -18.6, -1.8, -4.4, 0.6], 0.055, 30000, 'lona_ak'),
];
export const MODELOS = modelosDe(CARGADORES);
export const ESCALA = 0.345;
