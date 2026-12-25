// Efectos que se ven lejos del arma: rastros, impactos, humo y explosiones del juego. Todo son imágenes y trazos reutilizados; no hay luces reales, para no cambiar el color de las armas.
import * as THREE from 'three';
import { efectoDe } from '../data/efectos.js';
const HUMO = 110, LUCES = 26, CHISPAS = 220, TRAZOS = 14, V = new THREE.Vector3(), W3 = new THREE.Vector3(), X = new THREE.Vector3(1, 0, 0), r = Math.random;
const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export class Efectos {
  constructor(app, nube) {
    this.app = app; this.esc = 1; /* agranda los efectos que ocurren lejos */ const { scene } = app.stage, c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), d = g.createRadialGradient(64, 64, 0, 64, 64, 64); for (let i = 0; i <= 16; i++) d.addColorStop(i / 16, `rgba(255,255,255,${(Math.exp(-((i / 16) ** 1.4) * 5) * (1 - (i / 16) ** 3)).toFixed(3)})`); g.fillStyle = d; g.fillRect(0, 0, 128, 128); const halo = new THREE.CanvasTexture(c);
    const hoja = (n, o) => Array.from({ length: n }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthWrite: false, fog: false, ...o })); s.visible = false; s.userData = { t: 1, v: new THREE.Vector3() }; scene.add(s); app.stage.noAO.add(s); return s; });
    this.humos = hoja(HUMO, { map: nube }); this.luces = hoja(LUCES, { map: halo, blending: THREE.AdditiveBlending }); this.iH = this.iL = this.iC = 0; this.cola = [];
    const q = new THREE.BufferGeometry(); for (const k of ['position', 'color']) q.setAttribute(k, new THREE.BufferAttribute(new Float32Array(CHISPAS * 6), 3).setUsage(THREE.DynamicDrawUsage)); this.lineas = new THREE.LineSegments(q, new THREE.LineBasicMaterial({ vertexColors: true, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false })); this.lineas.frustumCulled = this.lineas.visible = false; scene.add(this.lineas); app.stage.noAO.add(this.lineas);
    this.granos = Array.from({ length: CHISPAS }, () => ({ p: new THREE.Vector3(), v: new THREE.Vector3(), c: new THREE.Color(), vida: 0, dura: 1 }));
    const tubo = new THREE.CylinderGeometry(0.42, 0.06, 1, 8, 1, true).rotateZ(-Math.PI / 2).translate(-0.5, 0, 0); this.trazos = Array.from({ length: TRAZOS }, () => { const m = new THREE.Mesh(tubo, new THREE.MeshBasicMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); m.visible = false; m.frustumCulled = false; scene.add(m); app.stage.noAO.add(m); return { m, t: 1 }; }); this.iT = 0;
  }
  get vivo() { return this.cola.length > 0 || this.lineas.visible || this.trazos.some((q) => q.t < 1) || this.luces.some((s) => s.visible) || this.humos.some((s) => s.visible); }
  /** Hace algo dentro de `t` segundos del juego. */
  luego(t, f) { this.cola.push({ t, f }); }
  humo(p, v, { color = 0xb9b2a4, tam = 1, crece = 3, dura = 0.8, op = 0.4, sube = 4 } = {}) { const s = this.humos[this.iH++ % HUMO], u = s.userData; s.position.copy(p); u.v.set(...v).multiplyScalar(this.esc); tam *= this.esc; Object.assign(u, { t: 0, tam, crece, dura, op, sube, gira: r() - 0.5 }); s.material.color.set(color); s.material.rotation = r() * 6; }
  brillo(p, { color = 0xffc070, tam = 6, dura = 0.12, op = 1, v = [0, 0, 0], titila = 0 } = {}) { if (!this.app.cfg.destello && !titila) return; const s = this.luces[this.iL++ % LUCES], u = s.userData; s.position.copy(p); u.v.set(...v); tam *= this.esc; Object.assign(u, { t: 0, tam, dura, op: op * (quieto() ? 0.35 : 1), titila }); s.material.color.set(color); }
  /** Chispas que saltan hacia el tirador. `dir`: hacia dónde se abren. */
  chispas(p, n, { color = 0xffb050, fuerza = 60, dir = [-1, 0.35, 0], abre = 1, dura = 0.35 } = {}) { for (let i = 0; i < n; i++) { const c = this.granos[this.iC++ % CHISPAS]; c.p.copy(p); c.v.set(dir[0] + (r() - 0.5) * abre, dir[1] + (r() - 0.5) * abre * 1.6, dir[2] + (r() - 0.5) * abre * 2).multiplyScalar(this.esc * fuerza * (0.3 + r() * 0.9)); c.c.set(color); c.vida = c.dura = dura * (0.35 + r()); } }
  /** Trazo luminoso de `a` a `b`. `arco`: lo que sube a mitad de camino. */
  trazar(a, b, dura, { color = 0xffffff, op = 1, grosor = 1, largo = 34, arco = 0, estela = 0, fin } = {}) { const q = this.trazos[this.iT++ % TRAZOS]; Object.assign(q, { a: a.clone(), b: b.clone(), t: 0, dura, arco, largo, estela, fin, te: 0, op, grosor, color }); q.m.material.color.set(color); return q; }
  #punto(q, t, sale) { return sale.lerpVectors(q.a, q.b, t).setY(q.a.y + (q.b.y - q.a.y) * t + q.arco * 4 * t * (1 - t)); }
  /** Lo que sale por la boca con la bala. */
  salida(boca, cal, b, silenciado) { const e = efectoDe(cal, b); if (!e.funda) return e; const q = this.app.group.quaternion; for (let i = 0; i < 3; i++) this.chispas(boca, 2, { color: 0xb98524, fuerza: 40, dir: V.set(1, (r() - 0.5) * 0.8, (r() - 0.5) * 0.8).applyQuaternion(q).toArray(), abre: 0.3, dura: 0.5 }); if (!silenciado) this.humo(boca, [6, 2, 0], { color: 0xb98524, tam: 0.8, op: 0.2 }); return e; }
  /** La bala da en `p`: `acero` si es metal, `papel` si es la hoja; si no, la pared. */
  impacto(p, cal, b, que) {
    const e = efectoDe(cal, b), f = e.fuerza, acero = que === 'acero'; p.x -= 0.7;
    const n = acero ? Math.round(e.chispas * 1.3 * f) : que === 'pared' ? Math.round(e.chispas * 0.5) : e.fuego ? 10 : 0; if (n) this.chispas(p, n, { fuerza: 34 + 26 * f, color: e.fuego ? 0xfff0c8 : 0xffb050 });
    if (acero) this.brillo(p, { color: 0xffd9a0, tam: 3.2 * f, dura: 0.06 }); if (e.fuego) { this.brillo(p, { color: 0xfff4dc, tam: 9 * e.fuego, dura: 0.1 + 0.05 * e.fuego }); this.brillo(p, { color: 0xff8a30, tam: 13 * e.fuego, dura: 0.2, op: 0.6 }); for (let i = 0; i < 3 * e.fuego; i++) this.humo(p, [-8 - r() * 8, 5 + r() * 6, (r() - 0.5) * 12], { color: 0xc9c7c2, tam: 1.6 * e.fuego, dura: 1.3, op: 0.4 }); }
    const k = que === 'papel' ? 2 : 4; for (let i = 0; i < k * e.polvo; i++) this.humo(p, [-10 - r() * 14 * f, (r() - 0.2) * 9, (r() - 0.5) * 14], { color: que === 'pared' ? 0x8f9296 : e.color, tam: (que === 'papel' ? 0.5 : 0.9) * f, dura: 0.55 + r() * 0.4, op: que === 'papel' ? 0.3 : 0.42, sube: 1 });
    if (que === 'papel' && !e.limpio) this.chispas(p, 5, { color: 0x8a8478, fuerza: 16, dura: 0.5 }); // tiras de papel
  }
  /** Un plato que se hace añicos. */
  trozos(p, color) { this.chispas(p, 26, { color, fuerza: 46, dir: [0.3, 0.5, 0], abre: 2, dura: 0.7 }); for (let i = 0; i < 5; i++) this.humo(p, [r() * 6, r() * 8, (r() - 0.5) * 18], { color, tam: 1.4, dura: 0.7, op: 0.4 }); }
  /** Granada del juego al dar. */
  estallido(p, tipo) {
    if (tipo === 'practica') { this.brillo(p, { color: 0xffc060, tam: 10, dura: 0.1, op: 0.7 }); for (let i = 0; i < 20; i++) { const a = r() * 6.28, v = 8 + r() * 22; this.humo(p, [-6 - r() * 16, Math.sin(a) * v * 1.6, Math.cos(a) * v * 1.6], { color: i % 4 ? 0xf08a1d : 0xf7b733, tam: 6, crece: 3.4, dura: 1.6 + r() * 1.4, op: 0.62, sube: 1 }); } return; }
    if (tipo === 'explosiva') { this.brillo(p, { color: 0xfff6e0, tam: 70, dura: 0.12 }); this.brillo(p, { color: 0xff8424, tam: 56, dura: 0.34, op: 0.85 }); this.chispas(p, 70, { fuerza: 150, abre: 2.6, dura: 0.6, color: 0xffc470 }); for (let i = 0; i < 26; i++) { const a = r() * 6.28, v = 16 + r() * 40, arde = i < 8; this.humo(p, [-10 - r() * 30, Math.abs(Math.sin(a)) * v, Math.cos(a) * v], { color: arde ? 0xd8702a : [0x3a3835, 0x55524d, 0x6d6a64][i % 3], tam: arde ? 7 : 9, crece: 3.8, dura: arde ? 0.5 : 2 + r() * 1.6, op: 0.7, sube: 7 }); } return; }
    if (tipo === 'humo') for (let i = 0; i < 46; i++) this.luego(i * 0.09, () => this.humo(p, [-3 - r() * 8, 5 + r() * 8, (r() - 0.5) * 16], { color: i % 3 ? 0xb3252b : 0xc84a45, tam: 5.5, crece: 4, dura: 2.6, op: 0.6, sube: 5 }));
  }
  /** Bengala: se enciende en `p` y baja despacio. */
  bengala(p) { this.brillo(p, { color: 0xfff8e4, tam: 20, dura: 6, v: [0, -7, 1.5], titila: 1 }); this.brillo(p, { color: 0xffe9b8, tam: 60, dura: 6, v: [0, -7, 1.5], titila: 1, op: 0.35 }); for (let i = 0; i < 28; i++) this.luego(i * 0.2, () => this.humo(W3.set(p.x, p.y - 1.4 * i, p.z + 0.3 * i), [0, 5, 0], { color: 0xd9d6cc, tam: 1, dura: 1.8, op: 0.25, sube: 5 })); }
  parar() { this.cola.length = 0; for (const s of [...this.humos, ...this.luces]) { s.visible = false; s.userData.t = 1; } for (const q of this.trazos) { q.t = 1; q.m.visible = false; } for (const c of this.granos) c.vida = 0; }
  update(dt) {
    if (this.cola.length) { const l = this.cola; this.cola = []; for (const q of l) (q.t -= dt) <= 0 ? q.f() : this.cola.push(q); }
    for (const q of this.trazos) {
      if (q.t >= 1) { q.m.visible = false; continue; } q.t = Math.min(1, q.t + dt / q.dura); const L = q.a.distanceTo(q.b), p = this.#punto(q, q.t, V), c = this.#punto(q, Math.max(0, q.t - q.largo / L), W3), l = p.distanceTo(c); q.m.visible = q.t > 0.06 && l > 0.1; q.m.position.copy(p); q.m.quaternion.setFromUnitVectors(X, c.sub(p).multiplyScalar(-1).normalize()); q.m.scale.set(l, q.grosor, q.grosor); q.m.material.opacity = q.op;
      if (q.estela && (q.te -= dt) <= 0) { q.te = 0.025; this.humo(p, [0, 0.5, 0], { color: 0xc9c7c2, tam: 0.6 * q.estela, dura: 0.9, op: 0.22, sube: 1 }); } if (q.t >= 1) { q.m.visible = false; q.fin?.(); }
    }
    for (const s of this.humos) { const u = s.userData; if (u.t >= 1) { s.visible = false; continue; } u.t += dt / u.dura; s.visible = true; s.position.addScaledVector(u.v, dt); u.v.multiplyScalar(Math.exp(-dt * 3.4)); u.v.y += u.sube * dt; s.scale.setScalar(u.tam * (1 + Math.sqrt(u.t) * u.crece)); s.material.rotation += u.gira * dt; s.material.opacity = u.op * Math.min(1, u.t * 12) * Math.max(0, 1 - u.t) ** 1.4; }
    for (const s of this.luces) { const u = s.userData; if (u.t >= 1) { s.visible = false; continue; } u.t += dt / u.dura; s.visible = u.t < 1; s.position.addScaledVector(u.v, dt); s.scale.setScalar(u.tam * (u.titila ? 0.85 + r() * 0.3 : 0.7 + u.t * 0.6)); s.material.opacity = u.op * (u.titila ? Math.min(1, (1 - u.t) * 6) : 1 - u.t); }
    const P = this.lineas.geometry.attributes.position, C = this.lineas.geometry.attributes.color; let hay = false; this.granos.forEach((c, i) => { if (c.vida > 0) { hay = true; c.vida -= dt; c.v.y -= 90 * dt; c.p.addScaledVector(c.v, dt); } const k = Math.max(0, c.vida / c.dura), l = c.vida > 0 ? 0.022 : 0; P.setXYZ(i * 2, c.p.x, c.p.y, c.p.z); P.setXYZ(i * 2 + 1, c.p.x - c.v.x * l, c.p.y - c.v.y * l, c.p.z - c.v.z * l); C.setXYZ(i * 2, c.c.r * k, c.c.g * k, c.c.b * k); C.setXYZ(i * 2 + 1, c.c.r * k * 0.25, c.c.g * k * 0.15, 0); }); if (hay || this.lineas.visible) P.needsUpdate = C.needsUpdate = true; this.lineas.visible = hay;
  }
}
