import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { tween, cancel, ease } from './tween.js';

export const VISTAS = {
  iso: ['Isométrica', [0.62, 0.42, 1]], frente: ['Frontal', [1, 0.04, 0.0001]], detras: ['Trasera', [-1, 0.1, 0.0001]],
  izq: ['Lado izquierdo', [0, 0.03, -1]], der: ['Lado derecho', [0, 0.03, 1]], arriba: ['Superior', [0, 1, 0.0002]], abajo: ['Inferior', [0, -1, 0.0002]],
};
export class CameraRig {
  constructor(camera, el) {
    this.camera = camera; this.c = new OrbitControls(camera, el);
    Object.assign(this.c, { enableDamping: true, dampingFactor: 0.07, minDistance: 0.35, maxDistance: 260, zoomToCursor: true, rotateSpeed: 0.75, zoomSpeed: 0.9, panSpeed: 0.8 });
    this.c.addEventListener('start', () => cancel('camara'));
    this.home = { target: new THREE.Vector3(0, 10, 0), dist: 48, dir: VISTAS.iso[1] };
  }
  setHome(target, dist, dir = VISTAS.iso[1]) { this.home = { target: new THREE.Vector3(...target), dist, dir }; }
  /** Transición orbital: interpola en esféricas para no atravesar el modelo. */
  fly(target, dir, dist, dur = 1.1) {
    const s0 = new THREE.Spherical().setFromVector3(this.camera.position.clone().sub(this.c.target)), t0 = this.c.target.clone();
    const s1 = new THREE.Spherical().setFromVector3(new THREE.Vector3(...dir).normalize().multiplyScalar(dist * this.#encaje()));
    let dth = s1.theta - s0.theta; while (dth > Math.PI) dth -= 2 * Math.PI; while (dth < -Math.PI) dth += 2 * Math.PI;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) dur = 0;
    const s = new THREE.Spherical();
    const pon = (k) => {
      s.set(s0.radius + (s1.radius - s0.radius) * k, s0.phi + (s1.phi - s0.phi) * k, s0.theta + dth * k); s.makeSafe();
      this.c.target.lerpVectors(t0, target, k); this.camera.position.setFromSpherical(s).add(this.c.target); this.camera.lookAt(this.c.target);
    };
    if (!dur) { cancel('camara'); pon(1); } else tween(dur, pon, { key: 'camara', easing: ease.inOut }); // sin duración se coloca ya, sin esperar a un fotograma
  }
  #encaje() { const libre = innerWidth > 760 ? innerWidth - (this.margen ?? 0) : innerWidth; return Math.max(1, (this.ancho ?? 1.5) / (libre / innerHeight)); } // aleja si el espacio libre es estrecho
  view(id, dur) { this.fly(this.home.target, VISTAS[id][1], this.home.dist, dur); }
  reset(dur) { this.fly(this.home.target, this.home.dir, this.home.dist, dur); }
  /** Encuadra una caja que gira sobre su eje vertical: `r` radio en planta, `h` media altura. */
  encuadrar(centro, r, h, dir) { const alto = h * 1.32 + r * 0.16; this.ancho = (r * 1.12) / alto; this.setHome(centro, alto / Math.tan(THREE.MathUtils.degToRad(15)) + r * 0.35, dir); }
  focus(point, radius) {
    const d = this.camera.position.clone().sub(this.c.target).normalize(); if (d.y < 0.15) d.y = 0.25;
    this.fly(point.clone(), d.toArray(), Math.max(2.6, radius * 4.4), 0.9);
  }
  /** Lleva el centro de giro a la superficie apuntada, sin mover la imagen: así el zoom llega hasta ella. */
  apoyar(punto) { const f = this.camera.getWorldDirection(new THREE.Vector3()), d = punto.clone().sub(this.camera.position).dot(f); if (d > 0.3) this.c.target.copy(this.camera.position).addScaledVector(f, d); return d; }
  /** Acerca o aleja con suavidad; `tope` es la distancia mínima. */
  escalar(f, tope = 0.8) {
    const o = this.camera.position.clone().sub(this.c.target), d0 = o.length(), d1 = Math.min(260, Math.max(tope, d0 * f)); o.normalize();
    tween(0.35, (k) => this.camera.position.copy(this.c.target).addScaledVector(o, d0 + (d1 - d0) * k), { key: 'camara', easing: ease.out });
  }
  /** El plano cercano sigue a la distancia para no cortar lo que se mira de cerca. */
  update() { this.c.update(); this.camera.near = THREE.MathUtils.clamp(this.camera.position.distanceTo(this.c.target) * 0.06, 0.04, 1); }
}
