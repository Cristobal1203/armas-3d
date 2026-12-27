import * as THREE from 'three';
import { W } from '../data/activa.js';
import { cargarGLB } from './ruta.js';
import { Muelle } from './muelle.js';
import { cerrado, fulminantes, mecanismo, escala, rotuloTapa } from './claro.js';
import { montajeCurvo, enArmaCurvo, real } from './cargador-curvo.js';
import { INCL, BALA, AROS, TORRE, caben, columna, cartuchosDe, enTorre, reposo, helice, vueltas, hondura } from '../../19x/datos/cargadores.js';

/** Carga las piezas de los cargadores y les pone los materiales del arma, para que el color sea idéntico. */
export async function cargarModelos(manager) { return (await cargarGLB('/19x/recursos/cargadores.glb', manager)).scene; }
export function vestirModelos(escena, materiales) {
  const M = new Map(); escena.traverse((o) => { if (o.isMesh && materiales.has(o.material.name)) { const v = o.geometry.hasAttribute('color'), n = o.material.name + v; if (!M.has(n)) { const m = materiales.get(o.material.name).clone(); m.vertexColors = v; m.normalScale?.multiplyScalar(0.3); /* moldeado más liso que la empuñadura, mismo color */ if (!o.geometry.hasAttribute('uv')) m.map = m.normalMap = m.roughnessMap = m.metalnessMap = null; M.set(n, m); } o.material = M.get(n); } });
  escena.traverse((o) => { if (o.isMesh) o.geometry.computeBoundsTree?.(); });
  return (id) => { const n = escena.getObjectByName(id); if (!n) throw new Error(`Falta «${id}» en cargadores.glb`); const c = n.clone(); c.position.set(0, 0, 0); return c; };
}

const m4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), UNO = new THREE.Vector3(1, 1, 1), Z = new THREE.Vector3(0, 0, 1);
/** Crea las seis piezas de un cargador. `poner(n)` coloca `n` cartuchos: baja el elevador y comprime el muelle. */
export function montaje(spec, modelo) {
  if (spec.curvo) return montajeCurvo(spec, modelo);
  const L = spec.largo, envuelve = (o) => { const g = new THREE.Group(); g.add(o); return g; }, baja = (o, h = 0) => { o.position.y = -L - h; return envuelve(o); };
  const cuerpo = envuelve(modelo(spec.cuerpo)), placa = baja(modelo(spec.placa ?? 'placa'), hondura(spec)), pie = modelo(spec.base), base = baja(pie), elevador = envuelve(modelo('elevador')), malla = [];
  const pinta = (o, nombre) => o.traverse((q) => { if (q.isMesh) q.material = modelo.material(nombre); });
  pinta(elevador, spec.elevador); if (spec.claro) for (const o of spec.tambor ? [pie, cuerpo, placa] : [pie]) pinta(o, 'transparente');
  const muelle = new THREE.Group(), resorte = new THREE.Mesh(new THREE.BufferGeometry(), modelo.material('acero_claro')); resorte.name = 'resorte'; resorte.frustumCulled = false; muelle.add(resorte); const rotores = spec.claro ? (spec.tambor?.centros ?? []).map((z) => { const r = mecanismo(AROS, AROS.map(caben), BALA.r, z > 0 ? -1 : 1); r.g.position.set(BALA.u, spec.tambor.v, z); muelle.add(r.g); return r; }) : []; if (!spec.claro) for (const z of spec.tambor?.centros ?? []) { const e = modelo('espiral'); e.position.set(0, spec.tambor.v, z); muelle.add(e); }
  const plano = cartuchosDe(spec);
  const cartuchos = new THREE.Group(); const viste = (b) => real('9mm', b, spec.cap >= 50), talla = new THREE.Vector3(BALA.largo / 2.95, BALA.r / 0.49, BALA.r / 0.49); for (const [g, m] of viste(W.municion['9mm'][0])) { const im = new THREE.InstancedMesh(g, m.clone(), spec.cap); im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); malla.push(im); cartuchos.add(im); }
  if (spec.claro) { const f = fulminantes(BALA.r, BALA.largo / 2, spec.cap); malla.push(f); cartuchos.add(f); if (spec.tambor) for (const z of spec.tambor.centros) placa.children[0].add(rotuloTapa(spec.cap, 1.66, spec.tambor.v - 2.92 - placa.children[0].position.y, z)); else cuerpo.add(escala(columna(spec.cap).map(([v]) => v), 5.45, 1.082)); }
  const alambre = spec.claro ? cerrado(vueltas(L)) : (u) => u;
  Q.setFromAxisAngle(Z, 0.07); const giro = Q.clone();
  const vivo = new Muelle();
  const t = { spec, piezas: { base, placa, muelle, elevador, cartuchos, cuerpo }, n: -1, vivo,
    /** Gasta uno: la columna salta hacia arriba empujada por el muelle. */
    gastar() { if (t.n < 1) return; const torre = enTorre(spec, t.n); t.poner(t.n - 1); vivo.empujar(spec.tambor && torre >= 17 ? 0.42 : 0.4); t.dibujar(); },
    tipo(v, b) { viste(b).forEach(([g, m], i) => { malla[i].geometry = g; const q = malla[i].material; if (q.map !== m.map) { Object.assign(q, { map: m.map, bumpMap: m.bumpMap, roughnessMap: m.roughnessMap, needsUpdate: true }); } }); },
    mover(dt) { if (vivo.paso(dt)) t.dibujar(); },
    poner(n) {
      n = Math.max(0, Math.min(spec.cap, n)); if (n === t.n) return; t.n = n; t.dibujar(true);
    },
    dibujar(todo) {
      const n = t.n, x = vivo.x; for (const im of malla) im.position.y = x; const r = reposo(enTorre(spec, n), L, hondura(spec)); t.baja = r.baja; elevador.children[0].position.y = r.baja + x;
      const h = helice(r.arriba + x, r.abajo, vueltas(L), (u) => vivo.espira(alambre(u)), ...(spec.claro ? [44, 10, 0.052] : [])), g = resorte.geometry;
      if (g.index) { g.attributes.position.array.set(h.pos); g.attributes.normal.array.set(h.nor); g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true; }
      else { g.setAttribute('position', new THREE.BufferAttribute(h.pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(h.nor, 3)); g.setIndex(new THREE.BufferAttribute(h.idx, 1)); }
      if (!todo) return; rotores.forEach((m, k) => m.poner(Math.max(0, Math.ceil((n - TORRE - k) / rotores.length)))); g.computeBoundingBox(); g.computeBoundingSphere(); const c = plano.slice(0, n);
      for (const im of malla) { im.count = n; im.visible = n > 0; c.forEach(([v, z], i) => im.setMatrixAt(i, m4.compose(P.set(BALA.u, v, z), giro, im.isMesh && malla.indexOf(im) < 2 ? talla : UNO))); im.instanceMatrix.needsUpdate = true; if (n) { im.computeBoundingBox(); im.computeBoundingSphere(); } }
    } };
  t.poner(0); return t;
}
/** Coloca un montaje en los ejes del arma. */
export function enArma(...piezas) { if (W.curva) return enArmaCurvo(...piezas); const g = new THREE.Group(); g.rotation.z = -INCL; g.add(...piezas); return g; }
