import * as THREE from 'three';
import { doblar, cartuchosDe, reposo, helice, perfiles, TAMBOR } from '../data/curvo.js';
import { Muelle } from './muelle.js';
import { W } from '../data/activa.js';
const m4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), UNO = new THREE.Vector3(1, 1, 1), Z = new THREE.Vector3(0, 0, 1), formas = new Map();
const LATON = new THREE.MeshStandardMaterial({ name: 'laton', color: 0xc79a4b, metalness: 1, roughness: 0.27, side: THREE.DoubleSide }), COBRE = new THREE.MeshStandardMaterial({ name: 'cobre', color: 0xb4683c, metalness: 1, roughness: 0.3, side: THREE.DoubleSide });
function forma(cal, tipo) {
  const k = `${cal}|${tipo}`; if (!formas.has(k)) { const p = perfiles(cal, tipo); formas.set(k, [p.vaina, p.bala].map((l) => { const g = new THREE.LatheGeometry(l.map((q) => new THREE.Vector2(...q)), 26); g.rotateZ(-Math.PI / 2); return g; })); } return formas.get(k);
}
/** Seis piezas de un cargador curvo o de tambor, con la misma interfaz que los de la 19X. */
export function montajeCurvo(spec, modelo) {
  const { R, L } = spec, envuelve = (...o) => { const g = new THREE.Group(); g.add(...o); return g; }, en = (o, s) => { const q = doblar(R, s); o.position.set(q.x, q.y, 0); o.rotation.z = q.a; return o; };
  const hondo = spec.zs ? TAMBOR.s : L, cuerpo = envuelve(modelo(spec.cuerpo)), base = envuelve(en(modelo(spec.base), hondo)), placa = envuelve(en(modelo(spec.placa), spec.zs ? hondo : L - (spec.pie ?? 0.16))), alza = modelo(spec.elevador), elevador = envuelve(alza), muelle = new THREE.Group(), cartuchos = new THREE.Group();
  if (spec.colorElevador !== 'polimero_negro') alza.traverse((o) => { if (o.isMesh) o.material = modelo.material(spec.colorElevador); });
  const resorte = new THREE.Mesh(new THREE.BufferGeometry(), modelo.liso('acero_claro')); resorte.name = 'resorte'; resorte.frustumCulled = false; muelle.add(resorte);
  const plano = cartuchosDe(spec), malla = [LATON, COBRE].map((mat, i) => { const im = new THREE.InstancedMesh(forma(spec.cal, 'fmj')[i], mat, spec.cap); im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); cartuchos.add(im); return im; });
  const vivo = new Muelle();
  const t = { spec, vivo, piezas: { base, placa, muelle, elevador, cartuchos, cuerpo }, n: -1, baja: 0,
    tipo(v) { forma(spec.cal, v).forEach((g, i) => (malla[i].geometry = g)); },
    gastar() { if (t.n < 1) return; t.poner(t.n - 1); vivo.empujar(0.42); t.dibujar(); }, mover(dt) { if (vivo.paso(dt)) t.dibujar(); },
    poner(n) { n = Math.max(0, Math.min(spec.cap, n)); if (n === t.n) return; t.n = n; t.dibujar(true); },
    dibujar(todo) {
      const n = t.n, x = vivo.x, r = reposo(spec, n), h = helice(spec, r.arriba - x, r.abajo, (u) => vivo.espira(u)), g = resorte.geometry; en(alza, r.s - x); for (const im of malla) im.position.y = x; t.baja = alza.position.y;
      if (g.index) { g.attributes.position.array.set(h.pos); g.attributes.normal.array.set(h.nor); g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true; } else { g.setAttribute('position', new THREE.BufferAttribute(h.pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(h.nor, 3)); g.setIndex(new THREE.BufferAttribute(h.idx, 1)); }
      if (!todo) return; g.computeBoundingBox(); g.computeBoundingSphere();
      for (const im of malla) { im.count = n; im.visible = n > 0; for (let i = 0; i < n; i++) { const c = plano[i]; im.setMatrixAt(i, m4.compose(P.set(c.x, c.y, c.z), Q.setFromAxisAngle(Z, c.a), UNO)); } im.instanceMatrix.needsUpdate = true; if (n) { im.computeBoundingBox(); im.computeBoundingSphere(); } } 
    } };
  t.poner(0); return t;
}
export function enArmaCurvo(...piezas) { const dentro = new THREE.Group(), fuera = new THREE.Group(); dentro.position.set(W.origenMag[0] * W.E, W.origenMag[1] * W.E, 0); dentro.rotation.z = -W.INCL; dentro.scale.setScalar(W.E); dentro.add(...piezas); fuera.add(dentro); return fuera; }
