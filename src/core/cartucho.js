// Cartuchos con aspecto real: culote grabado, fulminante, cuello recocido, moleteado y punta de color. Solo aspecto.
// Son los mismos en el cargador, al subir a la recámara y al salir por la ventana, en todas las armas.
import * as THREE from 'three';
import { perfiles, CARTUCHOS, RECTAS } from '../data/curvo.js';
/** Marcas del culote cuando la carga no trae las suyas; el .22 LR no lleva fulminante en el centro. */
const MARCAS = { '9mm': ['9 mm', 'LUGER'], '40sw': ['40', 'S&W'], '10mm': ['10mm', 'AUTO'], '45acp': ['45', 'AUTO'], '380': ['380', 'AUTO'], '32acp': ['32', 'AUTO'], '25acp': ['25', 'AUTO'], '50ae': ['50', 'AE'], '44mag': ['44 REM', 'MAG'], '357mag': ['357', 'MAGNUM'], '429de': ['429', 'DE'], '57': ['FN', '5.7x28'], '50bmg': ['LC', '20'], '416': ['BARRETT', '416'] };
const C = (h) => new THREE.Color(h), LATON = C(0xd0a85c), RECOCIDO = C(0x9a7350), AZULADO = C(0x7d6f78), COBRE = C(0xb8714a), OSCURO = C(0x17110c), NIQUEL = C(0xcfcfca), PLOMO = C(0x6d6e70);
/** Duplica cada esquina en dos puntos muy juntos: la luz marca el canto en vez de redondearlo. */
const cantos = (l, e = 0.007) => l.flatMap((p, i) => { const a = l[i - 1], b = l[i + 1]; if (!a || !b) return [p]; const u = [a[0] - p[0], a[1] - p[1]], v = [b[0] - p[0], b[1] - p[1]], m = Math.hypot(...u), n = Math.hypot(...v), k = (u[0] * v[0] + u[1] * v[1]) / (m * n); return k < -0.97 || m < e * 3 || n < e * 3 ? [p] : [[p[0] + (u[0] / m) * e, p[1] + (u[1] / m) * e], [p[0] + (v[0] / n) * e, p[1] + (v[1] / n) * e]]; });
/** Reparte puntos a lo largo del perfil para que los colores cambien poco a poco. */
const denso = (l, paso) => l.flatMap((p, i) => { const q = l[i + 1]; if (!q) return [p]; const n = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / paso)); return Array.from({ length: n }, (_, k) => [p[0] + ((q[0] - p[0]) * k) / n, p[1] + ((q[1] - p[1]) * k) / n]); });
const S = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/** Grabado del culote: textos en arco, cruz de la OTAN y anillo del fulminante. */
function culote({ culote: [arriba = '', abajo = ''] = [], cruz, sello }) {
  const N = 512, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, N, N); g.translate(N / 2, N / 2);
  const arco = (t, lado) => { if (!t) return; g.save(); g.font = '700 50px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; const r = N * 0.335, a = [...t].map((q) => g.measureText(q).width + 7), L = a.reduce((x, y) => x + y, 0); let s = -L / 2; for (const [i, q] of [...t].entries()) { const m = (s + a[i] / 2) / r; s += a[i]; g.save(); g.rotate(lado > 0 ? m : -m); g.translate(0, -lado * r); g.fillStyle = 'rgba(255,255,255,.95)'; g.fillText(q, 1.5, 2); g.fillStyle = '#4b3a1c'; g.fillText(q, 0, 0); g.restore(); } g.restore(); };
  arco(arriba, 1); arco(abajo, -1);
  if (cruz) { g.save(); g.rotate(Math.PI / 2); g.translate(0, -N * 0.335); g.strokeStyle = '#4b3a1c'; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 22, 0, 7); g.moveTo(-22, 0); g.lineTo(22, 0); g.moveTo(0, -22); g.lineTo(0, 22); g.stroke(); g.restore(); }
  if (sello) { g.strokeStyle = sello; g.lineWidth = 9; g.beginPath(); g.arc(0, 0, N * 0.206, 0, 7); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
/** Lo pintado y el plástico no brillan como el metal: una textura de dos valores lo separa sin otro material. */
let mate; const metalico = () => { if (!mate) { mate = new THREE.DataTexture(new Uint8Array([255, 70, 255, 255, 255, 150, 0, 255]), 2, 1); mate.needsUpdate = true; } return mate; };
/** Fusil: a la izquierda el culote grabado; a la derecha, el costado con las vetas del estirado y alguna mancha. */
function chapa(b, F) {
  const N = 512, c = document.createElement('canvas'); c.width = 2 * N; c.height = N; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 2 * N, N); const t = culote({ ...b, sello: null }).image; g.drawImage(t, 0, 0);
  g.save(); g.translate(N / 2, N / 2); const aro = (r, w, s) => { g.strokeStyle = s; g.lineWidth = w; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); }, p = F * 0.46 * N; if (b.sello) aro(p + 4, 11, b.sello); if (b.cruz || b.engaste) { aro(p + 21, 5, 'rgba(70,50,20,.75)'); aro(p + 26, 3, 'rgba(255,255,255,.9)'); }
  g.globalAlpha = 0.1; for (let i = 0; i < 26; i++) aro(p + 14 + azar(i) * (0.45 * N - p - 16), 0.8, i % 3 ? '#6b4e22' : '#fff'); g.restore();
  g.save(); g.beginPath(); g.rect(N, 0, N, N); g.clip(); for (let i = 0; i < 240; i++) { const x = N + azar(i) * N, y = azar(i + 300) * N, l = 40 + azar(i + 600) * 260; g.fillStyle = i % 2 ? 'rgba(90,62,24,.03)' : 'rgba(255,255,255,.35)'; g.fillRect(x, y, 0.6 + azar(i + 900) * 1.6, l); }
  for (let i = 0; i < 22; i++) { const x = N + azar(i + 40) * N, y = azar(i + 80) * N, r = 12 + azar(i + 120) * 46, d = g.createRadialGradient(x, y, 0, x, y, r); d.addColorStop(0, 'rgba(122,84,40,.10)'); d.addColorStop(1, 'rgba(122,84,40,0)'); g.fillStyle = d; g.fillRect(x - r, y - r, 2 * r, 2 * r); } g.restore();
  const o = new THREE.CanvasTexture(c); o.colorSpace = THREE.SRGBColorSpace; o.anisotropy = 8; return o;
}
const azar = (i) => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
/** Color de lo pintado en la bala a la altura `y`: punta, anillo bajo ella o camisa entera; `null` si es metal. */
const ARO = 0.22, tinte = (b, corte) => { const [p, a, m] = [b.punta, b.aro, b.camisa].map((h) => h && C(h)); return (y) => (p && y > corte ? p : a && y > corte - ARO ? a : m || null); };
/** Vaina y bala de fusil, con sus medidas publicadas y los detalles de cada carga. */
function vestidoFusil(cal, b, N) {
  const { r } = CARTUCHOS[cal], p = perfiles(cal, b.tipo, b), { base, lado, F, hombro, largo } = p.fina, y0 = p.vaina[5][1], boca = p.vaina.at(-1)[1], punta = Math.max(...p.bala.map(([, y]) => y)), c = new THREE.Color(), fulm = b.fulminante === 'niquel' ? NIQUEL : C(0xc9974f);
  const lb = cantos(base, 0.004), ll = denso(cantos(lado, 0.004), 0.22), lv = [...lb, ...ll], K = N, G = new THREE.LatheGeometry(lv.map(([a, y]) => new THREE.Vector2(Math.max(0, a), y)), K), P = G.attributes.position, col = new Float32Array(P.count * 3), uv = G.attributes.uv, n = lv.length;
  for (let i = 0; i < P.count; i++) {
    const j = i % n, [R, y] = lv[j], g = Math.floor(i / n) / K, th = g * 2 * Math.PI; c.copy(b.casco ? C(b.casco) : LATON);
    if (j < lb.length) { if (R < F - 0.002) c.copy(fulm); else if (R < F + 0.005) c.copy(OSCURO); const f = R > 1e-6 ? Math.min(0.46, (R / r) * 0.46) / R : 0; uv.setXY(i, 0.25 + P.getZ(i) * f * 0.5, 0.5 - P.getX(i) * f); }
    else {
      if (b.recocido) { const w = 0.05 * Math.sin(th * 2 + 1) + 0.03 * Math.sin(th * 5), t = S(hombro - 0.62 + w, hombro - 0.12 + w, y), a = Math.exp(-(((y - hombro + 0.42 - w) / 0.13) ** 2)); c.lerp(RECOCIDO, 0.55 * t).lerp(AZULADO, 0.4 * a); }
      if (y > y0 + 0.1 && y < y0 + 0.3 && R < r - 0.012) c.multiplyScalar(0.6); if (y > boca - 0.004) c.multiplyScalar(0.8); uv.setXY(i, 0.51 + 0.48 * g, 0.02 + (0.96 * (y - y0)) / largo);
    }
    col.set([c.r, c.g, c.b], i * 3);
  }
  G.setAttribute('color', new THREE.BufferAttribute(col, 3)); const mapa = chapa(b, F / r), mv = new THREE.MeshStandardMaterial({ name: 'laton_real', vertexColors: true, metalness: 1, roughness: 0.29, map: mapa, bumpMap: mapa, bumpScale: 0.7, side: THREE.DoubleSide });
  // ---- Bala: moleteado junto a la boca, punta pintada o de plástico ----
  const corte = b.punta ? punta - (b.largoPunta ?? 0.42) : Infinity, moleta = b.tipo === 'fmj', fijo = (y) => Math.exp(-(((y - boca - 0.024) / 0.044) ** 4)); let l = denso(cantos(p.bala, 0.003), 0.09);
  if (moleta) l = [...l.filter(([, y]) => y <= boca - 0.01), ...[0, 0.014, 0.03, 0.046, 0.058, 0.068, 0.078].map((e) => [p.bala[0][0], boca + e]), ...l.filter(([, y]) => y > boca + 0.09)];
  if (b.punta) { const i = l.findIndex(([, y]) => y > corte); if (i > 0) { const [a, d] = [l[i - 1], l[i]], t = (corte - a[1]) / (d[1] - a[1]), x = a[0] + (d[0] - a[0]) * t, e = b.tipo === 'pico' ? 0.006 : 0; l.splice(i, 0, [x, corte - 0.002], [x - e, corte + 0.001]); } }
  if (b.aro) { const v = corte - ARO, i = l.findIndex(([, y]) => y > v); if (i > 0) { const [a, d] = [l[i - 1], l[i]], x = a[0] + ((d[0] - a[0]) * (v - a[1])) / (d[1] - a[1]); l.splice(i, 0, [x, v - 0.002], [x, v + 0.002]); } }
  const pintura = tinte(b, corte), J = N, m = l.length, B = new THREE.LatheGeometry(l.map(([a, y]) => new THREE.Vector2(Math.max(0, a - (moleta ? 0.011 * fijo(y) : 0)), y)), J), cb = new Float32Array(B.attributes.position.count * 3), ub = B.attributes.uv, cima = l.reduce((k, [, y], i) => (y > l[k][1] ? i : k), 0);
  for (let i = 0; i < cb.length / 3; i++) {
    const j = i % m, y = l[j][1], g = Math.floor(i / m), pinta = pintura(y); c.copy(pinta ?? COBRE); if (moleta) { const f = fijo(y); c.multiplyScalar(1 - f * (g % 2 ? 0.42 : 0.05)); }
    if (b.tipo === 'hp' && j > cima + 2) c.copy(OSCURO); if (y < boca + 0.006) c.multiplyScalar(0.6); if (!pinta && y > corte - 0.006) c.multiplyScalar(0.5); cb.set([c.r, c.g, c.b], i * 3); ub.setXY(i, pinta ? 0.75 : 0.25, 0.5);
  }
  B.setAttribute('color', new THREE.BufferAttribute(cb, 3)); const q = metalico();
  return { vaina: G, bala: B, hueco: p.bala[0][0], mv, mb: new THREE.MeshStandardMaterial({ name: 'cobre_real', vertexColors: true, metalness: 1, roughness: 0.9, metalnessMap: q, roughnessMap: q, side: THREE.DoubleSide }) };
}
const hechos = new Map();
/** Vaina y bala, sin girar (eje Y, base abajo), con su material. */
export function vestido(cal, b0, ligero = false) {
  const k = `${cal}|${b0.id}|${ligero}`; if (hechos.has(k)) return hechos.get(k); const b = { culote: MARCAS[cal], ...b0 }, N = ligero ? 20 : 56, D = ligero ? 4 : 1, recta = RECTAS[cal]; if (!recta) { const o = vestidoFusil(cal, b, N); hechos.set(k, o); return o; }
  const { r } = CARTUCHOS[cal], p = perfiles(cal, b.tipo), base = p.vaina[0][1], [q, boca] = p.vaina.at(-1), punta = Math.max(...p.bala.map(([, y]) => y)), pr = recta.F ?? 0.222, qb = recta.q, BALA = b.plomo ? PLOMO : COBRE;
  if (cal !== '40sw' && cal !== '10mm' && b.tipo === 'fmj') { const l = punta - boca; p.bala = [[qb, boca - 0.03], ...Array.from({ length: 23 }, (_, i) => { const t = 0.18 + (0.82 * i) / 22; return [qb * Math.sqrt(Math.max(0, 1 - ((t - 0.18) / 0.82) ** 2.3)), boca + l * t]; })]; }
  // ---- Vaina ----
  const lv = denso(cantos(p.vaina), 0.12 * D), G = new THREE.LatheGeometry(lv.map(([a, y]) => new THREE.Vector2(Math.max(0, a), y)), N), P = G.attributes.position, col = new Float32Array(P.count * 3), uv = G.attributes.uv, c = new THREE.Color(), fulm = b.fulminante === 'niquel' ? NIQUEL : C(0xc9974f);
  for (let i = 0; i < P.count; i++) {
    const x = P.getX(i), y = P.getY(i), z = P.getZ(i), R = Math.hypot(x, z), enBase = y < base + 0.045; c.copy(b.casco ? C(b.casco) : LATON);
    if (enBase && R < pr - 0.004) c.copy(fulm); else if (pr && enBase && R < pr * 1.09) c.copy(OSCURO);
    if (!enBase && y < base + (recta.R ? 0.33 : 0.27 * (r / 0.49)) && R < (recta.R ? recta.rb : r) - (recta.R ? 0.006 : 0.02)) c.multiplyScalar(0.62);        // fondo de la ranura del extractor
    if (y > boca - 0.012) c.multiplyScalar(0.55); col.set([c.r, c.g, c.b], i * 3);
    const f = R > 1e-6 ? (enBase ? Math.min(0.46, (R / r) * 0.46) : 0.495) / R : 0; uv.setXY(i, 0.5 + z * f, 0.5 - x * f);
  }
  G.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const mv = new THREE.MeshStandardMaterial({ name: 'laton_real', vertexColors: true, metalness: 1, roughness: 0.25, map: culote(b), side: THREE.DoubleSide });
  // ---- Bala ----
  const largo = punta - boca, lb = denso(cantos(p.bala, 0.004), 0.05 * D).map(([a, y]) => [Math.max(0, a), y]), corte = punta - (b.largoPunta ?? 0.42);
  if (b.punta) { const i = lb.findIndex(([, y]) => y > corte); if (i > 0) { const [a, d] = [lb[i - 1], lb[i]], t = (corte - a[1]) / (d[1] - a[1]), en = (e) => [a[0] + (d[0] - a[0]) * t, corte + e]; lb.splice(i, 0, en(-0.002), en(0.002)); } }
  const B = new THREE.LatheGeometry(lb.map(([a, y]) => new THREE.Vector2(a, y)), N), Q = B.attributes.position, cb = new Float32Array(Q.count * 3), ub = B.attributes.uv, pintura = tinte(b, b.punta ? corte : Infinity), hueca = b.tipo === 'hp', filo = Math.max(...lb.filter(([, y]) => y > punta - 0.004).map(([a]) => a));
  for (let i = 0; i < Q.count; i++) {
    const y = Q.getY(i), x = Q.getX(i), z = Q.getZ(i), R = Math.hypot(x, z), pinta = pintura(y); c.copy(pinta ?? BALA);
    if (hueca && R < filo - 0.006 && y < punta + 0.001 && i % lb.length > lb.length * 0.5) c.copy(PLOMO).multiplyScalar(0.4 + 0.6 * S(punta - largo * 0.3, punta, y));
    if (hueca && y > punta - largo * 0.42 && Math.abs(Math.sin(Math.atan2(z, x) * 3)) < 0.12) c.multiplyScalar(0.45);       // cortes de la camisa
    if (y < boca + 0.012) c.multiplyScalar(0.6); cb.set([c.r, c.g, c.b], i * 3); ub.setXY(i, pinta ? 0.75 : 0.25, 0.5);
  }
  B.setAttribute('color', new THREE.BufferAttribute(cb, 3)); const m = metalico();
  const o = { vaina: G, bala: B, hueco: q, mv, mb: new THREE.MeshStandardMaterial({ name: 'cobre_real', vertexColors: true, metalness: 1, roughness: 0.9, metalnessMap: m, roughnessMap: m, side: THREE.DoubleSide }) }; hechos.set(k, o); return o;
}
/** Vaina hueca por dentro, para las que saltan: se añade el interior tiznado. */
export function vacia(g, q, boca, fondo) {
  const T = new THREE.LatheGeometry([[q, boca], [q - 0.006, boca - 0.05], [q - 0.006, fondo], [0, fondo]].map((v) => new THREE.Vector2(...v)), 48), n = T.attributes.position.count, c = new Float32Array(n * 3), u = T.attributes.uv; for (let i = 0; i < n; i++) { const t = S(fondo, boca, T.attributes.position.getY(i)); c.set([0.1 + 0.18 * t, 0.08 + 0.13 * t, 0.06 + 0.07 * t], i * 3); u.setXY(i, 0.995, 0.5); }
  T.setAttribute('color', new THREE.BufferAttribute(c, 3)); const N = g.attributes.position.count, o = new THREE.BufferGeometry(); for (const k of ['position', 'normal', 'uv', 'color']) { const a = g.attributes[k], b = T.attributes[k], r = new Float32Array(a.array.length + b.array.length); r.set(a.array); r.set(b.array, a.array.length); o.setAttribute(k, new THREE.BufferAttribute(r, a.itemSize)); }
  o.setIndex([...g.index.array, ...Array.from(T.index.array, (i) => i + N)]); return o;
}
