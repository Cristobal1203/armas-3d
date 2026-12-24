import * as THREE from 'three';
import { cargarGLB } from './ruta.js';
import { W } from '../data/activa.js';
import { PLASTICO, pulir } from './claro.js';
import { cargarModelos, vestirModelos, montaje, enArma } from './cargador.js';

export const PIVOTE = new THREE.Vector3(...W.pivote);
export const AZUL = new THREE.Color(0x5f9bff), LATON = new THREE.Color(0xe0b872), VERDE = new THREE.Color(0x7fd6a0), ROJO = new THREE.Color(0xff6a55);

/** Añade un brillo de contorno (Fresnel) controlable por pieza. */
function conBorde(mat, uni) {
  const m = mat.clone(), claro = PLASTICO[mat.name];
  m.onBeforeCompile = (s) => {
    s.uniforms.uRim = uni;
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uRim;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nfloat fr = max(0.0, 1.0 - abs(dot(normalize(vViewPosition), normalize(vNormal)))); diffuseColor.rgb = max(diffuseColor.rgb, 0.0);\ntotalEmissiveRadiance += uRim * (0.05 + 1.5 * pow(fr, 2.6));');
    if (claro) s.fragmentShader = pulir(s.fragmentShader, claro);
  };
  m.customProgramCacheKey = () => (claro ? `borde-${mat.name}` : 'borde');
  return m;
}

export class Part {
  constructor(data, node, aniso) {
    Object.assign(this, data); this.data = data;
    const c = this.#medir(node); this.centro = c; this.nodo = node; this.home = c.clone().sub(PIVOTE); this.rim = { value: new THREE.Color(0, 0, 0) }; this.rimTo = new THREE.Color(0, 0, 0);
    this.root = new THREE.Group(); this.root.name = this.id; this.root.userData.part = this;
    node.position.sub(c); this.root.add(node); this.root.position.copy(this.home);
    this.aniso = aniso; this.#vestir(node);
  }
  #medir(node) {
    node.updateMatrixWorld(true); const box = new THREE.Box3().setFromObject(node, true); this.half = box.getSize(new THREE.Vector3()).multiplyScalar(0.5); this.radius = this.half.length(); return box.getCenter(new THREE.Vector3());
  }
  /** Cambia el modelo de la pieza sin mover su sitio. */
  montar(node) { this.root.remove(this.nodo); this.nodo = node; node.position.copy(this.centro).negate(); this.root.add(node); this.#vestir(node); }
  /** Recalcula centro y tamaño cuando cambia la geometría; la pieza no se mueve a la vista. */
  recentrar() { const n = this.nodo; n.removeFromParent(); n.position.set(0, 0, 0); const c = this.#medir(n), d = c.clone().sub(this.centro); this.centro = c; this.home.add(d); this.root.position.add(d); n.position.copy(c).negate(); this.root.add(n); }
  #vestir(node) {
    this.meshes = []; this.tris = 0; const aniso = this.aniso;
    node.traverse((o) => {
      if (!o.isMesh) return;
      o.castShadow = o.receiveShadow = !o.material.transparent; o.userData.part = this; this.meshes.push(o); this.tris += (o.geometry.index.count / 3) * (o.isInstancedMesh ? o.count : 1);
      for (const k of ['map', 'normalMap', 'roughnessMap']) if (o.material[k]) o.material[k].anisotropy = aniso;
      const mat = conBorde(o.userData.base ??= o.material, this.rim); if (mat.name === 'transparente') { Object.assign(mat, { roughness: 0.07, envMapIntensity: 1.2, side: THREE.DoubleSide }); mat.color.setHex(PLASTICO.transparente.color); } if (mat.transparent) { mat.polygonOffset = true; mat.polygonOffsetFactor = -2; mat.depthWrite = false; }
      o.material = mat;
    });
  }
  /** Vértices centrados en la pieza (para colisionadores). */
  points() {
    const out = [], v = new THREE.Vector3(); this.root.updateMatrixWorld(true); const inv = this.root.matrixWorld.clone().invert();
    for (const m of this.meshes) { if (m.isInstancedMesh) continue; const p = m.geometry.attributes.position, M = inv.clone().multiply(m.matrixWorld); for (let i = 0; i < p.count; i++) out.push(v.fromBufferAttribute(p, i).applyMatrix4(M).clone()); }
    return out;
  }
  glow(color, k = 1) { color ? this.rimTo.copy(color).multiplyScalar(k) : this.rimTo.setRGB(0, 0, 0); }
  flash(color, k) { this.rim.value.copy(color).multiplyScalar(k); }
  update(dt) { this.rim.value.lerp(this.rimTo, 1 - Math.exp(-dt * 7)); }
  world(v = new THREE.Vector3()) { return this.root.getWorldPosition(v); }
}

