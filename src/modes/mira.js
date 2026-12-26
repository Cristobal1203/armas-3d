// Primera persona: la cámara mira por encima del arma y sigue al ratón, en el campo de tiro del arma y con su misión.
// El sitio lo pone `campo.js`; los blancos, `blancos.js`; las reglas, `mision.js`. Qué hay en cada uno lo dice `<arma>/datos/mision.js`.
import * as THREE from 'three';
import { W } from '../data/activa.js';
import { tween, cancel, ease } from '../core/tween.js';
import { sonido } from '../core/audio.js';
import { efectoDe } from '../data/efectos.js';
import { OBJETIVOS } from '../data/objetivos.js';
import { MISIONES } from '../data/misiones.js';
import { Mision } from './mision.js';
import { Arte, Blanco } from './blancos.js';
import { Campo } from './campo.js';
const ALTO = 12, HUECOS = 160, OBJ = OBJETIVOS[W.id], DEF = MISIONES[W.id], [GX, GY] = DEF.giro ?? [0.34, 0.17], [FONDO, TECHO, ANCHO] = DEF.tope, V = new THREE.Vector3(), X = new THREE.Vector3(1, 0, 0), M = new THREE.Matrix4(), OJO = new THREE.Vector3(...W.ojo), CADERA = new THREE.Vector3(OJO.x - 6, OJO.y + 5.6, -6.6);
const lienzo = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
export class Mira {
  constructor(app) {
    this.app = app; this.fija = 1; this.yaw = this.pitch = this.ty = this.tp = 0; this.fase = 0; this.base = new THREE.Quaternion(); this.iHueco = 0; this.reloj = 0; this.mision = new Mision(DEF); this.ojo = OJO.clone(); this.aum = 0; this.nd = { x: 0, y: 0 }; this.ancla = null; this.lente = document.getElementById('lente');
    this.alto = ALTO + OJO.y; this.suelo = this.alto - 160; const g = (this.sala = new THREE.Group()), h = (this.simple = new THREE.Group()), B = (o) => new THREE.MeshBasicMaterial({ fog: false, ...o }), pon = (geo, mat, x, y, z, ry = 0, rx = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, 0, 'YXZ'); h.add(m); return m; };
    const suelo = lienzo(256, 1024, (c) => { const d = c.createLinearGradient(0, 0, 0, 1024); d.addColorStop(0, '#3f4246'); d.addColorStop(0.5, '#34373a'); d.addColorStop(1, '#1f2123'); c.fillStyle = d; c.fillRect(0, 0, 256, 1024); for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${Math.random() > 0.5 ? '255,255,255' : '0,0,0'},.035)`; c.fillRect(Math.random() * 256, Math.random() * 1024, 2, 3); } c.fillStyle = '#7d705a'; for (const x of [40, 212]) c.fillRect(x, 0, 2, 1024); for (let y = 80; y < 1000; y += 184) c.fillRect(40, y, 174, 2); });
    const pared = lienzo(512, 256, (c) => { const d = c.createLinearGradient(0, 0, 0, 256); d.addColorStop(0, '#26282b'); d.addColorStop(0.45, '#4a4d52'); d.addColorStop(1, '#303236'); c.fillStyle = d; c.fillRect(0, 0, 512, 256); c.fillStyle = 'rgba(0,0,0,.35)'; for (let x = 0; x < 512; x += 32) c.fillRect(x, 0, 2, 256); for (let y = 0; y < 256; y += 32) c.fillRect(0, y, 512, 1); });
    { const L = FONDO + 60, x = L / 2 - 60, H = TECHO, y = this.suelo + H / 2; pon(new THREE.PlaneGeometry(ANCHO * 2, L), B({ map: suelo }), x, this.suelo, 0, -Math.PI / 2, -Math.PI / 2); pon(new THREE.PlaneGeometry(ANCHO * 2, H), B({ map: pared }), FONDO, y, 0, -Math.PI / 2);
    for (const s of [-1, 1]) { const p = pared.clone(); p.wrapS = THREE.RepeatWrapping; p.repeat.x = 3; pon(new THREE.PlaneGeometry(L, H), B({ map: p, color: 0x8f9296 }), x, y, s * ANCHO, s > 0 ? Math.PI : 0); } pon(new THREE.PlaneGeometry(L, ANCHO * 2), B({ color: 0x1b1c1e }), x, this.suelo + H, 0, 0, Math.PI / 2); for (let i = 0; i < 4; i++) pon(new THREE.PlaneGeometry(FONDO * 0.03, ANCHO), B({ color: 0xf6f0e2 }), FONDO * (0.25 + i * 0.2), this.suelo + H - 0.5, 0, 0, Math.PI / 2); } // galería sencilla: mientras carga el campo, o si los escenarios están apagados
    const arte = new Arte(OBJ); this.blancos = this.mision.metas.flatMap((m) => m.d.blancos.map((d, j) => new Blanco(d, m, j, arte, this.suelo, DEF.luz))); for (const b of this.blancos) g.add(b.raiz); this.central = this.blancos.find((b) => b.d.forma === 'hoja');
    Promise.all([OBJ.logo?.(), import('../ui/marca.js'), import('../data/banderas.js')]).then(([m, { juego }, b]) => { arte.marca(juego(m?.default, b)); app.despertar?.(); }).catch((e) => console.warn('Diana sin marca', e));
    const hu = (this.huecos = new THREE.InstancedMesh(new THREE.CircleGeometry(0.42, 14), B({ color: 0xffffff }), HUECOS)); hu.frustumCulled = false; hu.count = 0; g.add(hu);
    { const p = [], n = 22; for (let i = 0; i < n; i++) { const a = (i / n) * 6.283, q = 0.42 * (i % 2 ? 1.28 : 1.62 + 0.3 * Math.sin(i * 2.7)); p.push(new THREE.Vector2(Math.cos(a) * q, Math.sin(a) * q)); } this.cercos = new THREE.InstancedMesh(new THREE.ShapeGeometry(new THREE.Shape(p)), B({ color: 0xffffff }), HUECOS); this.cercos.frustumCulled = false; this.cercos.count = 0; g.add(this.cercos); } /* borde del agujero: papel rasgado, cerco gris del plomo o mancha en el acero */ g.add(h); g.visible = false; app.stage.scene.add(g); app.stage.noAO.add(g); this.campo = new Campo(app, this.alto - 60);
  }
  /** Altura exacta de lo que se usa para apuntar: el punto del visor montado o las miras de serie. */
  #linea() {
    let y = OJO.y; for (const id of ['visor', 'visor_h', 'aems', 'eotech', 'acog']) { const p = this.app.parts.get(id); if (!p?.root.visible) continue; for (const m of p.meshes) if (m.material.name === 'reticula') { m.geometry.computeBoundingBox(); m.geometry.boundingBox.getCenter(V).applyMatrix4(m.matrixWorld); this.app.group.worldToLocal(V); y = V.y; } } if (this.telescopio) y = W.mirilla.y * W.E - W.pivote[1]; this.ojo.set(OJO.x, y, 0); this.tubo = W.mirilla && this.ojo.clone().setX(W.mirilla.x * W.E - W.pivote[0]);
  }
  /** Lleva puesta la mira telescópica. */
  get telescopio() { return !!W.mirilla && this.app.parts.get(W.mirilla.pieza).root.visible; }
  get aumento() { return W.mirilla?.aumentos[this.aum]; }
  aumentar(d) { if (!this.telescopio) return; const l = W.mirilla.aumentos, n = Math.max(0, Math.min(l.length - 1, this.aum + d)); if (n !== this.aum) { this.aum = n; this.ancla = null; sonido.selector(); } this.app.ui.aviso(`Aumento: ${this.aumento.toLocaleString('es-ES')}×`, 1400); this.app.ui.refresh(); }
  /** Entra o sale de la imagen aumentada: la cámara pasa por delante del tubo y la retícula se dibuja encima. */
  #asomar() { const v = this.app.mode === 'mira' && this.telescopio && this.fija > 0.96, c = this.app.stage.camera; if (v !== this.dentro) { this.dentro = v; this.ancla = null; this.lente.hidden = !v; c.near = v ? Math.max(0.5, (W.bocaLarga[0] - this.tubo.x) + 1) : 0.5; c.fov = 50 - 18 * this.fija; c.updateProjectionMatrix(); } if (!v) return; const f = 32 / this.aumento; if (Math.abs(c.fov - f) > 1e-3) { c.fov = f; c.updateProjectionMatrix(); } this.lente.classList.toggle('tapada', !this.app.visor.abiertas); this.lente.style.setProperty('--golpe', `${(this.app.disparo.giro.x * 260).toFixed(1)}px`); }
  entrar() { const { app } = this, c = app.stage.camera; this.dentro = false; app.group.updateMatrixWorld(true); this.#linea(); this.yaw = this.pitch = this.ty = this.tp = 0; this.sala.visible = true; app.stage.sinMesa = true; app.rig.c.enabled = false; cancel('camara'); this.fija = 0; c.near = 0.5; c.fov = 50; c.updateProjectionMatrix(); this.apuntar(true); this.campo.precargar(); this.campo.update(0); this.limpiar(); sonido.ambiente(DEF.ambiente); }
  salir() { const c = this.app.stage.camera; cancel('apuntar'); this.dentro = false; this.lente.hidden = true; this.sala.visible = false; if (this.app.stage.suelo) this.app.stage.suelo.visible = true; this.campo.ver(false); this.campo.k = 0; sonido.ambiente(null); this.app.stage.sinMesa = false; this.app.rig.c.enabled = true; c.fov = 30; c.up.set(0, 1, 0); c.updateProjectionMatrix(); this.app.group.rotation.set(0, 0, 0); }
  /** Lo que aumenta la mira montada, sin contar la telescópica. */
  get zoom() { return this.si && !this.telescopio ? this.app.accesorios?.zoom ?? 1 : 1; }
  revisar() { if (this.app.mode === 'mira') { this.app.group.updateMatrixWorld(true); this.#linea(); } }
  get apuntando() { return this.si; }
  apuntar(v = !this.si) { this.si = v; if (v && this.app.visor.conTapas && !this.app.visor.abiertas) this.app.ui?.aviso('La mira está tapada: abre las tapas con la tecla M.'); const a = this.fija, b = v ? 1 : 0, c = this.app.stage.camera; sonido.roce(); tween(0.28, (k) => { this.fija = a + (b - a) * k; }, { key: 'apuntar', easing: ease.inOut }); this.app.ui?.refresh(); }
  mover(ndc) { this.nd = { x: ndc.x, y: ndc.y }; const z = this.zoom; if (z !== this.zAntes) { this.zAntes = z; this.ancla = null; } if (this.dentro || z > 1.5) { const k = 2.2 / (this.dentro ? this.aumento : z), a = (this.ancla ??= { x: ndc.x, y: ndc.y, ty: this.ty, tp: this.tp }), l = (v, m) => Math.max(-m, Math.min(m, v)); this.ty = l(a.ty - (ndc.x - a.x) * GX * k, GX * 1.2); this.tp = l(a.tp + (ndc.y - a.y) * GY * k, GY * 1.2); return; } this.ty = -ndc.x * GX; this.tp = ndc.y * GY; }
  update(dt) {
    const k = 1 - Math.exp(-dt * 14); this.fase += dt; const calma = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : this.dentro ? 0.16 : (1 - this.fija * 0.65) / this.zoom; { const c = this.app.stage.camera, z = (this.zv = (this.zv ?? 1) + (this.zoom - (this.zv ?? 1)) * (1 - Math.exp(-dt * 12))), f = 50 - (50 - 32 / z) * this.fija; if (!this.dentro && Math.abs(c.fov - f) > 1e-3) { c.fov = f; c.updateProjectionMatrix(); } } this.yaw += (this.ty - this.yaw) * k; this.pitch += (this.tp - this.pitch) * k; this.sy = Math.sin(this.fase * 0.9) * 0.0035 * calma; this.sp = Math.sin(this.fase * 1.35 + 1) * 0.0042 * calma;
    this.simple.visible = this.campo.k < 0.5; if (this.app.stage.suelo) this.app.stage.suelo.visible = false; if (this.app.ui?.modal) return; /* en pausa no corre nada de la misión */ this.reloj += dt; const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches; for (const b of this.blancos) b.update(dt, this.reloj, quieto); this.#levanta(this.mision.avanza(dt));
  }
  /** Coloca arma y cámara en cada fotograma. */
  colocar() {
    this.#asomar(); const { app } = this, D = app.disparo, g = app.group, P = D.pose, c = app.stage.camera, yaw = this.yaw + (this.sy ?? 0), pitch = this.pitch + (this.sp ?? 0); g.rotation.set(D.lado.x + P.rx, yaw + P.ry, pitch + D.giro.x * 0.8 + P.rz, 'YZX');
    g.position.set(P.x - D.atras.x * 1.4, P.y, P.z).applyQuaternion(g.quaternion).y += ALTO; const b = this.base.setFromEuler(new THREE.Euler(0, yaw, pitch + D.giro.x * 0.22, 'YZX'));
    (this.dentro ? c.position.copy(this.tubo) : c.position.lerpVectors(CADERA, this.ojo, this.fija)).applyQuaternion(b).y += ALTO; c.quaternion.setFromRotationMatrix(M.lookAt(V.set(0, 0, 0), X.clone().applyQuaternion(b), new THREE.Vector3(0, 1, 0)));
  }
  /** Lo primero que encuentra una recta: un blanco en pie o el sitio. */
  #rayo(o, d) { let t = Infinity, b = null; for (const q of this.blancos) { if (!q.vivo) continue; const k = (q.centro.x - o.x) / d.x; if (k > 0 && k < t && q.toca(V.copy(o).addScaledVector(d, k))) { t = k; b = q; } } const l = [(FONDO - o.x) / d.x, d.y < 0 ? (this.suelo - o.y) / d.y : (this.suelo + TECHO - o.y) / d.y, d.z ? (Math.sign(d.z) * ANCHO - o.z) / d.z : Infinity].filter((k) => k > 0), m = Math.min(...l); if (t > m) { t = m; b = null; } return { p: o.clone().addScaledVector(d, t), b, cielo: !b && DEF.cielo && d.y > 0 && t === l[1] }; }
  fondo(o, d) { return this.#rayo(o, d).p; }
  #levanta(metas) { for (const m of metas) for (const b of this.blancos) if (b.m === m) b.levanta(); }
  /** Adónde va la granada: donde se apunta. */
  destino() { this.app.group.updateMatrixWorld(true); return this.fondo(this.app.group.localToWorld(this.ojo.clone()), new THREE.Vector3(1, 0, 0).applyQuaternion(this.app.group.quaternion)); }
  /** Cuenta la granada: alcanza todo lo que tenga cerca. */
  granada(p, tipo) { const R = { explosiva: 90, practica: 45 }[tipo]; this.mision.dispara(); let n = 0; if (R) for (const b of this.blancos) if (b.vivo && b.centro.distanceTo(p) < R + b.r) { this.#acierta(b, b.centro.clone(), b.d.forma === 'hoja' ? 10 : undefined); n++; } if (!n) this.#levanta(this.mision.falla()); this.marcador(); }
  /** Un blanco responde, puntúa y, si toca, cierra su meta. */
  #acierta(b, p, n = b.vale(p)) {
    const { ui } = this.app, r = (b.acertado(), this.mision.acierta(b.m, b.j, n)); this.#levanta(r.vacia); if (b.d.forma !== 'hoja' || OBJ.acero) sonido.diana(b.d.vale > 10 ? 1.2 : 1); if (b.d.al === 'rompe') { this.app.efectos.esc = Math.max(1, p.x / 260); this.app.efectos.trozos(p, OBJ.plato.color); this.app.efectos.esc = 1; }
    ui?.mision.suma(r.vacia.includes(b.m) ? 'Orden equivocado' : `+${r.puntos}`, p, b.m.tipo); if (r.hecha) ui?.mision.hecha(r.hecha); if (r.cumplida) ui?.mision.cumplida(this.mision); if (r.todo) setTimeout(() => this.mision.todo && this.mision.fase !== 'fin' && this.app.mode === 'mira' && this.terminar(), 1600);
  }
  /** Cierra la misión y enseña el resultado. */
  terminar() { this.app.disparo.parar(true); this.app.ui.mision.final(this.mision.resultado(this.app.cfg.cronometro !== false)); }
  /** Agujero con el tamaño de la bala y el borde que deja. */
  #hueco(p, e, r) { const i = this.iHueco++ % HUECOS, s = (r / 21.4) * (e.calibre / 9) * (e.limpio ? 1 : 0.84) * (OBJ.acero ? 1.35 : 1), n = Math.min(HUECOS, this.iHueco); for (const [m, x, c, k] of [[this.cercos, 0.34, OBJ.acero ? 0xb9bdc2 : e.cerco, e.limpio && !OBJ.acero ? 0.76 : 1], [this.huecos, 0.42, OBJ.acero ? 0x7d8288 : 0x080808, 1]]) { m.setMatrixAt(i, M.makeRotationFromEuler(new THREE.Euler(i * 1.7, -Math.PI / 2, 0, 'YXZ')).scale(V.setScalar(s * k)).setPosition(p.x - x, p.y, p.z)); m.setColorAt(i, new THREE.Color(c)); m.count = n; m.instanceMatrix.needsUpdate = m.instanceColor.needsUpdate = true; } }
  /** Marca dónde da el tiro, según hacia dónde apunta el arma en ese instante. */
  impacto() {
    const { app } = this; if (app.mode !== 'mira') return; app.group.updateMatrixWorld(true); const e = (this.dentro ? 0.0003 : this.si ? 0.0022 / this.zoom : 0.014) * (app.accesorios?.dispersion(this.si) ?? 1) * Math.sqrt(Math.random()), a = Math.random() * 6.28, o = app.group.localToWorld(this.ojo.clone()), d = new THREE.Vector3(1, Math.sin(a) * e + (app.equipo.valor.alza === '200' ? 0.012 : 0), Math.cos(a) * e).applyQuaternion(app.group.quaternion).clone(); this.mision.dispara();
    const m = app.equipo.municion, cal = app.equipo.calibre, ef = efectoDe(cal, m), boca = app.group.localToWorld(app.disparo.boca.clone()), llega = (fin, que) => { const f = () => { app.efectos.esc = Math.max(1, fin.x / 260); app.efectos.impacto(fin.clone(), cal, m, que); app.efectos.esc = 1; }; if (ef.traza) app.efectos.trazar(boca, fin, 0.13, { color: ef.traza, op: ef.tenue ? 0.25 : 1, grosor: ef.fuerza, estela: ef.tenue ? 0 : 0.7, fin: f }); else app.efectos.luego(Math.min(0.09, 12 / m.vel), f); };
    const { p, b, cielo } = this.#rayo(o, d), hoja = b?.d.forma === 'hoja', acero = b && (!hoja || OBJ.acero); if (hoja) this.#hueco(p, ef, b.r); if (!cielo) llega(p, acero ? 'acero' : b ? 'papel' : 'pared'); if (b) this.#acierta(b, p); else this.#levanta(this.mision.falla()); this.marcador();
  }
  get puntos() { return this.mision.puntos; } get tiros() { return this.mision.tiros; } get dieces() { return this.mision.dieces; }
  /** Empieza la misión otra vez, con los blancos en pie y la hoja limpia. */
  limpiar() { this.mision.reiniciar(); const l = this.mision.metas; for (const b of this.blancos) { b.m = l.find((m) => m.d.blancos.includes(b.d)); b.levanta(); } this.iHueco = this.huecos.count = this.cercos.count = 0; this.app.ui?.mision.nueva(); this.marcador(); }
  marcador() { this.app.ui?.mision.pinta(); }
}
