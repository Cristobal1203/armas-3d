// Utilidades de modelado por campos de distancia (SDF) y extracción de malla.
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const smoothstep = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
export const smax = (a, b, k) => -smin(-a, -b, k);

export function box(x, y, z, cx, cy, cz, hx, hy, hz, r = 0) {
  const qx = Math.abs(x - cx) - hx + r, qy = Math.abs(y - cy) - hy + r, qz = Math.abs(z - cz) - hz + r;
  const ax = Math.max(qx, 0), ay = Math.max(qy, 0), az = Math.max(qz, 0);
  return Math.sqrt(ax * ax + ay * ay + az * az) + Math.min(Math.max(qx, qy, qz), 0) - r;
}
/** Caja definida por límites [x0,x1,y0,y1,z0,z1]. */
export const span = (x, y, z, x0, x1, y0, y1, z0, z1, r = 0) =>
  box(x, y, z, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, (x1 - x0) / 2, (y1 - y0) / 2, (z1 - z0) / 2, r);
/** Cilindro a lo largo de X. */
export function cylX(x, y, z, x0, x1, cy, cz, rad, r = 0) {
  const a = Math.hypot(y - cy, z - cz) - rad + r, b = Math.abs(x - (x0 + x1) / 2) - (x1 - x0) / 2 + r;
  return Math.min(Math.max(a, b), 0) + Math.hypot(Math.max(a, 0), Math.max(b, 0)) - r;
}
/** Convierte una distancia 2D en un sólido extruido en Z con cantos redondeados. */
export function extrude(d2, z, half, r) {
  const a = d2 + r, b = Math.abs(z) - half + r;
  return Math.min(Math.max(a, b), 0) + Math.hypot(Math.max(a, 0), Math.max(b, 0)) - r;
}

/** Polilínea cerrada a partir de esquinas [x, y, radio]. */
export function roundedPath(corners) {
  const out = [], n = corners.length;
  for (let i = 0; i < n; i++) {
    const [px, py, r = 0] = corners[i], a = corners[(i + n - 1) % n], b = corners[(i + 1) % n];
    let ux = a[0] - px, uy = a[1] - py, vx = b[0] - px, vy = b[1] - py;
    const lu = Math.hypot(ux, uy), lv = Math.hypot(vx, vy);
    ux /= lu; uy /= lu; vx /= lv; vy /= lv;
    const ang = Math.acos(clamp(ux * vx + uy * vy, -1, 1));
    if (r <= 0 || ang > 3.12) { out.push([px, py]); continue; }
    const t = Math.min(r / Math.tan(ang / 2), 0.48 * Math.min(lu, lv));
    const R = t * Math.tan(ang / 2), m = Math.hypot(ux + vx, uy + vy);
    const k = R / Math.sin(ang / 2), cx = px + ((ux + vx) / m) * k, cy = py + ((uy + vy) / m) * k;
    const a0 = Math.atan2(py + uy * t - cy, px + ux * t - cx);
    let da = Math.atan2(py + vy * t - cy, px + vx * t - cx) - a0;
    while (da > Math.PI) da -= 2 * Math.PI;
    while (da < -Math.PI) da += 2 * Math.PI;
    const steps = Math.max(4, Math.ceil(Math.abs(da) * R / 0.06));
    for (let s = 0; s <= steps; s++) { const q = a0 + (da * s) / steps; out.push([cx + R * Math.cos(q), cy + R * Math.sin(q)]); }
  }
  return out;
}

/** Perfil 2D con distancia con signo precalculada en rejilla. */
export function profile(corners, cell = 0.03, pad = 1.2) {
  const pts = roundedPath(corners);
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const [x, y] of pts) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  x0 -= pad; y0 -= pad; x1 += pad; y1 += pad;
  const w = Math.ceil((x1 - x0) / cell) + 1, h = Math.ceil((y1 - y0) / cell) + 1, g = new Float32Array(w * h);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const px = x0 + i * cell, py = y0 + j * cell;
    let best = 1e9, inside = false;
    for (let a = 0, b = pts.length - 1; a < pts.length; b = a++) {
      const [ax, ay] = pts[a], [bx, by] = pts[b], ex = bx - ax, ey = by - ay, wx = px - ax, wy = py - ay;
      const t = clamp((wx * ex + wy * ey) / (ex * ex + ey * ey || 1), 0, 1), dx = wx - ex * t, dy = wy - ey * t;
      best = Math.min(best, dx * dx + dy * dy);
      if (ay > py !== by > py && px < (ex * (py - ay)) / ey + ax) inside = !inside;
    }
    g[j * w + i] = Math.sqrt(best) * (inside ? -1 : 1);
  }
  return (x, y) => {
    const cx = clamp(x, x0, x1 - cell * 1.01), cy = clamp(y, y0, y1 - cell * 1.01);
    const fx = (cx - x0) / cell, fy = (cy - y0) / cell, i = fx | 0, j = fy | 0, u = fx - i, v = fy - j, o = j * w + i;
    return (g[o] * (1 - u) + g[o + 1] * u) * (1 - v) + (g[o + w] * (1 - u) + g[o + w + 1] * u) * v + Math.hypot(x - cx, y - cy);
  };
}

