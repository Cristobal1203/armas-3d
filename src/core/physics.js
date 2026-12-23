import RAPIER from '@dimforge/rapier3d-compat';
import * as THREE from 'three';
import { MeshSurfaceSampler } from 'three/examples/jsm/math/MeshSurfaceSampler.js';
import { MESA } from './stage.js';

/** Colisiones visuales: cada pieza se aproxima con varias envolventes convexas. */
export class Physics {
  static async create(parts) { await RAPIER.init(); return new Physics(parts); }
  constructor(parts) {
    const w = (this.world = new RAPIER.World({ x: 0, y: -70, z: 0 })); this.acc = 0; this.bodies = new Map(); this.onHit = () => {};
    this.events = new RAPIER.EventQueue(true); this.byCollider = new Map();
    const fijo = (hx, hy, hz, x, y, z) => w.createCollider(RAPIER.ColliderDesc.cuboid(hx, hy, hz).setTranslation(x, y, z).setFriction(0.9).setRestitution(0.05));
    const X = MESA.ancho / 2, Z = MESA.fondo / 2;
    fijo(X, 3, Z, 0, -3, 0);
    for (const s of [-1, 1]) { fijo(1, 30, Z, s * (X + 0.2), 28, 0); fijo(X, 30, 1, 0, 28, s * (Z + 0.2)); } // límites invisibles
    this.shapes = new Map(); for (const p of parts.values()) this.shapes.set(p.id, this.#hulls(p));
  }
  #hulls(part) {
    const pts = part.points(), v = new THREE.Vector3(), inv = new THREE.Matrix4();
    part.root.updateMatrixWorld(true); inv.copy(part.root.matrixWorld).invert();
    for (const m of part.meshes) { if (m.isInstancedMesh) continue; const s = new MeshSurfaceSampler(m).build(), M = inv.clone().multiply(m.matrixWorld); for (let i = 0; i < 2500; i++) { s.sample(v); pts.push(v.clone().applyMatrix4(M)); } }
    const h = part.half, eje = h.x >= h.y && h.x >= h.z ? 'x' : h.y >= h.z ? 'y' : 'z';
    const n = part.radius > 8 ? 9 : part.radius > 3 ? 4 : 1, out = [];
    for (let i = 0; i < n; i++) {
      const a = -h[eje] + (2 * h[eje] * i) / n, b = a + (2 * h[eje]) / n, dir = new Map();
      // conserva solo los puntos extremos en un abanico de direcciones
      const sel = pts.filter((p) => p[eje] >= a - 1e-3 && p[eje] <= b + 1e-3); if (sel.length < 8) continue;
      for (let k = 0; k < 90; k++) {
        const y = 1 - (2 * (k + 0.5)) / 90, r = Math.sqrt(1 - y * y), t = k * 2.39996, dx = Math.cos(t) * r, dz = Math.sin(t) * r;
        let best = -1e9, bp; for (const p of sel) { const d = p.x * dx + p.y * y + p.z * dz; if (d > best) { best = d; bp = p; } } dir.set(bp, bp);
      }
      const arr = new Float32Array(dir.size * 3); let q = 0; for (const p of dir.keys()) { arr[q++] = p.x; arr[q++] = p.y; arr[q++] = p.z; }
      const c = RAPIER.ColliderDesc.convexHull(arr); if (c) out.push(c.setFriction(0.8).setRestitution(0.08).setDensity(1).setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS));
    }
    if (!out.length) out.push(RAPIER.ColliderDesc.cuboid(h.x, h.y, h.z));
    return out;
  }
  add(part) {
    this.remove(part); const p = part.root.position, q = part.root.quaternion;
    const b = this.world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(p.x, p.y, p.z).setRotation(q).setLinearDamping(0.6).setAngularDamping(1.6).setCcdEnabled(true));
    for (const s of this.shapes.get(part.id)) this.byCollider.set(this.world.createCollider(s, b).handle, part);
    this.bodies.set(part.id, { b, part, manual: false });
  }
  remove(part) { const e = this.bodies.get(part.id); if (e) { this.world.removeRigidBody(e.b); this.bodies.delete(part.id); } }
  clear() { for (const e of [...this.bodies.values()]) this.remove(e.part); }
  /** Pieza guiada por el usuario: empuja a las demás sin caer. */
  grab(part) { const e = this.bodies.get(part.id); if (!e) return; e.manual = true; e.b.setBodyType(RAPIER.RigidBodyType.KinematicPositionBased, true); }
  release(part) {
    const e = this.bodies.get(part.id); if (!e) return; e.manual = false; e.b.setTranslation(part.root.position, true); e.b.setRotation(part.root.quaternion, true);
    e.b.setBodyType(RAPIER.RigidBodyType.Dynamic, true); e.b.setLinvel({ x: 0, y: 0, z: 0 }, true); e.b.setAngvel({ x: 0, y: 0, z: 0 }, true);
  }
  step(dt) {
    this.acc = Math.min(this.acc + dt, 0.08); const h = 1 / 90; this.world.timestep = h;
    while (this.acc >= h) {
      this.acc -= h;
      for (const e of this.bodies.values()) if (e.manual) { e.b.setNextKinematicTranslation(e.part.root.position); e.b.setNextKinematicRotation(e.part.root.quaternion); }
      this.world.step(this.events);
      this.events.drainCollisionEvents((a, b, on) => { if (on) this.onHit(this.byCollider.get(a), this.byCollider.get(b)); });
    }
    for (const { b, part, manual } of this.bodies.values()) {
      if (manual || b.isSleeping()) continue;
      const v = b.linvel(), s = Math.hypot(v.x, v.y, v.z); if (s > 45) b.setLinvel({ x: (v.x / s) * 45, y: (v.y / s) * 45, z: (v.z / s) * 45 }, true);
      part.root.position.copy(b.translation()); part.root.quaternion.copy(b.rotation());
    }
  }
}
