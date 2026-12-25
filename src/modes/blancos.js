// Blancos de las misiones: qué forma tienen, cómo se mueven y cómo responden al acertar. Dónde está cada uno lo dice la misión del arma.
// Coordenadas de la misión: [distancia, altura sobre el suelo, lado], en centímetros. Todos miran al tirador.
import * as THREE from 'three';
import { dibujar, dibujarPlato, enHoja, puntos } from '../data/objetivos.js';
const lado = (n, g = 0) => (a) => { const p = (2 * Math.PI) / n, x = (((a - g) % p) + p) % p; return Math.cos(p / 2) / Math.cos(x - p / 2); };
/** Radio del contorno según el ángulo, con 0 hacia un lado y π/2 hacia arriba. */
const FORMAS = { lata: (a) => Math.min(0.68 / Math.max(1e-3, Math.abs(Math.cos(a))), 1 / Math.max(1e-3, Math.abs(Math.sin(a)))), disco: () => 1, cuadro: lado(4, Math.PI / 4), rombo: lado(4, 0), hexagono: lado(6, 0), octogono: lado(8, Math.PI / 8), triangulo: lado(3, Math.PI / 2), escudo: (a) => (Math.sin(a) > 0 ? lado(4, Math.PI / 4)(a) * 0.86 : 0.86 / Math.max(0.72, Math.abs(Math.cos(a)))), estrella: (a) => { const p = (2 * Math.PI) / 5, x = Math.abs(((((a - Math.PI / 2) % p) + p) % p) - p / 2) / (p / 2); return 0.42 + 0.58 * x ** 1.5; } };
export const HECHO = 0x8fdcae, OSCURO = 0x17181a;
const lienzo = (n, f) => { const c = document.createElement('canvas'); c.width = c.height = n; f(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const mat = (o) => new THREE.MeshBasicMaterial({ fog: false, ...o }), CARA = new THREE.PlaneGeometry(2, 2).rotateY(-Math.PI / 2), CAJA = new THREE.BoxGeometry(1, 1, 1);
/** Dibujo de un blanco geométrico, con los colores del arma. */
/** Lata de refresco: chapa curva con franja de color, tapa y brillo. */
function lata(c, tono) { c.clearRect(0, 0, 512, 512); const g = c.createLinearGradient(86, 0, 426, 0); for (const [k, q] of [[0, '#5c6066'], [0.18, '#d8dce0'], [0.34, '#ffffff'], [0.6, '#b8bcc2'], [1, '#54585e']]) g.addColorStop(k, q); c.fillStyle = g; c.beginPath(); c.roundRect(92, 8, 328, 496, 34); c.fill(); c.globalAlpha = 0.9; c.fillStyle = tono; c.fillRect(92, 74, 328, 366); c.globalAlpha = 1; c.fillStyle = 'rgba(255,255,255,.92)'; c.beginPath(); c.ellipse(256, 257, 104, 74, -0.35, 0, 7); c.fill(); c.fillStyle = tono; c.font = '800 96px Archivo Variable, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('22', 256, 262); const s = c.createLinearGradient(92, 0, 420, 0); s.addColorStop(0, 'rgba(0,0,0,.5)'); s.addColorStop(0.3, 'rgba(255,255,255,.28)'); s.addColorStop(0.45, 'rgba(255,255,255,0)'); s.addColorStop(1, 'rgba(0,0,0,.5)'); c.fillStyle = s; c.fillRect(92, 74, 328, 366); }
function geometrico(c, o, f, tono) { const P = o.plato, traza = (k) => { c.beginPath(); for (let i = 0; i <= 120; i++) { const a = (i / 120) * 2 * Math.PI, r = 250 * k * f(a); c.lineTo(256 + Math.cos(a) * r, 256 - Math.sin(a) * r); } c.closePath(); }; c.clearRect(0, 0, 512, 512); for (const [k, q] of [[1, P.borde], [0.9, tono ?? P.color], [0.52, P.borde], [0.44, tono ?? P.color], [0.14, P.borde]]) { traza(k); c.fillStyle = q; c.fill(); } }
/** Imágenes compartidas por todos los blancos de un arma; el logotipo llega después. */
export class Arte {
  constructor(o) { this.o = o; this.mapas = new Map(); this.k = null; }
  pide(d) { const n = d.forma === 'hoja' ? 'hoja' : d.forma === 'placa' ? `placa${d.arte ?? 0}` : `${d.forma}|${d.tono ?? ''}`; if (!this.mapas.has(n)) { const f = (c) => (d.forma === 'hoja' ? dibujar(c, this.o, this.k ?? undefined) : d.forma === 'placa' ? dibujarPlato(c, this.o, d.arte ?? 0, this.k ?? undefined) : d.forma === 'lata' ? lata(c, d.tono) : geometrico(c, this.o, FORMAS[d.forma], d.tono)), t = lienzo(d.forma === 'hoja' ? 1024 : 512, f); t.userData = { f }; this.mapas.set(n, t); } return this.mapas.get(n); }
  marca(k) { this.k = k; for (const t of this.mapas.values()) { t.userData.f(t.image.getContext('2d')); t.needsUpdate = true; } }
}
const suave = (k) => k * k * (3 - 2 * k);
export class Blanco {
  constructor(d, m, j, arte, suelo, luz = 0xffffff) {
    Object.assign(this, { d, m, j, arte, suelo }); this.r = d.r; this.t = this.golpe = 0; this.dado = false; this.fuera = 0; this.base = new THREE.Color(luz); this.raiz = new THREE.Group(); this.eje = new THREE.Group(); this.raiz.add(this.eje);
    this.cara = new THREE.Mesh(CARA, mat({ map: arte.pide(d), alphaTest: 0.5, side: THREE.DoubleSide, color: this.base })); this.cara.scale.setScalar(d.r); this.eje.add(this.cara); const al = (this.al = d.al ?? (d.forma === 'hoja' ? 'queda' : 'cae')); if (al === 'cae') { this.eje.position.y = -d.r; this.cara.position.y = d.r; } if (al === 'oscila') { this.eje.position.y = d.r * 1.5; this.cara.position.y = -d.r * 1.5; }
    // Canto de acero: da grueso a lo que no es papel
    if (d.forma !== 'hoja') { const c = this.cara.clone(); c.material = mat({ map: this.cara.material.map, alphaTest: 0.5, side: THREE.DoubleSide, color: 0x3a3c40 }); c.position.x += Math.max(0.6, d.r * 0.07, (d.p[0] / 1000) ** 2 * 0.4); /* más separado cuanto más lejos, o las dos caras parpadean */ c.scale.multiplyScalar(1.01); this.eje.add(c); }
    const pon = (x, y, z, w, h, l) => { const q = new THREE.Mesh(CAJA, mat({ color: d.hierro ?? 0x2a2c30 })); q.position.set(x, y, z); q.scale.set(w, h, l); this.raiz.add(q); return q; }, g = Math.max(1.2, d.r * 0.09); if (d.pie === 'poste') pon(g, (-d.p[1] - d.r * 0.6) / 2, 0, g, Math.max(1, d.p[1] - d.r * 0.6), g * 1.6); if (d.pie === 'cadena') for (const s of [-1, 1]) pon(0.5, d.r * 1.5 + (d.largo ?? 60) / 2 - d.r * 0.9, s * d.r * 0.62, g * 0.35, d.largo ?? 60, g * 0.35); if (d.pie === 'marco') for (const s of [-1, 1]) pon(1.5, (-d.p[1] + d.r) / 2, s * d.r * 1.12, g, d.p[1] + d.r, g);
    this.update(0, 0, false);
  }
  get vivo() { return !this.dado && this.fuera < 0.35 && this.raiz.visible; }
  /** Sitio en el mundo del centro de la cara. */
  get centro() { return this.raiz.position; }
  /** Punto (z, y) del plano del blanco en radios, y si toca. */
  toca(p) { const x = (p.z - this.centro.z) / this.r, y = (p.y - this.centro.y) / this.r; if (this.d.forma === 'hoja') return enHoja(this.arte.o, x, y); const f = this.d.forma === 'placa' ? this.arte.o.plato.forma : FORMAS[this.d.forma]; return Math.hypot(x, y) < f(Math.atan2(y, x)); }
  vale(p) { return this.d.forma === 'hoja' ? puntos(this.arte.o, (p.z - this.centro.z) / this.r, (p.y - this.centro.y) / this.r) : this.d.vale ?? (this.m.tipo === 'principal' ? 5 : 10); }
  acertado() { this.golpe = 1; if (this.al !== 'queda' && !this.m.d.repite) this.dado = true; this.tg = 0; }
  levanta() { this.dado = false; this.golpe = 0; this.cierra = false; }
  /** `reloj`: segundos desde que se entró; mueve lo que se mueve. */
  update(dt, reloj, calma) {
    const { d, raiz, eje, cara } = this, [x, h, z] = d.p; let y = this.suelo + h, l = z, X = x; this.golpe = Math.max(0, this.golpe - dt * 2.6); this.tg = (this.tg ?? 9) + dt; const u = calma ? 0 : reloj;
    if (d.mueve) { const { s = 6, fase = 0, z: zz, y: yy, x: xx } = d.mueve, k = this.dado ? (this.kq ??= suave(1 - Math.abs(((((u + fase) / s) % 1) + 1) % 1 * 2 - 1))) : suave(1 - Math.abs(((((u + fase) / s) % 1) + 1) % 1 * 2 - 1)); if (!this.dado) this.kq = undefined; if (zz) l = zz[0] + (zz[1] - zz[0]) * k; if (yy) y = this.suelo + yy[0] + (yy[1] - yy[0]) * k; if (xx) X = xx[0] + (xx[1] - xx[0]) * k; }
    if (d.rueda) { const { R, s = 8, fase = 0 } = d.rueda, a = fase + (u / s) * 2 * Math.PI; l = z + Math.cos(a) * R; y = this.suelo + h + Math.sin(a) * R; }
    raiz.position.set(X, y, l); let f = 0; if (d.asoma) { const { on = 3, off = 2, fase = 0 } = d.asoma, c = (((reloj + fase) % (on + off)) + on + off) % (on + off); f = this.dado ? 0 : c < 0.25 ? 1 - c / 0.25 : c < on ? 0 : c < on + 0.25 ? (c - on) / 0.25 : 1; } this.fuera = f;
    const q = this.dado ? Math.min(1, this.tg / 0.28) : 0; this.caida = this.dado ? q * q : Math.max(0, (this.caida ?? 0) - dt * 2.4); let rz = 0, ry = 0;
    if (this.al === 'cae') rz = -1.45 * Math.max(this.caida, f); else if (f) ry = (f * Math.PI) / 2; if (this.al === 'gira') ry += this.dado ? Math.PI * 6 * (1 - (1 - Math.min(1, this.tg / 1.2)) ** 3) : 0; if (this.al === 'oscila') rz = Math.sin(this.tg * 7) * 0.5 * Math.exp(-this.tg * 1.5) * -1; if (this.al === 'queda' && d.forma !== 'hoja') rz = -this.golpe * 0.12;
    eje.rotation.set(0, ry, rz, 'YZX'); const v = this.al === 'rompe' && this.dado; eje.visible = !v; const c = cara.material.color.copy(this.base); if (d.luce && !this.dado) c.multiplyScalar(1.25 + 0.2 * Math.sin(reloj * 4 + this.j)); if (this.dado || (this.m.hecha && d.forma !== 'hoja')) c.lerp(COLOR.set(HECHO), 0.55); if (this.golpe) c.lerp(COLOR.set(0xffffff), this.golpe * 0.6).multiplyScalar(1 + this.golpe * 0.5);
  }
  soltar() { this.raiz.traverse((o) => o.material?.dispose()); }
}
const COLOR = new THREE.Color();
