// Piezas VISUALES del simulador. Volúmenes macizos y simplificados: no hay tolerancias,
// mecanismos ni conexiones operativas. 1 unidad de escena es arbitraria.
import { box, span, cylX, extrude, profile, smin, smax, smoothstep, clamp } from '../../tools/sdf.mjs';

const P = {
  receiver: profile([[-0.1, -0.025], [17.3, -0.025], [17.3, -1.3, 0.2], [13.4, -1.45], [11.8, -1.58, 0.3], [7.2, -1.75], [1.6, -2.2, 0.1], [0.95, -1.36, 0.6], [0.3, -0.9, 0.8], [-1.04, -0.7, 0.08], [-1.1, -0.47, 0.07], [-0.25, -0.07, 0.4]]),
  grip: profile([[1.2, -0.9], [6.9, -1.0], [6.85, -2.4, 0.6], [6.2, -4.2, 0.7], [3.95, -10.15, 0.1], [3.88, -10.45, 0.08], [-0.55, -10.45, 0.12], [-1.42, -9.95, 0.12], [-1.45, -9.1, 0.4], [-1.0, -7.9, 2], [0.97, -3.93, 3], [1.55, -2.7, 0.6], [1.5, -2.0, 0.5], [0.95, -1.35, 0.3]]),
  lado: profile([[6.6, -1.22, 0.2], [2.35, -1.22, 0.2], [2.3, -2.3, 0.5], [2.0, -3.5, 2], [1.42, -4.84, 4], [0.52, -7.02, 4], [-0.38, -9.2, 0.3], [-0.42, -9.5, 0.1], [3.98, -9.5, 0.08], [6.05, -4.1, 0.3], [6.72, -2.5, 0.4]]),
  parche: profile([[10.1, -0.13, 0.04], [13.2, -0.13, 0.04], [12.95, -0.55, 0.08], [11.0, -0.9, 0.15], [10.1, -0.9, 0.06]]),
  guard: profile([[6.3, -1.3], [12.1, -1.3], [11.55, -2.2, 0.7], [11.42, -3.6, 1], [11.68, -4.32, 0.07], [8.2, -4.46, 0.4], [6.8, -4.0, 0.4], [6.0, -4.3, 0.3]]),
  hole: profile([[7.1, -1.6, 0.4], [10.55, -1.62, 0.55], [10.98, -2.5, 0.5], [10.93, -3.45, 0.5], [10.55, -4.0, 0.3], [8.3, -4.04, 0.6], [7.2, -3.75, 0.5], [6.83, -2.6, 0.6]]),
  back: profile([[-3, -3.15], [1.62, -3.15, 0.15], [0.75, -5.9, 4], [-0.52, -9.3, 0.15], [-0.52, -9.5, 0.08], [-3, -9.5]]),
  mag: profile([[5.9, -1.15, 0.3], [3.45, -10.62], [0.1, -10.62], [2.45, -1.3, 0.3]]),
  magAlto: profile([[6.1, -0.5, 0.05], [5.87, -1.5, 0.05], [2.34, -1.5, 0.05], [2.5, -0.5, 0.05]]),   // une el hueco del cargador con el canal de la corredera
  magCut: profile([[5.95, -1.06, 0.3], [3.4, -11.2], [0.0, -11.2], [2.38, -1.15, 0.3]]),
  base: profile([[3.88, -10.52, 0.05], [3.92, -10.9, 0.08], [3.15, -11.25, 0.1], [-0.42, -11.25, 0.1], [-0.5, -10.95, 0.08], [-0.45, -10.52, 0.05]]),
  trigger: profile([[7.3, -0.95, 0.2], [8.4, -0.95, 0.2], [8.3, -1.8, 0.3], [8.12, -2.4, 0.6], [8.85, -3.5, 0.08], [8.62, -3.84, 0.08], [8.0, -3.76, 0.15], [7.62, -2.7, 0.6], [7.0, -2.45, 0.08], [7.15, -1.7, 0.2]]),
  slideNose: profile([[-0.05, 0.02], [17.35, 0.02], [17.35, 1.9, 0.35], [16.9, 2.24, 0.4], [-0.05, 2.24, 0.12]]),
  catchL: profile([[4.85, -0.05, 0.05], [5.95, -0.05, 0.05], [5.95, -0.62, 0.08], [5.75, -0.74, 0.08], [5.0, -0.74, 0.08], [4.85, -0.62, 0.08]]),
  pad: profile([[8.5, -0.12, 0.08], [10.05, -0.12, 0.12], [9.8, -0.9, 0.3], [9.55, -1.4, 0.25], [8.68, -1.4, 0.3]]),
  luz: profile([[12.6, -1.5, 0.15], [17.0, -1.5, 0.1], [17.0, -3.5, 0.25], [16.3, -3.95, 0.4], [13.7, -3.95, 0.3], [12.6, -3.45, 0.2]]),
  visor: profile([[1.5, 2.26], [6.45, 2.26], [6.45, 3.2, 0.1], [6.2, 5.0, 0.14], [4.75, 5.0, 0.3], [3.35, 3.12, 0.35], [2.2, 3.0, 0.2], [1.5, 2.62, 0.12]]),
  rear: profile([[0.3, 2.2], [0.42, 2.72, 0.1], [1.02, 2.72, 0.12], [1.25, 2.2]]),
  front: profile([[16.0, 2.2], [16.12, 2.73, 0.1], [16.5, 2.73, 0.1], [16.72, 2.2]]),
  loop: profile([[-1.12, -10.35, 0.08], [-0.55, -10.35, 0.08], [-0.55, -10.95, 0.1], [-0.72, -11.25, 0.2], [-1.2, -11.15, 0.2], [-1.25, -10.65, 0.2]]),
};

