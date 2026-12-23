// Animaciones por fotograma, cancelables por clave.
const activos = new Map(); let n = 0;
export const ease = {
  inOut: (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2),
  out: (t) => 1 - (1 - t) ** 3,
  back: (t) => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2,
};
export function tween(dur, onUpdate, { key = `t${n++}`, easing = ease.inOut, delay = 0, onDone } = {}) {
  activos.set(key, { t: -delay, dur: Math.max(dur, 1e-4), onUpdate, easing, onDone });
  return key;
}
export const cancel = (key) => activos.delete(key);
export const hayActivos = () => activos.size > 0;
export const isActive = (key) => activos.has(key);
export function updateTweens(dt) {
  for (const [k, a] of [...activos]) {
    if (activos.get(k) !== a) continue;
    a.t += dt; if (a.t < 0) continue;
    const p = Math.min(a.t / a.dur, 1);
    a.onUpdate(a.easing(p), p);
    if (p >= 1) { if (activos.get(k) === a) activos.delete(k); a.onDone?.(); }
  }
}
