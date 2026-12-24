// Escenario del modo exhibición: se prepara en segundo plano, se funde con el fondo al entrar y salir, y se libera cuando deja de usarse.
import * as THREE from 'three';
import { W } from '../data/activa.js';
import { ESCENARIOS } from './index.js';
const GRAFITO = new THREE.Color(0x242527), suave = (k) => k * k * (3 - 2 * k);
export class Escenario {
  constructor(app) { this.app = app; this.def = ESCENARIOS[W.id]; this.k = 0; this.fuera = 0; this.obra = null; const s = app.stage; this.base = { near: s.scene.fog.near, far: s.scene.fog.far, lejos: s.camera.far, max: app.rig.c.maxDistance }; }
  get quiere() { return !!this.def && this.app.cfg.escenario !== false && this.app.mode === 'exhibicion'; }
  /** Levanta el escenario sin parar la imagen. Si falla, la exhibición sigue con el estudio de siempre. */
  precargar() {
    if (this.pide || !this.def || this.app.cfg.escenario === false) return this.pide; const turno = (this.turno = {}), vivo = () => this.turno === turno, { stage } = this.app;
    return (this.pide = (async () => {
      const [{ Obra }, { default: crea }] = await Promise.all([import('./obra.js'), this.def.carga()]); if (!vivo()) return; const o = new Obra({ aniso: Math.min(8, stage.renderer.capabilities.getMaxAnisotropy()) }), c = crea(o); o.fondo = c.fondo;
      if (!(await o.cerrar(stage.renderer, vivo))) return o.soltar(); o.grupo.visible = true; await stage.renderer.compileAsync(o.grupo, stage.camera, stage.scene).catch(() => {}); o.grupo.visible = false; if (!vivo()) return o.soltar(); this.cfg = { niebla: [600, 3000], limites: [-300, 300, -88, 220, -300, 300], lejos: 3000, ...c, color: new THREE.Color(c.fondo) }; stage.scene.add(o.grupo); stage.noAO.add(o.grupo); this.obra = o; this.app.despertar();
    })().catch((e) => { console.warn('No se pudo preparar el escenario', e); }));
  }
  soltar() { this.turno = null; this.pide = null; if (!this.obra) return; this.app.stage.noAO.delete(this.obra.grupo); this.#ver(false); this.obra.soltar(); this.obra = null; this.k = 0; }
  #ver(v) {
    if (this.visto === v) return; this.visto = v; const { stage, rig } = this.app, c = stage.camera, f = stage.scene.fog; this.obra.grupo.visible = v; if (stage.suelo) stage.suelo.visible = !v; document.body.classList.toggle('escena', v); c.far = v ? this.cfg.lejos : this.base.lejos; c.updateProjectionMatrix(); rig.c.maxDistance = v ? 235 : this.base.max;
    f.near = v ? this.cfg.niebla[0] : this.base.near; f.far = v ? this.cfg.niebla[1] : this.base.far; if (!v) { f.color.copy(GRAFITO); stage.scene.background.copy(GRAFITO); }
  }
  update(dt) {
    const { app } = this; if (!this.def) return; const q = this.quiere; if (q && !this.pide) this.precargar(); this.fuera = q ? 0 : this.fuera + dt; if (this.pide && !q && (app.cfg.escenario === false ? this.k <= 0 : this.fuera > 120)) return this.soltar(); const o = this.obra; if (!o) return;
    const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, antes = this.k; this.k = q ? Math.min(1, this.k + dt / (calmo ? 0.2 : 1.7)) : app.mode === 'mira' ? 0 : Math.max(0, this.k - dt / 0.5); if (this.k !== antes) app.despertar(300);
    this.#ver(this.k > 0); if (!this.visto) return; const k = suave(this.k), { stage } = app, cam = stage.camera; o.u.uK.value = this.k; stage.scene.background.copy(GRAFITO).lerp(this.cfg.color, k); stage.scene.fog.color.copy(stage.scene.background);
    if (!calmo) { o.u.uT.value += dt; for (const [m, f] of o.mueven) f(o.u.uT.value, m); }
    const [x0, x1, y0, y1, z0, z1] = this.cfg.limites, p = cam.position; p.set(THREE.MathUtils.clamp(p.x, x0, x1), THREE.MathUtils.clamp(p.y, y0, y1), THREE.MathUtils.clamp(p.z, z0, z1)); o.bajo.visible = p.y > 0.2; // la mesa se oculta al mirar desde abajo, y su pie con ella
  }
}
