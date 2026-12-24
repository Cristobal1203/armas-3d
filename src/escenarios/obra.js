// Constructor de escenarios: junta las piezas por material (una llamada de dibujo cada uno) y calcula su luz una sola vez, con sombras.
// Sus lámparas no son luces de la escena: iluminan solo el escenario, así que el arma conserva exactamente su aspecto.
import * as THREE from 'three';
import { MeshBVH } from 'three-mesh-bvh';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import { textura, soltarTexturas } from './texturas.js';
export const SUELO = -100;                                                                            // la mesa queda a un metro del suelo; 1 unidad = 1 cm
const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), EU = new THREE.Euler(), V = new THREE.Vector3(), UNO = new THREE.Vector3(1, 1, 1);
const lineal = (h) => new THREE.Color(h);
/** Reparte el trabajo largo entre fotogramas para que la imagen no se congele. */
export const turno = (ms = 9) => { let t = performance.now(); return async () => { if (performance.now() - t > ms) { await new Promise((r) => setTimeout(r)); t = performance.now(); } }; };

export class Obra {
  constructor({ aniso = 4 } = {}) {
    this.aniso = aniso; this.partes = new Map(); this.lamparas = []; this.grupo = new THREE.Group(); this.grupo.name = 'escenario'; this.bajo = new THREE.Group(); this.grupo.add(this.bajo); this.mueven = [];
    this.u = { uK: { value: 0 }, uFondo: { value: lineal(0x242527) }, uT: { value: 0 } }; this.ambiente = [0x2b2f36, 0x15130f, 1];
  }
  /** Material PBR. `tex`: textura; `escala`: centímetros que ocupa; `luz`: brilla por sí mismo con esa fuerza. */
  mat(nombre, { color = 0x808080, rough = 0.8, metal = 0, tex, escala = 200, relieve = 1, luz = 0, env = 0.55, opaco = 1, doble = false } = {}) {
    let m; if (luz) { m = new THREE.MeshBasicMaterial({ color: lineal(color).multiplyScalar(luz) }); }
    else { m = new THREE.MeshStandardMaterial({ color: lineal(color), roughness: rough, metalness: metal, envMapIntensity: env }); if (tex) { const t = textura(tex, this.aniso); Object.assign(m, t); m.color.multiplyScalar(1.25); m.normalScale.set(relieve, relieve); } }
    if (opaco < 1) Object.assign(m, { transparent: true, opacity: opaco, depthWrite: false }); if (doble) m.side = THREE.DoubleSide; m.name = nombre; this.#adaptar(m, !luz); this.partes.set(nombre, { m, escala, luz, lista: [], bajos: [] }); return nombre;
  }
  /** Suma la luz calculada, quita casi toda la del estudio y funde el escenario con el fondo al entrar y salir. */
  #adaptar(m, pbr) {
    const u = this.u; m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('void main() {', 'varying float vLejos;\n' + (pbr ? 'attribute vec3 luz; varying vec3 vLuz;\n' : '') + 'void main() {').replace('#include <project_vertex>', '#include <project_vertex>\nvLejos = clamp(length(mvPosition.xyz) / 1600.0, 0.0, 1.0);' + (pbr ? ' vLuz = luz;' : ''));
      s.fragmentShader = s.fragmentShader.replace('void main() {', 'uniform float uK; uniform vec3 uFondo; varying float vLejos;\n' + (pbr ? 'varying vec3 vLuz;\n' : '') + 'void main() {').replace('#include <dithering_fragment>', '#include <dithering_fragment>\ngl_FragColor.rgb = mix(uFondo, gl_FragColor.rgb, smoothstep(0.0, 1.0, clamp(uK * 1.7 - vLejos * 0.7, 0.0, 1.0)));');
      if (pbr) s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\nreflectedLight.directDiffuse *= 0.12; reflectedLight.directSpecular *= 0.12; reflectedLight.indirectDiffuse *= 0.25; reflectedLight.indirectDiffuse += diffuseColor.rgb * (1.0 - 0.75 * metalnessFactor) * vLuz * clamp(0.5 + 0.5 * dot(normal, nonPerturbedNormal) , 0.0, 1.0) * (0.75 + 0.25 * normal.y / max(0.2, abs(nonPerturbedNormal.y) + 0.8));');
    }; m.customProgramCacheKey = () => `escenario${pbr}`;
  }
  /** Añade una geometría: `p` posición, `r` giro. Las de debajo de la mesa van aparte (`bajo`), porque se ocultan con ella. */
  pon(nombre, g, p = [0, 0, 0], r = [0, 0, 0], { bajo } = {}) {
    const P = this.partes.get(nombre); if (!P) throw new Error(`Falta el material ${nombre}`); M4.compose(V.set(...p), Q.setFromEuler(EU.set(...r)), UNO); g.applyMatrix4(M4); if (!g.index) { const n = g.attributes.position.count; g.setIndex(Array.from({ length: n }, (_, i) => i)); }
    const a = g.attributes.position, n = g.attributes.normal, uv = new Float32Array(a.count * 2), e = P.escala; for (let i = 0; i < a.count; i++) { const X = Math.abs(n.getX(i)), Y = Math.abs(n.getY(i)), Z = Math.abs(n.getZ(i)); uv.set(Y >= X && Y >= Z ? [a.getX(i) / e, a.getZ(i) / e] : X >= Z ? [a.getZ(i) / e, a.getY(i) / e] : [a.getX(i) / e, a.getY(i) / e], i * 2); }
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k); (bajo ? P.bajos : P.lista).push(g); return this;
  }
  /** Caja subdividida cada `paso` cm, para que la luz tenga detalle. */
  caja(nombre, p, [w, h, d], { r, paso = 45, ...o } = {}) { const s = (v) => Math.min(48, Math.max(1, Math.round(v / paso))); return this.pon(nombre, new THREE.BoxGeometry(w, h, d, s(w), s(h), s(d)), p, r, o); }
  tubo(nombre, p, [radio, alto, r2 = radio], { r, lados = 20, ...o } = {}) { return this.pon(nombre, new THREE.CylinderGeometry(r2, radio, alto, lados, Math.max(1, Math.round(alto / 60))), p, r, o); }
  /** Perfil 2D (x, y) estirado a lo largo de z, centrado. */
  perfil(nombre, puntos, largo, p, { r, huecos = [], tramos = 1, ...o } = {}) { const s = new THREE.Shape(puntos.map((q) => new THREE.Vector2(...q))); for (const h of huecos) s.holes.push(new THREE.Path(h.map((q) => new THREE.Vector2(...q)))); const g = new THREE.ExtrudeGeometry(s, { depth: largo, bevelEnabled: false, steps: tramos }); g.translate(0, 0, -largo / 2); return this.pon(nombre, g, p, r, o); }
  /** Terreno o lámina curva: `f(x, z)` da la altura. */
  terreno(nombre, x0, x1, z0, z1, nx, nz, f, o) {
    const g = new THREE.PlaneGeometry(1, 1, nx, nz), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const x = x0 + (a.getX(i) + 0.5) * (x1 - x0), z = z0 + (0.5 - a.getY(i)) * (z1 - z0); a.setXYZ(i, x, f(x, z), z); }
    g.computeVertexNormals(); if (g.attributes.normal.getY(0) < 0) { const k = g.index.array; for (let i = 0; i < k.length; i += 3) [k[i], k[i + 2]] = [k[i + 2], k[i]]; g.computeVertexNormals(); } return this.pon(nombre, g, undefined, undefined, o);
  }
  /** Logotipo en relieve a partir de su SVG, centrado y con `ancho` cm. Mira hacia +z antes de girarlo. */
  logo(nombre, svg, p, ancho, { r, grueso = 2.2, ...o } = {}) {
    const g = []; for (const q of new SVGLoader().parse(svg).paths) { const e = q.userData.style; if (e.fill && e.fill !== 'none') for (const s of SVGLoader.createShapes(q)) { const x = new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false, curveSegments: 8 }); g.push(x.index ? x.toNonIndexed() : x); } if (e.stroke && e.stroke !== 'none') for (const s of q.subPaths) { const x = SVGLoader.pointsToStroke(s.getPoints(10), e); if (x) { x.translate(0, 0, 1); g.push(x.index ? x.toNonIndexed() : x); } } }
    for (const x of g) for (const k of Object.keys(x.attributes)) if (!['position', 'normal'].includes(k)) x.deleteAttribute(k); const t = mergeGeometries(g); g.forEach((x) => x.dispose()); t.computeBoundingBox(); const b = t.boundingBox, k = ancho / (b.max.x - b.min.x), alto = (b.max.y - b.min.y) * k; t.translate(-(b.min.x + b.max.x) / 2, -(b.min.y + b.max.y) / 2, 0); t.scale(k, -k, grueso);
    const a = t.attributes.position, n = t.attributes.normal; for (let i = 0; i < a.count; i += 3) for (const q of [a, n]) { const x = q.getX(i + 1), y = q.getY(i + 1), z = q.getZ(i + 1); q.setXYZ(i + 1, q.getX(i + 2), q.getY(i + 2), q.getZ(i + 2)); q.setXYZ(i + 2, x, y, z); } t.computeVertexNormals(); this.altoLogo = alto; return this.pon(nombre, t, p, r, o);
  }
  /** Letrero con el logotipo: panel, marco y soporte. `cuelga`: altura del techo; `postes`: altura del suelo; `mira`: 1 hacia +z, -1 hacia -z. */
  letrero({ svg, panel, marco, logo, p: [x, y, z], ancho, mira = -1, margen = 0.16, cuelga, postes }) {
    const r = [0, mira < 0 ? Math.PI : 0, 0]; this.logo(logo, svg, [x, y, z + mira * 2.6], ancho, { r }); this.lampara([x, y + ancho * 0.25, z + mira * ancho * 0.8], { color: 0xfff4e4, i: 1.5, radio: ancho * 0.75, hacia: [x, y, z], cono: 0.95 }); const m = ancho * margen, w = ancho + m * 2, h = this.altoLogo + m * 1.5; if (panel) this.caja(panel, [x, y, z], [w, h, 5], { paso: 18 });
    if (marco) { for (const s of [-1, 1]) { this.caja(marco, [x, y + s * (h / 2 + 1.5), z], [w + 6, 3, 8]); this.caja(marco, [x + s * (w / 2 + 1.5), y, z], [3, h, 8]); if (cuelga) this.tubo(marco, [x + s * w * 0.36, (y + h / 2 + cuelga) / 2, z], [0.9, cuelga - y - h / 2]); if (postes !== undefined) this.caja(marco, [x + s * w * 0.4, (y - h / 2 + postes) / 2, z], [6, y - h / 2 - postes, 6]); } } return this;
  }
  /** Lámina de facetas planas, de w × h, que sobresalen hasta `fuerza`. Mira hacia +z antes de girarla. */
  facetas(nombre, w, h, nx, ny, fuerza, p, r, f = azar) { let g = new THREE.PlaneGeometry(w, h, nx, ny); const a = g.attributes.position; for (let i = 0; i < a.count; i++) { const ix = i % (nx + 1), iy = Math.floor(i / (nx + 1)); a.setZ(i, f(ix + 3, iy + 7) * fuerza); if (ix && ix < nx) a.setX(i, a.getX(i) + (iy % 2 ? 0.5 : 0) * (w / nx)); } g = g.toNonIndexed(); g.computeVertexNormals(); return this.pon(nombre, g, p, r); }
  /** Tubo o panel que se ve encendido y además alumbra. */
  tira(nombre, p, t, { i = 1.6, radio = 140, color = 0xffffff, baja = 12, ...o } = {}) { this.caja(nombre, p, t, { paso: 400, ...o }); return this.lampara([p[0], p[1] - baja, p[2]], { color, i, radio }); }
  /** Diana de anillos, de cara a -z. */
  diana(a, b, x, y, z, k = 1) { [[21, a], [16, b], [11, a], [6, b]].forEach(([r, m], i) => this.tubo(m, [x, y, z - 0.6 - i * 0.35], [r * k, 0.5], { r: [Math.PI / 2, 0, 0], lados: 36 })); return this; }
  /** Lámpara calculada: punto con caída, foco (`hacia`, `cono`) o sol (`sol`: dirección hacia él). */
  lampara(p, { color = 0xffffff, i = 1, radio = 60, hacia, cono = 0.7 } = {}) { this.lamparas.push({ p: new THREE.Vector3(...p), c: lineal(color).multiplyScalar(i), radio, d: hacia && new THREE.Vector3(...hacia).sub(new THREE.Vector3(...p)).normalize(), cono: Math.cos(cono) }); return this; }
  sol(dir, { color = 0xfff0d8, i = 2 } = {}) { this.lamparas.push({ s: new THREE.Vector3(...dir).normalize(), c: lineal(color).multiplyScalar(i) }); return this; }
  /** Objeto propio con animación suave: `f(t, objeto)`. */
  mueve(o, f) { this.grupo.add(o); this.mueven.push([o, f]); return o; }
  /** Material sencillo que se funde igual que el resto, para objetos sueltos. */
  suelto(m) { this.#adaptar(m, false); (this.sueltos ??= []).push(m); return m; }

  async cerrar(renderer, vivo = () => true) {
    const solidas = [], hechas = [], pausa = turno();
    for (const P of this.partes.values()) for (const [lista, padre] of [[P.lista, this.grupo], [P.bajos, this.bajo]]) { if (!lista.length) continue; const g = mergeGeometries(lista); for (const q of lista) q.dispose(); hechas.push([g, P, padre]); if (!P.luz && !P.m.transparent) solidas.push(g); await pausa(); }
    // Un solo árbol con todo lo sólido para saber qué tapa cada lámpara
    const ocl = new THREE.BufferGeometry(); { let n = 0, k = 0; for (const g of solidas) { n += g.attributes.position.count; k += g.index.count; } const p = new Float32Array(n * 3), ix = new Uint32Array(k); n = k = 0; for (const g of solidas) { p.set(g.attributes.position.array, n * 3); const a = g.index.array; for (let i = 0; i < a.length; i++) ix[k + i] = a[i] + n; n += g.attributes.position.count; k += a.length; } ocl.setAttribute('position', new THREE.BufferAttribute(p, 3)); ocl.setIndex(new THREE.BufferAttribute(ix, 1)); }
    await pausa(); const bvh = solidas.length && new MeshBVH(ocl, { maxLeafTris: 8 }), rayo = new THREE.Ray(), [arriba, abajo, fa] = this.ambiente, ca = lineal(arriba).multiplyScalar(fa), cb = lineal(abajo).multiplyScalar(fa);
    const DIRS = Array.from({ length: 7 }, (_, i) => { const a = i * 2.4, h = 0.25 + (0.72 * i) / 7; return [Math.sqrt(1 - h * h) * Math.cos(a), Math.sqrt(1 - h * h) * Math.sin(a), h]; }), T = new THREE.Vector3(), B = new THREE.Vector3(), n = new THREE.Vector3(), o = new THREE.Vector3(), L = new THREE.Vector3(), tapa = (d, lejos) => { rayo.origin.copy(o); rayo.direction.copy(d); return bvh.raycastFirst(rayo, THREE.DoubleSide, 0, lejos) !== null; };
    for (const [g, P] of hechas) {
      if (P.luz) continue; const a = g.attributes.position, N = g.attributes.normal, luz = new Float32Array(a.count * 3), vistos = new Map();
      for (let i = 0; i < a.count; i++) {
        if (!(i & 127)) { await pausa(); if (!vivo()) return null; } o.fromBufferAttribute(a, i); n.fromBufferAttribute(N, i); const clave = `${o.x.toFixed(1)},${o.y.toFixed(1)},${o.z.toFixed(1)},${n.x.toFixed(1)},${n.y.toFixed(1)}`, ya = vistos.get(clave); if (ya !== undefined) { luz.copyWithin(i * 3, ya * 3, ya * 3 + 3); continue; } vistos.set(clave, i); o.addScaledVector(n, 0.6);
        T.set(Math.abs(n.y) > 0.9 ? 1 : 0, Math.abs(n.y) > 0.9 ? 0 : 1, 0).cross(n).normalize(); B.crossVectors(n, T); let libre = 0; for (const [x, y, z] of DIRS) { L.set(0, 0, 0).addScaledVector(T, x).addScaledVector(B, y).addScaledVector(n, z); if (!tapa(L, 95)) libre += 1 / DIRS.length; }
        const k = 0.5 + 0.5 * n.y, s = 0.3 + 0.7 * libre; let r = (cb.r + (ca.r - cb.r) * k) * s, v = (cb.g + (ca.g - cb.g) * k) * s, z = (cb.b + (ca.b - cb.b) * k) * s;
        for (const l of this.lamparas) { let q, d = 1e5; if (l.s) { L.copy(l.s); q = Math.max(0, n.dot(L)); } else { L.copy(l.p).sub(o); d = L.length(); L.divideScalar(d || 1); q = Math.max(0, n.dot(L) * 0.9 + 0.1) * (l.radio * l.radio) / (d * d + l.radio * l.radio * 0.35); if (l.d) q *= THREE.MathUtils.smoothstep(-L.dot(l.d), l.cono, l.cono + (1 - l.cono) * 0.7); } if (q < 0.002 || (bvh && tapa(L, d - 3))) continue; q *= l.s ? 1 : 0.55 + 0.45 * libre; r += l.c.r * q; v += l.c.g * q; z += l.c.b * q; }
        luz.set([r, v, z], i * 3);
      }
      g.setAttribute('luz', new THREE.BufferAttribute(luz, 3));
    }
    ocl.dispose(); for (const [g, P, padre] of hechas) { const m = new THREE.Mesh(g, P.m); m.name = P.m.name; m.matrixAutoUpdate = false; m.receiveShadow = false; if (P.m.transparent) m.renderOrder = 1; padre.add(m); }
    // Los metales y suelos reflejan este escenario, no el estudio del arma
    const s = new THREE.Scene(), pm = new THREE.PMREMGenerator(renderer), k = this.u.uK.value; s.background = lineal(this.fondo ?? 0x202226); this.u.uK.value = 2; s.add(this.grupo); this.reflejo = pm.fromScene(s, 0.015, 1, 14000, { position: new THREE.Vector3(0, 25, 0) }); pm.dispose(); this.u.uK.value = k; s.remove(this.grupo); for (const P of this.partes.values()) if (!P.luz) { P.m.envMap = this.reflejo.texture; P.m.needsUpdate = true; }
    return this;
  }
  get triangulos() { let n = 0; this.grupo.traverse((o) => { if (o.isMesh) n += (o.geometry.index?.count ?? o.geometry.attributes.position.count) / 3 * (o.count ?? 1); }); return n; }
  soltar() { this.grupo.removeFromParent(); this.grupo.traverse((o) => { o.geometry?.dispose(); if (o.isInstancedMesh) o.dispose(); }); for (const P of this.partes.values()) P.m.dispose(); for (const m of this.sueltos ?? []) m.dispose(); this.reflejo?.dispose(); soltarTexturas(); }
}