// Sistema de ejes alineado con la inclinación de la empuñadura
const A = 0.385, CA = Math.cos(A), SA = Math.sin(A);
export const gripUV = (x, y) => [x * CA - y * SA, x * SA + y * CA];

/** Parche rugoso del armazón, por delante de la palanca. */
export const patchMask = (x, y, z) => Math.max(P.parche(x, y), 1.0 - Math.abs(z));

/** Zona de textura antideslizante (negativo = dentro). */
export function gripMask(x, y, z) {
  const az = Math.abs(z), u = gripUV(x, y)[0];
  // laterales: panel grande hasta el retén; frente y lomo: bandas propias separadas por una franja lisa
  const lado = Math.max(P.lado(x, y), 1.05 - az);
  const banda = Math.max(az - 0.9, x > (y + 10) * 0.3 + 1.6 ? Math.abs(y + 6.98) - 2.5 : Math.abs(y + 6.35) - 2.95);
  const d = Math.min(lado, banda), strip = -1;
  const junta = z !== 0 && y > -9.6 && y < -3.1 ? 0.06 - Math.abs(P.back(x, y)) : -1; // labio liso junto al panel trasero
  // panel liso del logotipo (izquierda) y placa (derecha)
  const p = z < 0 ? Math.max(Math.abs(x - 1.32) - 0.6, Math.abs(y + 7.78) - 0.56) : Math.max(Math.abs(x - 1.75) - 1.0, Math.abs(y + 8.75) - 0.42);
  return Math.max(d, strip, junta, az > 1.1 ? 0.06 - p : -1);
}

function gripBody(x, y, z) {
  const [, v] = gripUV(x, y);
  const half = 1.45 + 0.05 * smoothstep(-6, -9.5, v);
  let d = extrude(P.grip(x, y), z, half, 0.5);
  if (d > 0.6 || d < -0.6) return d;
  if (y > -3.2) d = smax(d, Math.abs(z) - (1.36 + 0.09 * smoothstep(-1.6, -3.0, y)), 0.06);   // hombro recto bajo la corredera
  d -= 0.05 * smoothstep(-9.5, -9.62, y);                                       // banda inferior lisa y algo más ancha
  return d + 0.028 * smoothstep(0.02, -0.03, gripMask(x, y, z));
}

function frameSolid(x, y, z) {
  const az = Math.abs(z);
  let top = extrude(P.receiver(x, y), z, 1.27 - 0.05 * smoothstep(-0.9, -1.5, y), 0.09);
  // mismo morro afilado que la corredera, para que ambas piezas enrasen en la boca
  top = smax(top, (az * 0.97 + (x - 17.35) * 0.34 - 0.92) * 0.97, 0.05);
  // rebaje lateral delantero: empieza por debajo de la junta, que conserva el ancho de la corredera
  top = smax(top, Math.min(az - 1.17, -(y + 0.3), x - 13.4 - (y + 0.5) * 0.12), 0.03);
  // línea de molde y nervio longitudinal del guardapolvo
  top = smax(top, -Math.max(Math.abs(y + 0.5) - 0.022, 13.7 - x, 1.145 - az), 0.02);
  if (x > 9.9 && x < 13.4) top += 0.022 * smoothstep(0.02, -0.03, patchMask(x, y, z));
  // almohadilla de la palanca y apoyo bajo el retén
  top = smin(top, extrude(P.pad(x, y), z, 1.335, 0.04), 0.08);
  top = smin(top, span(x, y, z, 4.6, 6.2, -1.03, -0.86, -1.42, 1.42, 0.05), 0.08);
  // carril de accesorios simplificado
  top = Math.max(top, -span(x, y, az, 13.6, 18, -1.02, -0.72, 0.98, 2, 0.03));
  top = Math.max(top, -span(x, y, z, 14.55, 15.05, -2, -1.12, -2, 2, 0.03));
  const hueco = x > 6.3 && x < 12.5 ? P.hole(x, y) - 0.08 * smoothstep(0.55, 0.95, az) : 9;
  let guard = x < 5.5 ? 9 : extrude(P.guard(x, y), z, 0.8 + 0.32 * smoothstep(-2.3, -1.4, y), 0.09);
  guard = Math.max(guard, -hueco);
  // estrías horizontales del frente del guardamonte
  if (x > 10.98 && y < -2.1 && y > -4.4) { const t = (((y + 4.2) % 0.155) + 0.155) % 0.155; guard = smax(guard, -Math.max(Math.abs(t - 0.0775) - 0.026, -(guard + 0.045), az - 0.64, -4.16 - y, y + 2.4, 11.2 - x), 0.012); }
  let d = smin(x > 9 ? top : smin(top, gripBody(x, y, z), 0.28), guard, 0.12);
  // rebaje curvo bajo la palanca y cuenco alrededor del retén
  d = smax(d, 0.045 - Math.hypot((x - 9.25) / 0.9, (y + 1.5) / 0.7, (az - 1.52) / 0.75) * 0.32 + 0.0, 0.1);
  d = smax(d, -(Math.hypot((x - 5.4) / 1.1, (y + 0.45) / 0.52, (az - 1.42) / 0.17) - 1) * 0.17, 0.05);
  return Math.max(d, -hueco);
}

/** Ejes inclinados de la palanca y del botón, como en la referencia. */
const palX = (x, y) => x - 9.41 - (y + 0.75) * 0.35;
const botUV = (x, y) => [(x - 5.5) * 0.956 - (y + 3.45) * 0.292, (x - 5.5) * 0.292 + (y + 3.45) * 0.956];
const dimple = (x, y, z, cx, cy, r, sup) => Math.hypot(x - cx, y - cy, Math.abs(z) - sup - r * 0.9) - r * 1.35;

