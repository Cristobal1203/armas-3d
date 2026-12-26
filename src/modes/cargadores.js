import { guardar } from '../core/guardado.js';
import * as THREE from 'three';
import { W as ARMA } from '../data/activa.js';
import { Part, PIVOTE, LATON, VERDE } from '../core/model.js';
import { montaje } from '../core/cargador.js';
import { tween, cancel, isActive, ease } from '../core/tween.js';
import { sonido } from '../core/audio.js';
import { MESA } from '../core/stage.js';

const { CARGADORES, fondo, piezasDe } = ARMA, GIRO = 0.7, PASO = ARMA.paso, SUELO = 2.4, W = new THREE.Vector3(), RAYO = new THREE.Ray(), CAJA = new THREE.Box3();
const HUECOS = [-10, -5.5, 5.5, 9.5, 13.5], reloj = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
/** Colección de cargadores: verlos juntos, abrir uno, desarmarlo y volver a armarlo con la mano. */
export class Cargadores {
  constructor(app, modelo) {
    this.app = app; this.raiz = new THREE.Group(); this.raiz.visible = false; app.stage.scene.add(this.raiz); this.activo = null; this.sep = 0; this.gira = false; this.reto = null;
    const anchos = CARGADORES.map((s) => (s.tambor ? (s.tambor.centros.length > 1 ? 17 : 11) : s.radio ? PASO + 6 : PASO)), total = anchos.reduce((a, b) => a + b), eje = anchos.map((w, i) => anchos.slice(0, i).reduce((a, b) => a + b, 0) + w / 2 - total / 2);
    this.total = total; this.lista = CARGADORES.map((spec, i) => {
      const m = montaje(spec, modelo), g = new THREE.Group(), c = { spec, m, grupo: g, x: eje[i], y: SUELO + fondo(spec), alza: spec.tambor ? 5.5 : 0, n: spec.claro ? spec.cap : 0 }; m.poner(c.n);
      c.partes = piezasDe(spec).map((d) => {
        const p = new Part({ ...d, acabado: d.acabado ?? (d.id === 'elevador' ? (spec.elevador === 'naranja' ? 'Polímero naranja' : 'Polímero negro') : spec.acabado) }, m.piezas[d.id], app.stage.renderer.capabilities.getMaxAnisotropy());
        p.clave = `${spec.id}:${d.id}`; p.mag = c; p.home.add(PIVOTE); p.root.position.copy(p.home); p.dentro = true; g.add(p.root); for (const o of p.meshes) if (o.material.transparent) app.stage.noAO.add(o); return p;
      });
      g.rotation.y = GIRO; g.position.set(c.x, c.y, 0); this.raiz.add(g); return c;
    });
  }
  /** Los de tambor suben al abrirse para que la pieza de abajo no toque la mesa. */
  #alto(c, sep = this.sep) { return c.y + (c === this.activo ? c.alza * Math.min(1, sep) : 0); }
  get abierto() { return !!this.activo && this.sep > 0.05; }
  /** Piezas que se pueden señalar ahora. */
  get visibles() { return (this.puesta ? this.lista.filter((c) => c.grupo.visible) : this.activo ? [this.activo] : this.lista).flatMap((c) => c.partes.filter((p) => p.id !== 'cartuchos' || c.m.n)); }
  /** Los deja tumbados sobre la mesa, del lado de la cámara, para cogerlos con la mano. */
  bandeja(ver) {
    this.puesta = ver; this.raiz.visible = ver; if (!ver) { for (const c of this.lista) { c.grupo.rotation.x = 0; cancel(`mag:${c.spec.id}`); } return; } const s = this.app.stage.camera.position.z >= 0 ? 1 : -1, k = Math.min(ARMA.curva ? ARMA.E : 0.72, (MESA.ancho - 8) / (this.total * 1.05)); /* que quepan todos en la mesa */
    for (const c of this.lista) { const g = c.grupo; cancel(`mag:${c.spec.id}`); g.visible = true; c.m.poner(this.app.restos.get(c.spec.id) || c.spec.cap); for (const p of c.partes) if (['elevador', 'muelle', 'cartuchos'].includes(p.id)) { p.recentrar(); p.root.position.copy(p.home); } g.rotation.set((-s * Math.PI) / 2, 0, 0); const y = 0.25 + (c.spec.tambor ? 5.2 + Math.max(...c.spec.tambor.centros.map(Math.abs)) : 1.4) * k, z = s * (11.5 + (c.spec.tambor ? 1 : 0)), x = c.x * k * (ARMA.curva ? 1.05 : 1) - (ARMA.curva ? 0 : 3); g.scale.setScalar(k); g.position.set(x, y, z); g.updateMatrixWorld(true); const b = CAJA.setFromObject(g), sobra = Math.max(0, (s > 0 ? b.max.z : -b.min.z) - (MESA.fondo / 2 - 1)), zf = z - s * sobra; /* ni sobresale por delante ni se hunde */ g.position.set(x, y + Math.max(0, 0.2 - b.min.y), zf + s * 9); tween(0.5, (t) => (g.position.z = zf + s * 9 * (1 - t)), { key: `mag:${c.spec.id}` }); }
  }
  /** Las colecciones largas no caben en la mesa: solo en este modo, se alarga. */
  #mesa(v) { this.app.stage.mesa.scale.x = v ? Math.max(1, (this.total + 8) / MESA.ancho) : 1; }
  entrar() { this.#mesa(true); this.puesta = false; for (const c of this.lista) c.grupo.rotation.x = 0; this.raiz.visible = true; this.ver(null, true); }
  salir() { this.#mesa(false); this.puesta = false; for (const c of this.lista) c.grupo.rotation.x = 0; this.reto = null; this.raiz.visible = false; for (const c of this.lista) { cancel(`mag:${c.spec.id}`); cancel(`alto:${c.spec.id}`); for (const p of c.partes) { cancel(`p:${p.clave}`); p.root.position.copy(p.home); p.dentro = true; } } this.sep = 0; this.activo = null; }
  /** Muestra un cargador a solas, o todos si no se indica ninguno. */
  ver(id, entrada) {
    const { app } = this, c = this.lista.find((q) => q.spec.id === id) ?? null; app.select(null); if (this.reto) { this.reto = null; this.separar(0, 0.5); } if (this.activo && this.activo !== c) this.separar(0, 0.5); this.activo = c; this.sep = c ? this.sep : 0;
    for (const q of this.lista) {
      const g = q.grupo, on = !c || q === c, x0 = g.position.x, s0 = g.visible ? g.scale.x : 0.001, r0 = g.rotation.y, x1 = c ? (q === c ? 0 : q.x * 1.6) : q.x, s1 = on ? 1 : 0.001; if (on) g.visible = true;
      tween(entrada ? 0 : 0.8, (k) => { g.position.set(x0 + (x1 - x0) * k, this.#alto(q), 0); g.scale.setScalar(s0 + (s1 - s0) * k); g.rotation.y = r0 + (GIRO - r0) * k; }, { key: `mag:${q.spec.id}`, onDone: () => { g.visible = on; } });
    }
    this.encuadrar(); app.ui.refresh();
  }
  encuadrar() {
    if (this.reto) { const { app, activo: c } = this, alto = 11.4 + c.spec.largo; if (c.spec.tambor) { app.rig.ancho = 1.5; app.rig.setHome([c.spec.cap > 50 ? 3 : 1, SUELO + 15, 0], c.spec.cap > 50 ? 100 : 70, [-0.02, 0.1, 1]); return app.rig.reset(); } app.rig.ancho = 1.35; app.rig.setHome([1.75, SUELO + alto / 2, 0], Math.max(56, 30 + alto * 2), [-0.02, 0.14, 1]); return app.rig.reset(); }
    const { app, activo: c, sep } = this, alta = c ? 0 : Math.max(...this.lista.map((x) => fondo(x.spec))), larga = alta > 30 ? alta / 21 : 1, /* un cargador muy largo aleja la vista del grupo */ alto = c ? 0.2 + fondo(c.spec) : larga > 1 ? alta : 20, extra = c ? Math.min(1, sep) * 8 : 0;
    app.rig.ancho = c ? (c.spec.tambor ? (c.spec.cap > 50 ? 1.05 : 0.8) + extra * 0.06 : 0.62 + extra * 0.09) : 1.9 * Math.max(1, this.total / 57);
    if (c?.spec.tambor) { const s = Math.min(1, sep), d = c.spec.cap > 50; app.rig.setHome([s * (d ? 5 : 3), SUELO + alto / 2 + s * 3, 0], (d ? 58 : 52) + s * 18, [-0.1, 0.16, 1]); return app.rig.reset(); }
    app.rig.setHome([c ? Math.min(1, sep) * 3.4 : 2.2, SUELO + alto / 2 + (c ? 0.2 : 0), c ? -Math.min(1, sep) * 2.8 : 0], c ? 13 + (alto + extra) * 2 : 62 * Math.max(1, (this.total / 57) ** 0.35, larga), c ? [-0.1, 0.2, 1] : [0, 0.12, 1]); app.rig.reset();
  }
  /** Dónde debe estar una pieza: en su sitio, separada, repartida por el reto o asomada si está elegida. */
  meta(p, v = new THREE.Vector3()) {
    if (this.reto && !p.dentro && p.hueco) return v.copy(p.hueco);
    const asoma = !this.abierto && p === this.app.sel ? (p.id === 'base' ? 0.4 : 1) : 0; W.set(...p.explode); if (p.id === 'elevador') W.y -= p.mag.m.baja; return v.copy(p.home).addScaledVector(W, asoma || (p.dentro ? 0 : this.sep)); }
  /** Igual que en el arma: con el cargador armado, la pieza elegida sale para verla. */
  asomar(antes, p) { if (!this.activo || this.abierto) return; for (const q of [antes, p]) if (q?.mag === this.activo) this.mover(q, 0.5); }
  mover(p, dur = 0.55, delay = 0) { const a = p.root.position.clone(), b = this.meta(p); tween(dur, (t) => p.root.position.lerpVectors(a, b, t), { key: `p:${p.clave}`, easing: dur > 0.3 ? ease.inOut : ease.out, delay }); }
  separar(k, dur = 1) { const c = this.activo; if (!c) return; const antes = this.sep; this.sep = k; if (c.alza) { const a = c.grupo.position.y, b = this.#alto(c); if (dur) tween(dur, (t) => (c.grupo.position.y = a + (b - a) * t), { key: `alto:${c.spec.id}` }); else c.grupo.position.y = b; } c.partes.forEach((p, i) => { if (!antes || !k) p.dentro = !k; this.mover(p, dur, dur ? i * 0.05 : 0); }); }
  /** Reto: reparte las piezas al azar y mide lo que tardas en armarlo a mano. */
  empezarReto() {
    const c = this.activo, { app } = this; if (!c) return; app.select(null); this.gira = false; this.cartuchos(c.spec.cap); cancel(`mag:${c.spec.id}`); cancel(`giro:${c.spec.id}`); cancel(`alto:${c.spec.id}`); c.grupo.position.set(0, c.y + c.alza, 0); c.grupo.scale.setScalar(1); c.grupo.rotation.y = GIRO;
    const tb = c.spec.tambor, x = tb ? (c.spec.cap > 50 ? [-20, -13, 13, 21] : [-14, -8.5, 8.5, 15]) : [...HUECOS]; for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; }
    const y = c.partes.find((p) => p.id === 'cuerpo').home.y, eje = new THREE.Vector3(0, 1, 0); for (const p of c.partes) p.hueco = p.id === 'cuerpo' ? null : tb && p.id === 'base' ? p.home.clone().add(new THREE.Vector3(...p.explode)) : new THREE.Vector3(x.pop(), y, 0).applyAxisAngle(eje, -GIRO);
    this.reto = { t0: performance.now(), t: 0 }; this.sep = 1; for (const p of c.partes) { p.dentro = p.id === 'cuerpo'; this.mover(p, 0.9); } this.encuadrar(); app.ui.refresh(); app.ui.aviso('Arrastra cada pieza hasta el cuerpo del cargador.');
  }
  update(dt) {
    if (this.reto) { this.reto.t = (performance.now() - this.reto.t0) / 1000; const e = document.getElementById('t-reto'); if (e) e.textContent = reloj(this.reto.t); }
    if (this.gira && !this.app.sel && !this.app.libre) for (const c of this.lista) if (c.grupo.visible && !isActive(`mag:${c.spec.id}`)) c.grupo.rotation.y += dt * 0.4;
  }
  desarmar() { this.app.select(null); this.separar(1); this.encuadrar(); this.app.ui.refresh(); }
  armar() { this.app.select(null); this.reto = null; this.separar(0); if (this.activo) for (const p of this.activo.partes) p.dentro = true; this.encuadrar(); this.app.ui.refresh(); }
  /** Al soltar una pieza cerca de su sitio, encaja; si no, vuelve a flotar. */
  soltar(p) {
    if (!this.activo) return p.root.position.copy(p.home); // el cargador se cerró con la pieza en la mano
    const cam = this.app.stage.camera.position; RAYO.origin.copy(cam); RAYO.direction.copy(p.world()).sub(cam).normalize(); this.activo.grupo.updateMatrixWorld(); // basta con que coincida en pantalla, desde cualquier ángulo
    const cerca = p.id !== 'cuerpo' && RAYO.distanceToPoint(W.copy(p.home).applyMatrix4(this.activo.grupo.matrixWorld)) < 1.9, antes = p.dentro; p.dentro = cerca || (p.id === 'cuerpo' && antes); this.mover(p, 0.3);
    if (cerca && !antes) { p.id === 'cartuchos' ? sonido.cargar(Math.min(8, this.activo.m.n || 1)) : sonido.traba(0.7); p.flash(VERDE, 1.6); const faltan = this.activo.partes.filter((q) => !q.dentro && q.id !== 'cuerpo' && (q.id !== 'cartuchos' || this.activo.m.n)).length; this.app.ui.aviso(faltan ? `${p.nombre}: en su sitio. Quedan ${faltan}.` : this.#fin()); if (!faltan) { this.app.select(null); this.reto = null; this.separar(0, 0.4); for (const q of this.activo.partes) { q.dentro = true; q.flash(LATON, 1.4); } this.encuadrar(); } this.app.ui.refresh(); }
  }
  #fin() {
    if (!this.reto) return '¡Cargador armado!'; const t = this.reto.t, k = `sim19x.reto.${this.activo.spec.id}`, m = +localStorage.getItem(k) || Infinity; if (t < m) guardar(k, t.toFixed(1));
    return `¡Armado en ${reloj(t)}! ${t < m ? 'Es tu mejor tiempo.' : `Tu mejor tiempo es ${reloj(m)}.`}`;
  }
  /** Cambia los cartuchos del cargador abierto. */
  cartuchos(n) { const c = this.activo; if (!c) return; c.m.poner(n); for (const p of c.partes) if (['elevador', 'muelle', 'cartuchos'].includes(p.id) && (p.id !== 'cartuchos' || n)) { p.recentrar(); cancel(`p:${p.clave}`); this.meta(p, p.root.position); } if (!n && this.app.sel?.id === 'cartuchos') this.app.select(null); }
  /** Orienta el cargador con los ejes de las vistas. */
  alinear() { this.gira = false; for (const c of this.lista) { const g = c.grupo, r = g.rotation.y; tween(0.9, (k) => (g.rotation.y = r * (1 - k)), { key: `giro:${c.spec.id}` }); } }
}