/** Armas nuevas: un solo archivo con las piezas y sus cargadores. */
async function cargarArma(manager, renderer) {
  const { scene } = await cargarGLB(W.modeloGLB, manager), group = new THREE.Group(), parts = new Map(), a = renderer.capabilities.getMaxAnisotropy(), mats = new Map(), lisos = new Map();
  scene.traverse((o) => { if (o.isMesh) mats.set(o.material.name, o.material); });
  const modelo = (id) => { const n = scene.getObjectByName(id); if (!n) throw new Error(`Falta «${id}» en el modelo`); return n.clone(); }; modelo.material = (n) => { const m = mats.get(n); if (!m) return new THREE.MeshStandardMaterial({ name: n, color: { naranja: 0xf0560f }[n] ?? 0x888888, roughness: 0.5 }); return m; };
  modelo.liso = (n) => { if (!lisos.has(n)) { const m = mats.get(n).clone(); m.vertexColors = false; m.map = m.normalMap = m.roughnessMap = m.metalnessMap = null; lisos.set(n, m); } return lisos.get(n); };
  const serie = montaje(W.CARGADORES.find((c) => c.id === W.primero), modelo), { base, ...resto } = serie.piezas, propio = { cargador: enArma(...Object.values(resto)), base: enArma(base) };
  for (const d of W.piezas) { let node = propio[d.id]; if (!node) { node = new THREE.Group(); const n = scene.getObjectByName(d.id); if (!n) throw new Error(`Falta la pieza «${d.id}» en el modelo`); node.add(n); } const p = new Part(d, node, a); parts.set(d.id, p); group.add(p.root); }
  return { group, parts, modelo, serie };
}
export async function loadModel(manager, renderer) {
  if (W.modeloGLB) return cargarArma(manager, renderer);
  const [gltf, piezas] = await Promise.all([cargarGLB('/19x/recursos/19x.glb', manager), cargarModelos(manager)]);
  const group = new THREE.Group(), parts = new Map(), a = renderer.capabilities.getMaxAnisotropy();
  const mats = new Map(); gltf.scene.traverse((o) => { if (o.isMesh) mats.set(o.material.name, o.material); });
  const propios = new Map(); piezas.traverse((o) => { if (o.isMesh && !mats.has(o.material.name)) propios.set(o.material.name, o.material); });
  const modelo = vestirModelos(piezas, mats); modelo.material = (n) => propios.get(n) ?? modelo.liso(n); const lisos = new Map();
  modelo.liso = (n) => { if (!lisos.has(n)) { const m = mats.get(n).clone(); m.vertexColors = n.startsWith('polimero'); if (n === 'acero_claro') m.map = m.normalMap = m.roughnessMap = m.metalnessMap = null; lisos.set(n, m); } return lisos.get(n); };
  // El arma sale con el cargador de 17 puesto; los demás se montan al elegirlos
  const serie = montaje(W.CARGADORES[0], modelo), { base, ...resto } = serie.piezas, propio = { cargador: enArma(...Object.values(resto)), base: enArma(base) };
  for (const d of W.piezas) {
    const node = propio[d.id] ?? gltf.scene.getObjectByName(d.id); if (!node) throw new Error(`Falta la pieza «${d.id}» en el modelo`);
    node.removeFromParent(); const p = new Part(d, node, a); parts.set(d.id, p); group.add(p.root);
  }
  return { group, parts, modelo, serie };
}
