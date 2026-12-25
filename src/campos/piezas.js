// Elementos que comparten los campos de tiro. El tirador está en el origen, con los ojos a la altura 60, y mira hacia +x; el suelo está en SUELO (-100).
import { SUELO as S, azar, relieve } from '../escenarios/obra.js';
export { S, azar, relieve };
/** Trabaja de cara al tirador en `p`: allí x va hacia su izquierda y +z hacia él. */
export const cara = (o, p, f, giro = 0) => o.en(p, -Math.PI / 2 + giro, f);
/** Banco de la línea de tiro, delante del tirador. */
export function mesa(o, tabla, pata, { x = 78, w = 260, d = 46, y = -8 } = {}) { o.caja(tabla, [x, y, 0], [d, 5, w]); for (const z of [-w / 2 + 12, w / 2 - 12]) for (const s of [-1, 1]) o.caja(pata, [x + s * (d / 2 - 6), (S + y - 2) / 2, z], [6, y - S - 3, 6]); o.caja(pata, [x, S + 24, 0], [5, 5, w - 24]); }
/** Franja pintada en el suelo a una distancia, y su cartel con los metros. */
export function marca(o, pintura, x, z0, z1, { poste, cartel, texto, lado = z1, alto = 70 } = {}) { o.caja(pintura, [x, S + 0.3, (z0 + z1) / 2], [6, 0.6, z1 - z0], { sin: 'y-' }); if (texto) cara(o, [x, S, lado], () => { o.caja(poste, [0, alto / 2, -2], [5, alto, 4]); o.caja(cartel, [0, alto + 10, 0], [46, 30, 3]); o.texto(poste, texto, [0, alto + 10, 1.6], 14, { grueso: 0.8 }); }); }
/** Talud de tierra en U alrededor del campo: fondo en `x`, costados en ±z. */
export function talud(o, m, { x = 1450, z = 520, alto = 330, x0 = -100, falda = 300, grano = 26, lados = true }) {
  const b = (t) => { const k = Math.max(0, Math.min(1, t)); return k * k * (3 - 2 * k); }; o.terreno(m, x0, x + 900, -z - 900, z + 900, 110, 90, (a, c) => { const d = Math.max(a - (x - falda * 0.3), lados ? Math.abs(c) - z : -1e9), h = b(d / falda) * alto; return S - 3 + h + (h > 2 ? (relieve(a / 90 + 7, c / 90 + 3) - 0.5) * grano * Math.min(1, h / 80) : 0); });
}
/** Muro de traviesas de madera de cara al tirador, de z0 a z1. */
export function traviesas(o, m, x, z0, z1, alto, { g = 22, h = 24, poste } = {}) { const n = Math.round(alto / h); for (let i = 0; i < n; i++) o.caja(m, [x + (azar(i, x) - 0.5) * 2, S + h * (i + 0.5), (z0 + z1) / 2], [g, h - 1.2, z1 - z0]); if (poste) for (let z = z0; z <= z1 + 1; z += (z1 - z0) / Math.max(1, Math.round((z1 - z0) / 240))) o.caja(poste, [x - g / 2 - 7, S + alto / 2 + 8, z], [14, alto + 16, 14]); }
/** Cubierta sobre la línea de tiro: postes y techo a un agua. */
export function cubierta(o, techo, viga, { x0 = -260, x1 = 170, z = 420, y = 175, cae = 30, n = 4 } = {}) { const L = x1 - x0, a = Math.atan2(cae, L); o.caja(techo, [(x0 + x1) / 2, y + cae / 2, 0], [Math.hypot(L, cae) + 40, 6, z * 2 + 60], { r: [0, 0, a] }); for (let i = 0; i < n; i++) { const q = -z + (2 * z * i) / (n - 1); for (const [x, h] of [[x0, y - 4], [x1, y + cae - 4]]) o.viga(viga, [x, S, q], [x, h, q], 13); o.viga(viga, [x0, y - 8, q], [x1, y + cae - 8, q], 9, 16); } for (const [x, h] of [[x0, y - 6], [x1, y + cae - 6]]) o.viga(viga, [x, h, -z], [x, h, z], 9, 18); }
/** Neumáticos apilados. */
export function neumaticos(o, p, n, giro = 0) { for (let i = 0; i < n; i++) o.obj('old_tyre', [p[0] + (azar(i, p[2]) - 0.5) * 5, p[1] + 8 + i * 16.5, p[2] + (azar(p[0], i) - 0.5) * 5], [Math.PI / 2, 0, giro + i]); }
/** Galería cubierta: suelo, costados, techo y fondo parabalas. Mira hacia +x. */
export function galeria(o, { suelo, pared, techo, fondo }, { x0 = -260, x1 = 1500, z = 420, alto = 330 }) { o.suelo(suelo, x0, x1, -z, z); if (techo) o.suelo(techo, x0, x1, -z, z, S + alto, -1); for (const s of [-1, 1]) o.caja(pared, [(x0 + x1) / 2, S + alto / 2, s * (z + 10)], [x1 - x0, alto, 20]); o.caja(fondo, [x1 + 10, S + alto / 2, 0], [20, alto, 2 * z + 40]); o.caja(pared, [x0 - 10, S + alto / 2, 0], [20, alto, 2 * z + 40]); }
/** Lamas de acero inclinadas que cierran el fondo. */
export function lamas(o, m, x, z, y0, y1, n = 8, a = 0.6) { for (let i = 0; i < n; i++) o.caja(m, [x, y0 + ((y1 - y0) * (i + 0.5)) / n, 0], [(y1 - y0) / n * 1.15, 3, 2 * z], { r: [0, 0, a] }); }
/** Pantallas del techo que cortan la vista de las lámparas, y la luz que baña el fondo desde detrás de cada una. */
export function pantallas(o, m, luz, xs, z, y, { h = 54, i, tira = 8, a = 0.35 } = {}) { for (const x of xs) { o.caja(m, [x, y - h / 2, 0], [5, h, 2 * z], { r: [0, 0, a] }); o.tira(luz, [x + 26, y - 8, 0], [tira, 3, 2 * z * 0.86], { i }); } }
/** Varios materiales de una vez: nombre: [textura o null, color, escala o { opciones }]. */
export const mats = (o, l) => { for (const [n, [tex, color, k]] of Object.entries(l)) o.mat(n, { ...(tex ? { tex } : {}), color, ...(typeof k === 'number' ? { escala: k } : k ?? {}) }); };
/** Copa de follaje irregular: una esfera deformada con ruido, más plana por debajo. */
export function copa(o, m, p, r, semilla = 0, alto = 0.85) { const g = new o.Bola(r, 13, 10), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i), z = a.getZ(i), q = 0.62 + 0.76 * relieve(x / r * 2.1 + semilla * 3.7 + 9, z / r * 2.1 + y / r * 2.6 + 5, 3); a.setXYZ(i, x * q, y * q * alto * (y < 0 ? 0.6 : 1), z * q); } g.computeVertexNormals(); return o.pon(m, g, p, [0, semilla, 0]); }
/** Árbol de copa ancha. */
export function arbol(o, tronco, hoja, [x, y, z], h, i = 0) { o.barra(tronco, [x, y - 10, z], [x + (azar(i, 21) - 0.5) * h * 0.08, y + h * 0.5, z], h * 0.022, 7); for (let k = 0; k < 6; k++) { const a = k * 2.4 + i, d = k ? 0.2 * h : 0; copa(o, hoja, [x + Math.cos(a) * d, y + h * (0.56 + (k % 3) * 0.13), z + Math.sin(a) * d], h * (k ? 0.19 : 0.25), i + k); } }
/** Pino alto: tronco desnudo y copa a mechones arriba. */
export function pino(o, tronco, hoja, [x, y, z], h, i = 0) { o.tubo(tronco, [x, y + h * 0.46, z], [h * 0.017, h * 0.94, h * 0.007], { lados: 7 }); for (let k = 0; k < 7; k++) { const a = k * 2.1 + i * 1.3, d = h * (0.13 - k * 0.013); copa(o, hoja, [x + Math.cos(a) * d, y + h * (0.56 + k * 0.066), z + Math.sin(a) * d], h * (0.115 - k * 0.008), i + k, 0.5); } }
/** Abeto o ciprés: conos superpuestos; `ancho` lo afina. */
export function conifera(o, tronco, hoja, [x, y, z], h, i = 0, ancho = 0.22, n = 6) { o.tubo(tronco, [x, y + h * 0.08, z], [h * 0.025, h * 0.18], { lados: 7 }); for (let k = 0; k < n; k++) { const t = k / n; o.tubo(hoja, [x, y + h * (0.12 + t * 0.78) + h * 0.12, z], [h * ancho * (1 - t * 0.82), h * 0.26, h * 0.012], { lados: 10, r: [(azar(i, k) - 0.5) * 0.08, azar(k, i) * 6, (azar(i, k + 9) - 0.5) * 0.08] }); } }
/** Ciudad de sacos terreros: `n` por fila y `f` filas, a lo largo de z. */
export function sacos(o, m, [x, y, z], n, f, giro = 0) { o.en([x, y, z], giro, () => { for (let j = 0; j < f; j++) for (let i = 0; i < n - (j % 2); i++) { const g = new o.Bola(1, 12, 8); g.scale(22, 9.5, 13); o.pon(m, g, [(azar(i, j) - 0.5) * 5, 8 + j * 16, (i - (n - 1 - (j % 2)) / 2) * 41], [0, Math.PI / 2 + (azar(j, i) - 0.5) * 0.24, 0]); } }); }
