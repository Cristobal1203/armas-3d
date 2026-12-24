import * as THREE from 'three';
import { TransformControls } from 'three/examples/jsm/controls/TransformControls.js';
import { tween, cancel, ease } from '../core/tween.js';
import { AZUL, LATON, VERDE, ROJO } from '../core/model.js';
import { W } from '../data/activa.js';
import { DIFICULTADES, evaluar, precision, puntuar } from './score.js';
import { sonido } from '../core/audio.js';
import { PLAN, UNE, LUGAR, pasoDe, enAparte, via, recorre, union } from './orden.js';

export const CENTRO = new THREE.Vector3(0, 11.5, -7);
const Q = new THREE.Quaternion(), V = new THREE.Vector3(), PLANAS = new Set(W.planas);
const EJES = { x: new THREE.Vector3(1, 0, 0), y: new THREE.Vector3(0, 1, 0), z: new THREE.Vector3(0, 0, 1) };

function materialSilueta() {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { c: { value: AZUL.clone() }, k: { value: 0 } },
    vertexShader: 'varying vec3 n; varying vec3 v; void main(){ vec4 p = modelViewMatrix*vec4(position,1.); n = normalize(normalMatrix*normal); v = normalize(-p.xyz); gl_Position = projectionMatrix*p; }',
    fragmentShader: 'uniform vec3 c; uniform float k; varying vec3 n; varying vec3 v; void main(){ float f = 1.-abs(dot(normalize(n),normalize(v))); gl_FragColor = vec4(c, k*(.05+pow(f,2.2))); }',
  });
}