/** Contorno (vista frontal) del lóbulo de la corredera que rodea la guía; el armazón usa el mismo con holgura. */
const lobulo = (y, z) => smin(Math.hypot(y + 0.22, z) - 0.64, 0.02 - y, 0.32);
function frame(x, y, z) {
  let d = frameSolid(x, y, z);
  if (d > 1) return d;
  const az = Math.abs(z);
  d = smax(d, -span(x, y, z, 0.35, 16.2, -0.78, 0.6, -0.9, 0.9, 0.08), 0.05);   // canal decorativo
  if (x > 15) { d = smax(d, -Math.max(lobulo(y, z) - 0.035, 16.68 - x), 0.02); d = Math.max(d, -cylX(x, y, z, 15, 19, -0.22, 0, 0.42)); }   // alojamiento del lóbulo
  d = Math.max(d, -extrude(P.magCut(x, y), z, 1.09, 0.28));
  d = Math.max(d, -extrude(P.magAlto(x, y), z, 0.86, 0.1));
  d = Math.max(d, -Math.max(P.back(x, y) - 0.0, -z - 9));                       // hueco del lomo
  d = Math.max(d, -extrude(P.catchL(x, y) - 0.045, az - 1.6, 0.4, 0.01));      // rebaje de retenes
  d = Math.max(d, -span(palX(x, y), y, z, -0.18, 0.18, -1.2, -0.34, -3, 3, 0.05));
  if (z < 0) { const [u, v] = botUV(x, y); d = Math.max(d, -span(u, v, z, -0.63, 0.63, -0.46, 0.46, -3, -0.9, 0.06)); }
  d = Math.max(d, -extrude(P.trigger(x, y) - 0.05, z, 0.42, 0.05));
  for (const [cx, cy, r, sup] of [[8.23, -1.07, 0.18, 1.27], [2.05, -2.54, 0.13, 1.4]]) d = smax(d, -dimple(x, y, z, cx, cy, r, sup), 0.03);
  return d;
}

function slide(x, y, z) {
  const az = Math.abs(z);
  let d = extrude(P.slideNose(x, y), z, 1.275, 0.045);
  if (x > 15) d = Math.min(d, smax(lobulo(y, z), Math.max(16.72 - x, x - 17.35, y - 0.6), 0.05));   // lóbulo inferior del morro
  d = smax(d, (az + (y - 2.24) - 0.99) * 0.7071, 0.05);                         // chaflán superior
  d = smax(d, (az * 0.97 + (x - 17.35) * 0.34 - 0.92) * 0.97, 0.05);            // morro afilado
  if (d > 0.5) return d;
  // Relieves decorativos: se tallan a profundidad constante siguiendo la superficie exterior
  const piel = d, tallar = (zona, prof, r = 0.025) => { d = smax(d, -Math.max(zona, -(piel + prof)), r); };
  const estria = (t, paso, ancho) => Math.abs((((t % paso) + paso) % paso) - paso / 2) - ancho / 2;
  if (x > 0.4 && x < 4.5) { tallar(Math.max(estria(x - 1.35, 0.49, 0.25), 1.35 - x, x - 4.29, 0.9 - az), 0.075); }                              // traseras, verticales
  if (x > 14.4 && x < 16.9) { const t = x - (y - 1.1) * 0.12; tallar(Math.max(estria(t - 14.78, 0.44, 0.22), 14.78 - t, t - 16.54, 0.34 - az), 0.085); }   // delanteras, envuelven el borde
  if (x > 10.8 && x < 14 && y > 1.5) { const t = x + az * 0.75; tallar(Math.max(estria(t - 11.95, 0.42, 0.17), 11.95 - t, t - 13.63, 1.72 - y, 11.35 - x), 0.075); }   // surcos en V
  tallar(Math.max(Math.abs(y - 0.4) - 0.03, 4.6 - x - (y - 0.4), x - 14.45, 1.1 - az), 0.05);                                                         // línea longitudinal
  const vx = Math.abs(x - 12.85 - (y - 1.3) * 0.55) - 1.12, vy = Math.abs(y - 1.3) - 0.29, vent = smax(vx * 0.88, vy, 0.12);
  tallar(Math.max(vent - 0.11, 1.05 - az), 0.045, 0.03);                                                                                              // marco rebajado
  d = smax(d, -Math.max(vent, 0.75 - az), 0.03);                                                                                                      // ventana lateral
  const hex = smax(Math.abs(x - 14.02) - 0.62, (az + Math.max(0, Math.abs(x - 14.02) - 0.3) * 0.8 - 0.42) * 0.85, 0.08);
  tallar(Math.max(hex - 0.09, 1.9 - y), 0.04, 0.03);
  d = smax(d, -Math.max(hex, 1.45 - y), 0.03);                                                                                                        // ventana superior
  d = Math.max(d, -span(x, y, z, 7.75, 11.15, 0.98, 3, -0.86, 3, 0.07));        // ventana
  d = Math.max(d, -span(x, y, z, 0.7, 15.9, -1, 1.55, -0.93, 0.93, 0.08));      // hueco decorativo
  d = Math.max(d, -cylX(x, y, z, 14, 19, 1.3, 0, 0.715));
  d = Math.max(d, -cylX(x, y, z, 14, 19, -0.22, 0, 0.37));
  d = Math.max(d, -span(x, y, z, 4.95, 7.8, 1.12, 1.5, 1.19, 2, 0.03));         // alojamiento extractor
  d = Math.max(d, -span(x, y, z, -1, 0.16, 0.22, 1.98, -0.74, 0.74, 0.12));     // alojamiento tapa
  return d;
}

