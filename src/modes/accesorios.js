// Lo que hacen los accesorios en el juego: el láser marca un punto, las miras aumentan, y los apoyos y culatas cambian el retroceso y la puntería.
import * as THREE from 'three';
import { W } from '../data/activa.js';
import { sonido } from '../core/audio.js';
import { APOYO, LLAMA } from '../data/efectos.js';
const V = new THREE.Vector3(), Q = new THREE.Vector3();
export class Accesorios {
  constructor(app) {
    this.app = app; this.laser = true; this.nivel = 0; const p = (this.p = app.parts.get('laser')); if (!p) return;
    const mat = (o) => new THREE.MeshBasicMaterial({ color: 0x3dff5a, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, ...o }), b = app.medida(p); this.boca = new THREE.Vector3(b.max.x, (b.min.y + b.max.y) / 2 + (W.laserY ?? 0), 0);
    this.haz = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1, 6, 1, true).rotateZ(-Math.PI / 2).translate(0.5, 0, 0), mat({ opacity: 0.22 })); this.haz.frustumCulled = false; p.root.add(this.haz);
    const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), d = g.createRadialGradient(32, 32, 0, 32, 32, 32); for (const [k, s] of [[0, 'rgba(255,255,255,1)'], [0.2, 'rgba(180,255,190,.95)'], [0.45, 'rgba(60,255,90,.35)'], [1, 'rgba(60,255,90,0)']]) d.addColorStop(k, s); g.fillStyle = d; g.fillRect(0, 0, 64, 64);
    this.punto = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); app.stage.scene.add(this.punto); for (const o of [this.haz, this.punto]) { o.visible = false; app.stage.noAO.add(o); }
  }
  /** Retroceso respecto al arma de serie. */
  get apoyo() { return this.#cuenta(APOYO); }
  get llama() { return this.#cuenta(LLAMA); }
  /** Producto de lo que aporta cada accesorio puesto, respecto a la configuración de serie. */
  #cuenta(T) { const de = (g, v) => T[`${g}:${v}`] ?? T[v] ?? 1; return W.equipo.reduce((k, e) => (k * de(e.id, this.app.equipo.valor[e.id])) / de(e.id, e.valor), 1); }
  /** Dispersión al disparar: el láser ayuda sin apuntar, y los apoyos siempre. */
  dispersion(apunta) { return Math.min(1.2, 0.4 + 0.6 * this.apoyo) * (this.conLaser && !apunta ? 0.45 : 1); }
  /** Un embudo guía el cargador: la mano acierta antes. El corto ayuda menos. */
  get guia() { let k = 1; for (const [id, p] of this.app.parts) if (id.startsWith('brocal') && this.app.equipo.montada(id)) k = Math.min(k, id === 'brocal_c' ? 0.88 : 0.72); return k; }
  get hayLaser() { return !!this.p && this.app.equipo.montada('laser'); }
  get conLaser() { return this.hayLaser && this.laser; }
  encender(v = !this.laser) { if (!this.hayLaser) return this.app.ui.aviso('Monta primero el módulo láser en «Accesorios».'); this.laser = v; sonido.selector(); this.app.ui.aviso(v ? 'Láser encendido.' : 'Láser apagado.'); this.app.ui.refresh(); }
  /** Aumentos de lo que va montado: lista de valores, o nada. */
  get aumentos() { const v = this.app.equipo.valor, Z = W.zoom ?? {}; if (Z[v.visor]) return Z[v.visor]; return v.visor && v.aumento && Z[v.aumento] ? [Z[v.aumento][0]] : null; }
  get zoom() { const l = this.aumentos; return l ? l[this.nivel % l.length] : 1; }
  cambiar() { const l = this.aumentos; if (!l || l.length < 2) return; this.nivel = (this.nivel + 1) % l.length; sonido.selector(); this.app.ui.aviso(`Aumento: ${this.zoom}×`, 1500); this.app.ui.refresh(); }
  update() {
    if (!this.p) return; const { app } = this, on = this.conLaser && app.tirando && this.p.root.visible, mira = app.mode === 'mira'; this.haz.visible = on; this.punto.visible = on && mira; if (!on) return;
    this.haz.position.copy(this.boca); const l = mira ? 230 : 130; this.haz.scale.set(l, 1, 1); if (!mira) return; app.group.updateMatrixWorld(true); this.haz.getWorldPosition(V); Q.set(1, 0, 0).applyQuaternion(app.group.quaternion); const fin = app.mira.fondo(V, Q); this.haz.scale.x = V.distanceTo(fin); this.punto.position.copy(fin); this.punto.position.x -= 0.9; this.punto.scale.setScalar(2.1 + Math.random() * 0.25);
  }
  /** Frase para el panel. */
  get resumen() { const r = Math.round((this.apoyo - 1) * 100), z = this.aumentos, l = []; if (r) l.push(`Retroceso ${r > 0 ? '+' : '−'}${Math.abs(r)} %`); if (z) l.push(`Aumento ${z.map((v) => `${v}×`).join(' y ')}`); if (this.hayLaser) l.push(`Láser ${this.laser ? 'encendido' : 'apagado'}`); if (this.guia < 1) l.push('Recarga más rápida'); if (this.app.equipo.valor.alza === '200') l.push('Tiro más alto'); if (this.app.equipo.silenciado) l.push('Menos ruido y sin destello'); if (this.app.lanza?.hay) l.push(`M203 ${this.app.lanza.cargado ? 'cargado' : 'vacío'}`); return l.join('. ') || 'Sin cambios'; }
}
