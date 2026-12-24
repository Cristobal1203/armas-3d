// Orden de armado del arma activa: qué paso toca, por dónde entra cada pieza y cómo se une el conjunto que se arma aparte.
import * as THREE from 'three';
import { W } from '../data/activa.js';
import { MONTAJES } from '../data/montajes.js';

export const PLAN = MONTAJES[W.id];
const v = (a) => new THREE.Vector3(...a), CERO = v([0, 0, 0]), Z = v([0, 0, 1]);
const paso = new Map(); PLAN.pasos.forEach((s, i) => s.p?.forEach((id) => paso.set(id, i)));
export const UNE = PLAN.pasos.findIndex((s) => s.une), LUGAR = v(PLAN.aparte.lugar);
const APARTE = new Set(PLAN.aparte.piezas);
/** Los accesorios sueltos no salen en el manual: van al final, o con la corredera si se mueven con ella. */
export const pasoDe = (id) => paso.get(id) ?? (APARTE.has(id) || W.moviles.includes(id) ? UNE - 1 : PLAN.pasos.length);
export const enAparte = (id) => APARTE.has(id) || (!paso.has(id) && W.moviles.includes(id));
/** Puntos por los que entra una pieza, relativos a su sitio. */
export function via(id) {
  const s = PLAN.pasos[pasoDe(id)], q = s?.via; if (q === 'cargador') { const i = W.INCL ?? 0; return [v([-Math.sin(i) * 11, -Math.cos(i) * 11, 0])]; }
  return (Array.isArray(q) ? q : q?.[id] ?? q?.['*'] ?? [[0, 5, 0]]).map(v);
}
/** Posición a lo largo de una lista de puntos, con `k` de 0 a 1 y velocidad pareja. */
export function recorre(l, k, out = new THREE.Vector3()) {
  const d = l.slice(1).map((p, i) => p.distanceTo(l[i])), t = d.reduce((a, b) => a + b, 0) || 1; let s = Math.min(1, Math.max(0, k)) * t;
  for (let i = 0; i < d.length; i++) { if (s <= d[i] || i === d.length - 1) return out.lerpVectors(l[i], l[i + 1], d[i] ? Math.min(1, s / d[i]) : 1); s -= d[i]; } return out.copy(l.at(-1));
}
const RUTA = [LUGAR, ...PLAN.aparte.camino.map(v), CERO], B = PLAN.aparte.bisagra && v([PLAN.aparte.bisagra[0] * W.E - W.pivote[0], PLAN.aparte.bisagra[1] * W.E - W.pivote[1], 0]);
/** Sitio del conjunto mientras se une: por carriles o girando sobre una bisagra. `k`: 0, aparte; 1, en su sitio. */
export function union(home, k, pos, q) {
  if (!B) { recorre(RUTA, k, pos).add(home); q.identity(); return; }
  const m = Math.min(1, k / 0.55), g = (m * m * (3 - 2 * m)) * PLAN.aparte.giro * (1 - THREE.MathUtils.smoothstep(k, 0.55, 1)); // baja ya inclinado y después cierra
  q.setFromAxisAngle(Z, g); pos.copy(home).sub(B).applyQuaternion(q).add(B); if (k < 0.55) pos.addScaledVector(LUGAR, 1 - m);
}