function barrel(x, y, z) {
  let d = cylX(x, y, z, 8, 17.62, 1.3, 0, 0.675, 0.07);
  d = Math.max(d, -cylX(x, y, z, 15.9, 19, 1.3, 0, 0.45, 0.0));                 // boca ciega, macizo detrás
  d = smax(d, -(Math.hypot(x - 17.86, Math.hypot(y - 1.3, z)) - 0.56), 0.03);
  const hood = span(x, y, z, 7.83, 11.05, 0.42, 2.17, -0.79, 0.79, 0.06);
  const cham = (Math.abs(z) + (y - 2.24) - 0.93) * 0.7071;
  let h = Math.max(hood, cham);
  h = Math.max(h, -span(x, y, z, 10.55, 10.62, 2.12, 3, -2, 2));
  return smin(d, h, 0.08);
}

function spring(x, y, z) {
  const Y = -0.22, r = Math.hypot(y - Y, z), pitch = 0.42;
  const th = Math.atan2(z, y - Y) / (2 * Math.PI);
  const X = clamp(x, 6.9, 15.2);
  let q = (((X - th * pitch) % pitch) + pitch) % pitch; q -= pitch / 2;
  const coil = (Math.hypot(r - 0.3, Math.abs(x - X) + Math.abs(q)) - 0.075) * 0.8;
  const rod = Math.min(cylX(x, y, z, 6.6, 15.75, Y, 0, 0.17, 0.03), cylX(x, y, z, 6.45, 6.75, Y, 0, 0.46, 0.05), cylX(x, y, z, 15.35, 15.75, Y, 0, 0.4, 0.05), cylX(x, y, z, 15.6, 17.45, Y, 0, 0.33, 0.07));
  return Math.min(coil, rod);
}

function core(x, y, z) {
  let d = span(x, y, z, 0.55, 5.9, -0.7, 0.1, -0.78, 0.78, 0.12);
  for (let i = 0; i < 5; i++) d = Math.max(d, -span(x, y, z, 1.2 + i * 0.9, 1.65 + i * 0.9, -0.12, 1, -0.5, 0.5, 0.08));
  for (let i = 0; i < 2; i++) d = Math.max(d, -span(x, y, Math.abs(z), 1, 5.5, -0.52 + i * 0.24, -0.42 + i * 0.24, 0.72, 2, 0.02));
  return smax(d, x - 2.2, 0.06);                                               // termina antes del hueco del cargador, que queda a la vista
}

/** Frente del gatillo a la altura `y`: positivo por detrás. */
const frenteGatillo = (x, y) => 8.0 - (y + 2.4) * 0.5 - x;
function trigger(x, y, z) {
  const az = Math.abs(z), p = P.trigger(x, y), frente = frenteGatillo(x, y);
  let d = extrude(p, z, 0.36, 0.05);
  d = smax(d, (az + (p + 0.36) * 0.55 - 0.42) * 0.88, 0.03);                                    // cantos biselados
  d = smax(d, -Math.max(az - 0.152, frente - 0.12, y + 1.72, -0.4 - p), 0.012);                 // canal de la lengüeta
  d = smax(d, -Math.max(Math.abs(az - 0.2) - 0.012, Math.abs(frente) - 0.5, y + 1.8, -3.35 - y, -0.03 - p), 0.008); // filete que enmarca el canal
  // costados: panel rebajado, asiento del pasador, hoyuelo y escalón superior
  d = smax(d, -Math.max(p + 0.13, 0.325 - az, y + 1.62, -3.45 - y), 0.02);
  d = smax(d, -Math.max(Math.hypot(x - 7.8, y + 2.0) - 0.125, 0.3 - az), 0.015);
  d = smax(d, -(Math.hypot(x - 7.98, y + 2.86, (az - 0.37) * 0.8) - 0.1), 0.015);
  d = smax(d, -Math.max(Math.abs(y + 1.6 + (x - 7.7) * 0.25) - 0.025, 0.32 - az), 0.015);
  d = Math.min(d, Math.max(Math.hypot(x - 7.98, y + 2.86) - 0.045, az - 0.318));                 // punto de inyección dentro del hoyuelo
  // talón trasero escalonado, con la ranura por la que asoma la cola del seguro
  for (let i = 0; i < 3; i++) d = smax(d, -Math.max(Math.abs(x - 7.12 - i * 0.13) - 0.028, y + 2.3 - i * 0.05, -0.1 - p), 0.012);
  return smax(d, -Math.max(az - 0.13, Math.abs(y + 1.93) - 0.17, x - 7.45), 0.012);
}
/** Lengüeta del seguro: hoja central estriada que sobresale del gatillo y gira sobre un pasador; por detrás asoma su cola. */
function triggerSafety(x, y, z) {
  const az = Math.abs(z), q = P.trigger(x - 0.17, y + 0.05), frente = frenteGatillo(x, y);
  let d = extrude(Math.max(q, y + 1.78, frente + 0.02, -3.62 - y), z, 0.112, 0.045);
  for (let i = 0; i < 10; i++) d = smax(d, -Math.max(Math.abs(y + 2.3 + i * 0.115) - 0.02, -0.045 - q, frente), 0.012);   // estrías para el dedo
  d = smax(d, -Math.max(0.085 - az, Math.abs(y + 2.75) - 0.6, q + 0.1), 0.01);                    // rebaje lateral de la hoja
  const cola = Math.max(Math.abs(y + 1.93 - (x - 7.2) * 0.12) - 0.1, Math.abs(x - 7.3) - 0.38, az - 0.1);
  return smin(d, Math.max(cola, 6.93 - x), 0.02);
}
/** Pasador de acero sobre el que gira la lengüeta. */
const triggerPin = (x, y, z) => { const az = Math.abs(z), r = Math.hypot(x - 7.8, y + 2.0); return smax(Math.max(r - 0.1, az - 0.335), -(Math.hypot(x - 7.8, y + 2.0, az - 0.36) - 0.055), 0.01); };

/**
 * Selector de modo: solo el aspecto exterior, macizo. Bloque de lomo redondeado tras la corredera con un botón
 * transversal que se desliza de lado a lado; no tiene interior, ni piezas de unión, ni relación con ningún mecanismo.
 */