export function gradient(f, x, y, z, e = 0.008) {
  // Diferencias en tetraedro: cuatro evaluaciones en lugar de seis
  const a = f(x + e, y - e, z - e), b = f(x - e, y - e, z + e), c = f(x - e, y + e, z - e), d = f(x + e, y + e, z + e), k = 1 / (4 * e);
  return [(a - b - c + d) * k, (-a - b + c + d) * k, (-a + b - c + d) * k];
}

/** Surface nets disperso: evalúa solo bloques cercanos a la superficie y reproyecta los vértices. */
export function mesh(f, [x0, x1, y0, y1, z0, z1], cell) {
  const B = 8, dims = [x1 - x0, y1 - y0, z1 - z0].map((l) => Math.ceil(l / cell / B) * B + 1);
  const [nx, ny, nz] = dims, grid = new Float32Array(nx * ny * nz).fill(1e3);
  const id = (i, j, k) => (k * ny + j) * nx + i, half = B * cell * 0.87 * 1.6;
  const live = [];
  for (let k = 0; k < nz - 1; k += B) for (let j = 0; j < ny - 1; j += B) for (let i = 0; i < nx - 1; i += B) {
    const d = f(x0 + (i + B / 2) * cell, y0 + (j + B / 2) * cell, z0 + (k + B / 2) * cell);
    if (Math.abs(d) > half + cell * 2) {
      if (d < 0) for (let c = 0; c <= B; c++) for (let b = 0; b <= B; b++) for (let a = 0; a <= B; a++) { const q = id(i + a, j + b, k + c); if (grid[q] === 1e3) grid[q] = d; }
      continue;
    }
    live.push([i, j, k]);
  }
  for (const [i, j, k] of live) for (let c = 0; c <= B; c++) for (let b = 0; b <= B; b++) for (let a = 0; a <= B; a++)
    grid[id(i + a, j + b, k + c)] = f(x0 + (i + a) * cell, y0 + (j + b) * cell, z0 + (k + c) * cell);

  const vid = new Map(), pos = [], nor = [], idx = [];
  const E = [[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
  for (const [bi, bj, bk] of live) for (let c = 0; c < B; c++) for (let b = 0; b < B; b++) for (let a = 0; a < B; a++) {
    const i = bi + a, j = bj + b, k = bk + c, v = [];
    let neg = 0;
    for (let q = 0; q < 8; q++) { const d = grid[id(i + (q & 1), j + ((q >> 1) & 1), k + (q >> 2))]; v.push(d); if (d < 0) neg++; }
    if (neg === 0 || neg === 8) continue;
    let sx = 0, sy = 0, sz = 0, n = 0;
    for (const [p, q] of E) if (v[p] < 0 !== v[q] < 0) {
      const t = v[p] / (v[p] - v[q]);
      sx += (p & 1) + t * ((q & 1) - (p & 1)); sy += ((p >> 1) & 1) + t * (((q >> 1) & 1) - ((p >> 1) & 1)); sz += (p >> 2) + t * ((q >> 2) - (p >> 2)); n++;
    }
    let P = [x0 + (i + sx / n) * cell, y0 + (j + sy / n) * cell, z0 + (k + sz / n) * cell];
    for (let it = 0; it < 2; it++) {
      const d = f(...P), g = gradient(f, ...P), m = g[0] ** 2 + g[1] ** 2 + g[2] ** 2;
      if (m < 0.05) break;
      const s = clamp(d / m, -cell * 0.4, cell * 0.4);
      P = P.map((w, q) => w - g[q] * s);
    }
    const g = gradient(f, ...P, Math.min(0.012, cell * 0.35)), l = Math.hypot(...g) || 1;
    vid.set(id(i, j, k), pos.length / 3);
    pos.push(...P); nor.push(g[0] / l, g[1] / l, g[2] / l);
  }
  const quad = (a, b, c, d, flip) => {
    if (a === undefined || b === undefined || c === undefined || d === undefined) return;
    // divide por la diagonal corta para conservar aristas
    const D = (p, q) => (pos[p*3]-pos[q*3])**2 + (pos[p*3+1]-pos[q*3+1])**2 + (pos[p*3+2]-pos[q*3+2])**2;
    const t = D(a, c) <= D(b, d) ? [[a, b, c], [a, c, d]] : [[a, b, d], [b, c, d]];
    for (const [p, q, r] of t) flip ? idx.push(p, r, q) : idx.push(p, q, r);
  };
  for (const key of vid.keys()) {
    const i = key % nx, j = ((key / nx) | 0) % ny, k = (key / (nx * ny)) | 0, o = grid[key] < 0;
    if (i + 1 < nx && o !== grid[id(i + 1, j, k)] < 0 && j && k) quad(vid.get(id(i, j - 1, k - 1)), vid.get(id(i, j, k - 1)), vid.get(id(i, j, k)), vid.get(id(i, j - 1, k)), !o);
    if (j + 1 < ny && o !== grid[id(i, j + 1, k)] < 0 && i && k) quad(vid.get(id(i - 1, j, k - 1)), vid.get(id(i - 1, j, k)), vid.get(id(i, j, k)), vid.get(id(i, j, k - 1)), !o);
    if (k + 1 < nz && o !== grid[id(i, j, k + 1)] < 0 && i && j) quad(vid.get(id(i - 1, j - 1, k)), vid.get(id(i, j - 1, k)), vid.get(id(i, j, k)), vid.get(id(i - 1, j, k)), !o);
  }
  return { pos: new Float32Array(pos), nor: new Float32Array(nor), idx: new Uint32Array(idx) };
}
