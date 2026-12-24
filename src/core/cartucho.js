// Cartuchos con aspecto real: culote grabado, fulminante, cuello recocido, moleteado y punta de color. Solo aspecto.
// Lo usan las armas con `municionReal` en sus datos; las demás conservan los suyos.
import * as THREE from 'three';
import { perfiles, CARTUCHOS } from '../data/curvo.js';
import { W } from '../data/activa.js';
export const REAL = !!W.municionReal;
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
const hechos = new Map();
/** Vaina y bala, sin girar (eje Y, base abajo), con su material. */
export function vestido(cal, b) {
  const k = `${cal}|${b.id}`; if (hechos.has(k)) return hechos.get(k);
  const { r } = CARTUCHOS[cal], p = perfiles(cal, b.tipo), base = p.vaina[0][1], [q, boca] = p.vaina.at(-1), punta = Math.max(...p.bala.map(([, y]) => y)), fusil = b.recocido, pr = r * 0.42;
  if (cal === '9mm' && b.tipo === 'fmj') { const l = punta - boca; p.bala = [[0.451, boca - 0.03], ...Array.from({ length: 23 }, (_, i) => { const t = 0.18 + (0.82 * i) / 22; return [0.451 * Math.sqrt(Math.max(0, 1 - ((t - 0.18) / 0.82) ** 2.3)), boca + l * t]; })]; }
  // ---- Vaina ----
  const lv = denso(cantos(p.vaina), 0.12), G = new THREE.LatheGeometry(lv.map(([a, y]) => new THREE.Vector2(Math.max(0, a), y)), 48), P = G.attributes.position, col = new Float32Array(P.count * 3), uv = G.attributes.uv, c = new THREE.Color(), hombro = fusil ? p.vaina.at(-4)[1] : 0, fulm = b.fulminante === 'niquel' ? NIQUEL : C(0xc9974f);
  for (let i = 0; i < P.count; i++) {
    const x = P.getX(i), y = P.getY(i), z = P.getZ(i), R = Math.hypot(x, z), enBase = y < base + 0.045; c.copy(LATON);
    if (enBase && R < pr - 0.004) c.copy(fulm); else if (enBase && R < pr * 1.09) c.copy(OSCURO);
    else if (fusil) { const t = S(hombro - 0.75, hombro - 0.1, y), a = Math.exp(-(((y - hombro + 0.55) / 0.16) ** 2)); c.lerp(RECOCIDO, 0.8 * t).lerp(AZULADO, 0.55 * a); }
    if (!enBase && y < base + 0.27 * (r / 0.49) && R < r - 0.02) c.multiplyScalar(0.62);        // fondo de la ranura del extractor
    if (y > boca - 0.012) c.multiplyScalar(0.55); col.set([c.r, c.g, c.b], i * 3);
    const f = R > 1e-6 ? (enBase ? Math.min(0.46, (R / r) * 0.46) : 0.495) / R : 0; uv.setXY(i, 0.5 + z * f, 0.5 + x * f);
  }
  G.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const mv = new THREE.MeshStandardMaterial({ name: 'laton_real', vertexColors: true, metalness: 1, roughness: 0.25, map: culote(b), side: THREE.DoubleSide });
  // ---- Bala ----
  const largo = punta - boca, moleta = fusil && b.tipo === 'fmj', lb = denso(cantos(p.bala, 0.004), 0.05).map(([a, y]) => { const m = moleta ? Math.exp(-(((y - boca - 0.035) / 0.022) ** 4)) : 0; return [Math.max(0, a - 0.013 * m), y]; }), corte = punta - (b.largoPunta ?? 0.42);
  if (b.punta) { const i = lb.findIndex(([, y]) => y > corte); if (i > 0) { const [a, d] = [lb[i - 1], lb[i]], t = (corte - a[1]) / (d[1] - a[1]), en = (e) => [a[0] + (d[0] - a[0]) * t, corte + e]; lb.splice(i, 0, en(-0.002), en(0.002)); } }
  const B = new THREE.LatheGeometry(lb.map(([a, y]) => new THREE.Vector2(a, y)), 48), Q = B.attributes.position, cb = new Float32Array(Q.count * 3), ub = B.attributes.uv, tinta = b.punta && C(b.punta), hueca = b.tipo === 'hp', filo = Math.max(...lb.filter(([, y]) => y > punta - 0.004).map(([a]) => a));
  for (let i = 0; i < Q.count; i++) {
    const y = Q.getY(i), x = Q.getX(i), z = Q.getZ(i), R = Math.hypot(x, z), pinta = b.punta && y > corte; c.copy(pinta ? tinta : COBRE);
    if (moleta && Math.abs(y - boca - 0.035) < 0.02) c.multiplyScalar(0.6 + 0.18 * Math.sign(Math.sin(Math.atan2(z, x) * 24)));
    if (hueca && R < filo - 0.006 && y < punta + 0.001 && i % lb.length > lb.length * 0.5) c.copy(cal === '9mm' ? PLOMO : OSCURO).multiplyScalar(0.4 + 0.6 * S(punta - largo * 0.3, punta, y));
    if (hueca && cal === '9mm' && y > punta - largo * 0.42 && Math.abs(Math.sin(Math.atan2(z, x) * 3)) < 0.12) c.multiplyScalar(0.45);       // cortes de la camisa
    if (y < boca + 0.012) c.multiplyScalar(0.6); cb.set([c.r, c.g, c.b], i * 3); ub.setXY(i, pinta ? 0.75 : 0.25, 0.5);
  }
  B.setAttribute('color', new THREE.BufferAttribute(cb, 3)); const m = metalico();
  const o = { vaina: G, bala: B, mv, mb: new THREE.MeshStandardMaterial({ name: 'cobre_real', vertexColors: true, metalness: 1, roughness: 0.9, metalnessMap: m, roughnessMap: m, side: THREE.DoubleSide }) }; hechos.set(k, o); return o;
}
/** Vaina hueca por dentro, para las que saltan: se añade el interior tiznado. */
export function vacia(g, q, boca, fondo) {
  const T = new THREE.LatheGeometry([[q, boca], [q - 0.006, boca - 0.05], [q - 0.006, fondo], [0, fondo]].map((v) => new THREE.Vector2(...v)), 48), n = T.attributes.position.count, c = new Float32Array(n * 3), u = T.attributes.uv; for (let i = 0; i < n; i++) { const t = S(fondo, boca, T.attributes.position.getY(i)); c.set([0.1 + 0.18 * t, 0.08 + 0.13 * t, 0.06 + 0.07 * t], i * 3); u.setXY(i, 0.995, 0.5); }
  T.setAttribute('color', new THREE.BufferAttribute(c, 3)); const N = g.attributes.position.count, o = new THREE.BufferGeometry(); for (const k of ['position', 'normal', 'uv', 'color']) { const a = g.attributes[k], b = T.attributes[k], r = new Float32Array(a.array.length + b.array.length); r.set(a.array); r.set(b.array, a.array.length); o.setAttribute(k, new THREE.BufferAttribute(r, a.itemSize)); }
  o.setIndex([...g.index.array, ...Array.from(T.index.array, (i) => i + N)]); return o;
}
