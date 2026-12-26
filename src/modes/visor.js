// Visor de punto rojo: tapas abatibles, encendido y brillo. Las tapas y los botones son piezas del modelo y responden al clic.
import { tween, cancel, ease } from '../core/tween.js';
import { sonido } from '../core/audio.js';
import { W } from '../data/activa.js';
const NIVELES = 10, SERIE = 7;
export class Visor {
  constructor(app) {
    this.app = app; this.encendido = true; this.nivel = SERIE; this.puntos = []; this.tapas = []; this.botones = new Map();
    for (const id of ['visor', 'visor_h', 'aems', 'eotech', 'acog']) {
      const p = app.parts.get(id); if (!p) continue;
      for (const m of p.meshes) if (m.material.name === 'reticula') { m.material.transparent = true; m.material.depthWrite = false; m.renderOrder = 3; m.castShadow = false; this.puntos.push({ p, m, color: m.material.color.clone() }); }
      for (const [n, nombre] of [['tapa_ojo', 'trasera'], ['tapa_frente', 'delantera']]) { const g = p.root.getObjectByName(n); if (g) this.tapas.push({ p, g, nombre, giro: g.rotation.z, abierta: true }); }
      for (const [n, d] of [['brillo_mas', 1], ['brillo_menos', -1]]) { const g = p.root.getObjectByName(n); if (g) this.botones.set(g, { d, z: g.position.z }); }
    }
    this.#luz();
  }
  /** El visor montado tiene punto rojo. */
  get hay() { return this.puntos.some((q) => q.p.root.visible); }
  get conTapas() { return this.tapas.some((t) => t.p.root.visible); }
  get abiertas() { return this.tapas.every((t) => t.abierta); }
  #luz() {
    const k = 1.55 ** (this.nivel - SERIE); for (const { m, color } of this.puntos) { m.visible = this.encendido; m.material.emissiveIntensity = k; m.material.color.copy(color).multiplyScalar(Math.min(1, k)); m.material.opacity = Math.min(1, 0.15 + k * 0.85); }
  }
  encender(v = !this.encendido) { if (!this.hay) return; this.encendido = v; this.#luz(); sonido.gatillo(); this.app.ui.aviso(v ? `Punto encendido, brillo ${this.nivel} de ${NIVELES}.` : 'Punto apagado.'); this.app.ui.refresh(); }
  /** Sube o baja un nivel; bajar del 1 lo apaga y subir lo enciende, como en el visor real. */
  brillo(d) {
    if (!this.hay) return W.mirilla && this.app.mira.aumentar(d);
    for (const [g, b] of this.botones) if (b.d === d) tween(0.2, (k) => (g.position.z = b.z + (W.brilloZ ?? -Math.sign(b.z)) * Math.sin(k * Math.PI) * 0.055), { key: `brillo:${g.name}`, easing: (t) => t, onDone: () => (g.position.z = b.z) });
    if (!this.encendido) return d > 0 ? this.encender(true) : sonido.gatillo(); if (d < 0 && this.nivel === 1) return this.encender(false);
    this.nivel = Math.min(NIVELES, this.nivel + d); this.#luz(); sonido.gatillo(); this.app.ui.aviso(`Brillo del punto: ${this.nivel} de ${NIVELES}.`); this.app.ui.refresh();
  }
  /** Abre o cierra una tapa: el muelle la levanta de golpe y rebota; al bajarla, encaja con un clic. */
  mover(t, v = !t.abierta, dur = v ? 0.38 : 0.26) {
    if (t.abierta === v) return; t.abierta = v; const a = t.g.rotation.z, b = v ? t.giro : 0, key = `tapa:${t.g.name}`; cancel(key); if (!dur) { t.g.rotation.z = b; return; }
    if (v) sonido.selector(); tween(dur, (k) => (t.g.rotation.z = a + (b - a) * k), { key, easing: v ? ease.back : (q) => q * q, onDone: () => sonido.traba(v ? 0.3 : 0.6) });
  }
  tapar(v = !this.abiertas) { for (const t of this.tapas) this.mover(t, v); this.app.ui.aviso(v ? 'Tapas del visor abiertas.' : 'Tapas del visor cerradas: no se ve a través.'); this.app.ui.refresh(); }
  /** Clic sobre el modelo: devuelve si había algo que mover. */
  tocar(o) {
    for (let n = o; n; n = n.parent) {
      const t = this.tapas.find((q) => q.g === n); if (t) { this.mover(t); this.app.ui.aviso(`Tapa ${t.nombre} ${t.abierta ? 'abierta' : 'cerrada'}.`); this.app.ui.refresh(); return true; }
      if (this.botones.has(n)) { this.brillo(this.botones.get(n).d); return true; }
    } return false;
  }
  /** Para el rompecabezas: todo como sale de serie. */
  reponer() { for (const t of this.tapas) this.mover(t, true, 0); this.encendido = true; this.nivel = SERIE; this.#luz(); }
}