const SEL_Y = 0.82, SEL_X = -0.5;
const PS = profile([[0.03, 0.12, 0.02], [0.03, 1.98, 0.05], [-0.42, 1.94, 0.3], [-1.12, 1.5, 0.42], [-1.3, 1.2, 0.12], [-1.3, 0.3, 0.16], [-1.08, 0.12, 0.12]], 0.012, 0.6);
export function selectorBody(x, y, z) {
  const az = Math.abs(z), p = PS(x, y), paso = Math.hypot(x - SEL_X, y - SEL_Y), hondo = (h, m, k = 0.01) => { d = smax(d, -Math.max(m, -(d + h)), k); }; let d = extrude(p, z, 0.98, 0.1);
  d = smax(d, (az + (y - 1.98) * 0.8 - 0.84) * 0.78, 0.08); d = smax(d, (az - (x + 1.3) * 0.7 - 0.86) * 0.82, 0.08);      // hombros y esquinas traseras
  const piel = d; d = smin(d, Math.max(piel - 0.035, -0.1 - x, x - 0.03), 0.02);                                           // pestaña que apoya en la corredera
  hondo(0.05, Math.abs(x + 0.135) - 0.016);                                                                             // junta tras la pestaña
  d = smin(d, Math.max(Math.abs(paso - 0.44) - 0.055, az - 1.02, 0.8 - az), 0.02);                                       // collar del botón
  d = smax(d, -Math.max(paso - 0.385, 0.95 - az), 0.012); d = smax(d, -(paso - 0.32), 0.01);                             // asiento y canal visual
  for (let i = 0; i < 24; i++) { const t = (i / 24) * 2 * Math.PI; if (Math.abs(paso - 0.46) < 0.12) d = smax(d, -Math.max(Math.hypot(x - SEL_X - Math.cos(t) * 0.5, y - SEL_Y - Math.sin(t) * 0.5) - 0.02, 0.96 - az), 0.006); }   // moleteado del collar
  if (x < -1.05) { const q = Math.max(Math.abs(z) - 0.74, Math.abs(y - 0.79) - 0.24); hondo(0.03, q, 0.015); hondo(0.05, Math.abs(q + 0.012) - 0.01, 0.006); }   // panel rehundido del rótulo, con filete
  for (let i = 0; i < 6; i++) hondo(0.028, Math.max(Math.abs((x + 0.62) * 0.85 + (y - 1.8) * 0.45 + 0.2 - i * 0.08) - 0.015, az - 0.5, 1.4 - y), 0.008);         // estrías finas del lomo
  for (const [cx, cy] of [[-0.98, 0.38], [-0.95, 1.3]]) { const q = Math.hypot(x - cx, y - cy); hondo(0.03, Math.max(Math.abs(q - 0.085) - 0.014, 0.6 - az), 0.006); hondo(0.02, Math.max(q - 0.03, 0.6 - az), 0.006); }   // cabezas de adorno
  hondo(0.03, Math.max(Math.abs(z) - 0.012, y - 0.3), 0.008); hondo(0.022, Math.max(Math.abs(y - 0.3) - 0.012, 0.8 - az, x + 0.2), 0.008); return d;   // líneas de molde
}
/** Botón centrado, de puntas abombadas; la app lo desplaza a izquierda (automático) o derecha (ráfaga). */
export function selectorPin(x, y, z) {
  const az = Math.abs(z), r = Math.hypot(x - SEL_X, y - SEL_Y); let d = smax(r - 0.3, az - 1.0, 0.03);
  d = smin(d, Math.max(Math.hypot(r, az - 0.96) - 0.28, 0.9 - az), 0.02);
  for (const q of [0.93, 0.985]) d = smax(d, -Math.max(Math.abs(az - q) - 0.012, 0.275 - r), 0.008);
  return smax(d, -Math.max(r - 0.05, 1.2 - az), 0.01);
}

function magazine(x, y, z) {
  let d = extrude(P.mag(x, y), z, 1.04, 0.26);
  const [u, v] = gripUV(x, y);
  for (const s of [0]) d = Math.max(d, -Math.max(Math.abs(u - 4.55 - s) - 0.55, Math.abs(v + 5.7) - 2.9, 1.0 - Math.abs(z)));   // rebaje lateral
  for (let i = 0; i < 5; i++) {                                                 // testigos decorativos
    const c = Math.hypot(v + 3.4 + i * 1.12, z) - 0.13;
    if (u < 4) d = Math.max(d, -Math.max(c, u - 3.42));
  }
  d = Math.max(d, -span(x, y, z, 3.2, 6.2, -1.3, 0, -0.42, 0.42, 0.1));
  return d;
}

export function base(x, y, z) {
  let d = extrude(P.base(x, y), z, 1.46, 0.1);
  d = smax(d, (Math.abs(z) + (x - 3.9) * 0.8 - 0.75) * 0.78, 0.04);
  d = Math.max(d, -span(x, y, z, 0.8, 1.6, -12, -11.0, -0.4, 0.4, 0.05));
  for (let i = 0; i < 3; i++) d = Math.max(d, -Math.max(Math.abs(y + 10.7 + i * 0.11) - 0.022, 1.42 - Math.abs(z), Math.abs(x - 1.3) - 1.2));
  return d;
}

