// Interior y acabado de los cargadores transparentes: plástico, fulminantes, mecanismo de los tambores y marcas. Todo decorativo.
import * as THREE from 'three';
const liso = (name, color, metalness, roughness, o) => new THREE.MeshStandardMaterial({ name, color, metalness, roughness, ...o });
const CAZO = liso('cazoleta', 0x777c82, 0.3, 0.5, { emissive: 0x25282b }), FLEJE = liso('fleje', 0xb4b8bd, 0.35, 0.4, { side: THREE.DoubleSide, emissive: 0x4a4d51 }), EJE = liso('eje', 0x8e9297, 0.8, 0.32), NEGRO = liso('rueda', 0x2b2d30, 0, 0.5), EMPUJA = liso('empujador', 0xf0560f, 0, 0.5);
const FULMINANTE = liso('fulminante', 0xffffff, 0.75, 0.32, { vertexColors: true });

/** Plásticos traslúcidos: opacidad de frente y en los bordes, y cuánto brillan los reflejos. */
export const PLASTICO = { transparente: { frente: 0.045, borde: 0.5, brillo: 0.38, color: 0x7d888b }, humo: { frente: 0.3, borde: 0.82, brillo: 0.6 } };
/** Trozos de sombreado: de frente casi no se ve, en los cantos se espesa y los reflejos quedan encima. */
export function pulir(fragmento, { frente, borde, brillo }) {
  return fragmento.replace('totalEmissiveRadiance += uRim', `diffuseColor.a = mix(${frente.toFixed(3)}, ${borde.toFixed(3)}, pow(clamp(fr, 0.0, 1.0), 2.4));\ntotalEmissiveRadiance += uRim`)
    .replace('#include <opaque_fragment>', `diffuseColor.a = clamp(diffuseColor.a + ${brillo.toFixed(2)} * dot(reflectedLight.directSpecular + reflectedLight.indirectSpecular, vec3(0.333)), 0.0, 0.92);\n#include <opaque_fragment>`);
}
/** Reparte la altura del muelle con la primera y la última vuelta casi planas, como en un resorte de extremos cerrados. */
export const cerrado = (vueltas, c = 0.22) => { const e = 1 / vueltas, w = vueltas - 2 + 2 * c; return (u) => (u < e ? (c * u) / e : u > 1 - e ? w - (c * (1 - u)) / e : c + (u - e) / e) / w; };

