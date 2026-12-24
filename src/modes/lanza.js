// Lanzagranadas del juego: se dispara aparte del fusil, el tubo corre hacia delante, cae la vaina y entra otra granada. Solo animación y efectos.
import * as THREE from 'three';
import { W } from '../data/activa.js';
import { tween, cancel, ease } from '../core/tween.js';
import { sonido } from '../core/audio.js';
import { GRANADAS } from '../data/efectos.js';
const L = W.lanza, V = new THREE.Vector3(), CL = 'lanza';
/** Copia suelta de una pieza, en su sitio de la escena. Se arma a mano porque `clone` copia también los datos que enlazan con la pieza. */
const copia = (o) => { const g = new THREE.Group(); o.updateWorldMatrix(true, true); const inv = o.matrixWorld.clone().invert(); o.traverse((m) => { if (!m.isMesh) return; const c = new THREE.Mesh(m.geometry, m.material); c.castShadow = true; c.applyMatrix4(inv.clone().multiply(m.matrixWorld)); g.add(c); }); o.matrixWorld.decompose(g.position, g.quaternion, g.scale); return g; };
export class Lanza {
  constructor(app) {
    this.app = app; this.cargado = true; this.ocupado = false; this.caen = []; this.p = L && app.parts.get(L.pieza); if (!this.p) return;
    const n = (id) => this.p.root.getObjectByName(id); this.tubo = ['tubo203', 'agarre203'].map(n); this.dedo = n('gatillo203'); this.granada = ['vaina203', 'ojiva203'].map(n); this.x0 = this.tubo.map((o) => o.position.x); this.g0 = this.granada.map((o) => o.position.clone()); this.k = W.E / (this.tubo[0].parent.scale.x || 1);
    this.granada[1].traverse((o) => { if (o.isMesh) o.material = this.pintura ??= o.material.clone(); }); this.vaina = true;
  }
  get hay() { return !!this.p && this.app.equipo.montada(L.pieza) && this.p.root.visible; }
  get tipo() { return this.app.equipo.valor.granada ?? 'practica'; }
  #pinta() { this.pintura.color.setHex(GRANADAS[this.tipo].ojiva); }
  #corre(k) { this.tubo.forEach((o, i) => (o.position.x = this.x0[i] + L.corre * this.k * k)); }
  #sitio() { this.granada.forEach((o, i) => o.position.copy(this.g0[i])); this.granada[0].visible = this.vaina; this.granada[1].visible = this.cargado; }
  /** Deja todo quieto y cerrado. */
  parar() { if (!this.p) return; cancel(CL); this.ocupado = false; this.#corre(0); this.#pinta(); this.#sitio(); this.dedo.rotation.z = 0; for (const c of this.caen) c.o.removeFromParent(); this.caen.length = 0; }
  revisar() { if (this.p && !this.ocupado) { this.#pinta(); this.#sitio(); } }
  /** Punto del arma, en cm de su dibujo, llevado a la escena. */
  #mundo(x, y, z = 0) { const { group } = this.app; group.updateMatrixWorld(); return group.localToWorld(new THREE.Vector3(x * W.E - W.pivote[0], y * W.E - W.pivote[1], z)); }
  disparar() {
    const { app } = this; if (!this.hay || !app.tirando || this.ocupado || app.manos.ocupado) return; if (app.sel) app.select(null);
    tween(0.16, (k) => (this.dedo.rotation.z = -0.3 * Math.sin(k * Math.PI)), { key: 'dedo203' }); sonido.gatillo(); if (!this.cargado) return app.ui.aviso('El M203 está vacío. Recárgalo con Mayús + I.');
    this.cargado = false; this.#sitio(); const D = app.disparo, calma = matchMedia('(prefers-reduced-motion: reduce)').matches, boca = [L.boca * W.E - W.pivote[0], L.eje * W.E - W.pivote[1], 0]; sonido.lanza(); if (!calma) { D.giro.v += 1.5; D.atras.v += 15; D.temblor = 0.7; }
    for (let i = 0; i < 9; i++) D.soplo(boca, [30 - i * 3, (Math.random() - 0.4) * 5, (Math.random() - 0.5) * 6], 0.34, 0.7 + i * 0.08, 0.7 + i * 0.12, i < 3 ? 0.5 : 0, 1.4);
    this.#vuela(); app.ui.refresh();
  }
  /** Se ve volar: en primera persona, hasta el blanco; en exhibición, hasta el fondo. */
  #vuela() {
    const { app } = this, a = this.#mundo(L.boca, L.eje), E = app.efectos, tipo = this.tipo, mira = app.mode === 'mira', b = mira ? app.mira.destino() : a.clone().add(V.set(150, 6, 0).applyQuaternion(app.group.quaternion));
    const o = copia(this.granada[1]); app.stage.scene.add(o); if (tipo === 'bengala') b.y += mira ? 34 : 24; const dura = mira ? 0.62 : 0.5, arco = mira ? 11 : 5, d = b.clone().sub(a);
    this.caen.push({ o, vuela: true, t: 0, dura, a, b, arco, d }); E.trazar(a, b, dura, { color: 0x9a9384, op: 0.12, grosor: 0.8, largo: 14, arco, estela: 1, fin: () => { if (tipo === 'bengala') { E.bengala(b); sonido.boton(); } else { E.estallido(b, tipo); sonido.estalla(tipo === 'explosiva' ? 1 : 0.35); if (tipo === 'explosiva' && !matchMedia('(prefers-reduced-motion: reduce)').matches) app.disparo.temblor = 0.9; } if (mira) app.mira.granada(b, tipo); } });
  }
  recargar() {
    const { app } = this; if (!this.hay || !app.tirando || this.ocupado || app.manos.ocupado) return; if (this.cargado) return app.ui.aviso('El M203 ya está cargado. Dispáralo con la tecla I.'); if (app.sel) app.select(null); this.ocupado = true; app.ui.refresh();
    const paso = (dur, f, luego, o = {}) => tween(dur, f, { key: CL, easing: ease.inOut, onDone: luego, ...o }), g = this.granada, u = this.k; sonido.boton();
    paso(0.34, (k) => this.#corre(k), () => { // tubo delante: cae la vaina
      sonido.tope(); if (this.vaina) { this.vaina = false; const o = copia(g[0]); app.stage.scene.add(o); this.caen.push({ o, v: new THREE.Vector3(-2, 4, 5), w: 5, t: 0 }); g[0].visible = false; }
      paso(0.42, (k) => { if (k > 0.02 && !g[0].visible) { g[0].visible = g[1].visible = true; sonido.roce(); } g.forEach((o, i) => { o.position.copy(this.g0[i]); o.position.y -= 13 * u * (1 - k) ** 1.4; o.position.x += 3.2 * u * (1 - Math.min(1, k * 1.15)); }); }, () => { // sube la granada nueva
        this.vaina = this.cargado = true; this.#sitio(); sonido.meter(); paso(0.24, (k) => this.#corre(1 - k), () => { this.ocupado = false; this.#corre(0); sonido.adelante(0.8); app.disparo.giro.v -= 0.25; app.ui.aviso(`M203 cargado: ${GRANADAS[this.tipo].nombre}.`); app.ui.refresh(); }, { delay: 0.12 });
      }, { delay: 0.28 });
    });
  }
  get vivo() { return this.ocupado || this.caen.length > 0; }
  update(dt) {
    if (!this.caen.length) return; const suelo = this.app.mode === 'mira' ? -14 : 1.3;
    this.caen = this.caen.filter((c) => { c.t += dt; const o = c.o;
      if (c.vuela) { const t = c.t / c.dura; if (t >= 1) { o.removeFromParent(); return false; } o.position.lerpVectors(c.a, c.b, t).y += c.arco * 4 * t * (1 - t); o.rotateX(dt * 40); return true; }
      c.v.y -= 58 * dt; o.position.addScaledVector(c.v, dt); o.rotateY(c.w * dt); if (o.position.y < suelo && c.v.y < 0 && c.t < 3) { o.position.y = suelo; if (c.v.y < -5) { sonido.casquillo(0.9, 0, 0.45, 0, true); c.v.multiplyScalar(0.45); c.v.y = Math.abs(c.v.y) * 0.6; c.w *= 0.5; } else { c.v.set(0, 0, 0); c.w = 0; } } if (c.t > 2.6) o.scale.multiplyScalar(Math.exp(-dt * 9)); if (c.t > 3.2) { o.removeFromParent(); return false; } return true; });
  }
}