/** Atajos de geometría para vegetación y piedras. */
export const cono = (r, h, n = 9) => new THREE.ConeGeometry(r, h, n, 1), esfera = (r, a = 12, b = 8) => new THREE.SphereGeometry(r, a, b);
/** Ruido suave 2D entre 0 y 1, para terrenos. */
const azar = (i, j) => { const h = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return h - Math.floor(h); }, su = (t) => t * t * (3 - 2 * t);
export function relieve(x, y, octavas = 5) { let r = 0, p = 0.5, t = 0; for (let k = 0; k < octavas; k++) { const i = Math.floor(x), j = Math.floor(y), u = su(x - i), v = su(y - j); r += p * ((azar(i, j) * (1 - u) + azar(i + 1, j) * u) * (1 - v) + (azar(i, j + 1) * (1 - u) + azar(i + 1, j + 1) * u) * v); t += p; p *= 0.5; x = x * 2.03 + 17.3; y = y * 2.03 + 9.1; } return r / t; }
/** Cielo con degradado, sol y nubes que se mueven despacio. */
export function cielo(o, { alto = 0x3f6ea8, bajo = 0xc9d3da, sol = [0.5, 0.4, 0.6], brillo = 0xfff0d0, nubes = 0.5, fuerza = 1, radio = 11000 } = {}) {
  const c = (h) => new THREE.Color(h).multiplyScalar(fuerza), m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { ...o.u, uAlto: { value: c(alto) }, uBajo: { value: c(bajo) }, uSol: { value: new THREE.Vector3(...sol).normalize() }, uBrillo: { value: c(brillo) }, uNubes: { value: nubes } },
    vertexShader: 'varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `uniform float uK, uT, uNubes; uniform vec3 uFondo, uAlto, uBajo, uSol, uBrillo; varying vec3 p;
float h(vec2 q){ return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5453); } float n(vec2 q){ vec2 i = floor(q), f = fract(q); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
void main(){ vec3 d = normalize(p); float y = max(d.y, 0.); vec3 c = mix(uBajo, uAlto, pow(smoothstep(0., .75, y), .6)); float s = max(dot(d, uSol), 0.); c += uBrillo * (pow(s, 900.) * 6. + pow(s, 12.) * .28);
vec2 q = d.xz / (y + .16) * 1.5 + uT * .004; float a = 0., w = .5; for (int i = 0; i < 5; i++) { a += w * n(q); q = q * 2.1 + 3.7; w *= .5; } a = smoothstep(.62 - uNubes * .32, .9, a) * smoothstep(.02, .2, y); c = mix(c, mix(uBajo, uBrillo, .5) * 1.05, a * .8);
gl_FragColor = vec4(mix(uFondo, c, smoothstep(0., 1., clamp(uK * 1.7 - .7, 0., 1.))), 1.); }` });
  const q = new THREE.Mesh(new THREE.SphereGeometry(radio, 48, 24), m); q.renderOrder = -1; q.frustumCulled = false; (o.sueltos ??= []).push(m); o.grupo.add(q); return q;
}
/** Polvo que flota en los haces de luz: puntos lentos, muy tenues. */
export function polvo(o, { n = 160, caja = [500, 200, 500], centro = [0, 40, 60], color = 0xffffff, fuerza = 0.35 } = {}) {
  const p = new Float32Array(n * 3); for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) p[i * 3 + k] = centro[k] + (azar(i, k * 7 + 3) - 0.5) * caja[k]; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { ...o.u, uC: { value: new THREE.Color(color).multiplyScalar(fuerza) } }, vertexShader: 'uniform float uT; varying float a; void main(){ vec3 q = position; q += vec3(sin(uT*.13 + q.y), sin(uT*.1 + q.x), cos(uT*.11 + q.z)) * 9.; vec4 v = modelViewMatrix * vec4(q, 1.); gl_Position = projectionMatrix * v; float d = -v.z; gl_PointSize = clamp(420. / d, 1., 4.); a = smoothstep(60., 160., d) * (.5 + .5 * sin(uT * .5 + q.x * 3.)); }', fragmentShader: 'uniform float uK; uniform vec3 uC; varying float a; void main(){ float r = length(gl_PointCoord - .5); gl_FragColor = vec4(uC, smoothstep(.5, .1, r) * a * uK * .6); }' });
  const q = new THREE.Points(g, m); q.frustumCulled = false; (o.sueltos ??= []).push(m); o.grupo.add(q); return q;
}
/** Contorno de un arco de medio punto entre dos radios, para `perfil`. */
export const arco = (r1, r2, y0 = 0, n = 20, pata = 0) => { const q = (r, i) => [Math.cos((Math.PI * i) / n) * r, y0 + Math.sin((Math.PI * i) / n) * r], a = Array.from({ length: n + 1 }, (_, i) => q(r2, i)), b = Array.from({ length: n + 1 }, (_, i) => q(r1, n - i)); return pata ? [[r2, y0 - pata], ...a, [-r2, y0 - pata], [-r1, y0 - pata], ...b, [r1, y0 - pata]] : [...a, ...b]; };
