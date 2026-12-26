// Campo de tiro de primera persona: carga en segundo plano el sitio ya iluminado del arma (`<id>/recursos/campo.glb`) y lo libera cuando deja de usarse. No sabe nada de blancos ni de puntos.
import * as THREE from 'three';
import { W } from '../data/activa.js';
import { CAMPOS } from '../campos/index.js';
import { Sitio } from '../escenarios/escenario.js';
export class Campo {
  /** `y`: altura del mundo que corresponde al origen del sitio. */
  constructor(app, y) { this.app = app; this.def = CAMPOS[W.id]; this.y = y; this.k = 0; this.fuera = 0; this.obra = null; }
  get quiere() { return !!this.def && this.app.cfg.escenario !== false && this.app.mode === 'mira'; }
  get listo() { return !!this.obra; }
  precargar() {
    if (this.pide || !this.def || this.app.cfg.escenario === false) return this.pide; const turno = (this.turno = {}), vivo = () => this.turno === turno, { stage } = this.app;
    return (this.pide = (async () => {
      const o = new Sitio(stage.renderer); try { await o.cargar(W.id, Math.min(8, stage.renderer.capabilities.getMaxAnisotropy()), 'campo'); } catch (e) { o.soltar(); throw e; } if (!vivo()) return o.soltar();
      o.grupo.name = 'campo'; o.grupo.position.y = this.y; for (const u of [o.u.uCaja0, o.u.uCaja1]) if (u.value.lengthSq()) u.value.y += this.y; await stage.renderer.compileAsync(o.grupo, stage.camera, stage.scene).catch(() => {}); if (!vivo()) return o.soltar();
      for (const t of o.tex) { stage.renderer.initTexture(t); await new Promise((r) => setTimeout(r)); if (!vivo()) return o.soltar(); }
      o.grupo.visible = false; this.cfg = { lejos: 30000, ...o.cfg, color: new THREE.Color(o.cfg.fondo ?? 0x202226) }; stage.scene.add(o.grupo); stage.noAO.add(o.grupo); this.obra = o; this.app.despertar();
    })().catch((e) => { console.warn('No se pudo preparar el campo de tiro', e); setTimeout(() => { if (vivo()) this.pide = null; }, 15000); /* se vuelve a intentar */ }));
  }
  soltar() { this.turno = null; this.pide = null; if (!this.obra) return; this.app.stage.noAO.delete(this.obra.grupo); this.ver(false); this.obra.soltar(); this.obra = null; this.k = 0; }
  ver(v) { if (!!this.visto === v || !this.obra) return; this.visto = v; const { stage } = this.app, c = stage.camera; if (v) this.antes = { lejos: this.app.escenario.base.lejos, color: new THREE.Color(0x242527) }; this.obra.grupo.visible = v; c.far = v ? this.cfg.lejos : this.antes.lejos; c.updateProjectionMatrix(); stage.scene.background.copy(v ? this.cfg.color : this.antes.color); }
  update(dt) {
    if (!this.def) return; const q = this.quiere; if (q && !this.pide) this.precargar(); this.fuera = q ? 0 : this.fuera + dt; if (this.pide && !q && (this.app.cfg.escenario === false || this.fuera > 120)) return this.soltar(); const o = this.obra; if (!o) return;
    const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches; this.k = q ? Math.min(1, this.k + dt / (calmo ? 0.2 : 1.2)) : 0; this.ver(this.k > 0); if (!this.visto) return; { const c = this.app.stage.camera; if (c.far !== this.cfg.lejos) { c.far = this.cfg.lejos; c.updateProjectionMatrix(); } this.app.stage.scene.background.copy(this.cfg.color); } /* el escenario de exhibición también los cambia al apagarse */ o.u.uK.value = this.k; if (!calmo) o.u.uT.value += dt;
  }
}