const backstrap = (x, y, z) => Math.max(gripBody(x, y, z), P.back(x, y) + 0.03);
const catchLever = (s) => (x, y, z) => {
  let d = extrude(P.catchL(x, y), z * s - 1.31, 0.085, 0.035);
  const shelf = span(x, y, z * s, 4.95, 5.85, -0.68, -0.16, 1.2, 1.6, 0.05);
  d = Math.min(d, shelf);
  for (let i = 0; i < 4; i++) d = Math.max(d, -Math.max(Math.abs(y + 0.62 - i * 0.12) - 0.028, 1.555 - z * s, Math.abs(x - 5.4) - 0.34));
  return d;
};
function takedown(x, y, z) {
  let d = span(palX(x, y), y, z, -0.13, 0.13, -1.15, -0.39, -1.43, 1.43, 0.04);
  for (let i = 0; i < 4; i++) d = Math.max(d, -Math.max(Math.abs(y + 0.5 + i * 0.16) - 0.03, 1.38 - Math.abs(z)));
  return d;
}
function magButton(x, y, z) {
  const [u, v] = botUV(x, y);
  let d = span(u, v, z, -0.58, 0.58, -0.41, 0.41, -1.66, -1.0, 0.04);
  d = smax(d, -z - 1.66 + 0.16 * smoothstep(0.1, 0.5, u), 0.03);                // cara delantera algo hundida
  for (let i = 0; i < 8; i++) d = Math.max(d, -Math.max(Math.abs(u + 0.5 - i * 0.095) - 0.02, z + 1.615));
  return d;
}
function rearSight(x, y, z) {
  let d = extrude(P.rear(x, y), z, 0.8, 0.05);
  d = smax(d, (Math.abs(z) + (y - 2.72) - 0.68) * 0.7071, 0.04);
  return Math.max(d, -span(x, y, z, -1, 3, 2.42, 4, -0.19, 0.19, 0.04));
}
const frontSight = (x, y, z) => extrude(P.front(x, y), z, 0.19, 0.04);
function cover(x, y, z) {
  const az = Math.abs(z), a = az - 0.71 + 0.13, b = Math.abs(y - 1.1) - 0.85 + 0.13, q = Math.hypot(Math.max(a, 0), Math.max(b, 0)) + Math.min(Math.max(a, b), 0) - 0.13;
  let d = smax(q, Math.abs(x - 0.12) - 0.12, 0.03); d = smax(d, 0.0 - x + Math.max(0, q + 0.15) * 0.4, 0.03);                                  // cara con bisel en todo el borde
  const hondo = (m, h, k = 0.006) => { d = smax(d, -Math.max(m, -(d + h), x - 0.09), k); }, r = Math.hypot(y - 1.45, z);
  hondo(Math.abs(q + 0.13) - 0.013, 0.022); hondo(Math.abs(r - 0.24) - 0.014, 0.026); hondo(r - 0.07, 0.02);                                    // filete, anillo y marca central
  d = smin(d, smax(Math.max(az - 0.34, Math.abs(y - 0.62) - 0.15, x - 0.06), -0.024 - x, 0.012), 0.012);                                           // resalte inferior estriado
  for (const c of [0.55, 0.62, 0.69]) hondo(Math.max(Math.abs(y - c) - 0.013, az - 0.26), 0.02);
  for (const s of [-1, 1]) hondo(Math.hypot(y - 1.74, z - s * 0.44) - 0.042, 0.018); hondo(Math.abs(y - 0.9) - 0.01, 0.014);                       // puntos de molde y línea de junta
  return smax(d, -Math.max(az - 0.12, y - 0.33, x - 0.07), 0.008);
}
function extractor(x, y, z) {
  let d = span(x, y, z, 5.0, 7.82, 1.15, 1.47, 1.0, 1.3, 0.04);
  return Math.max(d, -Math.max(Math.abs(x - 7.35) - 0.03, 1.27 - z));
}
function lanyard(x, y, z) {
  const d = extrude(P.loop(x, y), z, 0.36, 0.09);
  return smax(d, -(Math.hypot(x + 0.89, y + 10.82) - 0.17), 0.05);
}

