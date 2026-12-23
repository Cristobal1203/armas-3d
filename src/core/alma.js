// Interior del cañón a la vista: prolonga el hueco hasta la recámara, con sus estrías, para que se vea la bala al mirar por la boca. Solo aspecto.
import * as THREE from 'three';
const V = new THREE.Vector3();
/** Quita el fondo del hueco modelado en `C` y pone un tubo estriado hasta `finDe(radio, fondo)`. Medidas en las coordenadas del arma. */
export function abrirAlma(C, eje, boca, puntaDe, otras = []) {
  C.root.updateMatrixWorld(true); const inv = C.root.matrixWorld.clone().invert(), mallas = C.meshes.map((m) => ({ m, M: inv.clone().multiply(m.matrixWorld), p: m.geometry.attributes.position }));
  const cada = (f) => { for (const { m, M, p } of mallas) for (let i = 0; i < p.count; i++) { V.fromBufferAttribute(p, i).applyMatrix4(M).add(C.home); f(m, i, V.x, Math.hypot(V.y - eje, V.z)); } };
  let fondo = -1e9; cada((m, i, x, r) => { if (r < 0.12 && x > fondo && x < boca - 0.2) fondo = x; }); if (fondo < -1e8) return null;
  let radio = 9, ancho = 0; cada((m, i, x, r) => { if (x > fondo + 0.3 && x < Math.min(boca - 0.25, fondo + 2.5) && r > 0.1) radio = Math.min(radio, r); }); if (radio > 1) return null; cada((m, i, x, r) => { if (x > fondo + 0.15 && x < fondo + 1.4 && r < radio * 1.2) ancho = Math.max(ancho, r); }); if (!ancho) ancho = radio;
  for (const { m, M, p } of mallas) {
    const ix = m.geometry.index, out = [], dentro = new Uint8Array(p.count); for (let i = 0; i < p.count; i++) { V.fromBufferAttribute(p, i).applyMatrix4(M).add(C.home); dentro[i] = Math.hypot(V.y - eje, V.z) < ancho * 1.06 && V.x > fondo - 0.2 && V.x < fondo + 0.16 ? 1 : 0; }
    for (let i = 0; i < ix.count; i += 3) { const a = ix.getX(i), b = ix.getX(i + 1), c = ix.getX(i + 2); if (!(dentro[a] && dentro[b] && dentro[c])) out.push(a, b, c); }
    if (out.length < ix.count) { m.geometry.setIndex(out); m.geometry.computeBoundsTree?.(); }
  }
  const punta = puntaDe(radio, fondo), fin = punta - radio * 2.6, ini = fondo + 0.3, L = ini - fin, g = new THREE.CylinderGeometry(1, 1, L, 60, 48, true).rotateZ(-Math.PI / 2), q = g.attributes.position;
  for (let i = 0; i < q.count; i++) { const x = q.getX(i), a = Math.atan2(q.getZ(i), q.getY(i)), r = ancho * (1.02 + 0.03 * (1 + Math.tanh(4 * Math.cos(6 * (a + x * 0.22)))) * Math.min(1, (L / 2 - x) / 0.6)); q.setY(i, Math.cos(a) * r); q.setZ(i, Math.sin(a) * r); } g.computeVertexNormals();
  const tubo = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0x34363a, metalness: 0.9, roughness: 0.36, side: THREE.BackSide, envMapIntensity: 0.6 })); tubo.position.set(fin + L / 2, eje, 0).sub(C.home);
  const tapa = new THREE.Mesh(new THREE.CircleGeometry(ancho * 1.1, 40).rotateY(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x020203, roughness: 1 })); tapa.position.set(fin + 0.01, eje, 0).sub(C.home);
  // Lo que otra pieza meta dentro del hueco se aparta hacia fuera: queda oculto tras el cañón
  const R = ancho * 1.12; for (const o of otras) { o.root.updateMatrixWorld(true); const io = o.root.matrixWorld.clone().invert(); for (const m of o.meshes) { const M = io.clone().multiply(m.matrixWorld), N = M.clone().invert(), p = m.geometry.attributes.position; let n = 0; for (let i = 0; i < p.count; i++) { V.fromBufferAttribute(p, i).applyMatrix4(M).add(o.home); const r = Math.hypot(V.y - eje, V.z); if (r >= R || r < 0.05 || V.x < fin || V.x > ini) continue; V.y = eje + ((V.y - eje) * R) / r; V.z *= R / r; V.sub(o.home).applyMatrix4(N); p.setXYZ(i, V.x, V.y, V.z); n++; } if (n) { p.needsUpdate = true; m.geometry.computeBoundsTree?.(); } } }
  C.root.add(tubo, tapa); return { punta, radio };
}
