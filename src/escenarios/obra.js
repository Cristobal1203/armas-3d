// Constructor de escenarios. Lo usa `tools/escenarios/hornear.mjs`, no la página: cada módulo levanta su decorado con estas piezas, se calcula su luz y el resultado se guarda en `<id>/recursos/escenario.glb`.
// Unidades: centímetros. El arma está en el centro, sobre una mesa a la altura 0, y el suelo en SUELO.
import * as THREE from 'three';
export const SUELO = -100;
const V = (x, y, z) => new THREE.Vector3(x, y, z), EU = new THREE.Euler(), Q = new THREE.Quaternion(), UNO = V(1, 1, 1), lineal = (h) => new THREE.Color(h), matriz = (p = [0, 0, 0], r = [0, 0, 0], e = UNO) => new THREE.Matrix4().compose(V(...p), new THREE.Quaternion().setFromEuler(EU.set(...r)), e);
export class Obra {
  V = THREE.Vector3; Cono = THREE.ConeGeometry; Bola = THREE.SphereGeometry;
  /** `lib`: recursos (fichas y lectores de objetos, logotipos y letras) que pone la herramienta. */
  constructor(lib) { this.lib = lib; this.mats = new Map(); this.laminas = []; this.mallas = []; this.luces = []; this.M = new THREE.Matrix4(); this.esBajo = false; this.ambiente = 0x000000; this.fantasmas = []; this.caja('fantasma', [0, -1.6, 0], [80, 3, 52]); }
  /** Material PBR. `tex`: ficha de recursos.json; `escala`: centímetros que ocupa la textura; `luz`: brilla con esa fuerza; `gira`: textura a 90°; `funde`: [r0, r1] se disuelve en el paisaje; `alumbra`: su brillo ilumina el decorado. */
  mat(nombre, { color = 0xffffff, tono, tex, escala, rough, metal, relieve = 1, env = 1, luz = 0, alumbra = false, opaco = 1, gira = false, macro = 0.5, funde, doble = false, alfa, objeto, sinSombra } = {}) {
    const f = tex && this.lib.fichas.materiales[tex]; if (tex && !f) throw new Error(`No existe el material ${tex}`); const c = tono !== undefined && f ? (([r, g, b], [x, y, z]) => new THREE.Color().setRGB(Math.min(5, r / Math.max(0.02, x)), Math.min(5, g / Math.max(0.02, y)), Math.min(5, b / Math.max(0.02, z))))(lineal(tono).toArray(), f.media) : lineal(tono ?? color), media = f ? f.media.map((v, i) => v * c.toArray()[i]) : c.toArray();
    this.mats.set(nombre, { nombre, tex, color: c.toArray().map((v) => +v.toFixed(4)), escala: escala ?? f?.cm ?? 200, rough: rough ?? (f ? 1 : 0.7), metal: metal ?? (f?.arm ? 1 : 0), relieve, env, luz, alumbra, opaco, gira, macro, funde, doble, alfa, objeto, sinSombra, media: luz ? c.toArray().map((v) => v * luz) : media.map((v) => Math.min(0.85, v)) }); return nombre;
  }
  /** Monta un grupo de piezas en otro sitio: `f` trabaja como si estuviera en el origen. */
  en(p, giro, f) { const a = this.M; this.M = a.clone().multiply(matriz(p, Array.isArray(giro) ? giro : [0, giro, 0])); f(this); this.M = a; return this; }
  /** Lo que hay debajo de la mesa se oculta con ella. */
  bajo(f) { this.esBajo = true; f(this); this.esBajo = false; return this; }
  repite(n, f) { for (let i = 0; i < n; i++) f(i, i - (n - 1) / 2); return this; }
  /** Superficie con mapa de luz: `P(u, v)` da el punto; su cara es dP/du × dP/dv. `w` y `h`: tamaño aproximado; `nu`, `nv`: tramos. */
  lamina(nombre, P, w, h, nu = 1, nv = 1, { fino = 1 } = {}) { if (nombre !== 'fantasma' && !this.mats.has(nombre)) throw new Error(`Falta el material ${nombre}`); const M = this.M.clone(); this.laminas.push({ m: nombre, P: (u, v) => P(u, v).applyMatrix4(M), w, h, nu, nv, fino, bajo: this.esBajo }); return this; }
  plano(nombre, o, a, b, k) { const O = V(...o), A = V(...a), B = V(...b); return this.lamina(nombre, (u, v) => O.clone().addScaledVector(A, u).addScaledVector(B, v), A.length(), B.length(), 1, 1, k); }
  /** Caja. `sin`: caras que no se ven ('x-', 'x+', 'y-', 'y+', 'z-', 'z+'). */
  caja(nombre, [x, y, z], [w, h, d], { r, sin = '', fino } = {}) {
    const a = this.M; if (r) this.M = a.clone().multiply(matriz([x, y, z], r)); else this.M = a.clone().multiply(matriz([x, y, z])); const X = w / 2, Y = h / 2, Z = d / 2, k = { fino };
    if (!sin.includes('y+')) this.plano(nombre, [-X, Y, Z], [w, 0, 0], [0, 0, -d], k); if (!sin.includes('y-')) this.plano(nombre, [-X, -Y, -Z], [w, 0, 0], [0, 0, d], k); if (!sin.includes('z+')) this.plano(nombre, [-X, -Y, Z], [w, 0, 0], [0, h, 0], k); if (!sin.includes('z-')) this.plano(nombre, [X, -Y, -Z], [-w, 0, 0], [0, h, 0], k); if (!sin.includes('x+')) this.plano(nombre, [X, -Y, Z], [0, 0, -d], [0, h, 0], k); if (!sin.includes('x-')) this.plano(nombre, [-X, -Y, -Z], [0, 0, d], [0, h, 0], k); this.M = a; return this;
  }
  /** Suelo o techo: `cara` 1 mira arriba; -1, abajo. */
  suelo(nombre, x0, x1, z0, z1, y = SUELO, cara = 1, k) { return cara > 0 ? this.plano(nombre, [x0, y, z1], [x1 - x0, 0, 0], [0, 0, z0 - z1], k) : this.plano(nombre, [x0, y, z0], [x1 - x0, 0, 0], [0, 0, z1 - z0], k); }
  /** Muro en el plano z = `z`, de x0 a x1, con huecos [x, y, ancho, alto] (esquina inferior izquierda). `g`: grosor hacia -z. `giro` lo coloca con `en`. */
  muro(nombre, x0, x1, y0, y1, g, huecos = [], { jamba = nombre } = {}) {
    const xs = [...new Set([x0, x1, ...huecos.flatMap((q) => [q[0], q[0] + q[2]])])].filter((x) => x >= x0 && x <= x1).sort((a, b) => a - b); for (let i = 0; i < xs.length - 1; i++) { const a = xs[i], b = xs[i + 1], c = (a + b) / 2, hs = huecos.filter((q) => q[0] < c && q[0] + q[2] > c).sort((p, q) => p[1] - q[1]); let y = y0; for (const q of [...hs, [0, y1, 0, 0]]) { if (q[1] > y) { this.plano(nombre, [a, y, 0], [b - a, 0, 0], [0, q[1] - y, 0]); this.plano(nombre, [b, y, -g], [a - b, 0, 0], [0, q[1] - y, 0]); } y = Math.max(y, q[1] + q[3]); } }
    for (const [x, y, w, h] of huecos) { this.plano(jamba, [x, y, 0], [w, 0, 0], [0, 0, -g]); this.plano(jamba, [x, y + h, -g], [w, 0, 0], [0, 0, g]); this.plano(jamba, [x, y, 0], [0, 0, -g], [0, h, 0]); this.plano(jamba, [x + w, y, -g], [0, 0, g], [0, h, 0]); }
    this.plano(nombre, [x0, y1, 0], [x1 - x0, 0, 0], [0, 0, -g]); this.plano(nombre, [x0, y0, -g], [0, 0, g], [0, y1 - y0, 0]); return this.plano(nombre, [x1, y0, 0], [0, 0, -g], [0, y1 - y0, 0]);
  }
  /** Terreno: `f(x, z)` da la altura. */
  terreno(nombre, x0, x1, z0, z1, nx, nz, f, k) { return this.lamina(nombre, (u, v) => { const x = x0 + u * (x1 - x0), z = z1 + v * (z0 - z1); return V(x, f(x, z), z); }, x1 - x0, z1 - z0, nx, nz, k); }
  /** Geometría cualquiera; su luz se calcula en los vértices. */
  pon(nombre, g, p, r, { uv } = {}) { if (!this.mats.has(nombre)) throw new Error(`Falta el material ${nombre}`); g = g.index ? g.toNonIndexed() : g; g.applyMatrix4(this.M.clone().multiply(matriz(p, r))); this.mallas.push({ m: nombre, p: g.attributes.position.array, n: g.attributes.normal.array, u: uv ? g.attributes.uv.array : null, bajo: this.esBajo }); return this; }
  tubo(nombre, p, [radio, alto, r2 = radio], { r, lados = 16, tapas = true } = {}) { return this.pon(nombre, new THREE.CylinderGeometry(r2, radio, alto, lados, Math.min(24, Math.max(1, Math.round(alto / 40))), !tapas), p, r); }
  /** Tubo entre dos puntos. */
  barra(nombre, a, b, radio, lados = 8) { const A = V(...a), B = V(...b), d = B.clone().sub(A), L = d.length(), g = new THREE.CylinderGeometry(radio, radio, L, lados, Math.min(16, Math.max(1, Math.round(L / 60)))); g.applyQuaternion(Q.setFromUnitVectors(V(0, 1, 0), d.normalize())); return this.pon(nombre, g, A.add(B).multiplyScalar(0.5).toArray()); }
  /** Viga de sección w × h entre dos puntos. */
  viga(nombre, a, b, w, h = w) { const A = V(...a), B = V(...b), d = B.clone().sub(A), L = d.length(), z = d.normalize(), x = Math.abs(z.y) > 0.98 ? V(1, 0, 0) : V(0, 1, 0).cross(z).normalize(), y = z.clone().cross(x), ant = this.M; this.M = ant.clone().multiply(new THREE.Matrix4().makeBasis(x, y, z).setPosition(A.add(B).multiplyScalar(0.5))); this.caja(nombre, [0, 0, 0], [w, h, L]); this.M = ant; return this; }
  bola(nombre, p, r, a = 16, b = 12) { return this.pon(nombre, new THREE.SphereGeometry(r, a, b), p); }
  torno(nombre, perfil, p, { r, lados = 28 } = {}) { return this.pon(nombre, new THREE.LatheGeometry(perfil.map((q) => new THREE.Vector2(...q)), lados), p, r); }
  /** Perfil 2D (x, y) estirado a lo largo de z, centrado. */
  perfil(nombre, puntos, largo, p, { r, huecos = [], bisel = 0 } = {}) { const s = new THREE.Shape(puntos.map((q) => new THREE.Vector2(...q))); for (const h of huecos) s.holes.push(new THREE.Path(h.map((q) => new THREE.Vector2(...q)))); const g = new THREE.ExtrudeGeometry(s, { depth: largo, bevelEnabled: bisel > 0, bevelSize: bisel, bevelThickness: bisel, bevelSegments: 2, steps: 1 }); g.translate(0, 0, -largo / 2); return this.pon(nombre, g, p, r); }
  /** Objeto de Poly Haven apoyado en `p`, girado y a escala. */
  obj(id, p, giro = 0, k = 1) { const F = this.lib.fichas.piezas[id]; if (!F) throw new Error(`No existe el objeto ${id}`); for (const t of F.partes) { if (!this.mats.has(t)) this.mat(t, { tex: t, objeto: true, macro: 0, alfa: this.lib.fichas.materiales[t].alfa, ...(/glass/.test(t) ? { opaco: 0.16, alfa: undefined, rough: 0.1 } : {}) }); const g = this.lib.pieza(t); g.translate(-(F.min[0] + F.max[0]) / 2, -F.min[1], -(F.min[2] + F.max[2]) / 2); g.scale(k, k, k); this.pon(t, g, p, Array.isArray(giro) ? giro : [0, giro, 0], { uv: true }); } return this; }
  /** Material impreso a partir de un SVG (carteles, pantallas, banderas). `ancho`: píxeles. */
  grafico(nombre, svg, { ancho = 768, ...k } = {}) { this.mat(nombre, { rough: 0.8, objeto: true, macro: 0, ...k }); const m = this.mats.get(nombre); m.propia = true; m.svg = svg; m.ancho = ancho; m.media = m.luz ? [0.4, 0.4, 0.4].map((v) => v * m.luz) : [0.4, 0.4, 0.4]; return nombre; }
  /** Lámina con un material impreso, centrada en `p`; mira hacia +z antes de girarla. `onda`: tela al viento. */
  lienzo(nombre, p, w, h, { r, onda = 0, grueso } = {}) { const g = new THREE.PlaneGeometry(w, h, onda ? 24 : 4, onda ? 8 : 4), a = g.attributes.position; if (onda) { for (let i = 0; i < a.count; i++) { const t = a.getX(i) / w + 0.5; a.setZ(i, Math.sin(t * 9 + a.getY(i) / h) * onda * t); a.setY(i, a.getY(i) - t * t * h * 0.16); } g.computeVertexNormals(); } return this.pon(nombre, g, p, r, { uv: true }); }
  /** Bandera (ver src/data/banderas.js): tensada en un muro o, con `mastil`, ondeando en un asta plantada en `p`. */
  bandera(c, p, w, { r = 0, mastil, m = 'asta', viento = 0.3 } = {}) { const svg = this.lib.banderas[c], [, , W, H] = svg.match(/viewBox="([^"]+)/)[1].split(' ').map(Number), n = `bandera_${c}`, h = (w * H) / W; if (!this.mats.has(n)) this.grafico(n, svg, { ancho: 600, doble: true }); if (!mastil) return this.lienzo(n, p, w, h, { r: [0, r, 0] }); if (!this.mats.has(m)) this.mat(m, { color: 0xb9bcc0, rough: 0.35, metal: 0.9 }); this.tubo(m, [p[0], p[1] + mastil / 2, p[2]], [4, mastil, 2.6], { lados: 12 }); this.bola(m, [p[0], p[1] + mastil + 4, p[2]], 6); return this.en([p[0], p[1] + mastil - h / 2 - 8, p[2]], p[2] > 0 ? Math.PI - viento : viento, () => this.lienzo(n, [w / 2 + 3, 0, 0], w, h, { onda: w * 0.07 })); }
  /** Aro plano de radio interior y exterior dados, tumbado. */
  aro(nombre, p, r1, r2, g = 0.4, r, lados = 44) { return this.torno(nombre, [[r2, 0], [r2, g], [r1, g], [r1, 0]], p, { r, lados }); }
  /** Logotipo en relieve, centrado y de `ancho` cm; mira hacia +z antes de girarlo. Devuelve su alto. */
  logo(nombre, svg, p, ancho, { r, grueso = 2.2 } = {}) { const { g, alto } = this.lib.logo(svg, ancho, grueso); this.pon(nombre, g, p, r); return alto; }
  /** Texto en relieve, centrado; `alto` de las mayúsculas en cm. */
  texto(nombre, t, p, alto, { r, grueso = 1.2 } = {}) { return this.pon(nombre, this.lib.texto(t, alto, grueso), p, r); }
  // Luces. No son luces de la escena: solo iluminan el decorado, y el arma conserva su aspecto.
  #pt(p) { return V(...p).applyMatrix4(this.M).toArray(); } #dir(d) { return V(...d).transformDirection(this.M).toArray(); }
  /** Rectángulo que alumbra hacia u × v, centrado en `p`. */
  area(p, u, v, { color = 0xffffff, i = 5 } = {}) { const c = lineal(color).multiplyScalar(i).toArray(), n = V(...this.#dir(V(...u).cross(V(...v)).normalize().toArray())); this.luces.push({ t: 0, p: this.#pt(p), u: V(...this.#dir(u)).multiplyScalar(V(...u).length() / 2).toArray(), v: V(...this.#dir(v)).multiplyScalar(V(...v).length() / 2).toArray(), n: n.toArray(), c, A: V(...u).length() * V(...v).length() }); return this; }
  /** Panel o tubo de techo encendido, que alumbra hacia abajo. `mat`: material con `luz`. */
  tira(mat, [x, y, z], [w, h, d], { i, color } = {}) { const m = this.mats.get(mat); this.caja(mat, [x, y, z], [w, h, d]); const k = Math.max(...m.media); return this.area([x, y - h / 2 - 0.6, z], [w, 0, 0], [0, 0, d], { color: color ?? new THREE.Color(...m.media.map((v) => v / k)).getHex(), i: i ?? k }); }
  punto(p, { color = 0xffffff, i = 1, radio = 5 } = {}) { this.luces.push({ t: 1, p: this.#pt(p), c: lineal(color).multiplyScalar(i * 1e4).toArray(), radio }); return this; }
  foco(p, hacia, { color = 0xffffff, i = 1, radio = 4, cono = 0.5 } = {}) { this.luces.push({ t: 2, p: this.#pt(p), n: V(...this.#pt(hacia)).sub(V(...this.#pt(p))).normalize().toArray(), c: lineal(color).multiplyScalar(i * 1e4).toArray(), radio, cos: Math.cos(cono) }); return this; }
  /** Panorámica real de fondo: alumbra con su cielo y su sol. `giro`: radianes; `ojo`: altura de la cámara con que se tomó; `radio`: hasta dónde llega su suelo. */
  cielo(id, { giro = 0, k = 1, sol = 1, ojo = 165, radio = 6000 } = {}) { const F = this.lib.fichas.cielos[id]; if (!F) throw new Error(`No existe el cielo ${id}`); this.panorama = { id, giro, k, ojo, radio }; if (F.sol && sol) { const c = Math.cos(giro), s = Math.sin(giro), [x, y, z] = F.dir; this.dirSol = [x * c + z * s, y, -x * s + z * c]; this.luces.push({ t: 3, n: this.dirSol, c: F.sol.map((v) => v * k * sol) }); } return this; }
}
/** Ruido suave 2D entre 0 y 1, para terrenos y para repartir cosas. */
export const azar = (i, j = 0) => { const h = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return h - Math.floor(h); };
const su = (t) => t * t * (3 - 2 * t);
export function relieve(x, y, octavas = 5) { let r = 0, p = 0.5, t = 0; for (let k = 0; k < octavas; k++) { const i = Math.floor(x), j = Math.floor(y), u = su(x - i), v = su(y - j); r += p * ((azar(i, j) * (1 - u) + azar(i + 1, j) * u) * (1 - v) + (azar(i, j + 1) * (1 - u) + azar(i + 1, j + 1) * u) * v); t += p; p *= 0.5; x = x * 2.03 + 17.3; y = y * 2.03 + 9.1; } return r / t; }
/** Contorno de un arco de medio punto entre dos radios, para `perfil`. */
export const arco = (r1, r2, y0 = 0, n = 20, pata = 0) => { const q = (r, i) => [Math.cos((Math.PI * i) / n) * r, y0 + Math.sin((Math.PI * i) / n) * r], a = Array.from({ length: n + 1 }, (_, i) => q(r2, i)), b = Array.from({ length: n + 1 }, (_, i) => q(r1, n - i)); return pata ? [[r2, y0 - pata], ...a, [-r2, y0 - pata], [-r1, y0 - pata], ...b, [r1, y0 - pata]] : [...a, ...b]; };
