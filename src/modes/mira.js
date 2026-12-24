// Primera persona: la cámara mira por encima del arma y sigue al ratón, frente a una galería con blanco y platos.
import * as THREE from 'three';
import { W } from '../data/activa.js';
import { tween, cancel, ease } from '../core/tween.js';
import { sonido } from '../core/audio.js';
const ALTO = 12, LEJOS = 230, RADIO = W.mirilla ? 6 : 20, PLATO = W.mirilla ? 0.5 : 1, HUECOS = 160, V = new THREE.Vector3(), X = new THREE.Vector3(1, 0, 0), M = new THREE.Matrix4(), OJO = new THREE.Vector3(...W.ojo), CADERA = new THREE.Vector3(OJO.x - 6, OJO.y + 5.6, -6.6);
const lienzo = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
export class Mira {
  constructor(app) {
    this.app = app; this.fija = 1; this.yaw = this.pitch = this.ty = this.tp = 0; this.fase = 0; this.base = new THREE.Quaternion(); this.puntos = this.tiros = this.dieces = 0; this.iHueco = 0; this.ojo = OJO.clone(); this.aum = 0; this.nd = { x: 0, y: 0 }; this.ancla = null; this.lente = document.getElementById('lente');
    const g = (this.sala = new THREE.Group()), B = (o) => new THREE.MeshBasicMaterial({ fog: false, ...o }), pon = (geo, mat, x, y, z, ry = 0, rx = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, 0, 'YXZ'); g.add(m); return m; };
    const suelo = lienzo(256, 1024, (c) => { const d = c.createLinearGradient(0, 0, 0, 1024); d.addColorStop(0, '#3f4246'); d.addColorStop(0.5, '#34373a'); d.addColorStop(1, '#1f2123'); c.fillStyle = d; c.fillRect(0, 0, 256, 1024); for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${Math.random() > 0.5 ? '255,255,255' : '0,0,0'},.035)`; c.fillRect(Math.random() * 256, Math.random() * 1024, 2, 3); } c.fillStyle = '#7d705a'; for (const x of [40, 212]) c.fillRect(x, 0, 2, 1024); for (let y = 80; y < 1000; y += 184) c.fillRect(40, y, 174, 2); });
    const pared = lienzo(512, 256, (c) => { const d = c.createLinearGradient(0, 0, 0, 256); d.addColorStop(0, '#26282b'); d.addColorStop(0.45, '#4a4d52'); d.addColorStop(1, '#303236'); c.fillStyle = d; c.fillRect(0, 0, 512, 256); c.fillStyle = 'rgba(0,0,0,.35)'; for (let x = 0; x < 512; x += 32) c.fillRect(x, 0, 2, 256); for (let y = 0; y < 256; y += 32) c.fillRect(0, y, 512, 1); });
    pon(new THREE.PlaneGeometry(190, 330), B({ map: suelo }), 125, -45, 0, -Math.PI / 2, -Math.PI / 2); pon(new THREE.PlaneGeometry(190, 130), B({ map: pared }), 290, 20, 0, -Math.PI / 2);
    for (const s of [-1, 1]) { const p = pared.clone(); p.wrapS = THREE.RepeatWrapping; p.repeat.x = 2; pon(new THREE.PlaneGeometry(330, 130), B({ map: p, color: 0x8f9296 }), 125, 20, s * 95, s > 0 ? Math.PI : 0); } pon(new THREE.PlaneGeometry(330, 190), B({ color: 0x1b1c1e }), 125, 85, 0, 0, Math.PI / 2);
    for (let i = 0; i < 4; i++) pon(new THREE.PlaneGeometry(6, 70), B({ color: 0xf6f0e2 }), 60 + i * 62, 84.5, 0, 0, Math.PI / 2);
    const papel = lienzo(1024, 1024, (c) => { c.fillStyle = '#e9e4d6'; c.fillRect(0, 0, 1024, 1024); for (let n = 1; n <= 10; n++) { const r = 480 * (1 - (n - 1) / 10); c.beginPath(); c.arc(512, 512, r, 0, 7); c.fillStyle = n >= 7 ? '#1d1e20' : '#e9e4d6'; c.fill(); c.lineWidth = 3; c.strokeStyle = n > 7 ? '#d8d3c5' : '#2a2b2d'; c.stroke(); if (n < 10) { c.fillStyle = n >= 7 ? '#d8d3c5' : '#2a2b2d'; c.font = '600 26px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) c.fillText(n, 512 + x * (r - 24), 512 + y * (r - 24)); } } });
    this.alto = ALTO + OJO.y; pon(new THREE.PlaneGeometry(RADIO * 2.14, RADIO * 2.14), B({ map: papel }), LEJOS, this.alto, 0, -Math.PI / 2); for (const z of [-14, 14]) pon(new THREE.PlaneGeometry(0.5, 90), B({ color: 0x15161a }), LEJOS + 0.4, this.alto + 60, z, -Math.PI / 2);
    this.platos = [-66, -42, 42, 66].map((z) => { const p = new THREE.Group(); p.position.set(LEJOS + 14, this.alto - 9, z); const m = new THREE.Mesh(new THREE.CircleGeometry(7, 48), B({ color: 0xc9b083, side: THREE.DoubleSide })); m.rotation.y = -Math.PI / 2; m.position.y = 9; const b = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 48), B({ color: 0x17181a, side: THREE.DoubleSide })); b.rotation.y = -Math.PI / 2; b.position.set(0.3, -24, 0); p.add(m, b); p.scale.setScalar(PLATO); p.position.y = this.alto - 9 * PLATO; g.add(p); return { p, m, z, cae: 0 }; });
    const hu = (this.huecos = new THREE.InstancedMesh(new THREE.CircleGeometry(0.42 * (W.mirilla ? 0.45 : 1), 14), B({ color: 0x080808 }), HUECOS)); hu.frustumCulled = false; hu.count = 0; g.add(hu); g.visible = false; app.stage.scene.add(g); app.stage.noAO.add(g);
  }
  /** Altura exacta de lo que se usa para apuntar: el punto del visor montado o las miras de serie. */
  #linea() {
    let y = OJO.y; for (const id of ['visor', 'aems', 'eotech']) { const p = this.app.parts.get(id); if (!p?.root.visible) continue; for (const m of p.meshes) if (m.material.name === 'reticula') { m.geometry.computeBoundingBox(); m.geometry.boundingBox.getCenter(V).applyMatrix4(m.matrixWorld); this.app.group.worldToLocal(V); y = V.y; } } if (this.telescopio) y = W.mirilla.y * W.E - W.pivote[1]; this.ojo.set(OJO.x, y, 0); this.tubo = W.mirilla && this.ojo.clone().setX(W.mirilla.x * W.E - W.pivote[0]);
  }
  /** Lleva puesta la mira telescópica. */
  get telescopio() { return !!W.mirilla && this.app.parts.get(W.mirilla.pieza).root.visible; }
  get aumento() { return W.mirilla?.aumentos[this.aum]; }
  aumentar(d) { if (!this.telescopio) return; const l = W.mirilla.aumentos, n = Math.max(0, Math.min(l.length - 1, this.aum + d)); if (n !== this.aum) { this.aum = n; this.ancla = null; sonido.selector(); } this.app.ui.aviso(`Aumento: ${this.aumento.toLocaleString('es-ES')}×`, 1400); this.app.ui.refresh(); }
  /** Entra o sale de la imagen aumentada: la cámara pasa por delante del tubo y la retícula se dibuja encima. */
  #asomar() { const v = this.app.mode === 'mira' && this.telescopio && this.fija > 0.96, c = this.app.stage.camera; if (v !== this.dentro) { this.dentro = v; this.ancla = null; this.lente.hidden = !v; c.near = v ? Math.max(0.5, (W.bocaLarga[0] - this.tubo.x) + 1) : 0.5; c.fov = 50 - 18 * this.fija; c.updateProjectionMatrix(); } if (!v) return; const f = 32 / this.aumento; if (Math.abs(c.fov - f) > 1e-3) { c.fov = f; c.updateProjectionMatrix(); } this.lente.classList.toggle('tapada', !this.app.visor.abiertas); this.lente.style.setProperty('--golpe', `${(this.app.disparo.giro.x * 260).toFixed(1)}px`); }
  entrar() { const { app } = this, c = app.stage.camera; this.dentro = false; app.group.updateMatrixWorld(true); this.#linea(); this.yaw = this.pitch = this.ty = this.tp = 0; this.sala.visible = true; app.stage.sinMesa = true; app.rig.c.enabled = false; cancel('camara'); this.fija = 0; c.near = 0.5; c.fov = 50; c.updateProjectionMatrix(); this.apuntar(true); this.marcador(); }
  salir() { const c = this.app.stage.camera; cancel('apuntar'); this.dentro = false; this.lente.hidden = true; this.sala.visible = false; this.app.stage.sinMesa = false; this.app.rig.c.enabled = true; c.fov = 30; c.up.set(0, 1, 0); c.updateProjectionMatrix(); this.app.group.rotation.set(0, 0, 0); }
  revisar() { if (this.app.mode === 'mira') { this.app.group.updateMatrixWorld(true); this.#linea(); } }
  get apuntando() { return this.si; }
  apuntar(v = !this.si) { this.si = v; if (v && this.app.visor.conTapas && !this.app.visor.abiertas) this.app.ui?.aviso('La mira está tapada: abre las tapas con la tecla M.'); const a = this.fija, b = v ? 1 : 0, c = this.app.stage.camera; sonido.roce(); tween(0.28, (k) => { this.fija = a + (b - a) * k; c.fov = 50 - 18 * this.fija; c.updateProjectionMatrix(); }, { key: 'apuntar', easing: ease.inOut }); this.app.ui?.refresh(); }
  mover(ndc) { this.nd = { x: ndc.x, y: ndc.y }; if (this.dentro) { const k = 2.2 / this.aumento, a = (this.ancla ??= { x: ndc.x, y: ndc.y, ty: this.ty, tp: this.tp }), l = (v, m) => Math.max(-m, Math.min(m, v)); this.ty = l(a.ty - (ndc.x - a.x) * 0.27 * k, 0.34); this.tp = l(a.tp + (ndc.y - a.y) * 0.17 * k, 0.2); return; } this.ty = -ndc.x * 0.27; this.tp = ndc.y * 0.17; }
  update(dt) {
    const k = 1 - Math.exp(-dt * 14); this.fase += dt; const calma = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : this.dentro ? 0.16 : 1 - this.fija * 0.65; this.yaw += (this.ty - this.yaw) * k; this.pitch += (this.tp - this.pitch) * k; this.sy = Math.sin(this.fase * 0.9) * 0.0035 * calma; this.sp = Math.sin(this.fase * 1.35 + 1) * 0.0042 * calma;
    for (const q of this.platos) { if (q.cae > 0) q.cae -= dt; const r = q.cae > 0 ? 1.45 : 0; q.p.rotation.z += (-r - q.p.rotation.z) * Math.min(1, dt * (r ? 16 : 5)); }
  }
  /** Coloca arma y cámara en cada fotograma. */
  colocar() {
    this.#asomar(); const { app } = this, D = app.disparo, g = app.group, P = D.pose, c = app.stage.camera, yaw = this.yaw + (this.sy ?? 0), pitch = this.pitch + (this.sp ?? 0); g.rotation.set(D.lado.x + P.rx, yaw + P.ry, pitch + D.giro.x * 0.8 + P.rz, 'YZX');
    g.position.set(P.x - D.atras.x * 1.4, P.y, P.z).applyQuaternion(g.quaternion).y += ALTO; const b = this.base.setFromEuler(new THREE.Euler(0, yaw, pitch + D.giro.x * 0.22, 'YZX'));
    (this.dentro ? c.position.copy(this.tubo) : c.position.lerpVectors(CADERA, this.ojo, this.fija)).applyQuaternion(b).y += ALTO; c.quaternion.setFromRotationMatrix(M.lookAt(V.set(0, 0, 0), X.clone().applyQuaternion(b), new THREE.Vector3(0, 1, 0)));
  }
  /** Marca dónde da el tiro, según hacia dónde apunta el arma en ese instante. */
  impacto() {
    const { app } = this; if (app.mode !== 'mira') return; app.group.updateMatrixWorld(true); const e = (this.dentro ? 0.0003 : this.si ? 0.0022 : 0.014) * Math.sqrt(Math.random()), a = Math.random() * 6.28, o = app.group.localToWorld(this.ojo.clone()), d = new THREE.Vector3(1, Math.sin(a) * e, Math.cos(a) * e).applyQuaternion(app.group.quaternion), en = (x) => o.clone().addScaledVector(d, (x - o.x) / d.x); this.tiros++;
    const p = en(LEJOS), r = Math.hypot(p.y - this.alto, p.z), n = r <= RADIO * 0.94 ? Math.max(1, Math.min(10, 10 - Math.floor(r / (RADIO * 0.0938)))) : 0;
    if (Math.max(Math.abs(p.y - this.alto), Math.abs(p.z)) < RADIO * 1.07) { this.huecos.setMatrixAt(this.iHueco % HUECOS, M.makeRotationY(-Math.PI / 2).setPosition(LEJOS - 0.4, p.y, p.z)); this.iHueco++; this.huecos.count = Math.min(HUECOS, this.iHueco); this.huecos.instanceMatrix.needsUpdate = true; this.puntos += n; if (n === 10) this.dieces++; }
    else { const q = en(LEJOS + 14), t = this.platos.find((f) => f.cae <= 0 && Math.hypot(q.y - this.alto, q.z - f.z) < 7 * PLATO); if (t) { t.cae = 1.6; this.puntos += 5; sonido.diana(); } } this.marcador();
  }
  limpiar() { this.puntos = this.tiros = this.dieces = this.iHueco = this.huecos.count = 0; for (const p of this.platos) p.cae = 0; this.marcador(); }
  marcador() { this.app.ui?.blanco(this.puntos, this.tiros, this.dieces); }
}
