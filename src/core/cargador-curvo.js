import * as THREE from 'three';
import { doblar, cartuchosDe, reposo, helice, perfiles, hondoTambor, enTorre, caben, espiras, deTubo, CARTUCHOS, TAMBOR } from '../data/curvo.js';
import { cerrado, fulminantes, mecanismo, rotuloTapa } from './claro.js';
import { Muelle } from './muelle.js';
import { W } from '../data/activa.js';
import { REAL, vestido } from './cartucho.js';
const m4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), UNO = new THREE.Vector3(1, 1, 1), Z = new THREE.Vector3(0, 0, 1), formas = new Map();
const LATON = new THREE.MeshStandardMaterial({ name: 'laton', color: 0xc79a4b, metalness: 1, roughness: 0.27, side: THREE.DoubleSide }), COBRE = new THREE.MeshStandardMaterial({ name: 'cobre', color: 0xb4683c, metalness: 1, roughness: 0.3, side: THREE.DoubleSide });
const HUMO = new THREE.MeshStandardMaterial({ name: 'transparente', color: 0xb9c2c4, metalness: 0, roughness: 0.1, transparent: true, opacity: 0.24, depthWrite: false, side: THREE.DoubleSide });
/** Cinta enrollada que empuja los cartuchos dentro de un tambor. */
let cinta; function espiral(V = 5.5, S = 40) {
  if (cinta) return cinta; const pos = [], nor = [], idx = [], N = V * S;
  for (let i = 0; i <= N; i++) { const a = (i / S) * 2 * Math.PI, r = 0.6 + (1.75 * i) / N, c = Math.cos(a), s = Math.sin(a); for (const [q, e, m] of [[r + 0.03, -1.2, 1], [r + 0.03, 1.2, 1], [r - 0.03, 1.2, -1], [r - 0.03, -1.2, -1]]) { pos.push(e, q * s, q * c); nor.push(0, m * s, m * c); } if (i < N) for (let k = 0; k < 4; k++) { const p = i * 4 + k, t = i * 4 + ((k + 1) % 4); idx.push(p, p + 4, t, t, p + 4, t + 4); } }
  cinta = new THREE.BufferGeometry(); cinta.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); cinta.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); cinta.setIndex(idx); return cinta;
}
/** Los mismos cartuchos con culote, colores y punta reales, tumbados como los demás. */
function real(cal, b) { const k = `${cal}|${b.id}`; if (!formas.has(k)) { const v = vestido(cal, b); formas.set(k, [v.vaina, v.bala].map((g, i) => [g.clone().rotateZ(-Math.PI / 2), i ? v.mb : v.mv])); } return formas.get(k); }
function forma(cal, tipo) {
  const k = `${cal}|${tipo}`; if (!formas.has(k)) { const p = perfiles(cal, tipo); formas.set(k, [p.vaina, p.bala].map((l) => { const g = new THREE.LatheGeometry(l.map((q) => new THREE.Vector2(...q)), 26); g.rotateZ(-Math.PI / 2); return g; })); } return formas.get(k);
}
/** Cinta de acero de los muelles espirales: poco metálica, para que no se vea negra dentro del tambor. */
const CINTA = new THREE.MeshStandardMaterial({ color: 0xa9adb3, metalness: 0.35, roughness: 0.42, side: THREE.DoubleSide });
/** Seis piezas de un cargador curvo o de tambor, con la misma interfaz que los de la 19X. */
export function montajeCurvo(spec, modelo) {
  const { R, L } = spec, envuelve = (...o) => { const g = new THREE.Group(); g.add(...o); return g; }, en = (o, s) => { const q = doblar(R, s); o.position.set(q.x, q.y, 0); o.rotation.z = q.a; return o; };
  const hondo = spec.zs ? hondoTambor(spec) : L, cuerpo = envuelve(modelo(spec.cuerpo)), base = envuelve(en(modelo(spec.base), hondo)), placa = envuelve(en(modelo(spec.placa), spec.zs ? hondo : L - (spec.pie ?? 0.16))), alza = modelo(spec.elevador), elevador = envuelve(alza), muelle = new THREE.Group(), cartuchos = new THREE.Group();
  if (spec.colorElevador !== 'polimero_negro') alza.traverse((o) => { if (o.isMesh) o.material = modelo.material(spec.colorElevador); });
  const resorte = new THREE.Mesh(new THREE.BufferGeometry(), modelo.liso('acero_claro')); resorte.name = 'resorte'; resorte.frustumCulled = false; muelle.add(resorte);
  if (spec.tinte) for (const o of [cuerpo, base, placa]) o.traverse((q) => { if (q.isMesh && /^polimero/.test(q.material.name)) q.material = HUMO; });
  const rotores = spec.tinte && spec.zs ? spec.zs.map((z) => { const { r } = CARTUCHOS[spec.cal], m = mecanismo(TAMBOR.aros, TAMBOR.aros.map((A) => caben(r, A)), r, z > 0 ? -1 : 1), e = en(new THREE.Group(), hondo); e.position.z = z; e.add(m.g); muelle.add(e); placa.children[0].add(rotuloTapa(spec.cap, -2.435, -3.36, z)); return m; }) : [];
  if (spec.espiral && !spec.tinte) for (const z of spec.zs) { const e = en(new THREE.Mesh(espiral(), CINTA), hondo); e.position.z = z; muelle.add(e); }
  const plano = cartuchosDe(spec), primera = REAL && W.municion[spec.cal][0], malla = [LATON, COBRE].map((mat, i) => { const im = new THREE.InstancedMesh(...(primera ? real(spec.cal, primera)[i] : [forma(spec.cal, 'fmj')[i], mat]), spec.cap); im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); cartuchos.add(im); return im; });
  if (spec.claro && spec.cal !== '22lr') { const { r, largo } = CARTUCHOS[spec.cal], f = fulminantes(r, largo / 2, spec.cap); malla.push(f); cartuchos.add(f); }
  const alambre = spec.claro ? cerrado(espiras(deTubo(spec))) : (u) => u;
  const vivo = new Muelle();
  const t = { spec, vivo, piezas: { base, placa, muelle, elevador, cartuchos, cuerpo }, n: -1, baja: 0,
    tipo(v, b) { if (REAL && b) return real(spec.cal, b).forEach(([g, m], i) => { malla[i].geometry = g; const q = malla[i].material; if (q.map !== m.map) { q.map = m.map; q.bumpMap = m.bumpMap; q.needsUpdate = true; } }); forma(spec.cal, v).forEach((g, i) => (malla[i].geometry = g)); },
    gastar() { if (t.n < 1) return; t.poner(t.n - 1); vivo.empujar(0.42); t.dibujar(); }, mover(dt) { if (vivo.paso(dt)) t.dibujar(); },
    poner(n) { n = Math.max(0, Math.min(spec.cap, n)); if (n === t.n) return; t.n = n; t.dibujar(true); },
    dibujar(todo) {
      const n = t.n, x = vivo.x, r = reposo(spec, n), h = helice(spec, r.arriba - x, r.abajo, (u) => vivo.espira(alambre(u)), ...(spec.claro ? [40, 10] : [])), g = resorte.geometry; en(alza, r.s - x); for (const im of malla) im.position.y = x; t.baja = alza.position.y;
      if (g.index) { g.attributes.position.array.set(h.pos); g.attributes.normal.array.set(h.nor); g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true; } else { g.setAttribute('position', new THREE.BufferAttribute(h.pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(h.nor, 3)); g.setIndex(new THREE.BufferAttribute(h.idx, 1)); }
      if (!todo) return; const suelta = n - enTorre(spec, spec.cap); rotores.forEach((m, k) => m.poner(Math.max(0, Math.ceil((suelta - k) / rotores.length)))); g.computeBoundingBox(); g.computeBoundingSphere();
      for (const im of malla) { im.count = n; im.visible = n > 0; for (let i = 0; i < n; i++) { const c = plano[i]; im.setMatrixAt(i, m4.compose(P.set(c.x, c.y, c.z), Q.setFromAxisAngle(Z, c.a), UNO)); } im.instanceMatrix.needsUpdate = true; if (n) { im.computeBoundingBox(); im.computeBoundingSphere(); } } 
    } };
  t.poner(0); return t;
}
export function enArmaCurvo(...piezas) { const dentro = new THREE.Group(), fuera = new THREE.Group(); dentro.position.set(W.origenMag[0] * W.E, W.origenMag[1] * W.E, 0); dentro.rotation.z = -W.INCL; dentro.scale.setScalar(W.E); dentro.add(...piezas); fuera.add(dentro); return fuera; }
