import { guardar } from './core/guardado.js';
import '@fontsource-variable/archivo/wdth.css';
import './ui/style.css';
import * as THREE from 'three';
import { acceleratedRaycast, computeBoundsTree } from 'three-mesh-bvh';
import { Stage, LUCES, CALIDADES } from './core/stage.js';
import { Escenario } from './escenarios/escenario.js';
import { loadModel, AZUL, LATON } from './core/model.js';
import { CameraRig, VISTAS } from './core/camera.js';
import { Physics } from './core/physics.js';
import { tween, cancel, updateTweens, ease, isActive, hayActivos } from './core/tween.js';
import { Visor } from './modes/visor.js';
import { setSound, sonido, cargarSonidos } from './core/audio.js';
import { Puzzle } from './modes/puzzle.js';
import { Armado } from './modes/armado.js';
import { Labels } from './modes/labels.js';
import { Disparo } from './modes/disparo.js';
import { UI } from './ui/ui.js';
import { W } from './data/activa.js';
import { Equipo } from './modes/equipo.js';
import { Manos } from './modes/manos.js';
import { Mira } from './modes/mira.js';
import { Lanza } from './modes/lanza.js';
import { Estudio } from './modes/estudio.js';
import { Accesorios } from './modes/accesorios.js';
import { Cargadores } from './modes/cargadores.js';
import { montaje, enArma } from './core/cargador.js';
const { MODOS, CARGADORES, INCL, piezasDe, primero } = W;

THREE.Mesh.prototype.raycast = acceleratedRaycast; THREE.BufferGeometry.prototype.computeBoundsTree = computeBoundsTree;
const AJUSTES = { calidad: 'alta', sombras: true, ao: true, bloom: true, escenario: true, sonido: true, destello: true, fallos: 'pocas', fps: false, cronometro: true, orden: true, luz: null };

class App {
  constructor() {
    this.canvas = document.getElementById('escena'); this.mode = 'menu'; this.sel = null; this.hover = null; this.sep = 1; this.sepNow = 0; this.auto = true; this.linterna = false; this.modo = W.modo; this.restos = new Map(); this.conSelector = true; this.conCargador = true;
    try { this.cfg = { ...AJUSTES, ...JSON.parse(localStorage.getItem('sim19x.ajustes')) }; } catch { this.cfg = { ...AJUSTES }; } if (!CALIDADES[this.cfg.calidad]) this.cfg.calidad = AJUSTES.calidad;
  }
  async init() {
    const bar = document.querySelector('#carga b'), man = new THREE.LoadingManager(); man.onProgress = (_, a, t) => (bar.style.width = `${Math.round((a / t) * 90)}%`);
    this.stage = new Stage(this.canvas); this.rig = new CameraRig(this.stage.camera, this.canvas);
    const [, m] = await Promise.all([this.stage.build(man), loadModel(man, this.stage.renderer)]);
    this.group = m.group; this.group.rotation.order = 'YZX'; this.parts = m.parts; this.piezas = [...m.parts.values()].filter((p) => !p.opcional); this.stage.scene.add(this.group); this.group.position.y = 11;
    for (const p of this.parts.values()) for (const o of p.meshes) if (o.name !== 'resorte') o.geometry.boundsTree ?? o.geometry.computeBoundsTree();
    // Cargador puesto en el arma: cada modelo se monta la primera vez que se usa
    this.modelo = m.modelo; this.montajes = new Map([[primero, m.serie]]); m.serie.arma = { cargador: this.parts.get('cargador').nodo, base: this.parts.get('base').nodo }; this.cargador = primero; this.recamara = W.abierto ? 0 : 1; this.#fichaCargador(m.serie.spec); this.equipo = new Equipo(this); this.visor = new Visor(this); this.equipo.calibrar(m.serie.spec);
    this.physics = await Physics.create(new Map(this.piezas.map((p) => [p.id, p]))); this.puzzle = new Puzzle(this); this.armado = new Armado(this); this.labels = new Labels(this, document.getElementById('etiquetas'));
    // Haz de la linterna, unido a la pieza para que la siga en todos los modos
    const L = this.parts.get('linterna') ?? { half: { x: 0 }, root: this.group }, haz = (this.haz = new THREE.SpotLight(0xfff4dc, 0, 0, 0.42, 0.7, 0)); haz.position.set(L.half.x - 0.1, W.curva ? 0 : -0.55, 0); haz.target.position.set(30, -9, 0); L.root.add(haz, haz.target);
    // Pasador del selector: se desliza de lado a lado, en cualquier modo
    if (W.quitaSelector && this.parts.get('selector').root.getObjectByName('selector_pasador')) { const S = this.parts.get('selector'); this.pasador = new THREE.Group(); S.root.children[0].add(this.pasador); this.pasador.add(S.root.getObjectByName('selector_pasador')); this.pasador.position.z = MODOS[this.modo].lado; } else if (!W.quitaSelector) this.equipo.girar(this.modo);
    m.serie.poner(m.serie.spec.cap - (W.abierto ? 0 : 1)); this.disparo = new Disparo(this); this.manos = new Manos(this); this.mira = new Mira(this); this.accesorios = new Accesorios(this); this.lanza = new Lanza(this); this.coleccion = new Cargadores(this, m.modelo); this.centro = { x: 0, y: 0, z: 0 }; this.equipo.aplicar(0); if (!this.equipo.cabe(m.serie.spec)) { this.montar(this.equipo.apto(primero)); this.montaje.poner(this.montaje.spec.cap - 1); } this.medir();
    this.foto = new Estudio(this); this.ui = new UI(this); this.disparo.vestir(); setSound(this.cfg.sonido); this.sonidos = cargarSonidos(); if (this.cfg.luz) this.stage.aplicarLuz(this.cfg.luz); this.applyQuality(); this.#input();
    this.escenario = new Escenario(this); this.menu(true); this.group.updateMatrixWorld(true); this.stage.calentar(); this.despertar(4000); for (const e of ['pointermove', 'pointerdown', 'pointerup', 'wheel', 'keydown', 'keyup', 'click', 'change', 'input', 'resize', 'focus']) addEventListener(e, () => this.despertar(), { capture: true, passive: true }); bar.style.width = '100%';
    this.last = performance.now(); this.stage.renderer.setAnimationLoop(() => this.frame()); setTimeout(() => document.getElementById('carga').classList.add('fuera'), 250); setTimeout(() => this.escenario.precargar(), 900);
  }
  save() { this.cfg.luz = this.stage.luz; guardar('sim19x.ajustes', JSON.stringify(this.cfg)); }
  applyQuality() { const c = this.cfg, base = { baja: 0, media: 0, alta: 1, ultra: 1 }[c.calidad]; this.stage.setQuality(c.calidad, { sombras: c.sombras, ao: c.ao && !!base, bloom: c.bloom && c.calidad !== 'baja' }); }
  setLight(preset) { const { nombre, ...l } = LUCES[preset]; this.stage.aplicarLuz({ ...l, preset }); this.save(); }

