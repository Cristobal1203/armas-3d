// Demostración del despiece: arma y desarma la maqueta paso a paso, en el orden del manual.
import * as THREE from 'three';
import { tween, cancel, ease } from '../core/tween.js';
import { sonido } from '../core/audio.js';
import { LATON } from '../core/model.js';
import { PLAN, UNE, LUGAR, pasoDe, enAparte, via, recorre, union } from './orden.js';
const EXTRA = { t: 'Accesorios', x: 'Van por fuera y se ponen al final. No forman parte del desmontaje del manual.' };

export class Armado {
  constructor(app) { this.app = app; this.activo = false; }
  get piezas() { return [...this.app.parts.values()].filter((p) => p.root.visible); }
  #libre(p) { return p.home.clone().add(new THREE.Vector3(...p.explode)); }
  #sitio(p, unido) { return enAparte(p.id) && !unido ? p.home.clone().add(LUGAR) : p.home.clone(); }
  /** `inverso`: desarma. Empieza con todo separado, o con todo puesto. */
  empezar(inverso = false) {
    const { app } = this; this.parar(false); app.select(null); this.activo = true; this.inverso = inverso; 
    const n = PLAN.pasos.length; this.lista = [...Array(n + 1).keys()].filter((i) => i === UNE || this.piezas.some((p) => pasoDe(p.id) === i)); if (inverso) this.lista.reverse();
    for (const p of this.piezas) { cancel(`p:${p.id}`); const a = p.root.position.clone(), b = inverso ? p.home.clone() : this.#libre(p); tween(0.7, (k) => p.root.position.lerpVectors(a, b, k), { key: `p:${p.id}` }); }
    this.i = -1; tween(0.9, () => {}, { key: 'armado', onDone: () => this.#paso() }); app.ui.refresh();
  }
  /** Mientras se ve la demostración solo se rotulan las piezas del paso. */
  rotula(p) { if (!this.activo) return true; const n = this.lista?.[this.i]; return n !== undefined && n !== UNE && pasoDe(p.id) === n; }
  #paso() {
    const { app } = this; if (++this.i >= this.lista.length) return this.#fin(); const n = this.lista[this.i], s = PLAN.pasos[n] ?? EXTRA, inv = this.inverso;
    app.ui.paso({ n: this.i + 1, de: this.lista.length, titulo: s.t, texto: inv ? s.d ?? s.x : s.x, inverso: inv }); let dur;
    if (n === UNE) {
      const l = this.piezas.filter((p) => enAparte(p.id)); dur = 2.2; if (inv) sonido.atras?.();
      tween(dur, (k) => { for (const p of l) union(p.home, inv ? 1 - k : k, p.root.position, p.root.quaternion); }, { key: 'armado', onDone: () => { if (!inv) sonido.adelante?.(); this.#pausa(); } });
      return;
    }
    const l = this.piezas.filter((p) => pasoDe(p.id) === n), unido = inv ? this.i < this.lista.indexOf(UNE) : this.i > this.lista.indexOf(UNE);
    l.forEach((p, j) => {
      const sitio = this.#sitio(p, unido), ruta = [this.#libre(p), ...via(p.id).map((q) => q.add(sitio)), sitio]; if (inv) ruta.reverse(); p.flash(LATON, 1.2);
      tween(1.25, (k) => recorre(ruta, k, p.root.position), { key: `p:${p.id}`, delay: j * 0.12, easing: ease.inOut, onDone: () => (inv ? sonido.tomar() : sonido.encaje()) });
    });
    dur = 1.25 + l.length * 0.12; tween(dur, () => {}, { key: 'armado', onDone: () => this.#pausa() });
  }
  #pausa() { tween(this.inverso ? 0.7 : 1.5, () => {}, { key: 'armado', onDone: () => this.#paso() }); }
  #fin() { const { app } = this; this.activo = false; app.ui.paso(null); for (const p of this.piezas) p.root.quaternion.identity(); app.asentar(this.inverso ? 1 : 0); if (!this.inverso) for (const p of this.piezas) p.flash(LATON, 1.6); app.ui.refresh(); }
  parar(volver = true) { if (!this.activo) return; this.activo = false; cancel('armado'); for (const p of this.piezas) { cancel(`p:${p.id}`); p.root.quaternion.identity(); } this.app.ui.paso(null); if (volver) { this.app.asentar(this.app.sep, 0.8); this.app.ui.refresh(); } }
}
