// Disparo del juego: animación (vaivén, retroceso, destello, humo y casquillos) con la cadencia publicada de cada arma.
// Se guía por el modo elegido y gasta los cartuchos del cargador puesto; no simula ningún mecanismo.
import * as THREE from 'three';
import { W } from '../data/activa.js';
import { vestido, vacia } from '../core/cartucho.js';
import { isActive, ease, tween, cancel } from '../core/tween.js';
import { sonido } from '../core/audio.js';
import { CARTUCHOS } from '../data/curvo.js';
import { abrirAlma } from '../core/alma.js';
import { Efectos } from './efectos.js';

export const TIRO = W.TIRO;
/** Dónde queda enganchada tras el último cartucho: un poco antes del tope. */
/** Vaivén de un arma de gases, de 0 a 1: espera a que llegue el gas, sale disparado, choca al fondo, vuelve empujado por el muelle, se frena un poco al coger el cartucho y rebota apenas al cerrar. */
const vaiven = (t) => { if (t < 0.05) return 0; if (t < 0.42) { const q = (t - 0.05) / 0.37; return 1.35 * q - 0.35 * q * q; } if (t < 0.93) { const r = (t - 0.42) / 0.51; return Math.min(1, 1 - 0.3 * r - 0.7 * r * r + 0.03 * Math.exp(-(((r - 0.45) / 0.09) ** 2))); } return 0.022 * Math.sin((Math.PI * (t - 0.93)) / 0.07); };
export const FIJA = W.recorrido * 0.94;
/** Armas de cerrojo abierto: esperan con el cerrojo atrás y el cartucho no entra hasta apretar el gatillo. `ABIERTO`: punto del ciclo en que llega atrás. */
const ABIERTO = !!W.abierto, MITAD = 0.5;
/** Fallos de tiro del juego: `d` es la parte del recorrido en la que se queda atascada; `peso`, lo frecuente que es. */
export const FALLOS = {
  percusion: { nombre: 'Cartucho fallido', d: 0, peso: 0.36, aviso: 'Cartucho fallido: ha sonado el golpe, pero no dispara. Tira hacia atrás para sacarlo (tecla B).' },
  chimenea: { nombre: 'Vaina atravesada', d: 0.42, peso: 0.28, aviso: 'Vaina atravesada en la ventana. Tira hacia atrás para que caiga (tecla B).' },
  alimentacion: { nombre: 'Mala alimentación', d: 0.55, peso: 0.24, aviso: 'Mala alimentación: el cartucho se ha quedado a medio entrar. Tira hacia atrás para sacarlo (tecla B).' },
  doble: { nombre: 'Doble alimentación', d: 0.68, peso: 0.12, aviso: 'Doble alimentación: dos cartuchos a la vez. Saca o cambia el cargador (tecla V o C) y luego tira hacia atrás (tecla B).' },
};
const FRECUENCIA = { nunca: 0, pocas: 1 / 90, muchas: 1 / 9 };
const BOCA = new THREE.Vector3(...W.boca), LARGA = new THREE.Vector3(...(W.bocaLarga ?? W.boca)), VENTANA = new THREE.Vector3(...W.ventana), CAPSULAS = 110, HUMOS = 130, CHISPAS = 64, SONAR = 8, CERROJO = W.corre === 'cerrojo';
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

/** Nube irregular: muchos halos pequeños, para que el humo no parezca una bola. */
const nube = (g) => { halo(g, 60, [[0, 'rgba(205,205,210,.2)'], [0.6, 'rgba(195,195,200,.1)'], [1, 'rgba(190,190,195,0)']]); for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 6 + (i % 9) * 4.4, q = 10 + ((i * 7) % 11); g.save(); g.translate(Math.cos(a) * r, Math.sin(a) * r); halo(g, q, [[0, `rgba(${212 - (i % 4) * 12},${212 - (i % 4) * 12},${218 - (i % 4) * 12},.2)`], [1, 'rgba(190,190,195,0)']]); g.restore(); } };
/** Lengua de fuego que nace a la izquierda de la imagen y se afila hacia la derecha. */
const lengua = (g) => { for (const [w, l, c] of [[26, 122, '255,110,30'], [17, 104, '255,176,80'], [9, 70, '255,244,214']]) { const d = g.createLinearGradient(-64, 0, -64 + l, 0); d.addColorStop(0, `rgba(${c},.85)`); d.addColorStop(0.45, `rgba(${c},.4)`); d.addColorStop(1, `rgba(${c},0)`); g.fillStyle = d; g.beginPath(); g.moveTo(-64, -w * 0.35); g.bezierCurveTo(-34, -w, -10, -w * 0.7, -64 + l, 0); g.bezierCurveTo(-10, w * 0.7, -34, w, -64, w * 0.35); g.fill(); } };
/** Llama redonda e irregular, para la segunda combustión. */
const fogata = (g) => { halo(g, 62, [[0, 'rgba(255,190,110,.5)'], [0.5, 'rgba(255,120,40,.22)'], [1, 'rgba(255,80,20,0)']]); for (let i = 0; i < 22; i++) { const a = i * 2.4, r = 5 + (i % 8) * 4.6; g.save(); g.translate(Math.cos(a) * r, Math.sin(a) * r); halo(g, 9 + ((i * 7) % 10), [[0, i % 3 ? 'rgba(255,176,90,.3)' : 'rgba(255,232,190,.36)'], [1, 'rgba(255,110,40,0)']]); g.restore(); } };
const TIBIO = new THREE.Color(0xffa257), FRIO = new THREE.Color(0xffffff), CAM = new THREE.Vector3();
/** Salidas de gas además de la boca: [x, y] sobre el cañón, hacia arriba. */
const RENDIJAS = W.gases ?? [];

