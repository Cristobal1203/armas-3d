import * as THREE from 'three';
const p0 = (p) => !p.root.visible || p.id === 'cartuchos' && p.mag && !p.mag.m.n; // sin cartuchos no hay nada que etiquetar
/** Etiquetas flotantes con guía; se apilan para no taparse. */
export class Labels {
  constructor(app, host) {
    this.app = app; this.host = host; this.listas = new Map(); this.poner('arma', [...app.parts.values()]);
  }
  /** Cambia el conjunto de piezas etiquetadas; cada uno se crea una sola vez. */
  poner(clave, partes) {
    if (this.clave === clave) return; this.clave = clave; const { app, host } = this; if (this.listas.has(clave)) { host.replaceChildren(...this.listas.get(clave).map((i) => i.el)); this.items = this.listas.get(clave); return; }
    this.listas.set(clave, (this.items = [])); host.replaceChildren();
    for (const p of partes) {
      const el = document.createElement('div'); el.className = 'etiqueta'; el.innerHTML = '<i></i><button type="button" tabindex="-1"></button>'; const b = el.lastChild; b.textContent = p.nombre;
      b.onclick = () => app.select(p); b.ondblclick = () => app.focus(p); host.append(el); this.items.push({ p, el, stem: el.firstChild, b, h: 26 });
    }
  }
  update(on, dt) {
    this.host.classList.toggle('visible', on); if (!on) return; const cam = this.app.stage.camera, v = new THREE.Vector3(), w = innerWidth, h = innerHeight, put = [];
    for (const it of this.items) {
      it.p.world(v); v.y += Math.min(it.p.half.y, 1.3) * 0.6; v.project(cam); it.x = (v.x * 0.5 + 0.5) * w; it.y = (0.5 - v.y * 0.5) * h; it.vis = !(p0(it.p)) && (it.p.mag || this.app.armado?.rotula(it.p) !== false) && v.z < 1 && it.x > 0 && it.x < w && it.y > 0 && it.y < h; it.w ||= it.b.offsetWidth || 80;
    }
    for (const it of [...this.items].sort((a, b) => b.y - a.y)) {
      it.el.classList.toggle('activa', this.app.sel === it.p); it.el.style.display = it.vis ? '' : 'none'; if (!it.vis) continue; let s = 26;
      for (let g = 0; g < 14; g++) { const c = put.find((o) => Math.abs(o.x - it.x) < (o.w + it.w) / 2 + 6 && Math.abs(o.t - (it.y - s)) < 25); if (!c) break; s = it.y - c.t + 26; }
      it.h += (s - it.h) * Math.min(1, dt * 10); put.push({ x: it.x, w: it.w, t: it.y - s });
      it.el.style.transform = `translate(${it.x.toFixed(1)}px,${it.y.toFixed(1)}px)`; it.stem.style.height = `${it.h.toFixed(1)}px`; it.b.style.bottom = `${it.h.toFixed(1)}px`;
    }
  }
}