// ---- Accesorios (solo volumen exterior) ----
function lightBody(x, y, z) {
  const az = Math.abs(z);
  let d = extrude(P.luz(x, y), z, 1.22, 0.1);
  d = smax(d, (az - (y + 2.9) * -0.0 + Math.max(0, -y - 3.0) * 0.75 - 1.22), 0.08);          // panza inclinada
  d = smin(d, span(x, y, az, 14.35, 16.75, -2.2, -0.76, 1.15, 1.42, 0.07), 0.1);             // mordazas laterales
  d = smin(d, cylX(x, y, z, 15.6, 16.95, -2.72, 0, 1.2, 0.08), 0.12);
  d = Math.max(d, -(frameSolid(x, y, z) - 0.025), -span(x, y, z, 12, 14.2, -5, 0, -2, 2));
  d = Math.max(d, -Math.max(Math.hypot(x - 15.45, y + 1.5) - 0.44, 1.36 - az));               // asiento del tornillo
  d = smax(d, -Math.max(Math.abs(P.luz(x, y) + 0.2) - 0.014, 1.19 - az, 14.5 - x, -2.25 - 0 < y ? 1 : -1), 0.01);
  return d;
}
function lightTail(x, y, z) {
  const az = Math.abs(z);
  let d = extrude(P.luz(x, y), z, 1.16, 0.12);
  d = Math.max(d, -(frameSolid(x, y, z) - 0.025), x - 14.17);
  d = smin(d, span(x, y, az, 12.62, 13.75, -3.35, -1.95, 1.0, 1.4, 0.12), 0.08);              // palancas del interruptor
  for (let i = 0; i < 3; i++) d = smax(d, -Math.max(Math.abs(y + 2.3 + i * 0.34) - 0.05, 1.33 - az, Math.abs(x - 13.2) - 0.42), 0.03);
  return d;
}
function lightHead(x, y, z) {
  const r = Math.hypot(y + 2.72, z), a = Math.atan2(z, y + 2.72);
  let d = cylX(x, y, z, 16.98, 18.0, -2.72, 0, 1.17, 0.07);
  d = Math.max(d, -Math.max(0.03 - Math.abs(Math.sin(a * 13)) * 0.07 + 0.0, 1.12 - r, Math.abs(x - 17.36) - 0.24));
  d = Math.max(d, -Math.max((r - (0.38 + (x - 17.2) * 0.75)) * 0.8, 17.2 - x));               // reflector cónico
  return d;
}
const screw = (s, cx, cy, r, z0, z1) => (x, y, z) => {
  const d = extrude(Math.hypot(x - cx, y - cy) - r, z * s - (z0 + z1) / 2, (z1 - z0) / 2, 0.03), u = (x - cx) * 0.8 + (y - cy) * 0.6;
  return Math.max(d, -Math.max(Math.abs(u) - 0.045, z1 - 0.07 - z * s));
};
function optic(x, y, z) {
  const az = Math.abs(z);
  let d = extrude(P.visor(x, y), z, 1.27, 0.09);
  d = smax(d, (az + Math.max(0, y - 3.1) * 0.12 - 1.27), 0.04);
  d = smax(d, (az + y - 5.95) * 0.7071, 0.1);                                                 // esquinas superiores
  const hueco = smax(span(x, y, z, 2.6, 8, 3.12, 4.74, -0.98, 0.98, 0.22), (az + y - 5.52) * 0.7071, 0.1);
  d = smax(d, -hueco, 0.04);
  for (const yy of [4.62, 3.5]) d = smax(d, -Math.max(Math.hypot(Math.max(Math.abs(x - 5.45) - (yy > 4 ? 0.42 : 0.75), 0), y - yy) - 0.07, 1.05 - az), 0.03);   // nervios laterales
  for (let i = 0; i < 4; i++) d = Math.max(d, -span(x, y, z, 5.0 + i * 0.28, 5.12 + i * 0.28, 4.95, 6, -0.62, 0.62, 0.02));
  if (z < 0) for (const cx of [5.55, 4.65]) d = Math.max(d, -Math.max(Math.abs(Math.hypot(x - cx, y - 2.72) - 0.36) - 0.028, 1.2 - az));
  if (z < 0) { d = Math.max(d, -Math.max(Math.min(Math.max(Math.abs(x - 5.55) - 0.17, Math.abs(y - 2.72) - 0.03), Math.max(Math.abs(x - 5.55) - 0.03, Math.abs(y - 2.72) - 0.17)), 1.23 - az)); d = Math.max(d, -Math.max(Math.abs(x - 4.65) - 0.17, Math.abs(y - 2.72) - 0.03, 1.23 - az)); }
  else d = Math.max(d, -Math.max(Math.hypot(x - 2.75, y - 2.66) - 0.31, 1.2 - az));
  return Math.max(d, -span(x, y, z, 2.0, 2.5, 2.93, 4, -0.7, 0.7, 0.04));
}
const glass = (x, y, z) => Math.max(span(x, y, z, 5.6, 5.68, 3.08, 4.78, -1.0, 1.0, 0.02), (Math.abs(z) + y - 5.56) * 0.7071);
const pin = (cx, cy, r, z1) => (x, y, z) => extrude(Math.hypot(x - cx, y - cy) - r, z, z1, 0.03);

