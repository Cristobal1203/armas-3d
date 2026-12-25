// Trabajador que calcula la luz: sombras de lámparas, sol y cielo, y rebotes. Todo en memoria compartida.
import { parentPort, workerData as D } from 'node:worker_threads';
const { nodoB, nodoI, tri, triN, triM, triC, triUV, triS, cartas, medias, P, N, E, G, B, orden, cuenta, luces, cielo, amb } = D, nL = luces.length;
const pila = new Int32Array(96); let hT, hI, hU, hV;
/** Triángulo más cercano (o cualquiera, si `algo`). */
function rayo(ox, oy, oz, dx, dy, dz, lejos, algo) {
  const ix = 1 / dx, iy = 1 / dy, iz = 1 / dz; let sp = 0; pila[sp++] = 0; hT = lejos; hI = -1;
  while (sp) {
    const n = pila[--sp], b = n * 6; let a = (nodoB[b] - ox) * ix, c = (nodoB[b + 3] - ox) * ix, t0 = a < c ? a : c, t1 = a < c ? c : a; a = (nodoB[b + 1] - oy) * iy; c = (nodoB[b + 4] - oy) * iy; t0 = Math.max(t0, a < c ? a : c); t1 = Math.min(t1, a < c ? c : a); a = (nodoB[b + 2] - oz) * iz; c = (nodoB[b + 5] - oz) * iz; t0 = Math.max(t0, a < c ? a : c); t1 = Math.min(t1, a < c ? c : a); if (!(t1 >= t0) || t1 < 0 || t0 > hT) continue;
    const cu = nodoI[n * 3 + 1], q = nodoI[n * 3]; if (!cu) { const e = nodoI[n * 3 + 2], s = e === 0 ? dx : e === 1 ? dy : dz; if (s > 0) { pila[sp++] = q; pila[sp++] = n + 1; } else { pila[sp++] = n + 1; pila[sp++] = q; } continue; }
    for (let k = q; k < q + cu; k++) { const i = k * 9, e1x = tri[i + 3], e1y = tri[i + 4], e1z = tri[i + 5], e2x = tri[i + 6], e2y = tri[i + 7], e2z = tri[i + 8], px = dy * e2z - dz * e2y, py = dz * e2x - dx * e2z, pz = dx * e2y - dy * e2x, det = e1x * px + e1y * py + e1z * pz; if (det > -1e-9 && det < 1e-9) continue; const inv = 1 / det, tx = ox - tri[i], ty = oy - tri[i + 1], tz = oz - tri[i + 2], u = (tx * px + ty * py + tz * pz) * inv; if (u < 0 || u > 1) continue; const qx = ty * e1z - tz * e1y, qy = tz * e1x - tx * e1z, qz = tx * e1y - ty * e1x, v = (dx * qx + dy * qy + dz * qz) * inv; if (v < 0 || u + v > 1) continue; const t = (e2x * qx + e2y * qy + e2z * qz) * inv; if (t > 0.01 && t < hT) { hT = t; hI = k; hU = u; hV = v; if (algo) return true; } }
  }
  return hI >= 0;
}
const al = (i, k) => { let h = Math.imul(i + 1, 374761393) ^ Math.imul(k + 7, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const cg = Math.cos(cielo?.giro ?? 0), sg = Math.sin(cielo?.giro ?? 0), C = cielo?.px, r = [0, 0, 0];
function fondo(x, y, z) { if (!C) { r[0] = amb[0]; r[1] = amb[1]; r[2] = amb[2]; return; } const a = x * cg - z * sg, b = x * sg + z * cg, i = ((Math.min(255, (Math.acos(Math.max(-1, Math.min(1, y))) / Math.PI) * 256) | 0) * 512 + (Math.min(511, (Math.atan2(b, a) / (2 * Math.PI) + 0.5) * 512) | 0)) * 4, e = (2 ** (C[i + 3] - 128) / 255) * cielo.k; r[0] = C[i] * e; r[1] = C[i + 1] * e; r[2] = C[i + 2] * e; }
/** Luz directa de lámparas y sol en la muestra `s`. */
function directa(s, k) {
  const j = s * 3, nx = N[j], ny = N[j + 1], nz = N[j + 2], ox = P[j] + nx * 0.35, oy = P[j + 1] + ny * 0.35, oz = P[j + 2] + nz * 0.35; let R = 0, V = 0, Z = 0; const est = new Float32Array(nL); let total = 1e-9;
  for (let l = 0; l < nL; l++) { const q = luces[l]; if (q.t === 3) { const c = nx * q.n[0] + ny * q.n[1] + nz * q.n[2]; est[l] = c > -0.02 ? q.c[1] * Math.max(0.02, c) : 0; } else { const x = q.p[0] - ox, y = q.p[1] - oy, z = q.p[2] - oz, d2 = x * x + y * y + z * z, d = Math.sqrt(d2), m = q.t === 0 ? Math.hypot(...q.u) + Math.hypot(...q.v) : q.radio; let c = (nx * x + ny * y + nz * z) / d + m / d; if (c <= 0) continue; const g = q.t === 0 ? Math.min(3.1, q.A / d2) : 1 / Math.max(d2, m * m); est[l] = Math.min(1, c) * g * Math.max(...q.c); } total += est[l]; }
  for (let l = 0; l < nL; l++) {
    const w = est[l] / total; if (w < 0.004) continue; const q = luces[l], n = Math.max(2, Math.min(16, Math.ceil(w * 22))), ru = al(s, l * 2 + k), rv = al(s, l * 2 + 1 + k); let a = 0;
    for (let i = 0; i < n; i++) {
      const u = (i + ru) / n % 1, v = (i * 0.61803398875 + rv) % 1; let x, y, z, d, g; if (q.t === 3) { const f = 6.2832 * v, t = Math.sqrt(u) * 0.012, [a0, a1, a2] = q.n, ex = Math.abs(a1) > 0.9 ? 1 : 0, ey = 1 - ex; let bx = ey * a2, by = -ex * a2, bz = ex * a1 - ey * a0; const L = Math.hypot(bx, by, bz); bx /= L; by /= L; bz /= L; const cx = a1 * bz - a2 * by, cy = a2 * bx - a0 * bz, cz = a0 * by - a1 * bx, p = Math.cos(f) * t, o = Math.sin(f) * t; x = a0 + bx * p + cx * o; y = a1 + by * p + cy * o; z = a2 + bz * p + cz * o; d = 1e6; g = Math.max(0, nx * x + ny * y + nz * z); }
      else { if (q.t === 0) { const e = u * 2 - 1, f = v * 2 - 1; x = q.p[0] + q.u[0] * e + q.v[0] * f; y = q.p[1] + q.u[1] * e + q.v[1] * f; z = q.p[2] + q.u[2] * e + q.v[2] * f; } else { const f = 6.2832 * v, h = u * 2 - 1, t = Math.sqrt(1 - h * h) * q.radio; x = q.p[0] + Math.cos(f) * t; y = q.p[1] + h * q.radio; z = q.p[2] + Math.sin(f) * t; } x -= ox; y -= oy; z -= oz; const d2 = x * x + y * y + z * z; d = Math.sqrt(d2) || 1e-3; x /= d; y /= d; z /= d; g = Math.max(0, nx * x + ny * y + nz * z); if (q.t === 0) g *= Math.max(0, -(x * q.n[0] + y * q.n[1] + z * q.n[2])) * Math.min(q.A / d2, 6); else { g /= Math.max(d2, 60); if (q.t === 2) { const c = -(x * q.n[0] + y * q.n[1] + z * q.n[2]), t = Math.max(0, Math.min(1, (c - q.cos) / ((1 - q.cos) * 0.6))); g *= t * t * (3 - 2 * t); } } }
      if (g > 1e-7 && !rayo(ox, oy, oz, x, y, z, d - 0.8, true)) a += g;
    } a /= n; R += q.c[0] * a; V += q.c[1] * a; Z += q.c[2] * a;
  } E[j] = R; E[j + 1] = V; E[j + 2] = Z;
}
/** Luz que llega del cielo y de rebote en la muestra `s`, con `n` rayos; lee G (luz ya conocida) y escribe B. */
function rebote(s, n, k) {
  const j = s * 3, nx = N[j], ny = N[j + 1], nz = N[j + 2], ox = P[j] + nx * 0.35, oy = P[j + 1] + ny * 0.35, oz = P[j + 2] + nz * 0.35, si = nz >= 0 ? 1 : -1, a = -1 / (si + nz), b = nx * ny * a, tx = 1 + si * nx * nx * a, ty = si * b, tz = -si * nx, ux = b, uy = si + ny * ny * a, uz = -ny, r0 = al(s, k), r1 = al(s, k + 1); let R = 0, V = 0, Z = 0, dentro = 0;
  for (let i = 0; i < n; i++) {
    const u = (i + r0) / n, f = 6.2831853 * ((i * 0.61803398875 + r1) % 1), t = Math.sqrt(u), p = Math.cos(f) * t, q = Math.sin(f) * t, h = Math.sqrt(1 - u), x = tx * p + ux * q + nx * h, y = ty * p + uy * q + ny * h, z = tz * p + uz * q + nz * h; if (!rayo(ox, oy, oz, x, y, z, 1e6, false)) { fondo(x, y, z); R += r[0]; V += r[1]; Z += r[2]; continue; }
    const m = triM[hI] * 5; if (medias[m + 3]) { R += medias[m]; V += medias[m + 1]; Z += medias[m + 2]; continue; } const c3 = hI * 3; if (triN[c3] * x + triN[c3 + 1] * y + triN[c3 + 2] * z > 0 && !medias[m + 4]) { dentro++; continue; }
    const w = 1 - hU - hV, c = triC[hI]; let e0, e1, e2; if (c >= 0) { const o = hI * 6, W = cartas[c * 3 + 1], H = cartas[c * 3 + 2], x0 = Math.max(0, Math.min(W - 1, Math.round(triUV[o] * w + triUV[o + 2] * hU + triUV[o + 4] * hV))), y0 = Math.max(0, Math.min(H - 1, Math.round(triUV[o + 1] * w + triUV[o + 3] * hU + triUV[o + 5] * hV))), g = (cartas[c * 3] + y0 * W + x0) * 3; e0 = G[g]; e1 = G[g + 1]; e2 = G[g + 2]; } else { const g = triS[c3] * 3, o = triS[c3 + 1] * 3, l = triS[c3 + 2] * 3; e0 = G[g] * w + G[o] * hU + G[l] * hV; e1 = G[g + 1] * w + G[o + 1] * hU + G[l + 1] * hV; e2 = G[g + 2] * w + G[o + 2] * hU + G[l + 2] * hV; }
    R += medias[m] * e0; V += medias[m + 1] * e1; Z += medias[m + 2] * e2;
  }
  if (dentro > n * 0.35) { B[j] = -1; return; } const v = 1 / (n - dentro); B[j] = R * v; B[j + 1] = V * v; B[j + 2] = Z * v; // radiancia media: E/π
}
parentPort.on('message', ({ fase, n, k, ojos }) => {
  if (ojos) { const o = []; for (const [ox, oy, oz, x, y, z] of ojos) { if (!rayo(ox, oy, oz, x, y, z, 1e6, false)) { o.push(0); continue; } const m = triM[hI] * 5; if (medias[m + 3]) { o.push(0); continue; } const c = triC[hI], w = 1 - hU - hV; let g; if (c >= 0) { const q = hI * 6, W = cartas[c * 3 + 1]; g = (cartas[c * 3] + Math.max(0, Math.round(triUV[q + 1] * w + triUV[q + 3] * hU + triUV[q + 5] * hV)) * W + Math.max(0, Math.round(triUV[q] * w + triUV[q + 2] * hU + triUV[q + 4] * hV))) * 3; } else g = triS[hI * 3] * 3; o.push((0.21 * medias[m] * G[g] + 0.72 * medias[m + 1] * G[g + 1] + 0.07 * medias[m + 2] * G[g + 2])); } return parentPort.postMessage(o); }
  const T = orden.length; for (;;) { const i0 = Atomics.add(cuenta, 0, 512); if (i0 >= T) break; for (let i = i0; i < Math.min(T, i0 + 512); i++) if (fase === 'directa') directa(orden[i], k); else rebote(orden[i], n, k); } parentPort.postMessage('ya');
});