export class Disparo {
  constructor(app) {
    this.app = app; this.pendientes = 0; this.pulsado = false; this.espera = 0; this.t = -1; this.brillo = 0; this.total = 0; this.temblor = 0; this.sacudida = [0, 0]; this.calor = 0; this.hilo = 0; this.serie = 0; this.ahora = 0; this.corrida = 0;
    this.giro = { x: 0, v: 0 }; this.atras = { x: 0, v: 0 }; this.lado = { x: 0, v: 0 }; this.pose = { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0 }; this.dedo = 0; this.partes = W.moviles.map((id) => app.parts.get(id)); this.tira = W.tira.map((id) => app.parts.get(id)); this.gatillo = app.parts.get('gatillo'); this.arrastra = (W.arrastra?.piezas ?? []).map((id) => app.parts.get(id)); this.fallo = this.falla = this.proximo = null;
    // Seguro del gatillo: la lengüeta gira sobre su propio pasador
    for (const n of ['gatillo_seguro', 'gatillo_seguro_p', 'gatillo_seguro_r']) { const hoja = this.gatillo.root.getObjectByName(n); if (!hoja) continue; const [x, y] = W.ejeSeguro, g = (this.lengua ??= new THREE.Group()); hoja.parent.add(g); g.position.set(x, y, 0); g.add(hoja); hoja.position.x -= x; hoja.position.y -= y; } // la segunda, si el gatillo se cambia
    const { group, stage: { scene } } = app;
    this.luz = new THREE.PointLight(0xffb060, 0, 0, 1); group.add(this.luz);
    this.fuego = new THREE.Sprite(new THREE.SpriteMaterial({ map: textura(estrella), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false })); this.fuego.visible = false; group.add(this.fuego);
    const mapa = textura(nube), llama = textura(lengua); app.efectos = new Efectos(app, mapa);
    this.bola = new THREE.Sprite(new THREE.SpriteMaterial({ map: textura(fogata), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false })); this.bola.visible = false; this.arde = 0; group.add(this.bola); // segunda llama: los gases que aún no habían ardido prenden con el aire
    this.lenguas = [0, ...RENDIJAS].map(() => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: llama, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false })); s.center.set(0.04, 0.5); s.visible = false; group.add(s); return s; });
    // Granos de pólvora encendidos: trazos cortos que se apagan enseguida
    { const g = new THREE.BufferGeometry(); for (const k of ['position', 'color']) g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(CHISPAS * 6), 3).setUsage(THREE.DynamicDrawUsage)); this.chispas = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ vertexColors: true, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false })); this.chispas.frustumCulled = false; this.chispas.visible = false; scene.add(this.chispas); this.granos = Array.from({ length: CHISPAS }, () => ({ p: new THREE.Vector3(), v: new THREE.Vector3(), vida: 0 })); this.iGrano = 0; }
    this.humo = Array.from({ length: HUMOS }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: mapa, transparent: true, depthWrite: false, opacity: 0 })); s.visible = false; s.userData = { t: 1, v: new THREE.Vector3() }; scene.add(s); return s; }); this.iHumo = 0;
    for (const o of [this.fuego, this.bola, this.chispas, ...this.lenguas, ...this.humo]) app.stage.noAO.add(o); // sin esto la oclusión ambiental los pinta como planos negros
    const metal = (color, r) => new THREE.MeshStandardMaterial({ color, metalness: 1, roughness: r, side: THREE.DoubleSide }), malla = (perfil, mat, n) => { const im = new THREE.InstancedMesh(new THREE.LatheGeometry(perfil.map((p) => new THREE.Vector2(...p)), 20), mat, n); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; im.visible = false; im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(im); return im; };
    this.vainas = malla([[0, -0.9], [0.4, -0.9], [0.44, -0.86], [0.44, -0.76], [0.37, -0.72], [0.37, -0.64], [0.44, -0.58], [0.43, 0.9], [0.38, 0.9], [0.38, -0.5], [0, -0.5]], metal(0xc79a4b, 0.28), CAPSULAS);
    this.balas = malla([[0.4, 0.86], [0.4, 1.15], [0.36, 1.5], [0.22, 1.82], [0, 1.92]], metal(0xb4683c, 0.3), CAPSULAS); // punta de los cartuchos expulsados a mano
    // Vaina o cartuchos atascados en la ventana
    this.trabados = [0, 1].map(() => { const g = new THREE.Group(); for (const m of [this.vainas, this.balas]) { const o = new THREE.Mesh(m.geometry, m.material); o.castShadow = o.receiveShadow = true; g.add(o); } g.visible = false; group.add(g); return g; });
    if (W.cabeza) this.cabeza = app.parts.get(W.cabeza.pieza).root.getObjectByName('cabeza'); if (this.cabeza) this.cabezaX = this.cabeza.position.x; this.holgura = this.cabeza ? W.cabeza.libre * W.E : 0;
    if (W.juegoGatillo) { const { root, centro } = this.gatillo, g = new THREE.Group(), [x, y] = W.juegoGatillo.eje; g.position.set(x - centro.x, y - centro.y, 0); for (const o of [...root.children]) { g.add(o); o.position.sub(g.position); } root.add(g); this.juego = { g, j: 0, pico: 1, antes: 0 }; }
    if (W.martillo) this.martillo = app.parts.get('martillo').root.getObjectByName('martillo_eje'), this.amartillar();
    // Cartucho que sube del cargador a la recámara, y la boca de la recámara, oscura, al final del cañón
    [this.sube, this.saca] = [0, 1].map(() => { const g = new THREE.Group(); for (const m of [this.vainas, this.balas]) { const o = new THREE.Mesh(m.geometry, m.material); o.castShadow = o.receiveShadow = true; g.add(o); } g.visible = false; group.add(g); return g; }); // `saca`: el que sale de la recámara
    const C = app.parts.get('canon'), M = app.parts.get('cargador'), cola = app.medida(C).min.x; this.recamaraX = C.home.x + cola; this.labio = M.home.y + app.medida(M).max.y; this.boquilla = new THREE.Mesh(new THREE.CircleGeometry(1, 28).rotateY(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x050506, roughness: 0.9 })); this.boquilla.position.set(cola - 0.012, BOCA.y - C.home.y, 0); C.root.add(this.boquilla);
    // Bala del cartucho que hay en la recámara, visible al mirar por la boca. En los cañones muy largos se adelanta para que se distinga.
    const punta = (bx) => (radio, fondo) => { const { largo } = CARTUCHOS[app.montaje?.spec.cal ?? '9mm']; return Math.min(Math.max(this.recamaraX + largo * W.vaina, bx - 22 * radio), fondo - 0.05); };
    this.alma = abrirAlma(C, BOCA.y, BOCA.x, punta(BOCA.x), [app.parts.get('corredera')].filter(Boolean));
    if (this.alma) { this.dentro = new THREE.Mesh(this.balas.geometry, new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.85, roughness: 0.32, emissive: 0x2a1a10, side: THREE.DoubleSide, vertexColors: true })); this.dentro.rotation.z = -Math.PI / 2; this.dentro.visible = false; C.root.add(this.dentro); this.ejeC = C.home; }
    // Otros cañones del arma: el mismo interior, con su propia bala al fondo
    this.otras = Object.entries(this.dentro && W.canones || {}).map(([id, [corre, dx]]) => { const p = app.parts.get(id), bx = BOCA.x + dx * W.E, alma = abrirAlma(p, BOCA.y, bx, punta(bx), [app.parts.get(corre)]); if (!alma) return null; const o = new THREE.Mesh(this.balas.geometry, this.dentro.material), q = this.boquilla.clone(); o.rotation.copy(this.dentro.rotation); q.position.add(C.home).sub(p.home); p.root.add(o, q); return { o, q, alma, eje: p.home }; }).filter(Boolean);
    this.capsulas = Array.from({ length: CAPSULAS }, () => ({ vida: 0, entera: false, p: new THREE.Vector3(), v: new THREE.Vector3(), q: new THREE.Quaternion(), eje: new THREE.Vector3(1, 0, 0), w: 0, botes: 0 })); this.iVaina = 0;
  }
  /** Vainas y cartuchos sueltos con la forma del calibre puesto. */
  vestir() {
    const { calibre: c, municion } = this.app.equipo, k = `${c}|${municion.id}`; if (k === this.traje) return; this.traje = k; const R = vestido(c, municion), viejas = [this.vainas.geometry, this.balas.geometry], caja = new THREE.Box3().setFromBufferAttribute(R.vaina.attributes.position), base = caja.min.y, boca = caja.max.y, sube = -(base + boca) / 2, mueve = (g) => g.translate(0, sube, 0);
    this.boquilla.scale.setScalar(CARTUCHOS[c].r * W.vaina * 1.12); this.vainas.geometry = mueve(vacia(R.vaina, R.hueco, boca, base + 0.35)); this.balas.geometry = mueve(R.bala.clone()); this.vainas.material = R.mv; this.balas.material = R.mb; for (const g of [...this.trabados, this.sube, this.saca]) { g.children[0].material = R.mv; g.children[1].material = R.mb; } for (const g of viejas) g.dispose();
    for (const g of [...this.trabados, this.sube, this.saca]) { g.children[0].geometry = this.vainas.geometry; g.children[1].geometry = this.balas.geometry; } this.alza = Math.max(0, CARTUCHOS[c].r * W.vaina - 0.37);
  }
  /** Queda algo moviéndose: humo, vainas en el aire o el retroceso. */
  get vivo() { return this.vainas.visible || this.brillo > 0 || this.arde > 0 || this.calor > 0 || !!this.giro.x || this.dedo > 0 || this.humo.some((s) => s.visible); }
  /** La bala se ve al fondo del cañón solo mientras el cartucho está en la recámara. */
  #asoma() {
    const o = this.dentro; if (!o) return; o.visible = !!this.app.recamara && !this.saca.visible && !this.sube.visible; for (const c of this.otras) c.o.visible = o.visible; if (!o.visible) return; const g = this.balas.geometry; if (o.geometry !== g || o.scale.x === 1) { o.geometry = g; g.boundingBox ?? g.computeBoundingBox(); const e = W.vaina; o.scale.setScalar(e); o.position.set(this.alma.punta - g.boundingBox.max.y * e, BOCA.y, 0).sub(this.ejeC); for (const { o: b, q, alma, eje } of this.otras) { b.geometry = g; b.scale.copy(o.scale); q.scale.copy(this.boquilla.scale); b.position.set(alma.punta - g.boundingBox.max.y * e, BOCA.y, 0).sub(eje); } }
  }
  get activo() { return this.pulsado || this.pendientes > 0 || this.t >= 0; }
  get boca() { const b = this.app.equipo.silenciado ? LARGA : BOCA, d = this.app.equipo.alarga; return d ? (this.bocaL ??= new THREE.Vector3()).copy(b).setX(b.x + d) : b; }

  apretar() {
    const a = this.app; if (!a.tirando || this.pulsado || a.manos.ocupado) return; this.pulsado = true; this.hecho = false; if (a.sel) a.select(null);
    if (a.tiro === 'seguro') { sonido.gatillo(); return a.ui.aviso('Está en «Seguro». Cambia de modo con la tecla X.'); }
    if (this.fallo) { this.pendientes = 0; sonido.gatillo(); return a.ui.aviso(FALLOS[this.fallo.tipo].aviso, 6000); }
    if (ABIERTO) return this.#avanzar();
    const nada = (t) => {
      this.pendientes = 0; if (!this.martillo) { sonido.vacio(); return a.ui.aviso(t); }
      if (a.recamara || this.abierta) { sonido.gatillo(); return a.ui.aviso(t); } // no hay caída: el martillo sigue atrás
      if (this.armado) { this.soltarMartillo(); sonido.vacio(); return a.ui.aviso(t); }
      if (W.dobleAccion) { this.#doble(() => { this.soltarMartillo(); sonido.vacio(); }); return a.ui.aviso(t); }
      sonido.gatillo(); a.ui.aviso(`El martillo ya ha caído: en acción simple hay que tirar de la corredera para amartillarlo. ${t}`);
    };
    if (a.balas <= 0) return nada(a.conCargador ? 'Cargador vacío. Pulsa «Recargar» o la tecla C.' : 'Sin cargador y con la recámara vacía. Pulsa «Poner cargador» o la tecla V.'); // sin cargador, el cartucho de la recámara sí se dispara
    if (this.abierta) return nada(`Está abierta. Suelta ${CERROJO ? 'el cerrojo' : 'la corredera'} con la tecla B, pulsando el retén o tirando con el ratón.`);
    if (!a.recamara) return nada(`La recámara está vacía. Tira ${CERROJO ? 'del cerrojo' : 'de la corredera'} para cargar el primero (tecla B).`);
    if (W.dobleAccion && !this.armado && !this.pendientes) return this.#doble(() => this.#suelta());
    if (this.martillo && !this.armado && !this.pendientes) { sonido.gatillo(); return a.ui.aviso(`El martillo está abajo: échalo atrás con el ratón o la tecla K, o tira de la corredera.`); }
    this.#suelta();
  }
  #suelta() { if (!this.pendientes) { sonido.gatillo(); this.pendientes = TIRO[this.app.tiro].tiros; this.serie = 0; this.espera = Math.max(0, this.espera); } }
  /** Doble acción: el propio gatillo levanta el martillo abajo antes de soltarlo. */
  #doble(luego) { tween(0.13, (k) => this.llevarMartillo(k, true), { key: 'martillo', easing: ease.inOut, onDone: () => { this.llevarMartillo(1, true); luego(); } }); }
  /** Cerrojo abierto: el gatillo lo suelta, y avanza empujando un cartucho si lo hay. */
  #avanzar() {
    const a = this.app; if (!this.abierta) { sonido.gatillo(); return a.ui.aviso('El cerrojo está delante: tira de la palanca hacia atrás para montarla (tecla B).'); }
    if (a.balas < 1) { this.cerrar(); return a.ui.aviso(a.conCargador ? 'Cargador vacío: el cerrojo se ha cerrado sin disparar. Recarga con la tecla C.' : 'Sin cargador: el cerrojo se ha cerrado sin disparar. Pon uno con la tecla V.'); }
    cancel('cierre'); sonido.gatillo(); this.abierta = false; this.pendientes = TIRO[a.tiro].tiros; this.serie = 0; this.ciclo = TIRO[a.tiro].ciclo; this.t = MITAD; this.espera = this.ciclo * (1 - MITAD); this.va = this.mitad = this.expulsada = this.subiendo = true;
  }
  /** Vaivén a cerrojo abierto: atrás, y otra vez delante solo si hay que seguir. */
  #cicloAbierto(h) {
    const { app } = this, R = W.recorrido; this.t += h / this.ciclo; const t = Math.min(this.t, 1), s = t < 0.42 ? ease.out(t / 0.42) : t < MITAD ? 1 : 1 - ((t - MITAD) / (1 - MITAD)) ** 1.5;
    if ((W.eyector ? t < MITAD && R * s >= this.eyecta || t >= MITAD : t > 0.26) && !this.expulsada) { this.expulsada = true; this.expulsar(); }
    if (t >= MITAD && !this.mitad) {
      this.mitad = true; if (!this.falla) { if (this.pendientes > 0 && app.balas > 0) this.va = this.subiendo = true; else if (this.pulsado && app.balas < 1) this.cae = true; else { this.t = -1; this.abierta = true; this.correr(FIJA); sonido.reten(); return app.ui.refresh(); } }
    }
    if (this.falla && t > MITAD && s <= FALLOS[this.falla].d) { const f = this.falla; this.falla = null; this.t = -1; return this.#atascar(f); }
    this.correr(t < 1 ? R * s : 0); if (t < 1) return; this.t = -1; if (this.cae) { this.cae = false; sonido.adelante(0.8); app.ui.aviso('Cargador vacío: el cerrojo se queda delante. Recarga (tecla C) y vuelve a montarla (tecla B).', 5000); app.ui.refresh(); }
  }
  /** La ráfaga termina lo empezado; en automático se detiene al soltar, tras un tiro como mínimo. */
  soltar() { if (!this.pulsado) return; this.pulsado = false; if (this.pendientes === Infinity) this.pendientes = this.hecho && !this.va ? 0 : 1; this.hecho = false; if (this.app.tiro === 'semi' && !this.fallo) sonido.rearme(); }
  /** Corta el efecto y deja las piezas en su sitio exacto. */
  parar(conserva = false) {
    if (conserva && (this.abierta || this.fallo)) { this.pulsado = this.hecho = false; this.pendientes = 0; return; } // cambiar de modo no arregla un atasco
    this.limpiar(); if (this.abierta) this.cerrar(0); if (!this.activo && !this.dedo && !this.giro.x) return; this.pulsado = this.hecho = false; this.pendientes = 0; this.espera = 0; this.ultima = this.sigue = this.va = this.cae = false;
    if (this.t >= 0) { this.t = -1; this.correr(0); } this.temblor = 0; if (this.dedo) { this.dedo = 0; this.#dedo(); }
    this.giro.x = this.giro.v = this.atras.x = this.atras.v = this.lado.x = this.lado.v = 0;
  }

  /** Lleva las piezas móviles a una distancia de su sitio; `mano`: también las que solo se mueven a mano. */
  correr(d, mano) { if (this.arrastra.length) { const b = d > this.corrida && !mano ? W.arrastra.max * W.E * Math.sin(Math.PI * Math.min(1, d / (W.recorrido * (W.arrastra.hasta ?? 0.45)))) : 0; this.cede = b; for (const p of this.arrastra) { p.root.position.copy(p.home); p.root.position.x -= b; } } if (mano && this.app.manos?.tiron) this.#roza(d); this.corrida = d; for (const p of mano ? this.tira : this.partes) { p.root.position.copy(p.home); p.root.position.x -= d; } if (W.comprime) this.#comprime(d); if (W.rodilla) this.#dobla(d); const v = this.cabeza ? this.#gira(d) : d; this.#lleva(v); this.#extrae(v, mano); if (this.martillo) { if (d > 0.9) { if (!this.armado && mano) sonido.martillo(); this.amartillar(); } this.#martillo(d); } }
  /** El muelle recuperador se acorta contra su apoyo trasero cuando el cerrojo retrocede. */
  #comprime(d) { const { pieza, atras, delante } = W.comprime, p = this.app.parts.get(pieza), k = 1 - d / ((delante - atras) * W.E), a = atras * W.E - W.pivote[0]; if (d <= 1e-3 && p.root.scale.x === 1) return; p.root.scale.x = d <= 1e-3 ? 1 : k; p.root.position.copy(p.home); p.root.position.x = a + (p.home.x - a) * p.root.scale.x; }
  /** Cierre de cabeza giratoria: al principio el portacierre retrocede solo y la cabeza gira en su sitio; luego la arrastra. Devuelve lo que retrocede la cabeza. */
  #gira(d) { const { libre, giro } = W.cabeza, l = libre * W.E, k = Math.min(1, d / l), e = this.cabeza; e.position.x = this.cabezaX + Math.min(d, l) / (e.parent.scale.x || 1); e.rotation.x = giro * k * k * (3 - 2 * k); return Math.max(0, d - l); }
  /** Cierre articulado: el eje de atrás no avanza, el bloque retrocede `d` y el del centro sube. */
  #dobla(d) {
    const { atras: A, medio: B, delante: C, piezas } = W.rodilla, [del, tra] = piezas.map((id) => this.app.parts.get(id)), r1 = Math.hypot(B[0] - A[0], B[1] - A[1]), r2 = Math.hypot(C[0] - B[0], C[1] - B[1]), ax = A[0] - (this.cede ?? 0), cx = C[0] - d, dx = cx - ax, dy = C[1] - A[1], L = Math.hypot(dx, dy);
    const t = Math.atan2(dy, dx) + Math.acos(Math.min(1, (r1 * r1 + L * L - r2 * r2) / (2 * r1 * L))), bx = ax + r1 * Math.cos(t), by = A[1] + r1 * Math.sin(t), pon = (p, P, x, y, a) => { const c = Math.cos(a), s = Math.sin(a), u = p.home.x - P[0], v = p.home.y - P[1]; p.root.rotation.z = a; p.root.position.set(x + u * c - v * s, y + u * s + v * c, p.home.z); };
    if (d <= 1e-3) { for (const p of [del, tra]) { p.root.rotation.z = 0; p.root.position.copy(p.home); } return; }
    pon(tra, A, ax, A[1], t - Math.atan2(B[1] - A[1], B[0] - A[0])); pon(del, C, cx, C[1], Math.atan2(C[1] - by, cx - bx) - Math.atan2(C[1] - B[1], C[0] - B[0]));
  }
  /** Al moverla a mano se oyen los carriles, según la velocidad. */
  #roza(d) { const n = performance.now(), v = Math.abs(d - this.corrida) / Math.max(4, n - (this.tRoce ?? 0)); this.tRoce = n; this.via = (this.via ?? 0) + Math.abs(d - this.corrida); if (this.via > 0.42 && n - (this.uRoce ?? 0) > 45) { this.via = 0; this.uRoce = n; sonido.riel(Math.min(1, v * 45)); } }
  /** Acción simple: la corredera echa el martillo atrás y ahí se queda hasta apretar el gatillo. */
  amartillar() { if (W.desamartilla && this.app.modo === 'seguro') return this.llevarMartillo(0); cancel('martillo'); this.armado = true; this.caido = 1; this.#martillo(this.corrida || 0); }
  /** Cae de golpe al apretar el gatillo; `caido`: lo que le queda por bajar. */
  soltarMartillo() { if (!this.martillo || !this.armado) return; this.armado = false; tween(0.03, (k) => { this.caido = 1 - k; this.#martillo(this.corrida || 0); }, { key: 'martillo', easing: (t) => t * t }); }
  /** A mano, con el seguro puesto: `k` = 1 atrás, 0 abajo. No golpea ni dispara. */
  llevarMartillo(k, suelto) { if (!suelto) cancel('martillo'); this.caido = Math.min(1, Math.max(0, k)); this.armado = this.caido > 0.98; this.#martillo(this.corrida || 0); }
  /** Lo acompaña hasta abajo o hasta que engancha atrás. */
  dejarMartillo(atras, dur = 0.32) { const a = this.caido; if (atras && a < 0.98) sonido.martillo(); tween(dur * Math.max(0.15, Math.abs(a - (atras ? 1 : 0))), (k) => this.llevarMartillo(a + ((atras ? 1 : 0) - a) * k, true), { key: 'martillo', easing: ease.inOut, onDone: () => { this.llevarMartillo(atras ? 1 : 0, true); if (!atras) sonido.traba(0.3); this.app.ui.refresh(); } }); }
  /** La corredera lo empuja un poco más allá de donde queda enganchado, y al volver se asienta. */
  #martillo(d) { this.martillo.rotation.z = Math.max(W.martillo * Math.min(1, d / 0.9), W.martillo * 0.88 * this.caido); if (this.juego) this.#dedo(); }
  /** El cierre empuja el cartucho por la base: sale del cargador, levanta la punta, se endereza y entra en la recámara. */
  #lleva(d) {
    const g = this.sube; if (!this.subiendo || d <= 1e-3) { g.visible = this.subiendo = false; return; }
    const e = W.vaina, [v, b] = g.children.map((o) => { o.geometry.boundingBox ?? o.geometry.computeBoundingBox(); return o.geometry.boundingBox; }), base = -v.min.y * e, largo = base + b.max.y * e, r = v.max.x * e;
    const fin = this.recamaraX, ini = fin - Math.min(W.recorrido * 0.97, largo * 1.12), x = Math.max(ini, fin - d), u = (x - ini) / (fin - ini), y0 = Math.max(this.labio - r, BOCA.y - r * 3.4), s = Math.min(1, u / 0.72), k = s * s * (3 - 2 * s), a = 0.3 * Math.sin(Math.PI * s) + 0.05 * (1 - s);
    g.scale.setScalar(e); g.rotation.z = a - Math.PI / 2; g.position.set(x + base * Math.cos(a), y0 + (BOCA.y - y0) * k + base * Math.sin(a) * 0.6, 0); g.visible = true;
  }
  /** Medidas en la escena de la vaina y la bala del calibre puesto. */
  #talla(g) { const e = W.vaina, [v, b] = g.children.map((o) => { o.geometry.boundingBox ?? o.geometry.computeBoundingBox(); return o.geometry.boundingBox; }); return { e, base: -v.min.y * e, r: v.max.x * e }; }
  /** Lo que hay en la recámara sale pegado al cierre por la base: la vaina vacía tras un tiro, o el cartucho entero al tirar a mano. Al final gira hacia la ventana. */
  #extrae(d, mano) {
    const T = this.app.manos?.tiron, tiro = this.t >= 0 && !this.expulsada && !this.falla, entera = !tiro && !!mano && !!T && !T.abierta && !T.expulso && !T.vacio && !this.fallo && !!this.app.recamara, g = this.saca;
    if (d <= 1e-3 || (!tiro && !entera)) { g.visible = false; return; } this.#ponSaca(d, entera);
  }
  /** Retroceso en el que el eyector lanza la vaina: con `eyector`, al quedar centrada en la ventana fija del cajón; si no, al final. */
  get eyecta() { if (!W.eyector) return W.recorrido; const { largo } = CARTUCHOS[this.app.equipo.calibre ?? '9mm'] ?? { largo: 3 }; return Math.min(W.recorrido, this.recamaraX - VENTANA.x + largo * W.vaina * 0.36); }
  #ponSaca(d, entera) {
    const g = this.saca, { e, base, r } = this.#talla(g), t = Math.min(1, Math.max(0, (d / this.eyecta - 0.62) / 0.36)), k = t * t * (3 - 2 * t), a = W.arriba ? 0 : (entera ? 0.62 : 0.85) * k, b = (W.arriba ? 0.75 : 0.16) * k;
    g.scale.setScalar(e); g.children[1].visible = entera; g.quaternion.setFromEuler(EU.set(0, -a, b - Math.PI / 2, 'YXZ')); V.set(0, 1, 0).applyQuaternion(g.quaternion); g.position.set(this.recamaraX - d, BOCA.y + r * (W.arriba ? 1.1 : 0.35) * k, W.arriba ? 0 : r * 0.5 * k).addScaledVector(V, base); g.visible = true;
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
    const { app } = this, F = FALLOS[tipo], [A, B] = this.trabados, e = W.vaina, v = CERROJO; this.fallo = { tipo, d: F.d }; this.pendientes = 0; this.hecho = true; for (const g of [A, B]) { g.scale.setScalar(e); g.rotation.set(0, 0, 0); g.children[1].visible = true; }
    if (tipo === 'chimenea') { A.visible = true; A.children[1].visible = false; A.position.copy(VENTANA).add(W.arriba ? V.set(0.3, 0.5, 0) : v ? V.set(0.5, 0.1, -0.1) : V.set(-2.1, 0.45, -0.6)); A.rotation.set(W.arriba ? 0 : v ? 1.25 : 0.42, 0, 0.16); }
    if (tipo === 'alimentacion' || tipo === 'doble') { A.visible = true; A.position.copy(VENTANA).add(W.arriba ? V.set(0.1, 0.05, 0) : v ? V.set(0.3, 0.05, -0.75) : V.set(-2.75, -0.15, -0.95)); A.rotation.z = v ? -1.2 : -0.86; app.perder(); }
    if (tipo === 'doble') { B.visible = true; B.position.copy(A.position).add(W.arriba ? V.set(-0.7, -0.95, 0) : v ? V.set(-0.5, -0.62, 0.35) : V.set(-0.55, -0.75, 0.35)); B.rotation.z = -1.42; app.perder(); }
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
  cerrar(dur = 0.075) { if (!this.abierta) return; this.abierta = false; if (ABIERTO && this.app.modo === 'seguro') this.app.setModo('auto'); cancel('cierre'); this.subir(); this.app.manos?.reten(0, dur); if (!dur) return this.correr(0); const c0 = this.corrida, clic = 0.05; sonido.reten(0, 0.95); sonido.adelante(1, clic + dur); this.app.ui.refresh(); tween(dur, (k) => this.correr(c0 * (1 - k)), { key: 'cierre', delay: clic, easing: (t) => t * t, onDone: () => { this.correr(0); this.giro.v -= 0.7; this.atras.v -= 2; this.app.montaje.vivo.sacudir(4); } }); }

  #listo() { return !isActive('grupo') && !isActive('cierre') && !this.app.manos.ocupado && ![...this.app.parts.keys()].some((id) => isActive(`p:${id}`)); }
  /** Doble y simple acción: con el martillo atrás, el gatillo espera más atrás; al bajarlo, vuelve adelante. Mientras el dedo aprieta no se adelanta aunque el martillo caiga. */
  #acompana() {
    const J = this.juego, k = this.dedo, h = Math.min(1, Math.max(this.caido, (this.corrida || 0) / 0.9)); if (!k) J.j = h; else if (k >= J.antes) { J.j = Math.max(J.j, h); J.pico = k; } J.antes = k;
    const j = h + Math.max(0, J.j - h) * Math.min(1, k / J.pico), { simple, fondo } = W.juegoGatillo; J.g.rotation.z = -(simple * j + (fondo - simple * j) * k);
  }
  /** Primero se hunde la lengüeta del seguro, si la tiene; después retrocede el gatillo. */
  #dedo() { if (this.juego) return this.#acompana(); const g = this.gatillo, k = this.lengua ? Math.max(0, (this.dedo - 0.4) / 0.6) : this.dedo; if (this.lengua) this.lengua.rotation.z = -(W.giroSeguro ?? 0.13) * Math.min(1, this.dedo / 0.4); g.root.position.copy(g.home); g.root.position.x -= 0.2 * k; g.root.rotation.z = -0.1 * k; }
  /** Suma retroceso y pose de recarga, y gira el arma sobre su propio centro. */
  colocar() {
    const { app } = this, g = app.group, r = g.rotation.y, P = this.pose; if (app.mode === 'reconstruccion' || app.puzzle.estado !== 'espera') return;
    if (app.mode === 'mira') return app.mira.colocar(); g.rotation.z = this.giro.x + P.rz; g.rotation.x = this.lado.x + P.rx; const x = -this.atras.x + P.x - app.centro.x, z = P.z - app.centro.z;
    g.position.x = Math.cos(r) * x + Math.sin(r) * z; g.position.z = -Math.sin(r) * x + Math.cos(r) * z;
  }

  #tiro(retraso) {
    const falla = this.#sorteo(); if (ABIERTO) { this.app.perder(); this.t = -1; this.va = this.mitad = false; this.correr(0); } if (this.martillo) { this.armado = true; this.soltarMartillo(); } if (falla === 'percusion') return this.#atascar(falla);
    const { app } = this, k = TIRO[app.tiro], m = app.equipo.municion, g = k.golpe * m.golpe * (app.equipo.silenciado ? 0.82 : 1) * (app.accesorios?.apoyo ?? 1); this.t = Math.min(0.3, retraso / k.ciclo); this.ciclo = k.ciclo; this.expulsada = false; this.hecho = true; this.total++; this.serie++; this.pendientes--; app.gastar(); this.sigue = !falla && app.alimentar(); if (!app.balas && ABIERTO) this.pendientes = 0; else if (!app.balas) { this.pendientes = 0; this.ultima = !W.cierraVacia; /* también sin cargador: en el juego se queda atrás */ if (!app.conCargador) app.ui.aviso(W.cierraVacia ? 'Era el cartucho de la recámara. Pon un cargador (tecla V) y tira del cerrojo (tecla B).' : `Era el cartucho de la recámara: ${CERROJO ? 'el cerrojo' : 'la corredera'} queda atrás. Pon un cargador (tecla V) y ${CERROJO ? 'suéltalo' : 'suéltala'} con la tecla B.`); } if (falla) { this.falla = falla; this.pendientes = 0; this.ultima = false; this.expulsada = falla === 'chimenea'; }
    const calma = matchMedia('(prefers-reduced-motion: reduce)').matches; if (!calma) { this.giro.v += g * (0.92 + Math.random() * 0.16); this.atras.v += g * 4.5; this.lado.v += (Math.random() - 0.4) * g * 0.3; this.temblor = m.golpe > 0.5 ? 1 : 0.35; }
    this.calor = Math.min(1, this.calor + 0.12); const sil = app.equipo.silenciado, ef = app.efectos.salida(app.group.localToWorld(V.copy(this.boca)).clone(), app.equipo.calibre, m, sil), llama = ef.llama * (app.accesorios?.llama ?? 1); this.humareda = ef.humo;
    if (app.cfg.destello && !calma && !sil) { this.brillo = m.golpe > 0.5 ? 1 : 0.4; this.fuego.material.rotation = Math.random() * 6.3; this.tam = (2.6 + Math.random() ** 2 * 4) * (m.golpe > 0.5 ? 1 : 0.5) * llama * Math.min(1.5, ef.fuerza); if (!ef.lenta && ef.fuerza * llama > 0.75 && Math.random() < 0.35 + ef.fuerza * 0.3) { this.arde = 1; this.tamBola = (2.2 + Math.random() * 2.4) * ef.fuerza * llama; this.bola.material.rotation = Math.random() * 6; } /* cada fogonazo es distinto; la mayoría, pequeños */ }
    this.luz.position.copy(this.boca).x += 1.2; this.fuego.position.copy(this.boca).x += 0.9;
    this.#gases(m, sil, this.brillo > 0.3 && Math.random() < llama + 0.2, llama); if (W.frenoLados && !sil) for (const s of [-1, 1]) for (const v of [15, 26]) this.#bocanada(V.copy(this.boca).setX(this.boca.x - 1.4).clone(), [-v * 0.35, 0.8, s * v], 0.24, 1.3, 0.9);
    sonido.disparo({ tono: m.tono, vol: m.vol, silenciado: sil, t: Math.max(0, 0.016 - retraso), cal: app.equipo.calibre, auto: k.tiros === Infinity }); app.mira?.impacto();
    if (this.serie === 1) this.t1 = this.ahora - retraso; else this.rpm = Math.round((60 * (this.serie - 1)) / (this.ahora - retraso - this.t1)); if (!this.pendientes && this.serie > 1) app.ui.ritmo(this.serie, this.rpm);
  }
  /** Gases del tiro: chorro que se abre y se enfría, anillo que se expande en la boca, soplos por las rendijas y la ventana, y granos encendidos. */
  soplo(origen, ...o) { this.#bocanada(origen.isVector3 ? origen : new THREE.Vector3(...origen), ...o); }
  #gases(m, sil, fuego, llama = 1) {
    const r = Math.random, B = this.boca, f = Math.min(1.5, Math.max(0.55, m.golpe)) * (sil ? 0.4 : 1), sigue = this.serie > 2, n = sigue ? 3 : 7, op = (sil ? 0.5 : 1) * Math.min(1.8, this.humareda ?? 1);
    for (let i = 0; i < n; i++) { const q = (i + 0.5) / n; this.#bocanada(B, [(46 - 36 * q) * f, (r() - 0.35) * 3, (r() - 0.5) * 4], 0.3 * (1 - q * 0.35) * op, 0.3 + 0.42 * q, 0.38 + 0.55 * q, sil ? 0 : 1 - q * 0.8, 2.6 * (1 - q)); }
    if (!sigue && !sil) for (let i = 0; i < 9; i++) { const a = (i / 9) * 6.283 + r() * 0.4, v = 15 * f; this.#bocanada(B, [5 + r() * 3, Math.cos(a) * v, Math.sin(a) * v], 0.13, 0.32, 0.42, 0.35, 0.9); }
    for (const [x, y] of RENDIJAS) for (let i = 0; i < (sigue ? 1 : 3); i++) this.#bocanada(V.set(x, y, (r() - 0.5) * 0.5).clone(), [2 + r() * 4, (27 - i * 7) * f, (r() - 0.5) * 7], 0.24, 0.2 + i * 0.1, 0.34 + i * 0.14, 0.9 - i * 0.3, 2.2 - i * 0.6);
    for (let i = 0; i < (sigue ? 1 : 3); i++) this.#bocanada(VENTANA, [-2 - i * 2, 5 + r() * 4, W.arriba ? (r() - 0.5) * 4 : 6 + r() * 4], sil ? 0.26 : 0.17, 0.28 + i * 0.12, 0.5 + i * 0.16, 0, 0.8);
    if (!fuego) return; const { group } = this.app; group.updateMatrixWorld();
    for (let i = 0; i < (sigue ? 4 : 12); i++) { const c = this.granos[this.iGrano++ % CHISPAS], a = r() * 6.283, k = r() * 13; group.localToWorld(c.p.copy(B)); c.v.set(50 + r() * 60, Math.cos(a) * k + 2, Math.sin(a) * k).multiplyScalar(f).applyAxisAngle(Y, group.rotation.y); c.vida = c.dura = 0.05 + r() * 0.13; }
    this.largo = (4.2 + r() * 3.4) * f * Math.min(1.3, llama); this.alto = 1.5 + r() * 0.7;
  }
  /** Orienta y estira una lengua según se ve `v` (dirección en el mundo) desde la cámara. */
  #apuntar(s, v, largo, ancho) { CAM.copy(v).normalize().transformDirection(this.app.stage.camera.matrixWorldInverse); s.material.rotation = Math.atan2(CAM.y, CAM.x); s.scale.set(Math.max(ancho * 0.6, largo * Math.hypot(CAM.x, CAM.y)), ancho, 1); }
  /** Nube de humo: sale con fuerza y se frena enseguida en el aire. `calor` la tiñe de naranja al nacer y `estira` la alarga hacia donde va. */
  #bocanada(origen, v, opaco, tam, dura, calor = 0, estira = 0) {
    const { group } = this.app, s = this.humo[this.iHumo++ % HUMOS], u = s.userData; group.updateMatrixWorld(); group.localToWorld(s.position.copy(origen)); u.t = 0; u.opaco = opaco; u.tam = tam; u.dura = dura; u.calor = calor; u.estira = estira; u.gira = (Math.random() - 0.5) * 1.6; u.s = Math.random() * 9; u.v.set(v[0], v[1], v[2]).applyAxisAngle(Y, group.rotation.y); s.material.rotation = Math.random() * 6;
  }
  /** Sale despedida desde donde la dejó el cierre. La vaina va deprisa, girando y humeando; el cartucho entero, que pesa más, cae cerca. `suelto`: lo que estaba atascado en la ventana. */
  expulsar(entera = false, suelto = false) {
    const { group } = this.app, c = this.capsulas[this.iVaina++ % CAPSULAS], r = Math.random, k = entera ? 0.5 : 1, g = this.saca; group.updateMatrixWorld(); if (!suelto) this.#ponSaca(this.eyecta, entera); c.p.copy(suelto ? VENTANA : g.position); group.localToWorld(c.p); c.humo = entera ? 0 : 5; c.th = 0; c.entera = entera; c.tam = W.vaina;
    c.v.set((-5 - r() * 7) * k, (15 + r() * 7) * (entera ? 0.75 : 1), (W.arriba ? (r() - 0.35) * 7 : 9 + r() * 6) * k).applyAxisAngle(Y, group.rotation.y); c.q.copy(group.quaternion).multiply(suelto ? new THREE.Quaternion().setFromAxisAngle(V.set(0, 0, 1), -Math.PI / 2) : g.quaternion); g.visible = false; c.eje.set(r() * 0.7 - 0.35, -1, r() * 0.9 - 0.2).normalize(); c.w = (22 + r() * 22) * k; c.vida = 6; c.botes = 0;
  }

  update(dt) {
    if (this.lento) { if (this.app.mode === 'exhibicion' && TIRO[this.app.tiro]?.reinicia) dt *= 0.085; else this.lento = false; } const h = Math.min(dt, 0.05), { app } = this; this.ahora += dt; this.espera -= dt;
    // Los tiros caen a su hora exacta aunque el fotograma llegue tarde: así la cadencia no depende de la pantalla
    if (this.pendientes > 0 && app.tirando && this.#listo()) { let n = 0; while (this.pendientes > 0 && this.espera <= 0 && n++ < 4) { if (this.t >= 0 && !this.expulsada) { this.expulsada = true; this.expulsar(); } const late = this.serie ? Math.min(-this.espera, 0.1) : 0; this.#tiro(late); const paso = TIRO[app.tiro].cadencia * (0.985 + Math.random() * 0.03); this.espera = (this.serie > 1 || late ? this.espera : 0) + paso; } } else if (this.espera < 0) this.espera = 0;
    if (ABIERTO) { // al volver a exhibición o a primera persona aparece montada; en los demás modos, cerrada
      const v = app.tirando && !isActive('p:cerrojo'); if (v && !this.lista) { this.lista = true; if (!this.fallo) this.abierta = true; } else if (!app.tirando && this.lista) { this.lista = false; this.cerrar(0); }
      if (this.abierta && !isActive('cierre') && !app.manos.tiron && this.corrida !== FIJA) this.correr(FIJA);
    }
    if (this.t >= 0 && ABIERTO) this.#cicloAbierto(h); else if (this.t >= 0) {
      this.t += h / this.ciclo; const t = Math.min(this.t, 1), s = W.vaiven ? vaiven(t) : t < 0.35 ? ease.out(t / 0.35) : t < 0.45 ? 1 : 1 - ((t - 0.45) / 0.55) ** 2;
      if (W.vaiven && t >= 0.42 && t - h / this.ciclo < 0.42) this.atras.v += 1.6; if (W.vaiven && t >= 0.93 && t - h / this.ciclo < 0.93) this.atras.v -= 1.2; // se nota el golpe contra el fondo y el del cierre
      if ((W.vaiven ? W.recorrido * s >= this.eyecta + this.holgura || t > 0.42 : t > 0.3) && !this.expulsada) { this.expulsada = true; this.expulsar(); }
      if (this.sigue && t >= 0.4) { this.sigue = false; this.subiendo = true; }
      if (this.falla && t > 0.45 && s <= FALLOS[this.falla].d) { const f = this.falla; this.falla = null; this.t = -1; this.#atascar(f); } else if (this.ultima && t >= 0.4) { this.ultima = false; this.t = -1; this.quedar(); } else this.correr(t < 1 ? W.recorrido * s : 0); if (t >= 1) { this.t = -1; if (this.martillo && !this.armado) this.amartillar(); } // con pocos fotogramas, el vaivén puede caber entre dos imágenes
    }
    const meta = app.tirando && (this.t >= 0 || (this.pulsado && this.#listo())) ? 1 : 0;
    const F = TIRO[app.tiro]; // gatillo de reinicio: la corredera lo empuja hacia delante en cada tiro, y el dedo lo vuelve a apretar al cerrarse
    if (F?.reinicia && this.serie > 0 && (this.pendientes > 0 || this.t >= 0)) { const p = 1 - Math.max(0, Math.min(1, this.espera / F.cadencia)), k = p < 0.1 ? 1 : p < 0.42 ? 1 - 0.78 * ease.inOut((p - 0.1) / 0.32) : p < 0.74 ? 0.22 : 0.22 + 0.78 * ease.inOut((p - 0.74) / 0.26); if (this.lento && this.kr > 0.23 && k <= 0.23) sonido.rearme(); this.kr = this.dedo = k; this.#dedo(); }
    else if (this.dedo !== meta) { this.dedo += Math.sign(meta - this.dedo) * Math.min(Math.abs(meta - this.dedo), h * (meta ? 12 : 9)); this.#dedo(); }
    // Retroceso con muelle amortiguado, en pasos cortos para que no dependa de los fotogramas
    if (this.giro.x || this.giro.v) {
      for (let i = 0; i < 4; i++) for (const m of [this.giro, this.atras, this.lado]) { m.v += (-300 * m.x - 23 * m.v) * (h / 4); m.x += m.v * (h / 4); }
      if (Math.abs(this.giro.x) + Math.abs(this.giro.v) < 2e-3) this.giro.x = this.giro.v = this.atras.x = this.atras.v = this.lado.x = this.lado.v = 0;
    }
    this.brillo = this.brillo > 0.02 ? this.brillo * Math.exp(-dt * 48) : 0; this.luz.intensity = this.brillo * 34;
    this.arde = this.arde > 0.03 ? this.arde * Math.exp(-dt * 30) : 0; this.bola.visible = this.arde > 0.05; if (this.bola.visible) { this.bola.position.copy(this.boca).x += this.tamBola * (0.95 + (1 - this.arde) * 0.5); this.bola.scale.setScalar(this.tamBola * (0.7 + (1 - this.arde) * 0.8)); this.bola.material.opacity = this.arde * 0.8; }
    this.temblor = this.temblor > 0.02 ? this.temblor * Math.exp(-dt * 16) : 0; this.sacudida = [(Math.random() - 0.5) * 9 * this.temblor, (Math.random() - 0.5) * 9 * this.temblor];
    // El cañón caliente deja un hilo de humo al terminar
    if (this.calor > 0) { if (!this.activo && (this.hilo -= dt) <= 0) { this.hilo = 0.13; this.#bocanada(this.boca, [0.5, 2.4 + Math.random(), (Math.random() - 0.5) * 0.6], 0.2 * this.calor, 0.22, 1.5); } this.calor = Math.max(0, this.calor - dt * 0.55); }
    this.fuego.visible = this.brillo > 0.05;
    if (this.fuego.visible) { this.fuego.scale.setScalar(this.tam * (0.65 + 0.35 * this.brillo)); this.fuego.material.opacity = Math.min(1, this.brillo * 1.4); }
    this.lenguas.forEach((s, i) => { s.visible = this.fuego.visible && !!this.largo; if (!s.visible) return; const k = 0.55 + 0.45 * this.brillo; s.material.opacity = Math.min(1, this.brillo * 1.5); if (i) { const [x, y] = RENDIJAS[i - 1]; s.position.set(x, y, 0); this.#apuntar(s, V.set(0.18, 1, 0).applyQuaternion(app.group.quaternion), this.largo * 0.5 * k, 0.75); } else { s.position.copy(this.boca).x -= 0.15; this.#apuntar(s, V.set(1, 0, 0).applyQuaternion(app.group.quaternion), this.largo * k, this.alto); } });
    this.#volar(h);
    for (const s of this.humo) { const u = s.userData; if (u.t >= 1) { s.visible = false; continue; } u.t += dt / u.dura; s.visible = true; s.position.addScaledVector(u.v, dt); u.v.multiplyScalar(Math.exp(-dt * 6)); u.v.y += dt * 8; u.v.x += Math.sin(u.s + u.t * 7) * dt * 5; u.v.z += Math.cos(u.s * 1.7 + u.t * 6) * dt * 5;
      const z = u.tam * (1.1 + Math.sqrt(u.t) * 5.5), e = u.estira * (1 - u.t) ** 3; if (e > 0.12) this.#apuntar(s, u.v, z * (1 + e), z * (1 - e * 0.12)); else { s.scale.setScalar(z); s.material.rotation += u.gira * dt; } s.material.color.lerpColors(FRIO, TIBIO, u.calor * Math.max(0, 1 - u.t * 3.2)); s.material.opacity = u.opaco * Math.min(1, u.t * 14) * Math.max(0, 1 - u.t) ** 1.6; }
    this.#caida(h); this.#asoma();
  }
  #volar(dt) {
    const P = this.chispas.geometry.attributes.position, C = this.chispas.geometry.attributes.color; let hay = false;
    this.granos.forEach((c, i) => { if (c.vida > 0) { hay = true; c.vida -= dt; c.p.addScaledVector(c.v, dt); c.v.multiplyScalar(Math.exp(-dt * 7)); c.v.y -= 30 * dt; } const k = Math.max(0, c.vida / (c.dura || 1)), l = c.vida > 0 ? 0.013 : 0; P.setXYZ(i * 2, c.p.x, c.p.y, c.p.z); P.setXYZ(i * 2 + 1, c.p.x - c.v.x * l, c.p.y - c.v.y * l, c.p.z - c.v.z * l); C.setXYZ(i * 2, k, k * 0.72, k * 0.34); C.setXYZ(i * 2 + 1, k * 0.35, k * 0.12, 0); });
    if (hay || this.chispas.visible) P.needsUpdate = C.needsUpdate = true; this.chispas.visible = hay;
  }
  /** Vaina pequeña, sonido más agudo. */
  get #tono() { return { '22lr': 1.35, '40sw': 0.88, '10mm': 0.86, '45acp': 0.84, '57': 1.12, '50bmg': 0.6, '416': 0.62 }[this.app.equipo.calibre] ?? 1; }
  #caida(dt) {
    let hay = false, suenan = 0; if (!this.app.tirando) for (const c of this.capsulas) c.vida = Math.min(c.vida, 0.4);
    this.capsulas.forEach((c, i) => {
      if (c.vida > 0) {
        hay = true; c.vida -= dt; c.v.y -= 58 * dt; c.p.addScaledVector(c.v, dt); if (c.w) c.q.premultiply(new THREE.Quaternion().setFromAxisAngle(c.eje, c.w * dt)); const f = this.app.mode === 'mira' ? this.app.mira.suelo + 0.4 : suelo(c.p) + (this.alza ?? 0);
        if (c.humo && (c.th -= dt) <= 0) { c.humo--; c.th = 0.03; const s = this.humo[this.iHumo++ % HUMOS], u = s.userData; s.position.copy(c.p).addScaledVector(V.set(0, 1, 0).applyQuaternion(c.q), c.tam * 0.9); u.t = 0; u.calor = u.estira = 0; u.gira = 0.5; u.s = i; u.opaco = 0.13; u.tam = 0.13; u.dura = 0.55; u.v.copy(c.v).multiplyScalar(0.12); } // hilo de humo de la vaina caliente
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
