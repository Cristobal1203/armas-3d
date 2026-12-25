// Reglas de las misiones de primera persona: metas, puntos y resultado. Sin dibujo ni sonido, para poder probarlas solas.
// Una meta cuenta `puntos` (los de la hoja), `dieces` o `blancos` acertados. Variantes: `orden` (en el orden de la lista), `ventana` (todos en esos segundos) y `seguidos` (sin fallar ningún tiro).
const meta = (d, tipo, i) => ({ d, tipo, i, id: d.id ?? `${tipo}${i}`, cuenta: d.cuenta ?? 'blancos', pide: d.pide ?? d.blancos.length, n: 0, hecha: false, t0: null, dados: new Set() });
export class Mision {
  constructor(def) { this.def = def; this.reiniciar(); }
  reiniciar() { const { def } = this; this.t = 0; this.fase = 'espera'; this.puntos = this.bonos = this.tiros = this.aciertos = this.dieces = 0; this.principales = def.principal.metas.map((d, i) => meta(d, 'principal', i)); this.secundarias = def.secundarios.map((d, i) => meta(d, 'secundaria', i)); this.cumplida = false; }
  get metas() { return [...this.principales, ...this.secundarias]; }
  get progreso() { return this.principales.reduce((s, m) => s + Math.min(1, m.n / m.pide), 0) / this.principales.length; }
  get extras() { return this.secundarias.filter((m) => m.hecha).length; }
  get todo() { return this.cumplida && this.extras === this.secundarias.length; }
  get precision() { return this.tiros ? this.aciertos / this.tiros : 0; }
  /** Pasa el tiempo. Devuelve las metas que se han quedado sin plazo, para volver a levantar sus blancos. */
  avanza(dt) { if (this.fase !== 'jugando') return []; this.t += dt; return this.secundarias.filter((m) => m.d.ventana && !m.hecha && m.t0 !== null && this.t - m.t0 > m.d.ventana).map((m) => this.#vacia(m)); }
  #vacia(m) { m.n = 0; m.t0 = null; m.dados.clear(); return m; }
  /** Cada disparo, dé o no dé. */
  dispara() { if (this.fase === 'fin') return; if (this.fase === 'espera') this.fase = 'jugando'; this.tiros++; }
  /** Un tiro que no da en ningún blanco corta las metas sin fallos. */
  falla() { return this.fase === 'jugando' ? this.secundarias.filter((m) => m.d.seguidos && !m.hecha && m.n).map((m) => this.#vacia(m)) : []; }
  /** Acierto en el blanco `j` de la meta `m`, que vale `n` puntos. */
  acierta(m, j, n) {
    const r = { puntos: 0, vacia: [], hecha: null, cumplida: false, todo: false }; if (this.fase === 'fin') return r; this.aciertos++; r.puntos = n; this.puntos += n; if (n === 10 && m.cuenta !== 'blancos') this.dieces++;
    r.vacia = this.secundarias.filter((q) => q !== m && q.d.seguidos && !q.hecha && q.n).map((q) => this.#vacia(q)); if (m.hecha) return r;
    if (m.cuenta === 'puntos') m.n += n; else if (m.cuenta === 'dieces') m.n += n === 10; else { if (m.d.orden && j !== m.dados.size) { r.vacia.push(this.#vacia(m)); return r; } if (m.d.repite) m.n++; else if (!m.dados.has(j)) { m.dados.add(j); m.n = m.dados.size; } } m.t0 ??= this.t;
    if (m.n < m.pide) return r; m.n = m.pide; m.hecha = true; r.hecha = m; if (m.tipo === 'secundaria') { this.puntos += m.d.bono; this.bonos += m.d.bono; r.puntos += m.d.bono; } if (!this.cumplida && this.principales.every((q) => q.hecha)) this.cumplida = r.cumplida = true; r.todo = this.todo; return r;
  }
  /** Cierra la misión. El tiempo solo cuenta si se juega con cronómetro. */
  resultado(cronometro = true) {
    this.fase = 'fin'; const tiempo = cronometro && this.cumplida ? Math.max(0, Math.round((this.def.tiempo - this.t) * 2)) : 0, punteria = this.cumplida ? Math.round(this.precision * 100) : 0, medalla = !this.cumplida ? null : this.todo ? 'oro' : this.extras * 2 >= this.secundarias.length ? 'plata' : 'bronce';
    return { medalla, blancos: this.puntos - this.bonos, bonos: this.bonos, tiempo, punteria, total: this.puntos + tiempo + punteria, t: this.t, tiros: this.tiros, precision: this.precision, extras: this.extras, de: this.secundarias.length };
  }
}