const dot = (x, y, z, r, nx) => ({ x, y, z, r, nx });
export const PARTS = [
  { id: 'armazon', sdf: frame, b: [-1.8, 17.5, -10.8, 0.3, -1.75, 1.75], cell: 0.046, tris: 100000, mat: 'polimero_coyote', grip: true,
    extra: [{ sdf: pin(8.23, -1.07, 0.18, 1.262), b: [8, 8.46, -1.3, -0.84, -1.4, 1.4], cell: 0.022, tris: 1500, mat: 'polimero_negro' },
      { sdf: pin(2.05, -2.54, 0.13, 1.385), b: [1.85, 2.25, -2.74, -2.34, -1.5, 1.5], cell: 0.02, tris: 1200, mat: 'polimero_negro' }],
    decals: [{ m: 'grabado', s: -1, x: [0.84, 1.8], y: [-8.26, -7.3], uv: [0, 256, 256, 256] }, { m: 'grabado', s: 1, x: [0.95, 2.55], y: [-9.02, -8.48], uv: [0, 1280, 768, 256] }] },
  { id: 'corredera', sdf: slide, b: [-0.3, 17.7, -1.0, 2.5, -1.5, 1.5], cell: 0.034, tris: 64000, mat: 'metal_coyote', decals: [{ m: 'grabado', s: -1, x: [5.2, 11.2], y: [0.78, 1.53], uv: [0, 0, 2048, 256] }] },
  { id: 'canon', sdf: barrel, b: [7.6, 17.9, 0.2, 2.4, -1, 1], cell: 0.036, tris: 16000, mat: 'acero_negro' },
  { id: 'muelle', sdf: spring, b: [6.3, 17.6, -0.8, 0.4, -0.6, 0.6], cell: 0.03, tris: 26000, mat: 'acero_claro' },
  { id: 'nucleo', sdf: core, b: [0.4, 6.1, -0.9, 0.3, -1, 1], cell: 0.03, tris: 8000, mat: 'polimero_negro' },
  { id: 'gatillo', sdf: trigger, b: [6.8, 9.05, -4.05, -0.8, -0.5, 0.5], cell: 0.013, tris: 30000, mat: 'polimero_negro', extra: [
    { nodo: 'gatillo_seguro', sdf: triggerSafety, b: [6.8, 9.2, -3.9, -1.6, -0.2, 0.2], cell: 0.011, tris: 16000, mat: 'polimero_negro' },
    { sdf: triggerPin, b: [7.6, 8.0, -2.2, -1.8, -0.4, 0.4], cell: 0.012, tris: 1800, mat: 'acero_claro' }] },
  { id: 'cargador', sdf: magazine, b: [-0.2, 6.8, -10.8, -0.95, -1.2, 1.2], cell: 0.045, tris: 18000, mat: 'polimero_coyote' },
  { id: 'base', sdf: base, b: [-0.7, 4.15, -11.45, -10.35, -1.65, 1.65], cell: 0.03, tris: 14000, mat: 'polimero_coyote' },
  { id: 'lomo', sdf: backstrap, b: [-1.75, 1.85, -9.75, -2.95, -1.7, 1.7], cell: 0.036, tris: 16000, mat: 'polimero_coyote', grip: true },
  { id: 'mira_delantera', sdf: frontSight, b: [15.8, 16.9, 2.1, 2.9, -0.35, 0.35], cell: 0.016, tris: 3000, mat: 'acero_negro', dots: [dot(16.055, 2.5, 0, 0.13, -1)] },
  { id: 'mira_trasera', sdf: rearSight, b: [0.1, 1.45, 2.1, 2.9, -0.95, 0.95], cell: 0.018, tris: 6000, mat: 'acero_negro', dots: [dot(0.36, 2.5, 0.42, 0.1, -1), dot(0.36, 2.5, -0.42, 0.1, -1)] },
  { id: 'tapa', sdf: cover, b: [-0.12, 0.35, 0.1, 2.1, -0.85, 0.85], cell: 0.012, tris: 24000, mat: 'metal_coyote' },
  { id: 'selector', sdf: selectorBody, b: [-1.42, 0.15, 0, 2.15, -1.1, 1.1], cell: 0.014, tris: 38000, mat: 'metal_coyote',
    extra: [{ nodo: 'selector_pasador', sdf: selectorPin, b: [-0.92, -0.08, 0.4, 1.24, -1.36, 1.36], cell: 0.012, tris: 14000, mat: 'metal_coyote' }],
    rotulos: [{ y: 0.79, z: 0, s: 0.13, ancho: 0.6, uv: [500, 1600, 560, 122] }] },
  { id: 'extractor', sdf: extractor, b: [4.85, 7.95, 1.05, 1.6, 0.9, 1.4], cell: 0.02, tris: 4000, mat: 'acero_negro' },
  { id: 'reten_izq', sdf: catchLever(-1), b: [4.65, 6.15, -0.95, 0.1, -1.75, -1.1], cell: 0.022, tris: 9000, mat: 'acero_negro' },
  { id: 'reten_der', sdf: catchLever(1), b: [4.65, 6.15, -0.95, 0.1, 1.1, 1.75], cell: 0.022, tris: 9000, mat: 'acero_negro' },
  { id: 'palanca', sdf: takedown, b: [9.0, 9.85, -1.3, -0.25, -1.55, 1.55], cell: 0.022, tris: 7000, mat: 'acero_negro' },
  { id: 'boton', sdf: magButton, b: [4.65, 6.35, -4.15, -2.75, -1.8, -0.9], cell: 0.018, tris: 6000, mat: 'polimero_negro' },
  { id: 'linterna', sdf: lightBody, b: [14.1, 17.1, -4.15, -0.6, -1.6, 1.6], cell: 0.034, tris: 22000, mat: 'metal_coyote', extra: [
    { sdf: lightTail, b: [12.45, 14.3, -4.15, -1.2, -1.55, 1.55], cell: 0.03, tris: 12000, mat: 'polimero_negro' },
    { sdf: lightHead, b: [16.85, 18.15, -4.05, -1.4, -1.35, 1.35], cell: 0.026, tris: 16000, mat: 'acero_negro' },
    { sdf: screw(-1, 15.45, -1.5, 0.4, 1.3, 1.5), b: [14.95, 15.95, -2, -1, -1.6, -1.2], cell: 0.022, tris: 2500, mat: 'acero_negro' },
    { sdf: screw(1, 15.45, -1.5, 0.4, 1.3, 1.5), b: [14.95, 15.95, -2, -1, 1.2, 1.6], cell: 0.022, tris: 2500, mat: 'acero_negro' }],
    discs: [[17.72, -2.72, 0.76, 'lente'], [17.26, -2.72, 0.2, 'led']],
    decals: [{ m: 'pintura', s: -1, x: [14.4, 16.9], y: [-3.08, -2.25], uv: [0, 512, 768, 256] }, { m: 'pintura', s: 1, x: [14.4, 16.9], y: [-3.08, -2.25], uv: [0, 512, 768, 256] }] },
  { id: 'visor', sdf: optic, b: [1.35, 6.6, 2.15, 5.15, -1.4, 1.4], cell: 0.03, tris: 34000, mat: 'acero_negro', extra: [
    { sdf: glass, b: [5.5, 5.8, 3, 4.9, -1.1, 1.1], cell: 0.025, tris: 1500, mat: 'vidrio' },
    { sdf: screw(1, 2.75, 2.66, 0.28, 1.1, 1.26), b: [2.4, 3.1, 2.3, 3.0, 1.0, 1.35], cell: 0.02, tris: 2000, mat: 'acero_claro' }],
    discs: [[5.585, 3.9, 0.035, 'reticula', -1]],
    decals: [{ m: 'pintura', s: -1, x: [4.55, 6.25], y: [3.78, 4.35], uv: [0, 768, 768, 256] }, { m: 'pintura', s: 1, x: [4.55, 6.25], y: [3.78, 4.35], uv: [0, 768, 768, 256] }, { m: 'pintura', s: -1, x: [2.75, 4.2], y: [2.32, 2.56], uv: [0, 1024, 768, 128] }, { m: 'pintura', s: 1, x: [3.35, 5.75], y: [2.5, 2.9], uv: [0, 1024, 768, 128] }] },
  { id: 'anilla', sdf: lanyard, b: [-1.4, -0.4, -11.4, -10.2, -0.5, 0.5], cell: 0.022, tris: 5000, mat: 'polimero_negro' },
];