/** Fulminante del culote: disco de níquel con su ranura oscura. `h`: media longitud del cartucho; `r`: radio del culote. */
export function fulminantes(r, h, cuantos) {
  const p = r * 0.42, g = new THREE.LatheGeometry([[0, -h - 0.006], [p * 0.82, -h - 0.006], [p, -h + 0.006], [p, -h - 0.002], [p * 1.13, -h - 0.002]].map((q) => new THREE.Vector2(...q)), 22); g.rotateZ(-Math.PI / 2);
  const N = g.attributes.position.count, c = new Float32Array(N * 3); for (let i = 0; i < N; i++) c.fill(i % 5 < 3 ? 0.78 : 0.03, i * 3, i * 3 + 3); g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  const im = new THREE.InstancedMesh(g, FULMINANTE, cuantos); im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); return im;
}
/** Muelle espiral plano, con más separación hacia el centro. */
function espiral(r1, ancho, V = 5, S = 48) {
  const pos = [], nor = [], idx = [], N = V * S, e = 0.04;
  for (let i = 0; i <= N; i++) { const a = (i / S) * 2 * Math.PI, r = 0.5 + (r1 - 0.5) * (i / N) ** 0.86, c = Math.cos(a), s = Math.sin(a); for (const [q, x, m] of [[r + e, -ancho, 1], [r + e, ancho, 1], [r - e, ancho, -1], [r - e, -ancho, -1]]) { pos.push(x, q * s, q * c); nor.push(0, m * s, m * c); } if (i < N) for (let k = 0; k < 4; k++) { const p = i * 4 + k, t = i * 4 + ((k + 1) % 4); idx.push(p, p + 4, t, t, p + 4, t + 4); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx); return g;
}
const cil = (r, l, n = 40) => new THREE.CylinderGeometry(r, r, l, n).rotateZ(Math.PI / 2);
/**
 * Mecanismo de un tambor transparente, centrado en su eje (x). `aros`: radios de los círculos de cartuchos; `caben`: cuántos hay en cada uno;
 * `dir`: sentido en que se llenan. `poner(n)` lleva el empujador detrás del último cartucho y enrolla el fleje.
 */
export function mecanismo(aros, caben, r, dir) {
  const g = new THREE.Group(), gira = new THREE.Group(), r1 = Math.min(...aros) - r - 0.16, m = (geo, mat, x = 0) => { const o = new THREE.Mesh(geo, mat); o.position.x = x; return o; };
  gira.add(m(espiral(r1, 0.7), FLEJE), m(cil(r1, 0.12, 64), CAZO, -0.38), m(cil(0.42, 2.7), EJE), m(cil(0.17, 2.9, 6), NEGRO));
  const rueda = m(new THREE.TorusGeometry(r1 - 0.12, 0.1, 10, 56).rotateY(Math.PI / 2), NEGRO, 1.18), cubo = m(cil(0.78, 0.2), NEGRO, 1.18); gira.add(rueda, cubo);
  for (let i = 0; i < 6; i++) { const b = m(new THREE.BoxGeometry(0.14, r1 - 0.7, 0.17), NEGRO, 1.18), a = (i / 6) * 2 * Math.PI, d = (r1 + 0.6) / 2; b.position.set(1.18, d * Math.cos(a), d * Math.sin(a)); b.rotation.x = a; gira.add(b); }
  const brazo = new THREE.Group(), taco = m(new THREE.CapsuleGeometry(r * 0.8, 1.5, 6, 18).rotateZ(Math.PI / 2), EMPUJA), une = m(new THREE.BoxGeometry(0.16, 0.16, 1), NEGRO, 1.18); brazo.add(taco, une); g.add(gira, brazo);
  return { g, poner(n) {
    let k = 0, i = n; while (k < aros.length - 1 && i >= caben[k]) i -= caben[k++]; const a = Math.PI / 2 + dir * ((i + 0.05) / caben[k]) * 2 * Math.PI, R = aros[k], dentro = r1 - 0.12;
    brazo.rotation.x = -a; taco.position.z = R; une.position.z = (R + dentro) / 2; une.scale.z = Math.max(0.05, R - dentro); gira.rotation.x = -a * 0.5 - k * Math.PI;
  } };
}
function texto(ancho, alto, dibuja, w, h) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.fillStyle = x.strokeStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; dibuja(x); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true;
  return new THREE.Mesh(new THREE.PlaneGeometry(ancho, alto), liso('marca_molde', 0xf2f4f4, 0, 0.5, { map: t, transparent: true, opacity: 0.85, depthWrite: false }));
}
/** Escala de los dos lados: una raya por fila y el número cada cinco cartuchos. `filas`: altura de cada cartucho. */
export function escala(filas, u, z) {
  const g = new THREE.Group(), arriba = filas[0] + 0.5, abajo = filas.at(-1) - 0.5, H = arriba - abajo, h = 2048, k = h / H;
  for (const s of [1, -1]) { const p = texto(1.0, H, (x) => { x.font = '700 50px Arial'; filas.forEach((v, i) => { const y = (arriba - v) * k, cinco = (i + 1) % 5 === 0; if (cinco) x.fillText(String(i + 1), 78, y); x.fillRect(s > 0 ? 8 : 112, y - 2, cinco ? 24 : 12, 4); }); }, 132, h); p.position.set(u, (arriba + abajo) / 2, s * z); if (s < 0) p.rotation.y = Math.PI; g.add(p); }
  return g;
}
/** Rótulo de la tapa de un tambor, mirando hacia atrás. */
export function rotuloTapa(cap, x, v, z) { const p = texto(2.3, 0.62, (c) => { c.font = '700 74px Arial'; c.fillText(`9×19   ${cap}`, 256, 74); }, 512, 138); p.rotation.y = -Math.PI / 2; p.position.set(x, v, z); return p; }