export class Puzzle {
  constructor(app) {
    this.app = app; this.estado = 'espera'; this.info = new Map(); this.herramienta = 'mano'; this.previas = new Set(); this.dif = 'aprendiz'; this.d = DIFICULTADES.aprendiz; this.precisiones = new Map(); this.errores = 0; this.t = 0;
    this.ghosts = new THREE.Group(); this.ghosts.visible = false; app.stage.scene.add(this.ghosts); app.stage.noAO.add(this.ghosts);
    for (const p of app.piezas) {
      const m = materialSilueta(), g = new THREE.Group(); p.root.updateMatrixWorld(true); const inv = p.root.matrixWorld.clone().invert();
      for (const o of p.meshes) { if (o.material.transparent || o.isInstancedMesh) continue; const c = new THREE.Mesh(o.geometry, m); c.matrixAutoUpdate = false; c.matrix.copy(inv).multiply(o.matrixWorld); g.add(c); }
      g.position.copy(p.home).add(CENTRO); this.ghosts.add(g); this.info.set(p.id, { ghost: g, mat: m, estado: 'fuera', meta: g.position.clone() });
    }
    // Punto de encaje abstracto: anillo que se cierra al acercarse
    this.anillo = new THREE.Mesh(new THREE.RingGeometry(0.93, 1, 96), new THREE.MeshBasicMaterial({ color: AZUL, transparent: true, opacity: 0, depthTest: false, depthWrite: false })); this.anillo.renderOrder = 5;
    this.onda = this.anillo.clone(); this.onda.material = this.anillo.material.clone(); app.stage.scene.add(this.anillo, this.onda); app.stage.noAO.add(this.anillo).add(this.onda);
    this.tc = new TransformControls(app.stage.camera, app.canvas); this.tc.setSize(0.6); this.tc.setSpace('world'); this.giz = this.tc.getHelper(); app.stage.scene.add(this.giz); app.stage.noAO.add(this.giz);
    this.tc.addEventListener('dragging-changed', (e) => { app.rig.c.enabled = !e.value; this.gizmo = e.value; if (!e.value) this.#soltarGizmo(); });
    this.tc.addEventListener('objectChange', () => this.#sobreMesa(this.sel));
    app.physics.onHit = (a, b) => { if (this.estado === 'jugando') { sonido.golpe(); const m = this.arrastre?.part; if (m && (a === m || b === m)) (a === m ? b : a)?.flash(LATON, 0.7); } };
    this.#chispas();
  }
  #chispas() {
    const n = 420, g = new THREE.BufferGeometry(); this.cv = Array.from({ length: n }, () => new THREE.Vector3().randomDirection().multiplyScalar(6 + Math.random() * 16));
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    this.chispas = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xf2d6a0, size: 0.22, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); this.chispas.visible = false; this.chispas.frustumCulled = false; this.app.stage.scene.add(this.chispas);
    this.camino = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(26 * 3), 3)), new THREE.PointsMaterial({ color: 0xe0b872, size: 6, sizeAttenuation: false, transparent: true, depthTest: false })); this.camino.visible = false; this.camino.frustumCulled = false; this.camino.renderOrder = 6; this.app.stage.scene.add(this.camino);
  }

  get activas() { return [...this.app.piezas].filter((p) => !this.previas.has(p.id)); }
  get puestas() { return this.activas.filter((p) => this.info.get(p.id).estado === 'puesta').length; }
  /** Paso del manual que toca ahora; -1 si se juega en orden libre o ya no quedan. */
  get paso() { if (!this.orden) return -1; for (let i = 0; i < PLAN.pasos.length; i++) if (i === UNE ? !this.unido : this.activas.some((p) => pasoDe(p.id) === i && !this.colocada(p))) return i; return -1; }
  toca(p) { return !this.orden || pasoDe(p.id) === this.paso; }
  colocada(p) { return this.info.get(p.id)?.estado === 'puesta'; }

  /** Reparte las piezas por la mesa y arranca el desafío. */
  start(dif, cronometro) {
    const { app } = this; this.stopFx(); this.orden = app.cfg.orden !== false; this.unido = !this.orden; for (const p of app.piezas) { const i = this.info.get(p.id); i.meta.copy(p.home).add(CENTRO); if (this.orden && enAparte(p.id)) i.meta.add(LUGAR); i.ghost.position.copy(i.meta); i.ghost.quaternion.identity(); } this.dif = dif; this.d = DIFICULTADES[dif]; this.cronometro = cronometro; this.previas = new Set(dif === 'aprendiz' ? W.precolocadas : []);
    this.t = 0; this.errores = 0; this.precisiones = new Map(); this.ayudas = new Map(); this.guia = null; this.estado = 'reparto'; app.physics.clear(); app.select(null); this.ghosts.visible = true;
    app.group.updateMatrixWorld(true);
    for (const p of app.piezas) { p.root.getWorldPosition(V); p.root.getWorldQuaternion(Q); p.root.userData.w = [V.clone(), Q.clone()]; }
    app.group.position.set(0, 0, 0); app.group.rotation.set(0, 0, 0);
    let i = 0;
    for (const p of app.piezas) {
      const [p0, q0] = p.root.userData.w, inf = this.info.get(p.id); p.root.position.copy(p0); p.root.quaternion.copy(q0); cancel(`p:${p.id}`);
      const previa = this.previas.has(p.id); inf.estado = previa ? 'puesta' : 'reparto';
      const [x, z, yaw] = p.data.mesa ?? this.#hueco(p), q1 = new THREE.Quaternion(), p1 = previa ? inf.meta.clone() : new THREE.Vector3();
      if (!previa) {
        q1.setFromAxisAngle(EJES.y, yaw); if (!PLANAS.has(p.id)) q1.multiply(new THREE.Quaternion().setFromAxisAngle(EJES.x, -Math.PI / 2));
        p1.set(x, this.#altura(p, q1) + 0.35, z); inf.inicio = [p1.clone(), q1.clone()];
      }
      tween(0.95, (k, l) => { p.root.position.lerpVectors(p0, p1, k); p.root.position.y += Math.sin(l * Math.PI) * (previa ? 0 : 6); p.root.quaternion.slerpQuaternions(q0, q1, k); }, { key: `p:${p.id}`, delay: previa ? 0 : i++ * 0.05, onDone: () => { if (!previa) { inf.estado = 'mesa'; app.physics.add(p); } } });
    }
    tween(0.01, () => {}, { key: 'arranque', delay: i * 0.05 + 1.15, onDone: () => { this.estado = 'jugando'; this.#unir(); app.ui.refresh(); } });
    app.ui.refresh();
  }
  stopFx() { for (const k of ['unir', 'arranque', 'ola', 'chispas', 'resultado']) cancel(k); this.chispas.visible = false; this.app.rig.c.autoRotate = false; }
  /** Abandona el modo y deja las piezas libres para otro. */
  exit() {
    this.stopFx(); this.uniendo = false; this.#fin(); this.tc.detach(); this.app.physics.clear(); this.ghosts.visible = false; this.camino.visible = false; this.guia = null; this.anillo.material.opacity = 0; this.estado = 'espera';
    for (const [id, i] of this.info) { i.estado = 'fuera'; cancel(`p:${id}`); }
  }
  #fin() { this.arrastre = null; this.gizmo = false; this.app.rig.c.enabled = true; this.app.canvas.classList.remove('agarrando'); }

  /** Reparto automático por la mesa: filas de piezas, de mayor a menor fondo. */
  #hueco(p) {
    if (!this.huecos) { this.huecos = new Map(); const L = this.app.piezas.map((q) => { const b = q.loc ?? this.app.medida(q), z = PLANAS.has(q.id) ? [b.min.z, b.max.z] : [-b.max.y, -b.min.y]; return { q, w: b.max.x - b.min.x + 1.3, d: z[1] - z[0] + 1.1, cx: (b.min.x + b.max.x) / 2, cz: (z[0] + z[1]) / 2 }; }).sort((a, b) => b.d - a.d), filas = [];
      for (const o of L) { let f = filas.find((r) => r.w + o.w <= 73 && r.d >= o.d * 0.98); if (!f) filas.push((f = { w: 0, d: o.d, l: [] })); f.l.push([o, f.w]); f.w += o.w; } const alto = filas.reduce((a, f) => a + f.d, 0), k = Math.min(1, 34 / alto); let z = 24.2 - alto * k;
      for (const f of filas) { for (const [o, x] of f.l) this.huecos.set(o.q.id, [x + o.w / 2 - f.w / 2 - o.cx, z + (f.d * k) / 2 - o.cz, 0]); z += f.d * k; } }
    return this.huecos.get(p.id);
  }
  /** Media altura de la pieza con un giro dado. */
  #altura(p, q) { let h = 0; for (const [e, v] of Object.entries(EJES)) h += Math.abs(V.copy(v).applyQuaternion(q).y) * p.half[e]; return h; }
  /** Suelta la pieza dentro de los límites de la mesa. */
  #caer(p) { const r = p.root.position; r.x = THREE.MathUtils.clamp(r.x, -38, 38); this.app.physics.release(p); }
  #sobreMesa(p) { if (!p) return; const r = p.root.position; r.y = Math.max(r.y, this.#altura(p, p.root.quaternion) + 0.05); const X = Math.max(38, Math.abs(this.info.get(p.id)?.meta.x ?? 0) + 1); r.x = THREE.MathUtils.clamp(r.x, -X, X); /* las armas largas tienen piezas más allá de 38 */ r.z = THREE.MathUtils.clamp(r.z, -24, 24); }

  /** Ángulo (grados) hasta la orientación visual correcta, contando simetrías. */
  angulo(p) {
    const q = p.root.quaternion;
    if (p.data.sym === 'ejeX') { const a = V.copy(EJES.x).applyQuaternion(q).angleTo(EJES.x); return THREE.MathUtils.radToDeg(Math.min(a, Math.PI - a)); }
    return THREE.MathUtils.radToDeg(Math.min(...this.#validas(p).map((o) => q.angleTo(o))));
  }
  #validas(p) { const l = [new THREE.Quaternion()]; if (Array.isArray(p.data.sym)) for (const e of p.data.sym) l.push(new THREE.Quaternion().setFromAxisAngle(EJES[e], Math.PI)); return l; }
  #medir(p) {
    const inf = this.info.get(p.id), dist = p.root.position.distanceTo(inf.meta); let otra = Infinity;
    for (const [id, o] of this.info) if (id !== p.id && o.estado !== 'puesta') otra = Math.min(otra, o.meta.distanceTo(p.root.position));
    return { dist, ang: this.angulo(p), otra };
  }

  // ---- Manipulación ----
  canGrab(p) { return this.estado === 'jugando' && ['mesa', 'aire'].includes(this.info.get(p.id)?.estado); }
  grab(p, ndc, desdeLista) {
    const cam = this.app.stage.camera; if (this.herramienta !== 'mano') { this.herramienta = 'mano'; this.app.ui.refresh(); } cancel(`p:${p.id}`); cancel('guia'); cancel(`r:${p.id}`); this.tc.detach(); this.app.select(p); this.info.get(p.id).estado = 'mano'; this.app.physics.grab(p); sonido.tomar();
    const s = p.root.position.clone().project(cam); this.arrastre = { part: p, off: new THREE.Vector2(s.x - ndc.x, s.y - ndc.y), pos: p.root.position.clone(), prof: this.#prof(p.root.position) + 0, giro: (p.root.userData.girando && p.root.userData.giro ? p.root.userData.giro : p.root.quaternion).clone() }; p.root.userData.girando = false; if (desdeLista) this.arrastre.off.set(0, 0);
    this.app.canvas.classList.add('agarrando'); this.move(ndc);
  }
  // ---- Ayudas ----
  /** Señala una pieza pendiente y dibuja el camino hasta su silueta. */
  pista() {
    if (this.estado !== 'jugando') return; let p = this.app.sel; if (!p || this.colocada(p) || !this.toca(p)) p = this.activas.filter((q) => !this.colocada(q) && this.toca(q)).sort((a, b) => b.radius - a.radius)[0]; if (!p) return;
    this.app.select(p); this.guia = p; p.flash(LATON, 2.5); tween(5, () => {}, { key: 'guia', onDone: () => (this.guia = null) }); this.app.ui.aviso(`Lleva «${p.nombre}» siguiendo la línea.`);
  }
  #editable(p) { return p && this.estado === 'jugando' && ['mesa', 'aire'].includes(this.info.get(p.id).estado); }
  /** Pone la pieza en la orientación correcta; limita su precisión a la mitad. */
  enderezar(p) {
    if (!this.#editable(p)) return; this.ayudas.set(p.id, 0.5); this.#levantar(p); const q0 = p.root.quaternion.clone(), q1 = this.#validas(p)[0]; p.root.userData.giro = q1; p.root.userData.girando = true;
    tween(0.45, (k) => { p.root.quaternion.slerpQuaternions(q0, q1, k); this.#sobreMesa(p); }, { key: `r:${p.id}`, onDone: () => (p.root.userData.girando = false) });
  }
  /** Coloca la pieza automáticamente; no suma precisión. */
  colocar(p) {
    if (!this.#editable(p)) return; if (!this.toca(p)) return this.#espera(); this.ayudas.set(p.id, 0); cancel(`p:${p.id}`); cancel(`r:${p.id}`); this.tc.detach(); this.app.physics.remove(p); this.info.get(p.id).estado = 'reparto';
    const p0 = p.root.position.clone(), q0 = p.root.quaternion.clone(), ruta = this.#ruta(p), m = this.orden ? ruta[0] : this.info.get(p.id).meta;
    tween(0.7, (k, l) => { p.root.position.lerpVectors(p0, m, k); p.root.position.z += Math.sin(l * Math.PI) * 5; p.root.quaternion.slerpQuaternions(q0, Q.identity(), k); }, { key: `p:${p.id}`, onDone: () => this.#encajar(p, { dist: 0, ang: 0 }, this.orden && ruta) });
  }
  /** Camino de entrada de la pieza, en la escena, terminado en su sitio. */
  #ruta(p) { const { meta } = this.info.get(p.id); return [...via(p.id).map((q) => q.add(meta)), meta.clone()]; }
  #espera() { const s = PLAN.pasos[this.paso]; sonido.fallo(); this.app.ui.aviso(s?.une ? 'Espera a que se unan las dos partes.' : `Todavía no: ahora toca «${s?.t}».`); }
  /** Cuando todo lo anterior está puesto, el conjunto armado aparte se une al resto. */
  #unir() {
    if (!this.orden || this.unido || this.paso !== UNE || this.uniendo) return; const l = this.app.piezas.filter((p) => enAparte(p.id)), h = new Map(l.map((p) => [p, p.home.clone()])); this.uniendo = true; this.app.ui.refresh();
    tween(2, (k) => { for (const p of l) { union(h.get(p), k, p.root.position, p.root.quaternion); p.root.position.add(CENTRO); } }, { key: 'unir', delay: 0.6, onDone: () => {
      for (const p of l) { const i = this.info.get(p.id); i.meta.copy(p.home).add(CENTRO); i.ghost.position.copy(i.meta); p.root.position.copy(i.meta); p.root.quaternion.identity(); p.flash(VERDE, 1.6); } sonido.adelante(); this.unido = true; this.uniendo = false; if (this.puestas === this.activas.length) this.#completar(); this.app.ui.refresh();
    } });
  }
  #prof(v) { const c = this.app.stage.camera; return V.copy(v).sub(c.position).dot(c.getWorldDirection(new THREE.Vector3())); }
  move(ndc) {
    const a = this.arrastre; if (!a) return; const cam = this.app.stage.camera, meta = this.info.get(a.part.id).meta, x = ndc.x + a.off.x, y = ndc.y + a.off.y;
    // La profundidad se desliza hacia la zona cuando el cursor se acerca a ella en pantalla
    const m = meta.clone().project(cam), d = Math.hypot((x - m.x) * cam.aspect, y - m.y), w = 1 - THREE.MathUtils.smoothstep(d, 0.05, 0.85);
    const prof = THREE.MathUtils.lerp(a.prof, this.#prof(meta), w), dir = new THREE.Vector3(x, y, 0.5).unproject(cam).sub(cam.position).normalize(), f = dir.dot(cam.getWorldDirection(new THREE.Vector3()));
    a.pos.copy(cam.position).addScaledVector(dir, prof / f);
  }
  drop() {
    const a = this.arrastre; if (!a) return; const p = a.part; p.root.position.copy(a.pos); p.root.quaternion.copy(a.giro); this.#sobreMesa(p); this.#fin(); this.#resolver(p, true);
  }
  #resolver(p, caer) {
    const m = this.#medir(p), r = evaluar(m, this.dif), inf = this.info.get(p.id);
    if (r === 'encaja' && !this.toca(p)) { this.#espera(); p.flash(LATON, 1.2); if (caer) { inf.estado = 'mesa'; this.#caer(p); } return this.app.ui.refresh(); }
    if (r === 'encaja') return this.#encajar(p, m);
    if (r === 'girar') { this.errores++; sonido.fallo(); p.flash(ROJO, 1.4); this.app.ui.aviso(`Está en su zona, pero le faltan ${Math.round(m.ang)}° de giro.`); }
    if (r === 'zona-ajena') { this.errores++; sonido.fallo(); p.flash(ROJO, 1.4); this.app.ui.aviso('Esa zona es de otra pieza.'); }
    if (caer && r !== 'girar') { inf.estado = 'mesa'; this.#caer(p); } else inf.estado = 'aire'; // con giro pendiente queda suspendida
    this.app.ui.refresh();
  }
  #encajar(p, m, entera) {
    const inf = this.info.get(p.id), p0 = p.root.position.clone(), q0 = p.root.quaternion.clone(); inf.estado = 'puesta'; this.app.physics.remove(p); this.tc.detach();
    this.precisiones.set(p.id, precision(m, this.dif) * (this.ayudas.get(p.id) ?? 1)); if (this.guia === p) this.guia = null; cancel(`r:${p.id}`); if (this.app.sel === p) this.app.select(null);
    // Entra por su lado real: la ruta completa si se coloca sola, o solo el último tramo si la trae la mano
    let ruta = entera; if (this.orden && !ruta) { const r = this.#ruta(p), u = r.at(-2).sub(inf.meta); ruta = [p0, inf.meta.clone().addScaledVector(u.normalize(), 2.6), inf.meta.clone()]; }
    if (ruta) tween(entera ? 0.9 : 0.6, (k) => { recorre(ruta, k, p.root.position); p.root.quaternion.copy(q0).slerp(Q.identity(), Math.min(1, k * 1.8)); }, { key: `p:${p.id}`, onDone: () => { p.root.position.copy(inf.meta); p.root.quaternion.identity(); p.flash(VERDE, 2.2); sonido.encaje(); this.#unir(); } });
    else tween(0.42, (k) => { p.root.position.lerpVectors(p0, inf.meta, k); p.root.quaternion.copy(q0).slerp(Q.identity(), Math.min(k, 1)); }, { key: `p:${p.id}`, easing: ease.back, onDone: () => { p.root.position.copy(inf.meta); p.root.quaternion.identity(); p.flash(VERDE, 2.2); sonido.encaje(); } });
    this.onda.position.copy(inf.meta); this.onda.material.color.copy(VERDE);
    tween(0.7, (k) => { this.onda.scale.setScalar(p.radius * 0.4 + k * 7); this.onda.material.opacity = (1 - k) * 0.9; }, { key: 'onda', delay: 0.25, easing: ease.out });
    if (this.puestas === this.activas.length && this.unido) this.#completar(); this.app.ui.refresh();
  }
  resultado() { return puntuar({ precisiones: [...this.precisiones.values()], total: this.activas.length, errores: this.errores, segundos: this.t, dif: this.dif, cronometro: this.cronometro }); }
  #completar() {
    this.estado = 'completo'; const { app } = this, r = this.resultado(); app.rig.fly(CENTRO.clone(), [0.7, 0.3, 1], 44, 1.8);
    tween(2.2, (_, l) => { const x = -12 + l * 26; for (const p of app.piezas) { const d = Math.abs(p.home.x - x); if (d < 1.6) p.flash(LATON, 2.4 * (1 - d / 1.6)); } }, { key: 'ola', delay: 0.7, onDone: () => { app.rig.c.autoRotate = true; app.rig.c.autoRotateSpeed = 1.6; } });
    tween(2.4, (_, l) => {
      this.chispas.visible = l < 1; const a = this.chispas.geometry.attributes.position, s = 1 - (1 - l) ** 3; this.cv.forEach((v, i) => a.setXYZ(i, CENTRO.x + v.x * s, CENTRO.y + v.y * s - 7 * l * l, CENTRO.z + v.z * s)); a.needsUpdate = true; this.chispas.material.opacity = (1 - l) * 0.9;
    }, { key: 'chispas', delay: 0.75 });
    tween(0.01, () => {}, { key: 'resultado', delay: 2.3, onDone: () => app.ui.resultados(r, this) }); setTimeout(() => this.estado === 'completo' && sonido.final(), 750);
  }

  /** Devuelve la pieza a su posición inicial en la mesa. */
  devolver(p) {
    const inf = this.info.get(p.id); if (this.estado !== 'jugando' || !['mesa', 'aire'].includes(inf.estado)) return; this.tc.detach(); this.app.physics.remove(p); inf.estado = 'reparto';
    const p0 = p.root.position.clone(), q0 = p.root.quaternion.clone(), [p1, q1] = inf.inicio;
    tween(0.7, (k, l) => { p.root.position.lerpVectors(p0, p1, k); p.root.position.y += Math.sin(l * Math.PI) * 3; p.root.quaternion.slerpQuaternions(q0, q1, k); }, { key: `p:${p.id}`, onDone: () => { inf.estado = 'mesa'; this.app.physics.add(p); this.setTool(this.herramienta); } });
  }
  /** Gira 15° (o el paso indicado) la pieza seleccionada. */
  girar(eje, grados) {
    const p = this.app.sel; if (!p || this.estado !== 'jugando') return; const inf = this.info.get(p.id); if (!['mesa', 'aire', 'mano'].includes(inf.estado)) return;
    const paso = new THREE.Quaternion().setFromAxisAngle(EJES[eje], THREE.MathUtils.degToRad(grados));
    if (this.arrastre) { this.arrastre.giro.premultiply(paso); return; }
    this.#levantar(p); const r = p.root.userData, q1 = (r.giro && r.girando ? r.giro : p.root.quaternion.clone()).clone().premultiply(paso).normalize(), q0 = p.root.quaternion.clone(); r.giro = q1; r.girando = true;
    tween(0.18, (k) => { p.root.quaternion.slerpQuaternions(q0, q1, k); this.#sobreMesa(p); }, { key: `r:${p.id}`, easing: ease.out, onDone: () => (r.girando = false) });
  }
  #levantar(p) {
    const inf = this.info.get(p.id); if (inf.estado !== 'mesa') return; inf.estado = 'aire'; this.app.physics.grab(p); const y0 = p.root.position.y, y1 = Math.max(y0, p.radius * 0.8 + 1.5);
    tween(0.35, (k) => { p.root.position.y = y0 + (y1 - y0) * k; }, { key: `p:${p.id}`, easing: ease.out }); this.app.ui.refresh();
  }
  soltar(p) { const inf = this.info.get(p.id); if (inf.estado !== 'aire') return; cancel(`p:${p.id}`); cancel(`r:${p.id}`); this.tc.detach(); inf.estado = 'mesa'; this.#caer(p); if (this.herramienta !== 'mano') this.setTool('mano'); this.app.ui.refresh(); }
  suspendida(p) { return this.info.get(p.id).estado === 'aire'; }
  setTool(h) {
    this.herramienta = h; const p = this.app.sel; this.tc.detach(); this.app.canvas.dataset.tool = h;
    if (h !== 'mano' && p && this.estado === 'jugando' && ['mesa', 'aire'].includes(this.info.get(p.id).estado)) { this.#levantar(p); this.tc.setMode(h === 'girar' ? 'rotate' : 'translate'); this.tc.attach(p.root); }
    this.app.ui.refresh();
  }
  #soltarGizmo() { const p = this.app.sel; if (!p || this.info.get(p.id).estado !== 'aire') return; const m = this.#medir(p); if (evaluar(m, this.dif) === 'encaja') this.#encajar(p, m); }
  onSelect(prev) { if (prev && this.info.get(prev.id).estado === 'aire') { const h = this.herramienta; this.herramienta = 'mano'; this.soltar(prev); this.herramienta = h; } this.setTool(this.herramienta); }

  update(dt) {
    if (this.estado === 'espera') return; const k = 1 - Math.exp(-dt * 16);
    if (this.estado === 'jugando') this.t += dt;
    const a = this.arrastre, foco = a?.part ?? (this.app.sel && this.info.get(this.app.sel.id).estado === 'aire' ? this.app.sel : null); let m;
    if (a) {
      const r = a.part.root; r.position.lerp(a.pos, k); m = this.#medir(a.part);
      if (this.d.autogiro) { const w = 1 - THREE.MathUtils.smoothstep(m.dist, this.d.radio, 16); if (w > 0) { const inicial = this.info.get(a.part.id); a.giro.slerp(this.#validas(a.part)[0], w * k * 0.8); inicial.auto = true; } }
      r.quaternion.slerp(a.giro, k); this.#sobreMesa(a.part);
    } else if (foco) m = this.#medir(foco);
    // Aprendiz: imán, encaja sin necesidad de soltar
    if (a && this.d.autogiro && this.toca(a.part) && m.dist < this.d.radio * 0.55) { this.#fin(); return this.#encajar(a.part, m); }
    this.app.physics.step(dt);
    const cam = this.guia && this.estado === 'jugando'; this.camino.visible = !!cam;
    if (cam) { const A = this.guia.root.position, B = this.info.get(this.guia.id).meta, at = this.camino.geometry.attributes.position, f = (performance.now() / 1400) % 1; for (let i = 0; i < 26; i++) { const t = (i + f) / 26; at.setXYZ(i, A.x + (B.x - A.x) * t, A.y + (B.y - A.y) * t + Math.sin(t * Math.PI) * 4, A.z + (B.z - A.z) * t); } at.needsUpdate = true; }
    const listo = m && this.toca(foco) && evaluar(m, this.dif) === 'encaja', turno = this.paso; this.lectura = m && { ...m, listo };
    for (const [id, i] of this.info) {
      const mia = foco?.id === id, on = i.estado !== 'puesta', to = !on ? 0 : mia && this.d.siluetas === 2 ? 1.15 : this.d.siluetas === 2 ? (foco ? 0.1 : 0.2) : 0.13, vale = !this.orden || pasoDe(id) === turno ? (this.orden && !foco && on ? 2.2 : 1) : 0.22;
      i.mat.uniforms.k.value += (to * vale - i.mat.uniforms.k.value) * k * 0.6; i.ghost.visible = i.mat.uniforms.k.value > 0.004; i.mat.uniforms.c.value.lerp(mia && listo ? VERDE : AZUL, k);
    }
    const an = this.anillo, ver = foco && this.d.siluetas === 2 ? 0.85 : 0; an.material.opacity += (ver - an.material.opacity) * k * 0.6;
    if (foco) { an.position.copy(this.info.get(foco.id).meta); an.scale.setScalar(foco.radius * 0.35 + 0.5 + Math.min(m.dist, 9) * 0.28); an.material.color.copy(listo ? VERDE : AZUL); foco.glow(listo ? VERDE : AZUL, listo ? 0.9 : 0.55); }
    an.quaternion.copy(this.app.stage.camera.quaternion); this.onda.quaternion.copy(an.quaternion);
  }
}
