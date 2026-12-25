// Manejo con el ratón: tirar de la corredera o del cerrojo, sacar y meter el cargador, y la recarga rápida con el cargador que cae.
import * as THREE from 'three';
import { W } from '../data/activa.js';
import { tween, cancel, ease, isActive } from '../core/tween.js';
import { sonido } from '../core/audio.js';
import { LATON } from '../core/model.js';
import { FIJA } from './disparo.js';
const E = new THREE.Vector3(), E2 = new THREE.Vector3(), V = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0), RAYO = new THREE.Raycaster();
const EJE = new THREE.Vector3(-Math.sin(W.INCL), -Math.cos(W.INCL), 0), DENTRO = W.dentro ?? (W.curva ? 5.2 : 8.6);
export class Manos {
  constructor(app) { this.app = app; this.tiron = null; this.mag = null; this.recarga = null; this.caidos = []; this.P = ['cargador', 'base'].map((k) => app.parts.get(k)); }
  get ocupado() { return !!(this.tiron || this.mag || this.recarga || this.martillo); }
  #rayo(ndc) { RAYO.setFromCamera(ndc, this.app.stage.camera); return RAYO.ray; }
  /** Avance del ratón a lo largo de un eje del arma que pasa por `o`. */
  #enEje(ndc, o, dir) { const r = this.#rayo(ndc), w = V.copy(o).sub(r.origin), b = dir.dot(r.direction), d = dir.dot(w), e = r.direction.dot(w), k = 1 - b * b; return k < 1e-3 ? null : (b * e - d) / k; }
  #mundo(v) { return v.clone().applyQuaternion(this.app.group.quaternion); }

