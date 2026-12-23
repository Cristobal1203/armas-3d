// Disparo del juego: animación (vaivén, retroceso, destello, humo y casquillos) con la cadencia publicada de cada arma.
// Se guía por el modo elegido y gasta los cartuchos del cargador puesto; no simula ningún mecanismo.
import * as THREE from 'three';
import { W } from '../data/activa.js';
import { isActive, ease, tween, cancel } from '../core/tween.js';
import { sonido } from '../core/audio.js';
import { perfiles, CARTUCHOS } from '../data/curvo.js';
import { abrirAlma } from '../core/alma.js';

export const TIRO = W.TIRO;
/** Dónde queda enganchada tras el último cartucho: un poco antes del tope. */
export const FIJA = W.recorrido * 0.94;
/** Fallos de tiro del juego: `d` es la parte del recorrido en la que se queda atascada; `peso`, lo frecuente que es. */
export const FALLOS = {
  percusion: { nombre: 'Cartucho fallido', d: 0, peso: 0.36, aviso: 'Cartucho fallido: ha sonado el golpe, pero no dispara. Tira hacia atrás para sacarlo (tecla B).' },
  chimenea: { nombre: 'Vaina atravesada', d: 0.42, peso: 0.28, aviso: 'Vaina atravesada en la ventana. Tira hacia atrás para que caiga (tecla B).' },
  alimentacion: { nombre: 'Mala alimentación', d: 0.55, peso: 0.24, aviso: 'Mala alimentación: el cartucho se ha quedado a medio entrar. Tira hacia atrás para sacarlo (tecla B).' },
  doble: { nombre: 'Doble alimentación', d: 0.68, peso: 0.12, aviso: 'Doble alimentación: dos cartuchos a la vez. Saca o cambia el cargador (tecla V o C) y luego tira hacia atrás (tecla B).' },
};
const FRECUENCIA = { nunca: 0, pocas: 1 / 90, muchas: 1 / 9 };
const BOCA = new THREE.Vector3(...W.boca), LARGA = new THREE.Vector3(...(W.bocaLarga ?? W.boca)), VENTANA = new THREE.Vector3(...W.ventana), CAPSULAS = 110, HUMOS = 40, SONAR = 8, CAL = W.vainaReal ? {} : { '40sw': 1.12, '22lr': 0.66 }, CERROJO = W.corre === 'cerrojo';
/** Altura a la que descansa un casquillo tumbado: sobre el plato giratorio o sobre la mesa. */
const suelo = (p) => (Math.hypot(p.x, p.z) < 11.4 ? 0.96 : Math.abs(p.x) < 39 && Math.abs(p.z) < 25 ? 0.46 : -34);
const EU = new THREE.Euler(), V = new THREE.Vector3(), M = new THREE.Matrix4(), ESC = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);

function textura(pinta) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.translate(64, 64); pinta(g);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const halo = (g, r, pasos) => { const d = g.createRadialGradient(0, 0, 0, 0, 0, r); for (const [k, c] of pasos) d.addColorStop(k, c); g.fillStyle = d; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); };
const estrella = (g) => {
  halo(g, 62, [[0, 'rgba(255,214,140,.75)'], [0.35, 'rgba(255,140,50,.3)'], [1, 'rgba(255,90,20,0)']]);
  for (let i = 0; i < 7; i++) { const r = i % 2 ? 40 : 60; g.save(); g.rotate((i / 7) * Math.PI * 2 + 0.2); const d = g.createLinearGradient(0, 0, r, 0); d.addColorStop(0, 'rgba(255,236,190,.95)'); d.addColorStop(1, 'rgba(255,130,40,0)'); g.fillStyle = d; g.beginPath(); g.moveTo(0, -9); g.quadraticCurveTo(r * 0.5, -5, r, 0); g.quadraticCurveTo(r * 0.5, 5, 0, 9); g.fill(); g.restore(); }
  halo(g, 22, [[0, 'rgba(255,255,240,1)'], [1, 'rgba(255,230,160,0)']]);
};

