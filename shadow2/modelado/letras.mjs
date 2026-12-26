// Letras de trazo de la CZ Shadow 2 Carry: un esqueleto de líneas del que salen los relieves de las cachas y los grabados. Alto de letra = 1.
const arco = (cx, cy, rx, ry, a, b, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const t = ((a + ((b - a) * i) / n) * Math.PI) / 180; return [cx + rx * Math.cos(t), cy + ry * Math.sin(t)]; });
const L = {
  C: [0.86, arco(0.5, 0.5, 0.48, 0.5, 48, 312, 20)], Z: [0.74, [[0.02, 1], [0.72, 1], [0, 0], [0.74, 0]]], O: [1.04, arco(0.52, 0.5, 0.52, 0.5, 0, 360, 26)],
  S: [0.7, [...arco(0.35, 0.745, 0.31, 0.255, 40, 262, 12), ...arco(0.35, 0.255, 0.34, 0.255, 82, -142, 12)]], H: [0.76, [[0, 0], [0, 1]], [[0.76, 0], [0.76, 1]], [[0, 0.51], [0.76, 0.51]]],
  A: [0.88, [[0, 0], [0.44, 1], [0.88, 0]], [[0.15, 0.27], [0.73, 0.27]]], D: [0.84, [[0, 0], [0, 1], ...arco(0.34, 0.5, 0.5, 0.5, 90, -90, 14), [0, 0]]], W: [1.26, [[0, 1], [0.32, 0], [0.63, 1], [0.94, 0], [1.26, 1]]],
  M: [0.86, [[0, 0], [0, 1], [0.43, 0.3], [0.86, 1], [0.86, 0]]], E: [0.6, [[0.6, 1], [0, 1], [0, 0], [0.62, 0]], [[0, 0.52], [0.54, 0.52]]], F: [0.58, [[0.58, 1], [0, 1], [0, 0]], [[0, 0.5], [0.52, 0.5]]], I: [0, [[0, 0], [0, 1]]], N: [0.78, [[0, 0], [0, 1], [0.78, 0], [0.78, 1]]],
  R: [0.72, [[0, 0], [0, 1], ...arco(0.36, 0.68, 0.32, 0.32, 90, -90, 10), [0, 0.36]], [[0.4, 0.36], [0.7, 0]]], P: [0.68, [[0, 0], [0, 1], ...arco(0.36, 0.67, 0.32, 0.33, 90, -90, 10), [0, 0.34]]], B: [0.7, [[0, 0], [0, 1], ...arco(0.38, 0.76, 0.27, 0.24, 90, -90, 8), [0, 0.52]], [[0.38, 0.52], ...arco(0.4, 0.26, 0.3, 0.26, 90, -90, 8), [0, 0]]],
  U: [0.74, [[0, 1], ...arco(0.37, 0.36, 0.37, 0.36, 180, 360, 12), [0.74, 1]]], L: [0.56, [[0, 1], [0, 0], [0.58, 0]]], Y: [0.76, [[0, 1], [0.38, 0.42], [0.76, 1]], [[0.38, 0.42], [0.38, 0]]], T: [0.76, [[0, 1], [0.76, 1]], [[0.38, 1], [0.38, 0]]], G: [0.9, [...arco(0.5, 0.5, 0.48, 0.5, 48, 335, 20), [0.93, 0.5], [0.6, 0.5]]],
  9: [0.62, arco(0.31, 0.68, 0.31, 0.32, 0, 360, 18), [[0.62, 0.68], [0.6, 0.4], [0.46, 0.12], [0.22, 0]]], 1: [0.3, [[0, 0.82], [0.28, 1], [0.28, 0]]], x: [0.5, [[0, 0], [0.5, 0.62]], [[0, 0.62], [0.5, 0]]], ',': [0.06, [[0.07, 0.06], [0, -0.16]]], '-': [0.36, [[0, 0.42], [0.36, 0.42]]],
};
/** Coloca un texto en líneas: `h` alto, `sep` espacio entre letras, `cursiva` inclinación. Devuelve [líneas, ancho]. */
export function texto(t, h = 1, sep = 0.26, cursiva = 0, ancho = 1) { let x = 0; const out = []; for (const c of t) { if (c === ' ') { x += 0.42; continue; } const [w, ...l] = L[c]; for (const p of l) out.push(p.map(([a, b]) => [(x * ancho + a * ancho + b * cursiva) * h, b * h])); x += w + sep; } return [out, (x - sep) * h * ancho]; }
/** Distancia a un grupo de líneas. */
export function trazo(lineas) {
  const s = lineas.flatMap((l) => l.slice(1).map((b, i) => { const [ax, ay] = l[i], ex = b[0] - ax, ey = b[1] - ay; return [ax, ay, ex, ey, 1 / Math.max(1e-9, ex * ex + ey * ey)]; }));
  return (x, y) => { let m = 1e9; for (const [ax, ay, ex, ey, q] of s) { const px = x - ax, py = y - ay, t = Math.max(0, Math.min(1, (px * ex + py * ey) * q)), a = px - ex * t, b = py - ey * t, d = a * a + b * b; if (d < m) m = d; } return Math.sqrt(m); };
}
/** Texto listo para grabar, con la línea de base en (x, y). */
export const letrero = (t, x, y, h, g, { sep = 0.36, cursiva = 0, ancho = 1.1, hueco = 0 } = {}) => ({ l: texto(t, h, sep, cursiva, ancho)[0], x, y, g, h, hueco, baja: t.includes(',') ? 1.2 : 1 });
const ruta = (l, x, y) => l.map((p) => `M${p.map(([a, b]) => `${(x + a).toFixed(2)} ${(y - b).toFixed(2)}`).join('L')}`).join('');
/** Grabado: fondo oscuro con el canto de abajo iluminado, como un surco de verdad. `hueco` deja solo el contorno de la letra. */
let n = 0;
export function grabado(piezas, luz = 0.5) {
  const capa = (dx, dy, color, op) => `<g transform="translate(${dx} ${dy})" fill="none" stroke="${color}" stroke-opacity="${op}" stroke-linejoin="miter" stroke-linecap="butt">${piezas.map((p) => { const corta = (q) => { if (!p.h) return q; const i = `c${n++}`; return `<clipPath id="${i}"><rect x="-999" y="${p.y - p.h - p.g / 2}" width="3999" height="${p.h * (p.baja ?? 1) + p.g}"/></clipPath><g clip-path="url(#${i})">${q}</g>`; }; const d = ruta(p.l, p.x, p.y); if (!p.hueco) return corta(`<path d="${d}" stroke-width="${p.g}"/>`); const id = `m${n++}`; return corta(`<mask id="${id}" maskUnits="userSpaceOnUse" x="-999" y="-999" width="3999" height="3999"><rect x="-999" y="-999" width="3999" height="3999" fill="#fff" stroke="none"/><path d="${d}" stroke="#000" stroke-opacity="1" stroke-width="${p.g - p.hueco * 2}"/></mask><path mask="url(#${id})" d="${d}" stroke-width="${p.g}"/>`); }).join('')}</g>`;
  return capa(luz, luz, '#a9adb3', 0.8) + capa(0, 0, '#08090a', 0.94);
}
/** Emblema redondo de CZ, tal como va grabado en la corredera y el armazón. Radio = 1. */
export const EMBLEMA = [[[-0.4, 0.05], [-0.62, 0.05], [-0.65, 0.33], [0.62, 0.33], [0.62, 0.2], [0.41, -0.05], [0.55, -0.15], [0.61, -0.3], [0.55, -0.48], [0.36, -0.6], [0.1, -0.6], [0.08, -0.4]], [[-0.2, 0.1], [-0.2, -0.23], [0.12, -0.23], [0.12, 0.1]]];
export const emblema = (x, y, r, g = 0.12) => [{ l: [arco(0, 0, r, r, 0, 360, 48)], x, y, g: r * 0.1 }, { l: EMBLEMA.map((p) => p.map(([a, b]) => [a * r, b * r])), x, y, g: r * g }];
export const DOS = [[0, 0.72], [0.1, 0.9], [0.24, 0.98], [0.36, 0.95], [0.42, 0.82], [0.37, 0.64], [0.24, 0.42], [0.08, 0.18], [0.0, 0.05], [0.03, 0], [0.14, 0.02], [0.5, 0.2], [0.8, 0.36], [1.22, 0.52]];
/** Curva suave por unos puntos. */
export const suave = (p, k = 5) => { const q = (i) => p[Math.max(0, Math.min(p.length - 1, i))], o = []; for (let i = 0; i < p.length - 1; i++) for (let j = 0; j < k; j++) { const t = j / k, [a, b, c, d] = [-1, 0, 1, 2].map((m) => q(i + m)); o.push([0, 1].map((e) => 0.5 * (2 * b[e] + (c[e] - a[e]) * t + (2 * a[e] - 5 * b[e] + 4 * c[e] - d[e]) * t * t + (3 * b[e] - a[e] - 3 * c[e] + d[e]) * t ** 3))); } o.push(p.at(-1)); return o; };