  // ---- Corredera y cerrojo ----
  cogerCorredera(p, ndc, punto) {
    const { app } = this, D = app.disparo; if (D.activo || isActive('cierre') || (W.abierto && app.tiro === 'seguro')) return false; const x0 = D.abierta ? FIJA : D.fallo ? W.recorrido * D.fallo.d : 0;
    this.tiron = { p, o: punto.clone(), dir: this.#mundo(new THREE.Vector3(-1, 0, 0)), d: x0, x0, abierta: !!D.abierta, movida: false, topo: !!D.abierta, max: x0, v: 0, t: performance.now() }; const a = this.#enEje(ndc, punto, this.tiron.dir); this.tiron.a0 = a ?? 0; return true;
  }
  tirar(ndc) {
    const T = this.tiron, a = this.#enEje(ndc, T.o, T.dir); if (a === null) return; const R = W.recorrido, d = Math.min(R, Math.max(0, T.x0 + a - T.a0)), n = performance.now(); if (!T.movida) { if (Math.abs(d - T.x0) < (T.abierta ? 0.04 : 0.12)) return; T.movida = true; if (T.abierta) this.app.disparo.subir(); const { app } = this; app.select(null); app.auto = false; for (const q of app.disparo.tira) cancel(`p:${q.id}`); }
    if (T.d < R * 0.08 && d >= R * 0.08) sonido.atras(); if (T.d < R - 0.02 && d >= R - 0.02) { sonido.tope(); T.topo = true; this.#abrir(T); this.app.disparo.subir(); } if (W.eyector && d >= this.app.disparo.eyecta + this.app.disparo.holgura && !this.app.disparo.fallo) this.#abrir(T); if (d < R * 0.15) { T.expulso = T.vacio = false; T.abierta = false; } T.max = Math.max(T.max, d); T.v = (d - T.d) / Math.max(1, n - T.t); T.t = n; T.d = d; this.app.disparo.correr(d, true);
  }
  /** Al llegar atrás sale el cartucho que hubiera, como al vaciar la recámara a mano. */
  #abrir(T) { const { app } = this; if (app.disparo.fallo) { T.expulso = true; app.disparo.despejar(); return; } if (T.abierta || T.expulso || T.vacio) return; if (!app.recamara) { T.vacio = true; return; } /* no había nada: lo que suba ahora se queda dentro */ T.expulso = true; app.disparo.expulsar(true); app.gastar(); }
  soltarCorredera() {
    const { app } = this, T = this.tiron, D = app.disparo; this.tiron = null; if (!T.movida) return false; if (D.fallo) { const a = T.d, b = W.recorrido * D.fallo.d; if (Math.abs(a - b) > 0.1) sonido.traba(); tween(0.07, (t) => D.correr(a + (b - a) * t, true), { key: 'cierre', onDone: () => { D.correr(0, true); D.correr(b); } }); return true; } if (W.abierto && (T.abierta ? T.d > W.recorrido * 0.5 : T.topo)) { D.quedar(); app.ui.aviso(D.resuelto ? 'Despejada y montada: ya puedes disparar.' : app.balas ? 'Montada: al apretar el gatillo, el cerrojo avanza y dispara.' : 'Montada, pero sin cartuchos. Recarga con la tecla C.'); D.resuelto = false; return true; } const vacio = !W.abierto && !W.cierraVacia && app.conCargador && !app.balas; if (vacio && T.topo) { D.quedar(); if (D.resuelto) D.resuelto = false; else app.ui.aviso('Se queda abierta: el cargador está vacío.'); return true; }
    if (T.abierta || D.abierta) this.reten(0); D.abierta = false; if (T.topo || T.abierta) D.subir(); const d0 = T.d, k = d0 / W.recorrido, dur = 0.03 + 0.06 * k; if (k > 0.03) sonido.adelante(0.35 + 0.65 * k, dur); tween(dur, (t) => D.correr(d0 * (1 - t), true), { key: 'cierre', easing: (t) => t * t, onDone: () => { D.correr(0, true); D.giro.v -= 0.7 * k; app.montaje.vivo.sacudir(5 * k); } });
    if (D.resuelto) D.resuelto = false; else if (T.expulso) app.ui.aviso(app.recamara ? 'Has sacado un cartucho y ha subido el siguiente.' : 'Has sacado el cartucho de la recámara: ha quedado vacía.'); app.ui.refresh(); return true;
  }
  /** Con el teclado: suelta la corredera si está abierta; si no, tira de ella y la deja volver. */
  montar(fija = false) {
    const { app } = this, D = app.disparo; if (!app.tirando || this.ocupado || D.activo || isActive('cierre')) return; if (W.abierto && D.abierta && app.tiro === 'seguro') return app.ui.aviso('Está en «Seguro»: la palanca está en su muesca. Cambia de modo con la tecla X.'); if (W.abierto && D.abierta && app.balas) return app.ui.aviso('Ya está montada: al apretar el gatillo, el cerrojo avanza y dispara.'); if (D.abierta) { D.cerrar(); if (!app.balas) app.ui.aviso('Cerrada con la recámara vacía. Recarga con la tecla C.'); return app.ui.refresh(); } app.select(null);
    const R = W.recorrido, x0 = D.fallo ? R * D.fallo.d : 0, T = (this.tiron = { d: x0, max: 0, movida: true, abierta: false, fija }); for (const q of D.tira) cancel(`p:${q.id}`); sonido.atras(); tween(0.2, (k) => { T.d = x0 + (R - x0) * k; if (W.eyector && T.d >= D.eyecta + D.holgura && !D.fallo) this.#abrir(T); D.correr(T.d, true); }, { key: 'tiron', easing: ease.inOut, onDone: () => { sonido.tope(); T.topo = true; this.#abrir(T); D.subir(); tween(0.07, () => {}, { key: 'tiron', onDone: () => { this.tiron = T; T.fija ? this.#deja_atras(T) : this.soltarCorredera(); } }); } });
  }

  get conReten() { return !W.abierto && [...this.app.parts.keys()].some((k) => /^reten/.test(k)); }
  /** Retén a mano: deja atrás la corredera o el cerrojo, haya o no munición. Vale con ella cerrada o mientras se tira con el ratón. */
  fijar() {
    const { app } = this, D = app.disparo, T = this.tiron; if (!app.tirando) return; const c = W.corre === 'cerrojo' ? 'el cerrojo' : 'la corredera';
    if (!this.conReten) return app.ui.aviso(`Esta arma no tiene un mando para dejar ${c} atrás a mano.`); if (D.abierta && !T) return this.montar(); if (D.fallo) return app.ui.aviso('Está atascada: despéjala antes.');
    if (!T) return this.montar(true); if (T.fija || isActive('tiron')) return; if (!T.movida || T.d < W.recorrido * 0.6) return app.ui.aviso(`Tira ${W.corre === 'cerrojo' ? 'del cerrojo' : 'de la corredera'} más atrás y vuelve a pulsar.`); if (!T.topo) { T.topo = true; this.#abrir(T); D.subir(); } this.#deja_atras(T);
  }
  #deja_atras() { const { app } = this; this.tiron = null; app.disparo.quedar(); app.ui.aviso(`Sujet${W.corre === 'cerrojo' ? 'o' : 'a'} atrás con el retén. Para soltarl${W.corre === 'cerrojo' ? 'o' : 'a'}, púlsalo otra vez (tecla J o B).`); app.ui.refresh(); }

  // ---- Martillo ----
  /** Puede moverse a mano: hacia atrás siempre; hacia delante, solo con el seguro puesto. */
  #puedeMartillo() { const { app } = this, D = app.disparo; if (!D.martillo || !app.tirando || this.ocupado || D.activo || D.abierta || D.fallo || isActive('cierre') || isActive('martillo')) return false; if (W.desamartilla && app.tiro === 'seguro') { app.ui.aviso('Con el seguro bajado el martillo no se queda atrás. Súbelo con la tecla X.'); return false; } if (W.desamartilla || W.abatible) return true; if (D.armado && app.tiro !== 'seguro') { app.ui.aviso('Pon antes el seguro (tecla X) para bajar el martillo sin disparar.'); return false; } return true; }
  cogerMartillo(ndc, punto) { if (!this.#puedeMartillo()) return false; const D = this.app.disparo, dir = this.#mundo(new THREE.Vector3(1, 0, 0)); this.martillo = { o: punto.clone(), dir, k0: D.caido, a0: this.#enEje(ndc, punto, dir) ?? 0, movida: false }; return true; }
  moverMartillo(ndc) { const M = this.martillo, a = this.#enEje(ndc, M.o, M.dir); if (a === null) return; const d = a - M.a0; if (!M.movida && Math.abs(d) < 0.08) return; if (!M.movida) { M.movida = true; this.app.select(null); this.app.auto = false; } this.app.disparo.llevarMartillo(M.k0 - d / 1.15); }
  /** Al soltarlo va al lado más cercano; sin arrastrar, un clic lo cambia de sitio. */
  soltarMartillo() { const M = this.martillo, D = this.app.disparo; this.martillo = null; this.#deja(M.movida ? D.caido > 0.55 : M.k0 < 0.5); }
  #deja(atras) { const { app } = this; if (!atras && W.abatible && app.tiro !== 'seguro') app.equipo.abatir(); app.disparo.dejarMartillo(atras); app.ui.aviso(atras ? 'Martillo atrás.' : W.dobleAccion ? 'Martillo abajo. El gatillo lo levantará al disparar.' : 'Martillo abajo, con el seguro puesto. Para disparar habrá que echarlo atrás.'); }
  alternarMartillo() { if (this.#puedeMartillo()) this.#deja(!this.app.disparo.armado); }

  // ---- Cargador ----
  /** Coloca el cargador a `k` de su sitio por el eje, desplazado `ex` y girado `q` sobre su centro. */
  #ponMag(k, ex = null, q = null) { const c = this.P[0].home; for (const p of this.P) { p.root.position.copy(p.home); if (q) p.root.position.sub(c).applyQuaternion(q).add(c); p.root.position.addScaledVector(EJE, k); if (ex) p.root.position.add(ex); q ? p.root.quaternion.copy(q) : p.root.quaternion.identity(); } }
  /** Hunde un mando y lo suelta. */
  pulsar(id) { const p = this.app.parts.get(id), d = W.pulsa?.[id]; if (!p || !d) return; cancel(`p:${id}`); tween(0.26, (k) => { const f = Math.min(1, Math.sin(k * Math.PI) * 1.5); p.root.position.copy(p.home).addScaledVector(V.set(...d), f); if (d[3]) p.root.scale.z = 1 - d[3] * f; }, { key: `mando:${id}`, easing: (t) => t, onDone: () => { p.root.position.copy(p.home); p.root.scale.z = 1; } }); }
  /** El retén sube al quedar abierta y baja al soltarla. */
  reten(v, dur = 0.05) { for (const p of this.app.parts.values()) { if (!/^reten/.test(p.id)) continue; const a = p.root.position.y, b = p.home.y + 0.13 * v, pon = (k) => (p.root.position.y = a + (b - a) * k); cancel(`mando:${p.id}`); if (Math.abs(a - b) > 0.4) continue; dur ? tween(dur, pon, { key: `mando:${p.id}` }) : pon(1); } }
  /** Coge el cargador puesto; `bandeja`: uno de la mesa, que ya nace en la mano. */
  cogerCargador(ndc, punto, bandeja) {
    const { app } = this; if (app.disparo.activo || this.recarga || isActive('p:cargador')) return false; const n = app.stage.camera.getWorldDirection(new THREE.Vector3());
    const M = (this.mag = { o: punto.clone(), dir: this.#mundo(EJE), k: 0, libre: !!bandeja, n, ex: new THREE.Vector3(), movida: !!bandeja, v: new THREE.Vector3(), t: performance.now(), sonado: !!bandeja, bandeja, lejos: !!bandeja }); M.a0 = this.#enEje(ndc, punto, M.dir) ?? 0; if (bandeja) { for (const p of this.P) p.root.visible = true; this.moverCargador(ndc); } return true;
  }
  /** Centro del cargador colocado, en el mundo. */
  #centro() { const p = this.P[0], w = p.home.clone(); return this.app.group.localToWorld(w); }
  moverCargador(ndc) {
    const { app } = this, M = this.mag, n = performance.now();
    if (!M.libre) {
      const a = this.#enEje(ndc, M.o, M.dir); if (a === null) return; const k = Math.max(0, a - M.a0); if (!M.movida && k < 0.25) return; if (!M.movida) { M.movida = true; app.select(null); app.auto = false; for (const p of this.P) cancel(`p:${p.id}`); app.bandeja(true); }
      if (!M.sonado && k > 0.5) { M.sonado = true; this.pulsar('boton'); sonido.boton(); sonido.sacar(); } if (M.sonado && k < 0.12 && M.k >= 0.12) { M.sonado = false; sonido.meter(); app.montaje.vivo.sacudir(8); } M.k = k; if (k < DENTRO) return this.#ponMag(k); M.libre = true; M.lejos = M.guiado = false; M.ag = this.#centro().addScaledVector(M.dir, k).sub(this.#plano(ndc, this.#centro().addScaledVector(M.dir, k), M.n)); app.conCargador = false; app.ui.refresh();
    }
    const c0 = this.#centro(), boca = c0.clone().addScaledVector(M.dir, DENTRO), h = this.#plano(ndc, boca, M.n); if (!h) return; const antes = M.pos?.clone(), pos = h; if (M.ag) pos.add(M.ag);
    // Cerca de la entrada, el cargador se alinea con ella y pasa a deslizar por el eje
    const s = (v) => { const q = v.clone().project(app.stage.camera); return new THREE.Vector2(q.x * innerWidth, q.y * innerHeight).multiplyScalar(0.5); }, px = s(pos), e = s(boca), llano = (v) => v.addScaledVector(M.n, -v.dot(M.n)), rel = llano(pos.clone().sub(c0)), d = llano(M.dir.clone()), eje = rel.dot(d) / d.lengthSq(), fuera = rel.addScaledVector(d, -eje).length(); // se mide como se ve en pantalla
    if (eje > DENTRO * 1.4 || fuera > 3) M.lejos = true; // recién sacado no vuelve a engancharse solo
    if (M.lejos && (px.distanceTo(e) < 46 || (fuera < 1.6 && eje > DENTRO * 0.42 && eje < DENTRO * 1.25)) && eje < DENTRO * 1.3) { M.libre = false; M.k = Math.min(DENTRO - 0.05, eje); M.o = pos.clone(); M.a0 = (this.#enEje(ndc, M.o, M.dir) ?? 0) - M.k; M.sonado = true; M.guiado = true; app.conCargador = true; sonido.roce(); this.#ponMag(M.k); return app.ui.refresh(); }
    pos.y = Math.max(pos.y, this.#suelo()); M.pos = pos; if (antes) { const dt = Math.max(8, n - M.t) / 1000; M.v.lerp(pos.clone().sub(antes).divideScalar(dt), 0.4); } M.t = n; app.group.updateMatrixWorld(); const l = app.group.worldToLocal(pos.clone()).sub(this.P[0].home); this.#ponMag(0, l);
  }
  /** Altura mínima del centro del cargador para que su base no atraviese la mesa. */
  #suelo() { const c = this.P[0]; return 0.7 - Math.min(...this.P.map((p) => p.home.y - c.home.y + (p.loc?.min.y ?? -p.half.y))); }
  #plano(ndc, punto, n) { return this.#rayo(ndc).intersectPlane(new THREE.Plane().setFromNormalAndCoplanarPoint(n, punto), new THREE.Vector3()); }
  soltarCargador() {
    const { app } = this, M = this.mag; this.mag = null; if (!M.movida) return false;
    if (!M.libre && (M.guiado || M.k < DENTRO * 0.5)) { app.conCargador = true; const k0 = M.k; if (k0 > 0.12) sonido.meter(); tween(0.05 + k0 * 0.018, (t) => this.#ponMag(k0 * (1 - t)), { key: 'p:cargador', easing: (t) => t * t, onDone: () => this.#metido() }); app.bandeja(false); app.ui.aviso(`${app.montaje.spec.nombre}: puesto, con ${app.montaje.n} cartuchos.${this.#recamara()}`); }
    else { this.#ponMag(M.libre ? 0 : M.k, M.libre ? app.group.worldToLocal(M.pos.clone()).sub(this.P[0].home) : null); this.#caer(M.v.clone().clampLength(0, 60), 0.4); app.guardarResto(); app.conCargador = false; if (app.disparo.fallo) app.disparo.fallo.libre = true; for (const p of this.P) p.root.visible = false; this.#ponMag(0); app.bandeja(true); app.ui.aviso('Coge otro cargador de la mesa y súbelo hasta el arma.'); }
    app.ui.refresh(); return true;
  }
  /** Qué falta para disparar tras meter un cargador a mano. */
  #recamara() { const { app } = this, c = W.corre === 'cerrojo'; return app.recamara ? ' Queda uno más en la recámara.' : !app.montaje.n ? '' : W.abierto && app.disparo.abierta ? ' Lista para disparar.' : app.disparo.abierta ? ` Suelta ${c ? 'el cerrojo' : 'la corredera'}: ${[...app.parts.keys()].some((k) => /^reten/.test(k)) ? 'pulsa el retén, ' : ''}tira hacia atrás o usa la tecla B.` : ` Tira ${c ? 'del cerrojo' : 'de la corredera'} para cargar (tecla B).`; }
  #metido() { this.#ponMag(0); for (const p of this.P) p.flash(LATON, 0.5); const D = this.app.disparo; D.giro.v += 1.3; D.lado.v += 0.5; this.app.montaje.vivo.sacudir(9); }

  /** Deja una copia del cargador en el aire: cae, bota, rueda y desaparece. */
  #caer(v, giro = 1, vida = 1.5) {
    const { app } = this, g = new THREE.Group(), suya = []; app.group.updateMatrixWorld(true); const c = this.P[0].world(); g.position.copy(c);
    for (const p of this.P) p.root.traverse((o) => { if (!o.isMesh || !o.visible) return; let m; if (o.isInstancedMesh) { m = new THREE.InstancedMesh(o.geometry, o.material, Math.max(1, o.count)); m.instanceMatrix.copyArray(o.instanceMatrix.array.subarray(0, m.instanceMatrix.array.length)); suya.push(m); } else m = new THREE.Mesh(o.geometry, o.material); m.castShadow = o.castShadow; m.matrixAutoUpdate = false; if (o.name === 'resorte') { m.geometry = o.geometry.clone(); suya.push(m.geometry); } m.matrix.copy(o.matrixWorld).premultiply(new THREE.Matrix4().makeTranslation(-c.x, -c.y, -c.z)); g.add(m); });
    app.stage.scene.add(g); const h = this.P[0].half; this.caidos.push({ g, v, w: new THREE.Vector3((Math.random() - 0.5) * 3, (Math.random() - 0.5) * 4, 5 + Math.random() * 4).multiplyScalar(giro), t: 0, vida, botes: 0, bajo: Math.min(h.x, h.z) * 0.85, largo: h.y * 0.92, eje: this.#mundo(EJE).normalize(), suya });
  }
  /** Pulsa el botón de extracción: el cargador resbala por su peso, sale y cae a la mesa. */
  expulsar() {
    const { app } = this, D = app.disparo; if (this.ocupado || D.activo) return; if (isActive('p:cargador')) { cancel('p:cargador'); cancel('p:base'); this.#ponMag(0); } this.pulsar('boton'); sonido.boton(); if (!app.conCargador) return app.ui.aviso('No hay cargador puesto. Pulsa «Poner cargador» o la tecla V.'); app.select(null); app.auto = false; this.recarga = { id: app.cargador };
    tween(0.24, (k) => this.#ponMag(DENTRO * 0.96 * k), { key: 'p:cargador', delay: 0.05, easing: (t) => 0.25 * t + 0.75 * t * t, onDone: () => { sonido.sacar(); D.giro.v += 0.35; this.#caer(this.#mundo(EJE).multiplyScalar(30).add(V.set(0, 0, (Math.random() - 0.5) * 3)), 0.16, 4); app.guardarResto(); app.conCargador = false; for (const p of this.P) p.root.visible = false; this.#ponMag(0); this.recarga = null; if (D.fallo) D.fallo.libre = true; app.bandeja(true); app.ui.aviso(`${app.montaje.n ? `Cargador fuera, con ${app.montaje.n} cartuchos.` : 'Cargador vacío fuera.'}${app.recamara ? ' Queda uno en la recámara.' : ''}`); app.ui.refresh(); } });
  }
  /** Recarga completa, por fases: inclina el arma, suelta el usado, trae el nuevo hasta la boca, lo encara y lo clava de un golpe.
   *  Con la recámara vacía no se carga sola: hay que soltar la corredera o tirar de ella. `n`: cartuchos del nuevo. */
  recargar(id, n) {
    const { app } = this, D = app.disparo; if (this.ocupado) return; if (isActive('p:cargador')) { cancel('p:cargador'); cancel('p:base'); this.#ponMag(0); } const dentro = app.conCargador, fp = app.mode === 'mira'; D.pulsado = false; D.pendientes = 0; app.bandeja(false); this.recarga = { id };
    const cam = app.stage.camera.position.clone().sub(app.group.position).applyAxisAngle(Y, -app.group.rotation.y).z >= 0 ? 1 : -1, s = fp ? -1 : cam, pose = D.pose, inc = fp ? { rx: 0.5, rz: 0.22, y: -0.6, x: -1.5, z: 0 } : { rx: -0.3 * s, rz: 0.2, y: 0, x: -0.8, z: 0.3 * s }, de = { ...pose }, posar = (k, desde = 0) => { for (const q in inc) pose[q] = desde ? inc[q] * k : de[q] + (inc[q] - de[q]) * k; };
    tween(0.24, (k) => posar(k), { key: 'pose', easing: ease.inOut });
    const A = new THREE.Vector3(-3.5, -1.5, s * 12), B = new THREE.Vector3(-0.8, -1.6, s * 2.6), ex = new THREE.Vector3(), q = new THREE.Quaternion(), eu = new THREE.Euler();
    const entrar = () => {
      app.montar(id ?? app.cargador, n); app.conCargador = true; if (D.fallo) D.fallo.libre = true; app.encuadreSuave(true); for (const p of this.P) p.root.visible = true;
      // La mano lo trae girado por una curva y lo endereza justo en la boca
      const trae = (k) => { const r = 1 - k; ex.set(0, 0, 0).addScaledVector(A, r * r).addScaledVector(B, 2 * k * r); eu.set(-s * 0.75 * r, 0, -0.55 * r * (1 - 0.3 * k)); this.#ponMag(DENTRO * (1.02 + 0.22 * r), ex, q.setFromEuler(eu)); }; trae(0);
      tween(0.36 * (app.accesorios?.guia ?? 1), trae, { key: 'p:cargador', easing: ease.inOut, delay: dentro ? 0.12 : 0, onDone: () => {
        sonido.roce(); // roza la boca, resbala casi hasta dentro y el golpe de palma lo clava
        tween(0.13, (k) => this.#ponMag(DENTRO * (1.02 - 0.84 * k)), { key: 'p:cargador', easing: (t) => t * (2 - t), onDone: () => tween(0.055, (k) => this.#ponMag(DENTRO * 0.18 * (1 - k)), { key: 'p:cargador', delay: 0.05, easing: (t) => t * t, onDone: () => {
          sonido.meter(); this.#metido(); tween(0.12, () => {}, { key: 'cierra', onDone: () => {
            this.recarga = null; if (D.fallo) app.ui.aviso(`Cargador puesto. Tira ${W.corre === 'cerrojo' ? 'del cerrojo' : 'de la corredera'} hacia atrás para despejarla (tecla B).`, 5000); else if (!app.recamara && app.montaje.n) app.ui.aviso(`${app.montaje.spec.nombre}: puesto.${this.#recamara()}`, 5000); tween(0.3, (k) => posar(1 - k, 1), { key: 'pose', delay: 0.06, easing: ease.inOut }); app.medir(); app.encuadreSuave(true); app.ui.refresh(); } });
        } }) });
      } });
    };
    if (!dentro) return entrar(); tween(0.09, () => {}, { key: 'cierra', onDone: () => { this.pulsar('boton'); sonido.boton(); } });
    tween(0.13, (k) => this.#ponMag(DENTRO * 0.92 * k), { key: 'p:cargador', delay: 0.13, easing: (t) => 0.2 * t + 0.8 * t * t, onDone: () => { sonido.sacar(); this.#caer(this.#mundo(new THREE.Vector3(-4, -12, s * 34)).setY(fp ? -4 : 1), 1.4); app.guardarResto(); for (const p of this.P) p.root.visible = false; entrar(); } });
  }
  /** Interrumpe lo que hubiera a medias y deja todo en su sitio. */
  parar() { this.martillo = null; for (const k of ['pose', 'cierra', 'tiron']) cancel(k); const D = this.app.disparo; for (const id in W.pulsa) { cancel(`mando:${id}`); const p = this.app.parts.get(id); if (p) p.root.scale.z = 1; } for (const q in D.pose) D.pose[q] = 0; if (this.tiron) { this.tiron = null; D.correr(0, true); } if (this.recarga || this.mag) { cancel('p:cargador'); this.#ponMag(0); this.app.conCargador = true; if (this.recarga && this.app.cargador !== (this.recarga.id ?? this.app.cargador)) this.app.montar(this.recarga.id); } this.recarga = this.mag = null; }
  update(dt) {
    const h = Math.min(dt, 0.05), X = 38, Z = 24, suelo = this.app.mode === 'mira' ? -14 : 0;
    this.caidos = this.caidos.filter((c) => {
      c.t += dt; c.v.y -= 58 * h; c.g.position.addScaledVector(c.v, h); const w = c.w.length(); if (w > 0.01) c.g.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(V.copy(c.w).divideScalar(w), w * h));
      const enMesa = suelo < 0 || (Math.abs(c.g.position.x) < X && Math.abs(c.g.position.z) < Z);
      const e = E.copy(c.eje).applyQuaternion(c.g.quaternion), piso = suelo + (!suelo && Math.hypot(c.g.position.x, c.g.position.z) < 11.4 ? 0.5 : 0) + Math.abs(e.y) * c.largo; // de pie apoya la base; tumbado, el costado
      if (enMesa && c.g.position.y < piso + c.bajo && c.v.y < 0) { const k = Math.min(1, -c.v.y / 32); c.g.position.y = piso + c.bajo; if (Math.abs(e.y) > 0.02) { const h0 = E2.copy(e).setY(0); if (h0.lengthSq() < 1e-3) h0.set(1, 0, 0); c.g.quaternion.premultiply(new THREE.Quaternion().slerp(new THREE.Quaternion().setFromUnitVectors(e, h0.normalize()), Math.min(1, h * 13))); }
        if (c.botes++ < 4 && c.v.y < -3) { sonido.cae(k, V.copy(c.g.position).project(this.app.stage.camera).x * 0.7); c.v.y *= -0.24; c.v.x *= 0.72; c.v.z *= 0.72; c.w.multiplyScalar(0.45); } else { c.v.set(c.v.x * 0.9, 0, c.v.z * 0.9); c.w.multiplyScalar(0.7); } }
      const f = Math.min(1, Math.max(0, (c.vida - c.t) / 0.35)); c.g.scale.setScalar(Math.max(1e-3, f)); if (f > 0) return true; this.app.stage.scene.remove(c.g); for (const s of c.suya) s.dispose(); return false;
    });
  }
}