export class Disparo {
  constructor(app) {
    this.app = app; this.pendientes = 0; this.pulsado = false; this.espera = 0; this.t = -1; this.brillo = 0; this.total = 0; this.temblor = 0; this.sacudida = [0, 0]; this.calor = 0; this.hilo = 0; this.serie = 0; this.ahora = 0; this.corrida = 0;
    this.giro = { x: 0, v: 0 }; this.atras = { x: 0, v: 0 }; this.lado = { x: 0, v: 0 }; this.pose = { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0 }; this.dedo = 0; this.partes = W.moviles.map((id) => app.parts.get(id)); this.tira = W.tira.map((id) => app.parts.get(id)); this.gatillo = app.parts.get('gatillo'); this.arrastra = (W.arrastra?.piezas ?? []).map((id) => app.parts.get(id)); this.fallo = this.falla = this.proximo = null;
    // Seguro del gatillo: la lengüeta gira sobre su propio pasador
    const hoja = this.gatillo.root.getObjectByName('gatillo_seguro'); if (hoja) { const [x, y] = W.ejeSeguro, g = (this.lengua = new THREE.Group()); hoja.parent.add(g); g.position.set(x, y, 0); g.add(hoja); hoja.position.x -= x; hoja.position.y -= y; }
    const { group, stage: { scene } } = app;
    this.luz = new THREE.PointLight(0xffb060, 0, 0, 1); group.add(this.luz);
    this.fuego = new THREE.Sprite(new THREE.SpriteMaterial({ map: textura(estrella), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false })); this.fuego.visible = false; group.add(this.fuego);
    const mapa = textura((g) => halo(g, 62, [[0, 'rgba(200,200,205,.5)'], [0.5, 'rgba(190,190,195,.2)'], [1, 'rgba(180,180,185,0)']]));
    this.humo = Array.from({ length: HUMOS }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: mapa, transparent: true, depthWrite: false, opacity: 0 })); s.visible = false; s.userData = { t: 1, v: new THREE.Vector3() }; scene.add(s); return s; }); this.iHumo = 0;
    for (const o of [this.fuego, ...this.humo]) app.stage.noAO.add(o); // sin esto la oclusión ambiental los pinta como planos negros
    const metal = (color, r) => new THREE.MeshStandardMaterial({ color, metalness: 1, roughness: r, side: THREE.DoubleSide }), malla = (perfil, mat, n) => { const im = new THREE.InstancedMesh(new THREE.LatheGeometry(perfil.map((p) => new THREE.Vector2(...p)), 20), mat, n); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; im.visible = false; im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(im); return im; };
    this.vainas = malla([[0, -0.9], [0.4, -0.9], [0.44, -0.86], [0.44, -0.76], [0.37, -0.72], [0.37, -0.64], [0.44, -0.58], [0.43, 0.9], [0.38, 0.9], [0.38, -0.5], [0, -0.5]], metal(0xc79a4b, 0.28), CAPSULAS);
    this.balas = malla([[0.4, 0.86], [0.4, 1.15], [0.36, 1.5], [0.22, 1.82], [0, 1.92]], metal(0xb4683c, 0.3), CAPSULAS); // punta de los cartuchos expulsados a mano
    // Vaina o cartuchos atascados en la ventana
    this.trabados = [0, 1].map(() => { const g = new THREE.Group(); for (const m of [this.vainas, this.balas]) { const o = new THREE.Mesh(m.geometry, m.material); o.castShadow = o.receiveShadow = true; g.add(o); } g.visible = false; group.add(g); return g; });
    if (W.martillo) this.martillo = app.parts.get('martillo').root.getObjectByName('martillo_eje'), this.amartillar();
    // Cartucho que sube del cargador a la recámara, y la boca de la recámara, oscura, al final del cañón
    [this.sube, this.saca] = [0, 1].map(() => { const g = new THREE.Group(); for (const m of [this.vainas, this.balas]) { const o = new THREE.Mesh(m.geometry, m.material); o.castShadow = o.receiveShadow = true; g.add(o); } g.visible = false; group.add(g); return g; }); // `saca`: el que sale de la recámara
    const C = app.parts.get('canon'), M = app.parts.get('cargador'), cola = app.medida(C).min.x; this.recamaraX = C.home.x + cola; this.labio = M.home.y + app.medida(M).max.y; this.boquilla = new THREE.Mesh(new THREE.CircleGeometry(1, 28).rotateY(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x050506, roughness: 0.9 })); this.boquilla.position.set(cola - 0.012, BOCA.y - C.home.y, 0); C.root.add(this.boquilla);
    // Bala del cartucho que hay en la recámara, visible al mirar por la boca. En los cañones muy largos se adelanta para que se distinga.
    this.alma = abrirAlma(C, BOCA.y, BOCA.x, (radio, fondo) => { const { largo } = CARTUCHOS[app.montaje?.spec.cal ?? '9mm']; return Math.min(Math.max(this.recamaraX + largo * W.E, BOCA.x - 22 * radio), fondo - 0.05); }, [app.parts.get('corredera')].filter(Boolean));
    if (this.alma) { this.dentro = new THREE.Mesh(this.balas.geometry, new THREE.MeshStandardMaterial({ color: 0xc87a4a, metalness: 0.85, roughness: 0.32, emissive: 0x3a1c0c, side: THREE.DoubleSide })); this.dentro.rotation.z = -Math.PI / 2; this.dentro.visible = false; C.root.add(this.dentro); this.ejeC = C.home; }
    this.capsulas = Array.from({ length: CAPSULAS }, () => ({ vida: 0, entera: false, p: new THREE.Vector3(), v: new THREE.Vector3(), q: new THREE.Quaternion(), eje: new THREE.Vector3(1, 0, 0), w: 0, botes: 0 })); this.iVaina = 0;
  }
  /** Vainas y cartuchos sueltos con la forma del calibre puesto. */
  vestir() {
    const { calibre: c, municion } = this.app.equipo, k = `${c}|${municion.tipo}`; if (!W.vainaReal || k === this.traje) return; this.traje = k; const p = perfiles(c, municion.tipo), v = p.vaina, sube = -(v[0][1] + v.at(-1)[1]) / 2, [q, b] = v.at(-1), viejas = [this.vainas.geometry, this.balas.geometry];
    const torno = (l) => new THREE.LatheGeometry(l.map(([r, y]) => new THREE.Vector2(r, y + sube)), 24); this.boquilla.scale.setScalar(CARTUCHOS[c].r * W.E * 1.12); this.vainas.geometry = torno([...v, [q, b - 0.05], [q, v[0][1] + 0.6 * W.CULOTE], [0, v[0][1] + 0.6 * W.CULOTE]]); this.balas.geometry = torno(p.bala); for (const g of viejas) g.dispose();
    for (const g of [...this.trabados, this.sube, this.saca]) { g.children[0].geometry = this.vainas.geometry; g.children[1].geometry = this.balas.geometry; } this.alza = Math.max(0, CARTUCHOS[c].r * W.E - 0.37);
  }
  /** Queda algo moviéndose: humo, vainas en el aire o el retroceso. */
  get vivo() { return this.vainas.visible || this.brillo > 0 || this.calor > 0 || !!this.giro.x || this.dedo > 0 || this.humo.some((s) => s.visible); }
  /** La bala se ve al fondo del cañón solo mientras el cartucho está en la recámara. */
  #asoma() {
    const o = this.dentro; if (!o) return; o.visible = !!this.app.recamara && !this.saca.visible && !this.sube.visible; if (!o.visible) return; const g = this.balas.geometry; if (o.geometry !== g || o.scale.x === 1) { o.geometry = g; g.boundingBox ?? g.computeBoundingBox(); const e = W.vaina * (CAL[this.app.equipo.calibre] ?? 1); o.scale.setScalar(e); o.position.set(this.alma.punta - g.boundingBox.max.y * e, BOCA.y, 0).sub(this.ejeC); }
  }
  get activo() { return this.pulsado || this.pendientes > 0 || this.t >= 0; }
  get boca() { return this.app.equipo.silenciado ? LARGA : BOCA; }

  apretar() {
    const a = this.app; if (!a.tirando || this.pulsado || a.manos.ocupado) return; this.pulsado = true; if (a.sel) a.select(null);
    if (a.tiro === 'seguro') { sonido.gatillo(); return a.ui.aviso('Está en «Seguro». Cambia de modo con la tecla X.'); }
    if (this.fallo) { this.pendientes = 0; sonido.gatillo(); return a.ui.aviso(FALLOS[this.fallo.tipo].aviso, 6000); }
    const nada = (t) => {
      this.pendientes = 0; if (!this.martillo) { sonido.vacio(); return a.ui.aviso(t); }
      if (a.recamara || this.abierta) { sonido.gatillo(); return a.ui.aviso(t); } // no hay caída: el martillo sigue atrás
      if (this.armado) { this.soltarMartillo(); sonido.vacio(); return a.ui.aviso(t); }
      sonido.gatillo(); a.ui.aviso(`El martillo ya ha caído: en acción simple hay que tirar de la corredera para amartillarlo. ${t}`);
    };
    if (a.balas <= 0) return nada(a.conCargador ? 'Cargador vacío. Pulsa «Recargar» o la tecla C.' : 'Sin cargador y con la recámara vacía. Pulsa «Poner cargador» o la tecla V.'); // sin cargador, el cartucho de la recámara sí se dispara
    if (this.abierta) return nada(`Está abierta. Suelta ${CERROJO ? 'el cerrojo' : 'la corredera'} con la tecla B, pulsando el retén o tirando con el ratón.`);
    if (!a.recamara) return nada(`La recámara está vacía. Tira ${CERROJO ? 'del cerrojo' : 'de la corredera'} para cargar el primero (tecla B).`);
    if (!this.pendientes) { sonido.gatillo(); this.pendientes = TIRO[a.tiro].tiros; this.serie = 0; this.espera = Math.max(0, this.espera); }
  }
  /** La ráfaga termina lo empezado; en automático se detiene al soltar, tras un tiro como mínimo. */
  soltar() { if (!this.pulsado) return; this.pulsado = false; if (this.pendientes === Infinity) this.pendientes = this.hecho ? 0 : 1; this.hecho = false; if (this.app.tiro === 'semi' && !this.fallo) sonido.rearme(); }
  /** Corta el efecto y deja las piezas en su sitio exacto. */
  parar(conserva = false) {
    if (conserva && (this.abierta || this.fallo)) { this.pulsado = this.hecho = false; this.pendientes = 0; return; } // cambiar de modo no arregla un atasco
    this.limpiar(); if (this.abierta) this.cerrar(0); if (!this.activo && !this.dedo && !this.giro.x) return; this.pulsado = this.hecho = false; this.pendientes = 0; this.espera = 0; this.ultima = this.sigue = false;
    if (this.t >= 0) { this.t = -1; this.correr(0); } this.temblor = 0; if (this.dedo) { this.dedo = 0; this.#dedo(); }
    this.giro.x = this.giro.v = this.atras.x = this.atras.v = this.lado.x = this.lado.v = 0;
  }

  /** Lleva las piezas móviles a una distancia de su sitio; `mano`: también las que solo se mueven a mano. */
  correr(d, mano) { if (this.arrastra.length) { const b = d > this.corrida && !mano ? W.arrastra.max * W.E * Math.sin(Math.PI * Math.min(1, d / (W.recorrido * 0.45))) : 0; for (const p of this.arrastra) { p.root.position.copy(p.home); p.root.position.x -= b; } } if (mano && this.app.manos?.tiron) this.#roza(d); this.corrida = d; for (const p of mano ? this.tira : this.partes) { p.root.position.copy(p.home); p.root.position.x -= d; } this.#lleva(d); this.#extrae(d, mano); if (this.martillo) { if (d > 0.9) { if (!this.armado && mano) sonido.martillo(); this.amartillar(); } this.#martillo(d); } }
  /** Al moverla a mano se oyen los carriles, según la velocidad. */
  #roza(d) { const n = performance.now(), v = Math.abs(d - this.corrida) / Math.max(4, n - (this.tRoce ?? 0)); this.tRoce = n; this.via = (this.via ?? 0) + Math.abs(d - this.corrida); if (this.via > 0.42 && n - (this.uRoce ?? 0) > 45) { this.via = 0; this.uRoce = n; sonido.riel(Math.min(1, v * 45)); } }
  /** Acción simple: la corredera echa el martillo atrás y ahí se queda hasta apretar el gatillo. */
  amartillar() { cancel('martillo'); this.armado = true; this.caido = 1; this.#martillo(this.corrida || 0); }
  /** Cae de golpe al apretar el gatillo; `caido`: lo que le queda por bajar. */
  soltarMartillo() { if (!this.martillo || !this.armado) return; this.armado = false; tween(0.03, (k) => { this.caido = 1 - k; this.#martillo(this.corrida || 0); }, { key: 'martillo', easing: (t) => t * t }); }
  /** La corredera lo empuja un poco más allá de donde queda enganchado, y al volver se asienta. */
  #martillo(d) { this.martillo.rotation.z = Math.max(W.martillo * Math.min(1, d / 0.9), W.martillo * 0.88 * this.caido); }
  /** El cierre empuja el cartucho por la base: sale del cargador, levanta la punta, se endereza y entra en la recámara. */
  #lleva(d) {
    const g = this.sube; if (!this.subiendo || d <= 1e-3) { g.visible = this.subiendo = false; return; }
    const e = W.vaina * (CAL[this.app.equipo.calibre] ?? 1), [v, b] = g.children.map((o) => { o.geometry.boundingBox ?? o.geometry.computeBoundingBox(); return o.geometry.boundingBox; }), base = -v.min.y * e, largo = base + b.max.y * e, r = v.max.x * e;
    const fin = this.recamaraX, ini = fin - Math.min(W.recorrido * 0.97, largo * 1.12), x = Math.max(ini, fin - d), u = (x - ini) / (fin - ini), y0 = Math.max(this.labio - r, BOCA.y - r * 3.4), s = Math.min(1, u / 0.72), k = s * s * (3 - 2 * s), a = 0.3 * Math.sin(Math.PI * s) + 0.05 * (1 - s);
    g.scale.setScalar(e); g.rotation.z = a - Math.PI / 2; g.position.set(x + base * Math.cos(a), y0 + (BOCA.y - y0) * k + base * Math.sin(a) * 0.6, 0); g.visible = true;
  }
  /** Medidas en la escena de la vaina y la bala del calibre puesto. */
  #talla(g) { const e = W.vaina * (CAL[this.app.equipo.calibre] ?? 1), [v, b] = g.children.map((o) => { o.geometry.boundingBox ?? o.geometry.computeBoundingBox(); return o.geometry.boundingBox; }); return { e, base: -v.min.y * e, r: v.max.x * e }; }
  /** Lo que hay en la recámara sale pegado al cierre por la base: la vaina vacía tras un tiro, o el cartucho entero al tirar a mano. Al final gira hacia la ventana. */
  #extrae(d, mano) {
    const T = this.app.manos?.tiron, tiro = this.t >= 0 && !this.expulsada && !this.falla, entera = !tiro && !!mano && !!T && !T.abierta && !T.expulso && !this.fallo && !!this.app.recamara, g = this.saca;
    if (d <= 1e-3 || (!tiro && !entera)) { g.visible = false; return; } this.#ponSaca(d, entera);
  }
  #ponSaca(d, entera) {
    const g = this.saca, { e, base, r } = this.#talla(g), t = Math.min(1, Math.max(0, (d / W.recorrido - 0.62) / 0.36)), k = t * t * (3 - 2 * t), a = (entera ? 0.62 : 0.85) * k, b = 0.16 * k;
    g.scale.setScalar(e); g.children[1].visible = entera; g.quaternion.setFromEuler(EU.set(0, -a, b - Math.PI / 2, 'YXZ')); V.set(0, 1, 0).applyQuaternion(g.quaternion); g.position.set(this.recamaraX - d, BOCA.y + r * 0.35 * k, r * 0.5 * k).addScaledVector(V, base); g.visible = true;
  }
  /** Coge el siguiente cartucho del cargador, si toca, y lo acompaña hasta la recámara. */
  subir() { if (!this.fallo && this.app.alimentar()) this.subiendo = true; }
  /** Tras el último cartucho llega al tope, rebota y queda enganchada en el retén hasta recargar. */
  quedar() {
    const R = W.recorrido; this.abierta = true; this.correr(0, true); this.correr(R); sonido.tope(); sonido.reten(0.03); this.app.manos.reten(1); this.atras.v += 3; this.giro.v += 0.35; this.#bocanada(VENTANA, [0, 2.6, 1.6], 0.2, 0.5, 1.1);
    tween(0.24, (k) => this.abierta && this.correr(FIJA + (R - FIJA) * Math.exp(-4.5 * k) * Math.abs(Math.cos(k * 10))), { key: 'cierre', easing: (t) => t, onDone: () => this.abierta && this.correr(FIJA) }); this.app.ui.refresh();
  }
  // ---- Fallos ----
  #sorteo() {
    let f = this.proximo; this.proximo = null; if (!f) { if (Math.random() >= (FRECUENCIA[this.app.cfg.fallos] ?? 0)) return null; let r = Math.random(); f = Object.keys(FALLOS).find((k) => (r -= FALLOS[k].peso) < 0) ?? 'percusion'; }
    return f !== 'percusion' && this.app.balas < (f === 'doble' ? 3 : 2) ? 'chimenea' : f; // sin más cartuchos no puede haber mala alimentación
  }
  /** Se queda atascada: enseña la vaina o los cartuchos y avisa de cómo resolverlo. */
  #atascar(tipo) {
    const { app } = this, F = FALLOS[tipo], [A, B] = this.trabados, e = W.vaina * (CAL[app.equipo.calibre] ?? 1), v = CERROJO; this.fallo = { tipo, d: F.d }; this.pendientes = 0; this.hecho = true; for (const g of [A, B]) { g.scale.setScalar(e); g.rotation.set(0, 0, 0); g.children[1].visible = true; }
    if (tipo === 'chimenea') { A.visible = true; A.children[1].visible = false; A.position.copy(VENTANA).add(v ? V.set(0.5, 0.1, -0.1) : V.set(-2.1, 0.45, -0.6)); A.rotation.set(v ? 1.25 : 0.42, 0, 0.16); }
    if (tipo === 'alimentacion' || tipo === 'doble') { A.visible = true; A.position.copy(VENTANA).add(v ? V.set(0.3, 0.05, -0.75) : V.set(-2.75, -0.15, -0.95)); A.rotation.z = v ? -1.2 : -0.86; app.perder(); }
    if (tipo === 'doble') { B.visible = true; B.position.copy(A.position).add(v ? V.set(-0.5, -0.62, 0.35) : V.set(-0.55, -0.75, 0.35)); B.rotation.z = -1.42; app.perder(); }
    if (tipo === 'percusion') { app.gastar(); sonido.vacio(); } else { this.correr(W.recorrido * F.d); sonido.traba(); } app.ui.aviso(F.aviso, 7000); app.ui.refresh();
  }
  /** Al llegar atrás a mano sale lo que atascaba. Devuelve falso si antes hay que sacar el cargador. */
  despejar() {
    const { app } = this, f = this.fallo; if (f.tipo === 'doble' && app.conCargador && !f.libre) { sonido.traba(); app.ui.aviso('No sale: con el cargador puesto vuelve a atascarse. Sácalo primero (tecla V).', 6000); return false; }
    this.limpiar(false); this.expulsar(f.tipo !== 'chimenea', true); if (f.tipo === 'doble') this.expulsar(true, true); this.resuelto = true; app.ui.aviso(!app.conCargador ? 'Despejada. Pon un cargador para seguir.' : app.balas ? 'Resuelto: ya puedes disparar.' : 'Resuelto, pero el cargador está vacío: recarga con la tecla C.'); return true;
  }
  limpiar(cierra = true) { const f = this.fallo; if (f && cierra) this.correr(0, true); this.fallo = this.falla = null; if (f && cierra) this.app.alimentar(); for (const g of this.trabados) g.visible = false; }
  /** Deja preparado un fallo para el próximo tiro. */
  provocar(tipo) { this.proximo = tipo; this.app.ui.aviso(`Preparado: ${FALLOS[tipo].nombre.toLowerCase()} en el próximo tiro.`); }
  /** Empuja el gatillo sin tocar la lengüeta: el seguro no lo deja avanzar. */
  probarSeguro() { const g = this.gatillo; if (!this.lengua || this.dedo || isActive('mando:gatillo')) return; sonido.traba(0.4); tween(0.34, (k) => (g.root.rotation.z = -0.014 * Math.min(1, Math.sin(k * Math.PI) * 1.6)), { key: 'mando:gatillo', easing: (t) => t, onDone: () => (g.root.rotation.z = 0) }); this.app.ui.aviso('Bloqueado: sin pulsar la lengüeta central, el gatillo no se mueve.'); }

  /** Se pulsa el retén, que hace clic; un instante después corre hacia delante y golpea al cerrarse. */
  cerrar(dur = 0.075) { if (!this.abierta) return; this.abierta = false; cancel('cierre'); this.subir(); this.app.manos?.reten(0, dur); if (!dur) return this.correr(0); const c0 = this.corrida, clic = 0.05; sonido.reten(0, 0.95); sonido.adelante(1, clic + dur); this.app.ui.refresh(); tween(dur, (k) => this.correr(c0 * (1 - k)), { key: 'cierre', delay: clic, easing: (t) => t * t, onDone: () => { this.correr(0); this.giro.v -= 0.7; this.atras.v -= 2; this.app.montaje.vivo.sacudir(4); } }); }

  #listo() { return !isActive('grupo') && !isActive('cierre') && !this.app.manos.ocupado && ![...this.app.parts.keys()].some((id) => isActive(`p:${id}`)); }
  /** Primero se hunde la lengüeta del seguro, si la tiene; después retrocede el gatillo. */
  #dedo() { const g = this.gatillo, k = this.lengua ? Math.max(0, (this.dedo - 0.4) / 0.6) : this.dedo; if (this.lengua) this.lengua.rotation.z = -0.13 * Math.min(1, this.dedo / 0.4); g.root.position.copy(g.home); g.root.position.x -= 0.2 * k; g.root.rotation.z = -0.1 * k; }
  /** Suma retroceso y pose de recarga, y gira el arma sobre su propio centro. */
  colocar() {
    const { app } = this, g = app.group, r = g.rotation.y, P = this.pose; if (app.mode === 'reconstruccion' || app.puzzle.estado !== 'espera') return;
    if (app.mode === 'mira') return app.mira.colocar(); g.rotation.z = this.giro.x + P.rz; g.rotation.x = this.lado.x + P.rx; const x = -this.atras.x + P.x - app.centro.x, z = P.z - app.centro.z;
    g.position.x = Math.cos(r) * x + Math.sin(r) * z; g.position.z = -Math.sin(r) * x + Math.cos(r) * z;
  }

  #tiro(retraso) {
    const falla = this.#sorteo(); if (this.martillo) { this.armado = true; this.soltarMartillo(); } if (falla === 'percusion') return this.#atascar(falla);
    const { app } = this, k = TIRO[app.tiro], m = app.equipo.municion, g = k.golpe * m.golpe * (app.equipo.silenciado ? 0.82 : 1); this.t = Math.min(0.3, retraso / k.ciclo); this.ciclo = k.ciclo; this.expulsada = false; this.hecho = true; this.total++; this.serie++; this.pendientes--; app.gastar(); this.sigue = !falla && app.alimentar(); if (!app.balas) { this.pendientes = 0; this.ultima = app.conCargador; /* sin cargador nada la sujeta atrás: se cierra vacía */ if (!app.conCargador) app.ui.aviso('Has disparado el cartucho de la recámara. Sin cargador no sube otro.'); } if (falla) { this.falla = falla; this.pendientes = 0; this.ultima = false; this.expulsada = falla === 'chimenea'; }
    const calma = matchMedia('(prefers-reduced-motion: reduce)').matches; if (!calma) { this.giro.v += g * (0.92 + Math.random() * 0.16); this.atras.v += g * 4.5; this.lado.v += (Math.random() - 0.4) * g * 0.3; this.temblor = m.golpe > 0.5 ? 1 : 0.35; }
    this.calor = Math.min(1, this.calor + 0.12); const sil = app.equipo.silenciado;
    if (app.cfg.destello && !calma && !sil) { this.brillo = m.golpe > 0.5 ? 1 : 0.4; this.fuego.material.rotation = Math.random() * 6.3; this.tam = (2.6 + Math.random() ** 2 * 4) * (m.golpe > 0.5 ? 1 : 0.5); /* cada fogonazo es distinto; la mayoría, pequeños */ }
    this.luz.position.copy(this.boca).x += 1.2; this.fuego.position.copy(this.boca).x += 0.9;
    this.#bocanada(this.boca, [sil ? 5 : 16, 0.6, 0], sil ? 0.12 : 0.22, 0.85, 0.7); if (W.frenoLados && !sil) for (const s of [-1, 1]) for (const v of [15, 26]) this.#bocanada(V.copy(this.boca).setX(this.boca.x - 1.4).clone(), [-v * 0.35, 0.8, s * v], 0.24, 1.3, 0.9); this.#bocanada(VENTANA, [-1, 3.5, 4], sil ? 0.3 : 0.2, 0.6, 0.7);
    sonido.disparo({ tono: m.tono, vol: m.vol, silenciado: sil, t: Math.max(0, 0.016 - retraso), cal: app.equipo.calibre, auto: k.tiros === Infinity }); app.mira?.impacto();
    if (this.serie === 1) this.t1 = this.ahora - retraso; else this.rpm = Math.round((60 * (this.serie - 1)) / (this.ahora - retraso - this.t1)); if (!this.pendientes && this.serie > 1) app.ui.ritmo(this.serie, this.rpm);
  }
  /** Nube de humo: sale con fuerza y se frena enseguida en el aire. */
  #bocanada(origen, v, opaco, tam, dura) {
    const { group } = this.app, s = this.humo[this.iHumo++ % HUMOS], u = s.userData; group.updateMatrixWorld(); group.localToWorld(s.position.copy(origen)); u.t = 0; u.opaco = opaco; u.tam = tam; u.dura = dura; u.v.set(v[0], v[1], v[2]).applyAxisAngle(Y, group.rotation.y); s.material.rotation = Math.random() * 6;
  }
  /** Sale despedida desde donde la dejó el cierre. La vaina va deprisa, girando y humeando; el cartucho entero, que pesa más, cae cerca. `suelto`: lo que estaba atascado en la ventana. */
  expulsar(entera = false, suelto = false) {
    const { group } = this.app, c = this.capsulas[this.iVaina++ % CAPSULAS], r = Math.random, k = entera ? 0.5 : 1, g = this.saca; group.updateMatrixWorld(); if (!suelto) this.#ponSaca(W.recorrido, entera); c.p.copy(suelto ? VENTANA : g.position); group.localToWorld(c.p); c.humo = entera ? 0 : 5; c.th = 0; c.entera = entera; c.tam = W.vaina * (CAL[this.app.equipo.calibre] ?? 1);
    c.v.set((-5 - r() * 7) * k, (15 + r() * 7) * (entera ? 0.75 : 1), (9 + r() * 6) * k).applyAxisAngle(Y, group.rotation.y); c.q.copy(group.quaternion).multiply(suelto ? new THREE.Quaternion().setFromAxisAngle(V.set(0, 0, 1), -Math.PI / 2) : g.quaternion); g.visible = false; c.eje.set(r() * 0.7 - 0.35, -1, r() * 0.9 - 0.2).normalize(); c.w = (22 + r() * 22) * k; c.vida = 6; c.botes = 0;
  }

  update(dt) {
    const h = Math.min(dt, 0.05), { app } = this; this.ahora += dt; this.espera -= dt;
    // Los tiros caen a su hora exacta aunque el fotograma llegue tarde: así la cadencia no depende de la pantalla
    if (this.pendientes > 0 && app.tirando && this.#listo()) { let n = 0; while (this.pendientes > 0 && this.espera <= 0 && n++ < 4) { if (this.t >= 0 && !this.expulsada) { this.expulsada = true; this.expulsar(); } const late = this.serie ? Math.min(-this.espera, 0.1) : 0; this.#tiro(late); const paso = TIRO[app.tiro].cadencia * (0.985 + Math.random() * 0.03); this.espera = (this.serie > 1 || late ? this.espera : 0) + paso; } } else if (this.espera < 0) this.espera = 0;
    if (this.t >= 0) {
      this.t += h / this.ciclo; const t = Math.min(this.t, 1), s = t < 0.35 ? ease.out(t / 0.35) : t < 0.45 ? 1 : 1 - ((t - 0.45) / 0.55) ** 2;
      if (t > 0.3 && !this.expulsada) { this.expulsada = true; this.expulsar(); }
      if (this.sigue && t >= 0.4) { this.sigue = false; this.subiendo = true; }
      if (this.falla && t > 0.45 && s <= FALLOS[this.falla].d) { const f = this.falla; this.falla = null; this.t = -1; this.#atascar(f); } else if (this.ultima && t >= 0.4) { this.ultima = false; this.t = -1; this.quedar(); } else this.correr(t < 1 ? W.recorrido * s : 0); if (t >= 1) this.t = -1;
    }
    const meta = app.tirando && (this.t >= 0 || (this.pulsado && this.#listo())) ? 1 : 0;
    if (this.dedo !== meta) { this.dedo += Math.sign(meta - this.dedo) * Math.min(Math.abs(meta - this.dedo), h * (meta ? 12 : 9)); this.#dedo(); }
    // Retroceso con muelle amortiguado, en pasos cortos para que no dependa de los fotogramas
    if (this.giro.x || this.giro.v) {
      for (let i = 0; i < 4; i++) for (const m of [this.giro, this.atras, this.lado]) { m.v += (-300 * m.x - 23 * m.v) * (h / 4); m.x += m.v * (h / 4); }
      if (Math.abs(this.giro.x) + Math.abs(this.giro.v) < 2e-3) this.giro.x = this.giro.v = this.atras.x = this.atras.v = this.lado.x = this.lado.v = 0;
    }
    this.brillo = this.brillo > 0.02 ? this.brillo * Math.exp(-dt * 48) : 0; this.luz.intensity = this.brillo * 34;
    this.temblor = this.temblor > 0.02 ? this.temblor * Math.exp(-dt * 16) : 0; this.sacudida = [(Math.random() - 0.5) * 9 * this.temblor, (Math.random() - 0.5) * 9 * this.temblor];
    // El cañón caliente deja un hilo de humo al terminar
    if (this.calor > 0) { if (!this.activo && (this.hilo -= dt) <= 0) { this.hilo = 0.13; this.#bocanada(this.boca, [0.5, 2.4 + Math.random(), (Math.random() - 0.5) * 0.6], 0.2 * this.calor, 0.22, 1.5); } this.calor = Math.max(0, this.calor - dt * 0.55); }
    this.fuego.visible = this.brillo > 0.05;
    if (this.fuego.visible) { this.fuego.scale.setScalar(this.tam * (0.65 + 0.35 * this.brillo)); this.fuego.material.opacity = Math.min(1, this.brillo * 1.4); }
    for (const s of this.humo) { const u = s.userData; if (u.t >= 1) { s.visible = false; continue; } u.t += dt / u.dura; s.visible = true; s.position.addScaledVector(u.v, dt); u.v.multiplyScalar(Math.exp(-dt * 5)); u.v.y += dt * 9; s.scale.setScalar(u.tam * (1.1 + Math.sqrt(u.t) * 5.5)); s.material.opacity = u.opaco * Math.min(1, u.t * 14) * Math.max(0, 1 - u.t) ** 1.6; }
    this.#caida(h); this.#asoma();
  }
  /** Vaina pequeña, sonido más agudo. */
  get #tono() { return { '22lr': 1.35, '40sw': 0.88, '57': 1.12, '50bmg': 0.6, '416': 0.62 }[this.app.equipo.calibre] ?? 1; }
  #caida(dt) {
    let hay = false, suenan = 0; if (!this.app.tirando) for (const c of this.capsulas) c.vida = Math.min(c.vida, 0.4);
    this.capsulas.forEach((c, i) => {
      if (c.vida > 0) {
        hay = true; c.vida -= dt; c.v.y -= 58 * dt; c.p.addScaledVector(c.v, dt); if (c.w) c.q.premultiply(new THREE.Quaternion().setFromAxisAngle(c.eje, c.w * dt)); const f = this.app.mode === 'mira' ? -14 : suelo(c.p) + (this.alza ?? 0);
        if (c.humo && (c.th -= dt) <= 0) { c.humo--; c.th = 0.03; const s = this.humo[this.iHumo++ % HUMOS], u = s.userData; s.position.copy(c.p).addScaledVector(V.set(0, 1, 0).applyQuaternion(c.q), c.tam * 0.9); u.t = 0; u.opaco = 0.13; u.tam = 0.13; u.dura = 0.55; u.v.copy(c.v).multiplyScalar(0.12); } // hilo de humo de la vaina caliente
        if (c.p.y < f && c.v.y < 0) {
          c.p.y = f; if (c.botes++ < 4 && c.v.y < -4) { const golpe = Math.min(1, -c.v.y / 34), bote = c.botes - 1; c.v.y *= -0.3 - Math.random() * 0.14; c.v.x *= 0.6; c.v.z *= 0.6; c.w *= 0.55; c.eje.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize(); if (suenan++ < SONAR) { const lado = V.copy(c.p).project(this.app.stage.camera).x * 0.6; c.entera ? sonido.cartucho(golpe, lado) : sonido.casquillo(golpe, lado, this.#tono, bote, f < 0.9); } }
          else { if (c.w && !c.entera && suenan++ < SONAR) sonido.rueda(V.copy(c.p).project(this.app.stage.camera).x * 0.6, this.#tono, f < 0.9); c.v.set(c.v.x * 0.86, 0, c.v.z * 0.86); c.w = 0; V.set(0, 1, 0).applyQuaternion(c.q); const e = V.clone().setY(0); if (e.lengthSq() < 1e-3) e.set(1, 0, 0); c.q.premultiply(new THREE.Quaternion().slerp(new THREE.Quaternion().setFromUnitVectors(V, e.normalize()), Math.min(1, dt * 14))); }
        }
      }
      ESC.setScalar(c.vida > 0 ? c.tam * Math.min(1, c.vida * 2) : 0); M.compose(c.p, c.q, ESC); this.vainas.setMatrixAt(i, M); if (!c.entera) M.makeScale(0, 0, 0); this.balas.setMatrixAt(i, M);
    });
    if (hay || this.vainas.visible) this.vainas.instanceMatrix.needsUpdate = this.balas.instanceMatrix.needsUpdate = true; this.vainas.visible = this.balas.visible = hay;
  }
}