  // ---- Medidas y encuadre ----
  get montaje() { return this.montajes.get(this.cargador); }
  /** Con el arma en la mano o en la mesa, se puede disparar y manejar. */
  get tirando() { return this.mode === 'exhibicion' || this.mode === 'mira'; }
  /** Caja que ocupan las piezas montadas, separadas `k` veces. */
  caja(k = 0) { const b = new THREE.Box3(), a = new THREE.Vector3(), c = new THREE.Vector3(); for (const p of this.parts.values()) { if (!this.equipo.montada(p.id) || (p.id === 'selector' && !this.conSelector)) continue; a.copy(p.home).addScaledVector(c.set(...p.explode), k); p.loc ? b.expandByPoint(c.copy(a).add(p.loc.min)).expandByPoint(c.copy(a).add(p.loc.max)) : b.expandByPoint(c.copy(a).sub(p.half)).expandByPoint(c.copy(a).add(p.half)); } return b; }
  /** Caja real de una pieza respecto a su sitio: los cargadores de tambor no son simétricos. */
  medida(p) { const b = new THREE.Box3(), q = new THREE.Box3(), m = new THREE.Matrix4(); p.root.updateWorldMatrix(true, true); const inv = p.root.matrixWorld.clone().invert(); for (const o of p.meshes) { if (o.isInstancedMesh) continue; o.geometry.computeBoundingBox(); b.union(q.copy(o.geometry.boundingBox).applyMatrix4(m.multiplyMatrices(inv, o.matrixWorld))); } return b.isEmpty() ? null : b; }
  /** Centro del arma: gira sobre él, no sobre un punto cualquiera. */
  medir() { const b = this.caja(), c0 = this.centro, c = b.getCenter(new THREE.Vector3()); this.pie = b.min.y; this.caj = b; if (!this.medido) { this.medido = true; this.centro = { x: c.x, y: c.y, z: c.z }; return; } const { x, y, z } = c0; tween(0.6, (k) => (this.centro = { x: x + (c.x - x) * k, y: y + (c.y - y) * k, z: z + (c.z - z) * k }), { key: 'centro' }); }
  /** Altura a la que flota sobre la mesa. */
  get alto() { return this.mode === 'despiece' ? 4.2 - this.caja(1).min.y : this.mode === 'exhibicion' ? this.vuelo : 2.6 - this.pie; }
  /** En exhibición la altura es fija y deja hueco para sacar el cargador más largo: el arma no salta al cambiarlo. */
  get vuelo() { return Math.max(6 - W.bajo, 2.6 - this.pie); }
  encuadreSuave(soloSiCambia) { if (this.mode !== 'exhibicion' && this.mode !== 'despiece') return; const b = this.alto, a = this.group.position.y; if (soloSiCambia && Math.abs(a - b) < 0.05 && !this.fueraDeSitio && Math.abs((this.pieVisto ?? this.pie) - this.pie) < 0.4) return; this.fueraDeSitio = false; this.#encuadre(); this.rig.reset(); tween(0.6, (k) => (this.group.position.y = a + (b - a) * k), { key: 'grupo' }); }
  /** Muestra los demás cargadores sobre la mesa para cambiarlos a mano. */
  bandeja(v) { if (this.mode !== 'exhibicion' || !!this.coleccion.puesta === v) return; this.coleccion.bandeja(v); this.fueraDeSitio = true; if (v) { this.auto = false; const s = this.stage.camera.position.z >= 0 ? 1 : -1; this.rig.ancho = 1.95 * Math.max(1, Math.min(72, this.coleccion.total * (W.curva ? W.E : 0.72)) / 58); const g = this.group, r0 = Math.atan2(Math.sin(g.rotation.y), Math.cos(g.rotation.y)); tween(0.7, (k) => (g.rotation.y = r0 * (1 - k)), { key: 'grupo' }); const t = this.alto + this.caj.max.y; this.rig.fly(new THREE.Vector3(0, t * 0.4, s * 4), [0, 0.42, s], Math.max(82, t * 2.95), 0.8); } }
  guardarResto() { const n = this.montaje.n; n > 0 && n < this.montaje.spec.cap ? this.restos.set(this.cargador, n) : this.restos.delete(this.cargador); }

  // ---- Modos ----
  /** Lleva todas las piezas a su sitio y la maqueta a su altura. */
  #reunir(y, dur = 0.9) {
    this.manos.parar(); this.disparo.parar(); this.lanza.parar(); this.efectos.parar(); if (this.mode === 'mira') this.mira.salir(); this.foto?.salir(); if (this.coleccion.puesta) this.coleccion.bandeja(false); if (this.coleccion.raiz.visible) this.coleccion.salir(); this.group.visible = true; this.#verPuestos(); this.labels.poner('arma');
    if (this.mode === 'reconstruccion' || this.puzzle.estado !== 'espera') { this.puzzle.exit(); this.equipo.deSerie(false); const c = new THREE.Vector3(-this.centro.x, y, -this.centro.z); for (const p of this.parts.values()) if (!p.opcional) p.root.position.sub(c); this.group.position.copy(c); }
    const y0 = this.group.position.y, r0 = Math.atan2(Math.sin(this.group.rotation.y), Math.cos(this.group.rotation.y));
    tween(dur, (k) => { this.group.position.y = y0 + (y - y0) * k; this.group.rotation.y = r0 * (1 - k); }, { key: 'grupo' });
  }
  #separar(k, dur = 1.15) {
    let i = 0;
    for (const p of this.parts.values()) {
      const p0 = p.root.position.clone(), q0 = p.root.quaternion.clone(), p1 = p.home.clone().addScaledVector(new THREE.Vector3(...p.explode), k), q1 = new THREE.Quaternion();
      tween(dur, (t) => { p.root.position.lerpVectors(p0, p1, t); p.root.quaternion.slerpQuaternions(q0, q1, t); }, { key: `p:${p.id}`, delay: dur ? (i++ % 7) * 0.03 : 0 });
    }
    this.sepNow = k;
  }
  /** Regresa una pieza a su lugar con un rebote suave. */
  #volver(p, k, dur = 0.55) { const p0 = p.root.position.clone(), p1 = p.home.clone().addScaledVector(new THREE.Vector3(...p.explode), k); tween(dur, (t) => p.root.position.lerpVectors(p0, p1, t), { key: `p:${p.id}`, easing: ease.back }); }
  /** Deja las piezas separadas `k` y el deslizador en su sitio, sin saltos. */
  asentar(k, dur = 0.6) { this.sep = k; this.#separar(k, dur); }
  setSep(k) { this.armado?.parar(false); this.sep = k; if (this.mode === 'despiece') this.#separar(k, 0); }
  menu(instant) {
    this.armado?.parar(false);     this.equipo.deSerie(false); this.medir(); this.#reunir(2.6 - this.pie, instant ? 0 : 0.9); if (!instant) this.#separar(0); this.mode = 'menu'; this.select(null); this.stage.plato && (this.stage.plato.visible = true);
    this.#encuadre([0.75, 0.24, -1]); this.rig.reset(instant ? 0 : 1.2); this.#desplazar(1); this.ui.setMode('menu');
  }
  /** Reserva sitio para el texto del menú (fracción) o para el panel lateral (píxeles). */
  #desplazar(menu, panel = 0, ancho = 1.5) { this.shift = menu; this.panel = panel; this.rig.margen = panel; this.rig.ancho = ancho; }
  #verPuestos() { this.equipo.mostrar(); if (this.parts.has('selector')) this.parts.get('selector').root.visible = this.conSelector; for (const k of ['cargador', 'base']) this.parts.get(k).root.visible = this.conCargador; }
  /** Altura extra para que un cargador largo no toque la mesa. */
  get sube() { return W.sube(this.montaje.spec); }
  exhibicion() { this.armado?.parar(false); this.equipo.deSerie(false); this.medir(); this.#reunir(this.vuelo); this.#separar(0); this.mode = 'exhibicion'; this.select(null); this.stage.plato.visible = true; this.#desplazar(0, 210, 1.1); this.#encuadre(); this.rig.reset(); this.ui.setMode('exhibicion'); }
  /** Primera persona: apuntar con las miras, disparar y recargar. */
  primera() { this.armado?.parar(false); this.equipo.deSerie(false); this.medir(); this.#reunir(2.6 - this.pie, 0); this.#separar(0, 0); cancel('grupo'); for (const p of this.parts.values()) { cancel(`p:${p.id}`); p.root.position.copy(p.home); } this.select(null); this.mode = 'mira'; this.stage.plato.visible = false; this.#desplazar(0); this.sx = this.sy = 0; this.mira.entrar(); this.ui.setMode('mira'); }
  /** Estudio fotográfico: el arma tal como está configurada, con luces y fondo propios. */
  estudio() { this.foto.anotar(); this.armado?.parar(false); this.equipo.deSerie(false); this.medir(); cancel('centro'); { const c = this.caj.getCenter(new THREE.Vector3()); this.centro = { x: c.x, y: c.y, z: c.z }; } this.#reunir(2.6 - this.pie, 0); this.#separar(0, 0); cancel('grupo'); for (const p of this.parts.values()) { cancel(`p:${p.id}`); p.root.position.copy(p.home); p.root.quaternion.identity(); } this.select(null); this.mode = 'estudio'; this.stage.plato.visible = false; this.#desplazar(0); this.ui.setMode('estudio'); this.foto.entrar(); this.ui.refresh(); }
  #encuadre(dir) { this.pieVisto = this.pie; const d = this.mode === 'despiece', b = d ? this.caja(1) : this.caj, c = b.getCenter(new THREE.Vector3()), h = b.getSize(new THREE.Vector3()).multiplyScalar(0.5); this.rig.encuadrar([d ? c.x - this.centro.x : 0, this.alto + c.y, d ? c.z - this.centro.z : 0], d ? h.x * 0.95 : Math.hypot(h.x, h.z), h.y, dir ?? (d ? [0.42, 0.3, 1] : this.escenario?.quiere ? [0.6, 0.085, -1] : [0.75, 0.3, -1])); }
  cargadores() { this.armado?.parar(false); this.#reunir(2.6 - this.pie, 0); this.#separar(0, 0); this.group.visible = false; this.mode = 'cargadores'; this.select(null); this.stage.plato.visible = false; this.#desplazar(0, 210, 1.15); this.ui.setMode('cargadores'); this.coleccion.entrar(); }
  despiece() { this.armado?.parar(false); this.equipo.deSerie(false); this.medir(); this.#reunir(4.2 - this.caja(1).min.y); this.#separar(this.sep); this.mode = 'despiece'; this.select(null); this.stage.plato.visible = false; this.#desplazar(0, 210, 1.2); this.#encuadre(); this.rig.reset(); this.ui.setMode('despiece'); }
  /** Muestra la preparación del desafío. */
  prepararReto() { this.armado?.parar(false); this.conCargador = true; this.equipo.deSerie(true); if (this.cargador !== primero) this.montar(primero); this.#reunir(11); this.medir(); for (const k of ['selector', 'cargador', 'base']) if (this.parts.has(k)) this.parts.get(k).root.visible = true; /* el reto usa siempre las piezas de serie */ this.#separar(0); this.mode = 'preparar'; this.select(null); this.#desplazar(0); this.stage.plato.visible = false; this.#encuadre(); this.rig.reset(); this.ui.setMode('preparar'); }
  empezar(dif) {
    this.manos.parar(); if (this.mode === 'mira') this.mira.salir(); this.conCargador = true; this.equipo.deSerie(true); if (this.cargador !== primero) this.montar(primero); if (this.coleccion.raiz.visible) this.coleccion.salir(); this.group.visible = true; for (const k of ['selector', 'cargador', 'base']) if (this.parts.has(k)) this.parts.get(k).root.visible = true;
    this.disparo.parar(); if (this.puzzle.estado !== 'espera') this.puzzle.stopFx(); cancel('grupo'); this.select(null); this.mode = 'reconstruccion'; this.dif = dif; this.stage.plato.visible = false; this.#desplazar(0, 210, 1.62);
    this.puzzle.setTool('mano'); this.puzzle.start(dif, this.cfg.cronometro); this.rig.ancho = 1.76; this.rig.setHome([0, 8.6, 3], 94, [0, 0.64, 1]); this.rig.reset(1.3); this.ui.setMode('reconstruccion');
  }
  juntar() { this.armado.parar(false); this.sep = 0; this.#separar(0); this.ui.refresh(); }
  abrir() { this.armado.parar(false); this.sep = 1; this.#separar(1); this.ui.refresh(); }
  vista(id) {
    if (id === 'canon') { // de frente a la boca, para mirar por dentro
      if (this.mode !== 'exhibicion') return; this.select(null); this.auto = false; const r = Math.atan2(Math.sin(this.group.rotation.y), Math.cos(this.group.rotation.y)), b0 = this.equipo.silenciado ? W.bocaLarga : W.boca, b = [b0[0] + this.equipo.alarga, b0[1], b0[2]]; tween(0.9, (k) => (this.group.rotation.y = r * (1 - k)), { key: 'grupo' });
      this.rig.fly(new THREE.Vector3(b[0] - this.centro.x, this.group.position.y + b[1], -this.centro.z), [1, 0.022, 0.018], 4.6, 1.1); return this.ui.refresh();
    }
    if (this.mode === 'cargadores') this.coleccion.alinear();
    if (this.sel && ['exhibicion', 'despiece', 'cargadores'].includes(this.mode)) { // con una pieza elegida, la vista se centra en ella
      const p = this.sel, g = p.mag?.grupo, t = g ? this.coleccion.meta(p).add(g.position) : p.root.position.clone().add(new THREE.Vector3(-this.centro.x, this.group.position.y, -this.centro.z)); this.auto = false; const r = this.group.rotation.y; if (!g) tween(0.9, (k) => (this.group.rotation.y = r * (1 - k)), { key: 'grupo' }); this.rig.foco = t.clone(); this.rig.fly(t, VISTAS[id][1], Math.max(2.6, p.radius * 4.8), 0.9); return this.ui.refresh();
    }
    if (this.mode === 'exhibicion') { this.auto = false; const r0 = Math.atan2(Math.sin(this.group.rotation.y), Math.cos(this.group.rotation.y)); tween(0.9, (k) => (this.group.rotation.y = r0 * (1 - k)), { key: 'grupo' }); } this.rig.view(id); this.ui.refresh(); }
  // ---- Cargador y munición del juego ----
  /** Tiros disponibles: los del cargador puesto más el de la recámara, que se queda en el arma al cambiar de cargador. */
  get balas() { return (this.conCargador ? this.montaje.n : 0) + this.recamara; }
  montar(id, n) {
    const spec = CARGADORES.find((c) => c.id === id); this.equipo.paraCargador(spec); if (!this.montajes.has(id)) { const m = montaje(spec, this.modelo), { base, ...resto } = m.piezas; m.arma = { cargador: enArma(...Object.values(resto)), base: enArma(base) }; this.montajes.set(id, m); }
    const m = this.montajes.get(id); for (const k of ['cargador', 'base']) { const p = this.parts.get(k); p.montar(m.arma[k]); for (const o of p.meshes) if (o.material.transparent) this.stage.noAO.add(o); p.loc = this.medida(p); }
    const cal = this.equipo.calibre; this.cargador = id; m.poner(n ?? spec.cap); this.#fichaCargador(spec); this.equipo.calibrar(spec); if (cal !== this.equipo.calibre) this.recamara = 0; /* otro calibre: el cartucho anterior no sirve */ m.tipo?.(this.equipo.municion.tipo, this.equipo.municion); this.medir(); const lim = W.limites?.[spec.cal]; if (lim && !lim.includes(this.modo)) this.setModo('semi'); if (this.ui && cal !== this.equipo.calibre) this.ui.aviso(`Calibre: ${W.calibres[spec.cal]}.`); if (this.ui) { this.ui.dato = null; this.ui.refresh(); }
  }
  /** La ficha de la pieza «Cargador» describe el modelo puesto. */
  #fichaCargador(s) { Object.assign(this.parts.get('cargador'), { acabado: s.acabado, texto: s.texto, datos: [['Modelo puesto', s.nombre], ...s.datos] }); const b = piezasDe(s).find((p) => p.id === 'base'); Object.assign(this.parts.get('base'), { acabado: b.acabado ?? s.acabado, texto: b.texto, funcion: b.funcion, datos: b.datos }); }
  /** Saca el cargador del arma, con los cartuchos que le queden, o lo vuelve a meter. */
  setCargador(v) {
    if (!['exhibicion', 'despiece', 'mira'].includes(this.mode) || v === this.conCargador || this.manos.ocupado) return; if (this.tirando) return v ? this.manos.recargar(this.cargador, this.montaje.n) : this.manos.expulsar(); this.bandeja(false); this.disparo.soltar(); cancel('p:cargador'); cancel('p:base'); if (['cargador', 'base'].includes(this.sel?.id)) this.select(null); this.conCargador = v;
    const P = ['cargador', 'base'].map((k) => this.parts.get(k)), d = new THREE.Vector3(-Math.sin(INCL), -Math.cos(INCL), 0), en = P.map((p) => p.home.clone().addScaledVector(new THREE.Vector3(...p.explode), this.sepNow)), pon = (k) => P.forEach((p, i) => p.root.position.copy(en[i]).addScaledVector(d, k * 7)); for (const p of P) p.root.visible = true; if (v) pon(1); else { sonido.boton(); sonido.sacar(); }
    tween(0.4, (k) => pon(v ? 1 - k : k), { key: 'p:cargador', easing: v ? ease.out : ease.inOut, onDone: () => { pon(0); if (v) { sonido.meter(); this.montaje.vivo.sacudir(8); for (const p of P) p.flash(LATON, 0.5); } else for (const p of P) p.root.visible = false; } }); this.ui.refresh(); this.ui.aviso(v ? 'Cargador puesto.' : this.recamara ? 'Cargador fuera: queda un cartucho en la recámara y puedes dispararlo.' : 'Cargador fuera.');
  }
  recargar() { if (!this.tirando) return; this.select(null); this.restos.delete(this.cargador); this.manos.recargar(this.cargador); }
  ponerCargador(id) {
    if (!CARGADORES.some((c) => c.id === id)) return; if (this.mode === 'cargadores') { this.conCargador = true; return this.montar(id); } if (id === this.cargador && this.conCargador) return; this.select(null);
    if (this.tirando) return this.manos.recargar(id); this.montar(id); if (!this.conCargador) this.setCargador(true); this.encuadreSuave();
  }
  /** Sale el cartucho de la recámara, disparado o a mano. */
  gastar() { this.recamara = 0; this.ui.balas(); }
  /** Al cerrarse, sube a la recámara el siguiente cartucho del cargador. */
  alimentar() { if (W.abierto || this.recamara || !this.conCargador || this.montaje.n < 1) return false; this.montaje.gastar(); this.recamara = 1; this.ui.balas(); return true; }
  /** Un cartucho del cargador que se pierde sin llegar a la recámara. */
  perder() { this.montaje.gastar(); this.ui.balas(); }
  /** Acerca (f < 1) o aleja (f > 1) hacia el centro de la vista. */
  acercar(f) { const h = f < 1 && this.alcance(null); if (h) this.rig.apoyar(h.point); this.rig.escalar(f, h ? 0.9 : 0.35); }

  setLinterna(v) { if (!this.parts.has('linterna')) return; if (v && !this.equipo.montada('linterna')) { if (['preparar', 'reconstruccion'].includes(this.mode)) return; /* el reto usa solo las piezas de serie */ const e = W.equipo.find((q) => q.opciones.some(([o]) => o === 'linterna')); this.equipo.elegir(e.id, 'linterna'); } this.linterna = v; for (const m of this.parts.get('linterna').meshes) if (/^(led|lente)$/.test(m.material.name)) { m.material.emissive.set(v ? 0xfff0cf : 0); m.material.emissiveIntensity = v ? 6 : 0; if (m.material.name === 'lente') m.material.opacity = v ? 0.75 : 0.2; } this.ui.refresh(); }

  // ---- Selección ----
  /** Cómo dispara ahora: sin el selector puesto, un tiro por pulsación. */
  get tiro() { const m = this.conSelector ? this.modo : 'semi'; return W.variante?.(m, this.equipo.valor) ?? m; }
  /** Pone o quita el selector: sale hacia atrás y desaparece, o vuelve y encaja. */
  setSelector(v) {
    if (!W.quitaSelector || !['exhibicion', 'despiece', 'mira'].includes(this.mode) || v === this.conSelector) return; this.disparo.parar(true); this.conSelector = v; const p = this.parts.get('selector'); if (this.sel === p) this.select(null); cancel('p:selector');
    const b = p.home.clone().addScaledVector(new THREE.Vector3(...p.explode), this.sepNow), f = b.clone().add(new THREE.Vector3(-7, 2.2, 0)), [de, a] = v ? [f, b] : [p.root.position.clone(), f]; p.root.visible = true; if (v) p.root.position.copy(f); else sonido.selector();
    tween(0.6, (k) => p.root.position.lerpVectors(de, a, k), { key: 'p:selector', onDone: () => { if (v) { sonido.encaje(); p.flash(LATON, 0.9); } else { p.root.visible = false; p.root.position.copy(b); } } });
    this.ui.refresh(); this.ui.aviso(v ? `Selector puesto: ${MODOS[this.modo].nombre}.` : 'Selector quitado: semiautomático, un tiro por pulsación.');
  }
  /** Cambia el modo del selector y desliza su pasador. `mirar` acerca la cámara a la parte trasera. */
  setModo(m, mirar) {
    if (!MODOS[m]) return; if (W.limites?.[this.equipo.calibre] && !W.limites[this.equipo.calibre].includes(m)) return this.ui.aviso(`En ${W.calibres[this.equipo.calibre]} solo existe la carabina semiautomática.`); if (!this.conSelector) return this.ui.aviso('Pon el selector para cambiar de modo (tecla Z).'); if (m !== this.modo) this.disparo.parar(true); if (m !== this.modo) { if (W.abierto && m === 'seguro' && this.tirando && !this.disparo.abierta) this.disparo.quedar(); this.modo = m; sonido.selector(); this.equipo.girar(m, 0.22); if (W.desamartilla && m === 'seguro' && this.disparo.armado) this.disparo.dejarMartillo(false, 0.09); this.parts.get('selector').flash(LATON, 0.5);
      if (this.pasador) { const a = this.pasador.position.z, b = MODOS[m].lado; tween(0.3, (t) => (this.pasador.position.z = a + (b - a) * t), { key: 'pasador', easing: ease.back }); } this.ui?.aviso(`Selector: ${MODOS[m].nombre}`); }
    if (mirar && this.mode === 'exhibicion') { this.auto = false; const p = this.parts.get('selector'), d = new THREE.Vector3(...(W.curva ? [-0.15, 0.05, W.ladoSelector ?? -1] : [-1, 0.3, -0.3])).applyAxisAngle(new THREE.Vector3(0, 1, 0), this.group.rotation.y); this.rig.fly(p.world(), d.toArray(), 13, 0.9); }
    this.ui.refresh();
  }
  ciclarModo(mirar) { const k = Object.keys(MODOS).filter((q) => W.limites?.[this.equipo.calibre]?.includes(q) ?? true); if (k.length < 2 && W.abatible) return this.disparo.armado ? this.manos.alternarMartillo() : this.ui.aviso('El martillo ya está abajo. El gatillo lo levantará al disparar.'); /* sin seguro, la palanca solo desamartilla */ if (W.quitaSelector && k.length < 2) return this.ui.aviso(this.conSelector ? 'El selector es fijo: siempre dispara en automático. Quítalo (tecla Z) para volver a semiautomático.' : 'Sin el selector dispara un tiro por pulsación. Ponlo (tecla Z) para volver a automático.'); if (k.length < 2) return this.ui.aviso('Solo dispara en semiautomático: un tiro por pulsación.'); this.setModo(k[(k.indexOf(this.modo) + 1) % k.length], mirar); }
  select(p) { if (this.sel === p) return; if (p && !p.root.visible) return; const prev = this.sel; const D = this.disparo, fija = (q) => (D.abierta || D.fallo) && (W.tira.includes(q.id) || /^reten/.test(q.id)); /* abierta o atascada, la corredera se queda donde está */ if (p) D.parar(true); this.sel = p; if (this.mode === 'exhibicion') { if (prev && !prev.mag && !fija(prev)) this.#volver(prev, 0); if (p && !fija(p)) this.#volver(p, ['armazon', 'cajon'].includes(p.id) ? 0 : 0.55); } if (this.mode === 'cargadores') this.coleccion.asomar(prev, p); if (this.mode === 'reconstruccion' && this.puzzle.estado === 'jugando') this.puzzle.onSelect(prev); this.ui?.refresh(); }
  focus(p) { this.select(p); if (this.mode === 'exhibicion') { this.auto = false; this.ui.refresh(); } this.rig.focus(p.world(), p.radius); }

  #input() {
    const el = this.canvas, ray = new THREE.Raycaster(); ray.firstHitOnly = true; const ndc = new THREE.Vector2(); let down = null, botones = 0;
    const at = (e) => ndc.set((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2);
    const alcance = (this.alcance = (e) => { ray.setFromCamera(e ? at(e) : ndc.set(0, 0), this.stage.camera); return ray.intersectObjects(this.visibles.map((p) => p.root), true).find((i) => i.object.isMesh && i.object.visible) ?? null; }), pick = (e) => alcance(e)?.object.userData.part ?? null;
    // Zoom hacia el punto señalado: el centro de giro pasa a la superficie y la cámara se detiene justo antes de tocarla
    el.addEventListener('wheel', (e) => { if (this.mode === 'mira') { e.preventDefault(); return e.stopImmediatePropagation(); } if (this.puzzle.arrastre || e.deltaY >= 0) return; const h = alcance(e); if (!h) return; cancel('camara'); if (h.distance < 0.75) { e.preventDefault(); e.stopImmediatePropagation(); return; } this.rig.apoyar(h.point); }, { capture: true, passive: false });
    el.addEventListener('pointerdown', (e) => {
      botones = e.buttons; down = { x: e.clientX, y: e.clientY, b: e.button }; if (e.button === 0 && (this.mode === 'despiece' || (this.mode === 'cargadores' && this.coleccion.abierto))) { const p = pick(e); if (p) { if (this.armado.activo) return; this.rig.c.enabled = false; cancel(`p:${p.clave ?? p.id}`); const w = p.world(); this.libre = { p, n: this.stage.camera.getWorldDirection(new THREE.Vector3()), w, d: null }; } return; }
      if (this.mode === 'mira') { down = null; if (e.button === 0) this.disparo.apretar(); if (e.button === 2) this.mira.apuntar(); return; }
      if (e.button === 0 && this.mode === 'exhibicion') {
        const h = alcance(e), p = h?.object.userData.part; let si = false;
        if (p?.mag) { const c = p.mag, id = c.spec.id; if (this.manos.ocupado) return; this.montar(id, this.restos.get(id)); c.grupo.visible = false; si = this.manos.cogerCargador(ndc.clone(), h.point, true); }
        else if (p && W.tira.includes(p.id)) si = this.manos.cogerCorredera(p, ndc.clone(), h.point); else if (p && ['cargador', 'base'].includes(p.id) && this.conCargador) si = this.manos.cogerCargador(ndc.clone(), h.point);
        else if (p?.id === 'martillo' && W.martillo) si = this.manos.cogerMartillo(ndc.clone(), h.point);
        if (si) { this.rig.c.enabled = false; try { el.setPointerCapture(e.pointerId); } catch { /* puntero ya liberado */ } el.classList.add('agarrando'); return; }
      }
      if (e.button === 0 && this.mode === 'exhibicion' && (this.disparo.abierta || !this.sel) && /^reten/.test(pick(e)?.id)) { down = null; this.select(null); this.manos.fijar(); return; }
      if (e.button === 0 && this.mode === 'exhibicion' && !this.sel && pick(e)?.id === 'boton') { down = null; this.manos.expulsar(); return; }
      if (e.button === 0 && this.mode === 'exhibicion' && !this.sel && pick(e)?.id === 'gatillo') { this.rig.c.enabled = false; this.dedo = true; down = null; this.disparo.apretar(); return; }
      if (e.button !== 0 || this.mode !== 'reconstruccion' || (this.puzzle.tc.object && this.puzzle.tc.axis)) return;
      const p = pick(e); if (p && this.puzzle.canGrab(p)) { this.rig.c.enabled = false; try { el.setPointerCapture(e.pointerId); } catch { /* puntero ya liberado */ } this.puzzle.grab(p, ndc); }
    }, true);
    addEventListener('pointermove', (e) => {
      if (this.mode === 'mira') { // con un botón ya pulsado, el navegador avisa del segundo como movimiento
        if (e.button >= 0 && e.buttons !== botones) { if (e.button === 0) e.buttons & 1 ? this.disparo.apretar() : suelta(); else if (e.button === 2 && e.buttons & 2) this.mira.apuntar(); } botones = e.buttons;
        if (e.target === el || e.buttons) this.mira.mover(at(e)); return;
      } if (this.manos.tiron && !isActive('tiron')) { this.manos.tirar(at(e)); if (e.buttons & 2) this.manos.fijar(); return; } /* con la corredera cogida, el botón derecho pulsa el retén */ if (this.manos.mag) return this.manos.moverCargador(at(e)); if (this.manos.martillo) return this.manos.moverMartillo(at(e));
      if (this.lista && !this.puzzle.arrastre && Math.hypot(e.clientX - this.lista.x, e.clientY - this.lista.y) > 8) { const p = this.lista.p; this.lista = null; if (this.puzzle.canGrab(p)) { this.rig.c.enabled = false; this.puzzle.grab(p, at(e), true); this.arrastroLista = true; } return; }
      if (this.libre) { const L = this.libre; ray.setFromCamera(at(e), this.stage.camera); const h = ray.ray.intersectPlane(new THREE.Plane().setFromNormalAndCoplanarPoint(L.n, L.w), new THREE.Vector3()); if (h) { L.d ??= L.p.world().sub(h); { L.movida = true; L.p.root.position.copy(L.p.root.parent.worldToLocal(h.add(L.d))); } } return; }
      if (this.puzzle.arrastre) this.puzzle.move(at(e)); else if (e.target === el && !e.buttons) { this.mouse = e; } });
    const suelta = () => { this.disparo.soltar(); if (this.dedo) { this.dedo = false; this.rig.c.enabled = true; } };
    addEventListener('blur', suelta); addEventListener('keyup', (e) => { if (e.key === ' ') suelta(); });
    const up = (e) => {
      botones = 0; suelta(); el.classList.remove('agarrando');
      if (this.manos.tiron && !isActive('tiron')) { this.rig.c.enabled = true; if (this.manos.soltarCorredera()) { down = null; return; } } if (this.manos.mag) { this.rig.c.enabled = true; if (this.manos.soltarCargador()) { down = null; return; } }
      if (this.manos.martillo) { this.rig.c.enabled = true; this.manos.soltarMartillo(); down = null; return; }
      const d = down; down = null; this.lista = null; if (this.libre) { const { p, movida } = this.libre; this.libre = null; this.rig.c.enabled = true; if (p.mag) movida ? this.coleccion.soltar(p) : this.coleccion.mover(p, 0.2); else this.#volver(p, this.sepNow); } if (this.puzzle.arrastre) { this.puzzle.drop(); return; }
      if (!d || e.target !== el || d.b !== 0 || Math.hypot(e.clientX - d.x, e.clientY - d.y) > 5 || this.puzzle.gizmo || ['menu', 'preparar', 'mira', 'estudio'].includes(this.mode)) return;
      if (this.mode === 'reconstruccion' && this.puzzle.tc.object && this.puzzle.tc.axis) return; const p = pick(e); if (this.mode === 'cargadores' && !this.coleccion.activo) { if (p) this.coleccion.ver(p.mag.spec.id); return; } if (p?.id === 'selector' && this.mode !== 'reconstruccion') { this.ciclarModo(); if (this.mode === 'exhibicion') return; } if (['exhibicion', 'despiece'].includes(this.mode) && this.visor.tocar(alcance(e)?.object)) return; this.select(p);
    };
    addEventListener('pointerup', up); addEventListener('pointercancel', () => { down = this.lista = null; botones = 0; suelta(); if (this.libre) { const { p } = this.libre; this.libre = null; p.mag ? this.coleccion.mover(p, 0.2) : this.#volver(p, this.sepNow); } this.manos.parar(); this.rig.c.enabled = this.mode !== 'mira'; if (this.puzzle.arrastre) this.puzzle.drop(); });
    el.addEventListener('wheel', (e) => { if (!this.puzzle.arrastre) return; e.preventDefault(); e.stopImmediatePropagation(); const g = e.deltaY > 0 ? 15 : -15; e.shiftKey ? this.puzzle.girar('x', g || 15) : this.puzzle.girar('y', g); }, { capture: true, passive: false });
    el.addEventListener('dblclick', (e) => { if (['menu', 'preparar', 'mira', 'estudio'].includes(this.mode) || this.manos.ocupado) return; if (this.mode === 'cargadores' && (!this.coleccion.activo || isActive(`mag:${this.coleccion.activo.spec.id}`))) return; const p = pick(e); if (p) this.focus(p); });
    el.addEventListener('contextmenu', (e) => e.preventDefault()); el.addEventListener('pointerleave', () => { this.mouse = null; this.hover = null; this.ui.tip(null); });
    this.pick = pick;
    addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.code === 'KeyA' && !e.target.closest?.('input, textarea')) return e.preventDefault(); // no hay texto que seleccionar
      if ((e.target.matches?.('input') && (e.target.type === 'checkbox' ? e.key === ' ' : /^(Arrow|Home|End|Page)/.test(e.key))) || e.ctrlKey || e.metaKey || e.altKey) return; const k = e.key.toLowerCase(), g = { q: ['y', 15], e: ['y', -15], w: ['x', -15], s: ['x', 15], a: ['z', 15], d: ['z', -15] }[k];
      if (this.mode === 'estudio' && k !== 'escape') return this.ui.modal || this.foto.ocupado ? undefined : this.ui.estudio.tecla(k, e); if (k === 'escape' && this.mode === 'estudio' && !this.ui.modal && !this.ui.limpio && !e.target.closest?.('input')) return this.foto.volver();
      if (k === 'escape' && this.mode === 'mira' && !this.ui.modal && !this.ui.limpio) return this.exhibicion(); if (k === 'escape') { if (this.ui.limpio) return this.ui.escape(); if (this.mode === 'cargadores' && this.coleccion.activo && !this.sel && !this.ui.modal) return this.coleccion.ver(null); return this.ui.escape(); } if (this.mode === 'menu' || this.mode === 'preparar' || this.ui.modal) return;
      if (this.mode === 'reconstruccion' && g) { this.puzzle.girar(...g); return e.preventDefault(); }
      if (k === 'h' && this.mode === 'reconstruccion') this.puzzle.pista(); if (k === ' ' && this.mode === 'reconstruccion' && this.sel) { this.puzzle.enderezar(this.sel); return e.preventDefault(); } if (k === 'g' && this.mode !== 'reconstruccion') return this.mode === 'mira' ? this.exhibicion() : this.primera(); if (k === 'p' && this.mode === 'mira') return this.ui.mision.pausa(); if (k === 'enter' && this.mode === 'mira' && this.mira.mision.cumplida && !e.target.closest?.('button')) return this.mira.terminar(); if (k === 'b') this.manos.tiron ? this.manos.fijar() : this.manos.montar(); if (k === 'j' && !e.repeat) this.manos.fijar(); if (k === 'k' && !e.repeat) this.manos.alternarMartillo(); if (this.mode === 'mira' && ['r', 'f', 't', '+', '-', '='].includes(k)) return; if (k === ' ' && this.tirando) { document.activeElement?.blur?.(); this.disparo.apretar(); return e.preventDefault(); } if (k === 'o') this.ui.limpiar(); if (k === 't') this.ui.etiquetas(); if (k === 'r') this.rig.reset(); if (k === 'f' && this.sel) this.focus(this.sel); if (k === 'l' && !e.repeat && this.mode !== 'cargadores') this.setLinterna(!this.linterna); if (k === 'x' && this.mode !== 'cargadores') this.ciclarModo(true); if (k === 'z') this.setSelector(!this.conSelector); if (this.mode !== 'cargadores' && this.mode !== 'reconstruccion' && (this.visor.hay || this.visor.conTapas || this.mira.telescopio) && !e.repeat) { if (k === 'm' && this.visor.conTapas) this.visor.tapar(); if (k === 'n') this.visor.encender(); if (k === ',' || k === '.') this.visor.brillo(k === '.' ? 1 : -1); } if (k === 'u') this.ui.municion(); if (k === 'i' && !e.repeat && this.lanza.p) e.shiftKey ? this.lanza.recargar() : this.lanza.disparar(); if (k === 'y' && !e.repeat && this.accesorios.p) this.accesorios.encender(); if (k === 'c') this.recargar(); if (k === 'v') this.setCargador(!this.conCargador); if (k === '+' || k === '=') this.acercar(0.72); if (k === '-') this.acercar(1.4);
      if (this.mode === 'reconstruccion' && '123'.includes(k)) this.puzzle.setTool(['mano', 'mover', 'girar'][k - 1]);
    });
    addEventListener('resize', () => { this.stage.resize(); this.foto.medir(); });
    // Si el sistema quita la tarjeta gráfica (suspensión, cambio de controlador), al volver se rehacen los reflejos y los sitios
    el.addEventListener('webglcontextrestored', () => { this.stage.rehacer(); this.foto.rehacer(); this.applyQuality(); this.escenario.soltar(); this.mira.campo.soltar(); this.despertar(6000); });
  }

  get visibles() { return this.mode === 'cargadores' ? this.coleccion.visibles : [...this.parts.values(), ...(this.coleccion?.puesta && this.mode === 'exhibicion' ? this.coleccion.visibles : [])].filter((p) => p.root.visible); }
  frame() {
    const n = performance.now(), real = (n - this.last) / 1000, dt = Math.min(real, 0.1); this.last = n; updateTweens(Math.min(real, 0.4)); // las animaciones no se ralentizan aunque el equipo vaya justo
    if (this.mode === 'menu') { if (!matchMedia('(prefers-reduced-motion: reduce)').matches) { this.fase = (this.fase ?? 0) + dt; this.group.rotation.y += (Math.sin(this.fase * 0.4) * 0.38 - this.group.rotation.y) * Math.min(1, dt * 1.5); } }
    else if (this.mode === 'exhibicion' && this.auto && !this.sel && !this.disparo.activo && !this.manos.ocupado) this.group.rotation.y += dt * 0.28 * this.rig.calma; // se detiene al examinar una pieza
    this.puzzle.update(dt); if (this.mode === 'mira') this.mira.update(dt); this.disparo.update(dt); this.efectos.update(dt); this.lanza.update(dt); this.manos.update(dt); this.montaje.mover(dt); this.disparo.colocar(); this.accesorios.update(); if (this.mode === 'cargadores') this.coleccion.update(dt);
    if (this.mouse && !this.puzzle.arrastre) { const h = ['menu', 'preparar', 'mira', 'estudio'].includes(this.mode) ? null : this.pick(this.mouse); this.hover = h; this.ui.tip(this.mode === 'despiece' || (this.mode === 'cargadores' && this.coleccion.abierto) ? null : h?.mag && !this.coleccion.activo ? h.mag.spec : h, this.mouse); this.canvas.style.cursor = this.mode === 'mira' ? 'none' : h && this.mode === 'exhibicion' && (h.mag || W.tira.includes(h.id) || ['cargador', 'base'].includes(h.id) || (h.id === 'martillo' && W.martillo)) ? 'grab' : h ? (this.mode === 'reconstruccion' && this.puzzle.canGrab(h) ? 'grab' : 'pointer') : ''; this.mouse = null; }
    const lectura = this.puzzle.estado === 'jugando' && this.puzzle.lectura;
    const todas = this.mode === 'cargadores' && !this.coleccion.activo && this.hover?.mag;
    const limpio = this.ui.limpio && this.mode !== 'reconstruccion'; // sin texto, tampoco se tiñe la pieza elegida
    for (const p of this.visibles) { if (limpio) { p.glow(null); p.update(dt); continue; } if (todas) { p.glow(p.mag === todas ? AZUL : null, 0.2); p.update(dt); continue; } if (!(lectura && p === this.sel)) p.glow(p === this.sel ? AZUL : p === this.hover ? AZUL : null, p === this.sel ? 0.5 : 0.22); p.update(dt); }
    const s = this.sel; if (this.mode === 'mira' || this.foto.activo) this.sx = this.sy = 0; this.stage.spotlight(s && this.mode !== 'menu' ? s.world() : null, s?.radius);
    this.haz.intensity += ((this.linterna ? 7 : 0) - this.haz.intensity) * Math.min(1, dt * 12);
    // En el menú el modelo se desplaza a la derecha para dejar sitio al texto
    const w = innerWidth, h = innerHeight, wide = w > 760, tx = wide ? -w * 0.17 * this.shift - this.panel / 2 + (this.ui?.eq && W.equipo.length && this.tirando && this.mode !== 'mira' ? 170 : 0) : 0, ty = wide ? (this.tirando && this.mode !== 'mira' || this.mode === 'despiece' ? 34 : 0) : h * 0.17 * this.shift, kk = Math.min(1, dt * 4);
    this.sx = (this.sx ?? tx) + (tx - (this.sx ?? tx)) * kk; this.sy = (this.sy ?? ty) + (ty - (this.sy ?? ty)) * kk;
    const [vx, vy] = this.disparo.sacudida; this.stage.camera.setViewOffset(w, h, this.sx + vx, this.sy + vy, w, h); this.foto.update();
    if (this.mode !== 'mira') this.rig.update(dt); const cole = this.mode === 'cargadores' && this.coleccion.abierto; if (cole) this.labels.poner(this.coleccion.activo.spec.id, this.coleccion.activo.partes); this.labels.update(this.cfg.etiquetas !== false && !this.ui.limpio && ((this.mode === 'despiece' && this.sep > 0.25) || (cole && !this.coleccion.reto)), dt); this.ui.frame(dt); this.escenario.update(dt); this.mira.campo.update(dt); if (this.#cambia(n) && !this.foto.ocupado) this.stage.render(dt); this.#vigilar(Math.min(real, 1));
  }
  /** Pide seguir dibujando un rato; con todo quieto no se redibuja y la gráfica descansa. */
  despertar(ms = 2500) { this.hasta = Math.max(this.hasta ?? 0, performance.now() + ms); }
  #cambia(n) {
    const D = this.disparo, m = this.stage.camera.matrixWorldInverse.elements, g = this.group; this.stage.camera.updateMatrixWorld(); let s = this.sx + this.sy * 3 + g.rotation.y * 7 + g.position.x + g.position.y; for (let i = 0; i < 16; i++) s += m[i] * (i + 1);
    if (Math.abs(s - (this.firma ?? 0)) > 1e-5 || hayActivos() || D.activo || D.vivo || this.efectos.vivo || this.lanza.vivo || this.manos.ocupado || this.manos.caidos.length || !['exhibicion', 'despiece', 'estudio'].includes(this.mode)) this.despertar(); this.firma = s; return n < this.hasta || this.cfg.manual;
  }
  /** Baja la calidad una sola vez si el equipo no llega a un ritmo fluido. */
  #vigilar(dt) {
    this.fps = (this.fps ?? 60) * 0.95 + (1 / Math.max(dt, 0.001)) * 0.05; if (document.hidden) { this.lento = this.justo = 0; return; }
    this.justo = this.fps < 46 ? (this.justo ?? 0) + dt : 0; if (this.justo > 1.2) { this.justo = -1.5; if (this.stage.aligerar()) { this.fps = 60; this.lento = 0; return; } } if (this.cfg.manual) { this.lento = 0; return; }
    this.lento = this.fps < 26 ? (this.lento ?? 0) + dt : 0;
    if (this.lento > 5) { this.lento = -10; const q = { ultra: 'alta', alta: 'media', media: 'baja' }[this.cfg.calidad]; if (q) { this.cfg.calidad = q; this.applyQuality(); this.save(); this.ui.refresh(); this.ui.aviso(`Calidad ajustada a «${q}» para mantener la fluidez.`); } }
  }
}
const app = new App(); if (import.meta.env.DEV) window.app = app;
const inicio = new URLSearchParams(location.search).has('arma') ? app.init() : import('./ui/catalogo.js').then((m) => m.catalogo());
inicio.catch((e) => { console.error(e); const c = document.getElementById('carga'); c.querySelector('p').textContent = document.createElement('canvas').getContext('webgl2') ? 'No se pudo cargar el simulador. Comprueba la conexión y recarga la página.' : 'No se pudo iniciar la escena 3D. Comprueba que el navegador tiene WebGL 2 activado y recarga la página.'; c.classList.add('error'); });
