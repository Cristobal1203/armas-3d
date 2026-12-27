// Escenario del modo exhibición: carga en segundo plano el sitio ya construido e iluminado (`<id>/recursos/escenario.glb`), se funde con el fondo al entrar y salir, y se libera cuando deja de usarse.
import * as THREE from 'three';
import { W } from '../data/activa.js';
import { ESCENARIOS } from './index.js';
import { ruta, cargarGLB } from '../core/ruta.js';
const GRAFITO = new THREE.Color(0x242527), suave = (k) => k * k * (3 - 2 * k);
export class Sitio {
  constructor(renderer) { this.r = renderer; this.grupo = new THREE.Group(); this.grupo.name = 'escenario'; this.bajo = new THREE.Group(); this.grupo.add(this.bajo); this.tex = []; this.u = { uK: { value: 0 }, uT: { value: 0 }, uFondo: { value: GRAFITO.clone() }, uRango: { value: 1 }, uLuz: { value: null }, uSol: { value: new THREE.Vector3(0.25, 0.9, 0.35).normalize() }, uCaja0: { value: new THREE.Vector3() }, uCaja1: { value: new THREE.Vector3() } }; }
  /** `que`: 'escenario', el de exhibición, o 'campo', el de primera persona. */
  async cargar(id, aniso, que = 'escenario') {
    const { u, tex } = this, [g, luz, mod] = await Promise.all([cargarGLB(`/${id}/recursos/${que}.glb`), import('./texturas.js').then((m) => m.imagen(ruta(`/${id}/recursos/${que}_luz.webp`), { repite: false, aniso })), import('./texturas.js')]), x = g.scene.userData; this.cfg = x.cfg;
    luz.flipY = false; luz.generateMipmaps = false; luz.minFilter = THREE.LinearFilter; tex.push(luz); u.uLuz.value = luz; u.uRango.value = x.rango; if (x.dir) u.uSol.value.set(...x.dir); if (x.cfg.sala) { const [a, b, c, d, e, f] = x.cfg.sala; u.uCaja0.value.set(a, c, e); u.uCaja1.value.set(b, d, f); }
    const cielo = x.cielo && mod.imagen(ruta(`/recursos/escenarios/${x.cielo.id}.webp`), { aniso: 1 }); g.scene.updateMatrixWorld(true); const mallas = []; g.scene.traverse((o) => { if (o.isMesh) mallas.push(o); });
    await Promise.all(mallas.map(async (o) => { const [n, modo, b] = (o.userData.clave ?? o.name).split('|'); const m = await mod.material({ nombre: n, ...x.mats[n] }, modo, u, aniso, tex, id, que === 'campo' ? 'cam' : 'esc'); o.material.dispose(); o.material = m; o.matrixAutoUpdate = false; o.matrix.copy(o.matrixWorld); o.renderOrder = m.transparent ? (x.mats[n].funde ? -1 : 2) : 0; o.castShadow = o.receiveShadow = false; (b ? this.bajo : this.grupo).add(o); }));
    if (cielo) { const t = await cielo; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; tex.push(t); this.grupo.add(mod.boveda(t, x.cielo, u, x.k)); } for (const p of [].concat(x.cfg.particulas ?? [])) this.grupo.add(mod.particulas(u, p));
    // Los metales, vidrios y suelos pulidos reflejan este sitio, no el estudio del arma
    const s = new THREE.Scene(), pm = new THREE.PMREMGenerator(this.r), k = u.uK.value, nada = u.uFondo.value.clone(); u.uK.value = 2; s.add(this.grupo); this.reflejo = pm.fromScene(s, 0, 1, 20000, { size: 512, position: new THREE.Vector3(0, que === 'campo' ? 60 : 25, 0) }); pm.dispose(); u.uK.value = k; s.remove(this.grupo); this.grupo.traverse((o) => { if (o.material?.isMeshStandardMaterial) { o.material.envMap = this.reflejo.texture; o.material.needsUpdate = true; } }); u.uFondo.value.copy(nada); return this;
  }
  get triangulos() { let n = 0; this.grupo.traverse((o) => { if (o.isMesh) n += (o.geometry.index?.count ?? o.geometry.attributes.position.count) / 3; }); return n; }
  soltar() { this.grupo.removeFromParent(); this.grupo.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); }); for (const t of this.tex) { t.dispose(); t.source?.data?.close?.(); } this.reflejo?.dispose(); }
}
export class Escenario {
  constructor(app) { this.app = app; this.def = ESCENARIOS[W.id]; this.k = 0; this.fuera = 0; this.obra = null; const s = app.stage; this.base = { near: s.scene.fog.near, far: s.scene.fog.far, lejos: s.camera.far, max: app.rig.c.maxDistance }; }
  get quiere() { return !!this.def && this.app.cfg.escenario !== false && this.app.mode === 'exhibicion'; }
  /** Prepara el escenario sin parar la imagen. Si falla, la exhibición sigue con el estudio de siempre. */
  precargar() {
    if (this.pide || !this.def || this.app.cfg.escenario === false) return this.pide; const turno = (this.turno = {}), vivo = () => this.turno === turno, { stage } = this.app;
    return (this.pide = (async () => {
      const o = new Sitio(stage.renderer); try { await o.cargar(W.id, Math.min(8, stage.renderer.capabilities.getMaxAnisotropy())); } catch (e) { o.soltar(); throw e; } if (!vivo()) return o.soltar(); await stage.renderer.compileAsync(o.grupo, stage.camera, stage.scene).catch(() => {}); if (!vivo()) return o.soltar();
      for (const t of o.tex) { stage.renderer.initTexture(t); await new Promise((r) => setTimeout(r)); if (!vivo()) return o.soltar(); } o.grupo.visible = false; this.cfg = { limites: [-300, 300, -88, 220, -300, 300], lejos: 30000, ...o.cfg, color: new THREE.Color(o.cfg.fondo ?? 0x202226) }; stage.scene.add(o.grupo); stage.noAO.add(o.grupo); this.obra = o; this.app.despertar();
    })().catch((e) => { console.warn('No se pudo preparar el escenario', e); setTimeout(() => { if (vivo()) this.pide = null; }, 15000); /* se vuelve a intentar */ }));
  }
  soltar() { this.turno = null; this.pide = null; if (!this.obra) return; this.app.stage.noAO.delete(this.obra.grupo); this.#ver(false); this.obra.soltar(); this.obra = null; this.k = 0; }
  /** Lo quita al instante, sin fundido. */
  cortar() { if (!this.obra) return; this.k = 0; this.#ver(false); }
  #ver(v) {
    if (this.visto === v) return; this.visto = v; const { stage, rig } = this.app, c = stage.camera, f = stage.scene.fog; this.obra.grupo.visible = v; if (stage.suelo) stage.suelo.visible = !v; document.body.classList.toggle('escena', v); c.far = v ? this.cfg.lejos : this.base.lejos; c.updateProjectionMatrix(); rig.c.maxDistance = v ? 235 : this.base.max;
    f.near = v ? 2000 : this.base.near; f.far = v ? 30000 : this.base.far; if (!v) { f.color.copy(GRAFITO); stage.scene.background.copy(GRAFITO); }
  }
  update(dt) {
    const { app } = this; if (!this.def) return; const q = this.quiere; if (q && !this.pide) this.precargar(); this.fuera = q ? 0 : this.fuera + dt; if (this.pide && !q && (app.cfg.escenario === false ? this.k <= 0 : this.fuera > 120)) return this.soltar(); const o = this.obra; if (!o) return;
    const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, antes = this.k; this.k = q ? Math.min(1, this.k + dt / (calmo ? 0.2 : 1.7)) : app.mode === 'mira' ? 0 : Math.max(0, this.k - dt / 0.5); if (this.k !== antes) app.despertar(300);
    this.#ver(this.k > 0); if (!this.visto) return; const k = suave(this.k), { stage } = app, cam = stage.camera; o.u.uK.value = this.k; stage.scene.background.copy(GRAFITO).lerp(this.cfg.color, k); stage.scene.fog.color.copy(stage.scene.background); if (!calmo) o.u.uT.value += dt;
    const [x0, x1, y0, y1, z0, z1] = this.cfg.limites, p = cam.position; p.set(THREE.MathUtils.clamp(p.x, x0, x1), THREE.MathUtils.clamp(p.y, y0, y1), THREE.MathUtils.clamp(p.z, z0, z1)); o.bajo.visible = p.y > 0.2; // la mesa se oculta al mirar desde abajo, y su pie con ella
  }
}
