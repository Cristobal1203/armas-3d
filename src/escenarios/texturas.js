// Materiales de los escenarios en la página: texturas fotográficas, luz ya calculada y reflejos del propio sitio. No usan las luces del arma.
import * as THREE from 'three';
import { ruta } from '../core/ruta.js';
const L = new THREE.TextureLoader(), carpeta = (f) => ruta(`/recursos/escenarios/${f}.webp`);
export const imagen = async (url, { srgb = false, repite = true, aniso = 4 } = {}) => { const t = await L.loadAsync(url); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; if (repite) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso; return t; };
const chunk = (n, ...c) => c.reduce((s, [a, b]) => s.replaceAll(a, b), THREE.ShaderChunk[n]);
/** `modo`: 'm', luz en el mapa del escenario; 'v', luz en los vértices. */
export async function material(d, modo, u, aniso, sueltas, id, pre = 'esc') {
  const sinN = /n/.test(d.faltan ?? ''), sinA = /a/.test(d.faltan ?? ''); let m; const propia = d.propia && (await imagen(ruta(`/${id}/recursos/${pre}_${d.nombre}.webp`), { srgb: true, aniso })); if (propia) sueltas.push(propia); const pbr = !d.luz, objeto = !!d.objeto, color = new THREE.Color().fromArray(d.color);
  if (!pbr) m = new THREE.MeshBasicMaterial({ color: color.multiplyScalar(d.luz), map: propia || null });
  else {
    m = new THREE.MeshStandardMaterial({ color, roughness: Math.min(1, d.rough), metalness: d.metal, envMapIntensity: d.env }); m.userData.brillo = d.rough;
    if (propia) m.map = propia;
    if (d.tex) { const [a, b, c] = await Promise.all([imagen(carpeta(`${d.tex}_dif`), { srgb: true, aniso }), sinN ? null : imagen(carpeta(`${d.tex}_nor`), { aniso }), sinA ? null : imagen(carpeta(`${d.tex}_arm`), { aniso: 2 })]), L = [a, b, c].filter(Boolean); sueltas.push(...L); if (objeto) for (const t of L) t.flipY = false; m.map = a; m.normalMap = b; m.roughnessMap = m.metalnessMap = c; m.normalScale.set(d.relieve, objeto ? -d.relieve : d.relieve); }
  }
  if (d.opaco < 1 || d.funde) Object.assign(m, { transparent: true, opacity: d.opaco ?? 1, depthWrite: !!d.funde }); if (d.alfa) m.alphaTest = 0.5; if (d.doble || d.alfa) m.side = THREE.DoubleSide; m.name = d.nombre; m.fog = false; m.vertexColors = false;
  const U = { uEscala: { value: d.escala ?? 200 }, uMacro: { value: d.macro ?? 0 }, uFunde: { value: new THREE.Vector2(...(d.funde ?? [0, 0])) } }, uv = objeto ? 'vMapUv' : 'uvM';
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u, U); const var_ = `varying vec3 vPm, vNm; ${pbr ? (modo === 'm' ? 'varying vec2 vUl;' : 'varying vec3 vLuz;') : ''}\n`;
    s.vertexShader = s.vertexShader.replace('void main() {', `${var_}${pbr && modo === 'v' ? 'attribute vec4 color; uniform float uRango;\n' : ''}void main() {`).replace('#include <project_vertex>', `#include <project_vertex>\nvPm = (modelMatrix * vec4(position, 1.0)).xyz; ${pbr ? 'vNm = normalize(mat3(modelMatrix) * normal);' : 'vNm = vec3(0., 1., 0.);'} ${pbr ? (modo === 'm' ? 'vUl = uv;' : 'vLuz = pow(color.rgb, vec3(2.2)) * uRango;') : ''}`);
    let f = `uniform float uK, uRango, uEscala, uMacro; uniform vec3 uFondo, uSol, uCaja0, uCaja1; uniform vec2 uFunde; uniform sampler2D uLuz;\n${var_}` + s.fragmentShader.replace('void main() {', `void main() {\nvec3 aN = abs(vNm); vec2 uvM = (aN.y >= aN.x && aN.y >= aN.z ? vPm.xz : aN.x >= aN.z ? vPm.zy : vPm.xy) / uEscala; ${d.gira ? 'uvM = uvM.yx;' : ''}`);
    if (pbr) {
      if (d.tex) f = f.replace('#include <map_fragment>', chunk('map_fragment', ['vMapUv', uv]) + (objeto ? '' : '\nif (uMacro > 0.) { float a = dot(texture2D(map, uvM * 0.171 + 0.37, 3.).rgb, vec3(.33)), b = dot(textureLod(map, uvM, 9.).rgb, vec3(.33)); diffuseColor.rgb *= mix(1., clamp(a / max(b, .01), .5, 1.6), uMacro); }'));
      if (d.tex && !sinN) f = f.replace('#include <normal_fragment_begin>', chunk('normal_fragment_begin', ['vNormalMapUv', uv === 'vMapUv' ? 'vNormalMapUv' : uv])).replace('#include <normal_fragment_maps>', chunk('normal_fragment_maps', ['vNormalMapUv', uv === 'vMapUv' ? 'vNormalMapUv' : uv]));
      if (d.tex && !sinA) f = f.replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(texture2D(roughnessMap, ' + uv + ').g * ' + (d.rough ?? 1).toFixed(3) + ', 0.04, 1.);').replace('#include <metalnessmap_fragment>', 'vec3 arm = texture2D(roughnessMap, ' + uv + ').rgb; float metalnessFactor = metalness * arm.b;');
      f = f.replace('#include <envmap_physical_pars_fragment>', chunk('envmap_physical_pars_fragment', ['reflectVec = inverseTransformDirection( reflectVec, viewMatrix );', 'reflectVec = inverseTransformDirection( reflectVec, viewMatrix ); if (uCaja1.x > uCaja0.x) { vec3 q0 = (uCaja0 - vPm) / reflectVec, q1 = (uCaja1 - vPm) / reflectVec, q = max(q0, q1); reflectVec = vPm + reflectVec * max(0., min(min(q.x, q.y), q.z)) - vec3(0., 25., 0.); }']))
        .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>\nvec3 luz = ${modo === 'm' ? 'pow(texture2D(uLuz, vUl).rgb, vec3(2.2)) * uRango' : 'vLuz'}; { vec3 nw = inverseTransformDirection(normal, viewMatrix), ng = normalize(vNm); if (!gl_FrontFacing) ng = -ng; luz *= clamp(1. + .9 * (dot(nw, uSol) - dot(ng, uSol)), .25, 1.8); }
reflectedLight.directDiffuse = vec3(0.); reflectedLight.directSpecular = vec3(0.); reflectedLight.indirectDiffuse = diffuseColor.rgb * (1. - metalnessFactor) * luz ${d.tex && !sinA ? '* mix(1., arm.r, .7)' : ''}; reflectedLight.indirectSpecular *= mix(.12, 1., clamp(dot(luz, vec3(.33)) * 2.2, 0., 1.));`);
    }
    if (d.funde) f = f.replace('#include <opaque_fragment>', 'diffuseColor.a *= 1. - smoothstep(uFunde.x, uFunde.y, length(vPm.xz));\n#include <opaque_fragment>');
    s.fragmentShader = f.replace('#include <dithering_fragment>', '#include <dithering_fragment>\ngl_FragColor.rgb = mix(uFondo, gl_FragColor.rgb, smoothstep(0., 1., clamp(uK * 1.7 - clamp(distance(vPm, cameraPosition) / 1600., 0., 1.) * .7, 0., 1.)));');
  };
  m.customProgramCacheKey = () => `esc|${modo}|${pbr}|${objeto}|${!!d.tex}|${d.gira}|${!!d.funde}|${d.rough}|${d.faltan}`; return m;
}
/** Panorámica real con el suelo proyectado, para que el paisaje siga bajo los pies. */
export function boveda(t, c, u, k) {
  const g = new THREE.SphereGeometry(1, 128, 96), a = g.attributes.position, alto = -100 + c.ojo, R = 14000; for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i), z = a.getZ(i), d = y < -1e-3 ? Math.min(R, c.ojo / -y) : R, l = Math.min(d, c.radio / Math.max(1e-6, Math.hypot(x, z))); const e = y < 0 ? Math.min(d, l) : R; a.setXYZ(i, x * e, alto + y * e, z * e); }
  const m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, fog: false, depthWrite: false, uniforms: { ...u, uP: { value: t }, uG: { value: new THREE.Vector2(Math.cos(c.giro), Math.sin(c.giro)) }, uF: { value: c.rango * c.k * k }, uA: { value: alto } }, vertexShader: 'varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: 'uniform sampler2D uP; uniform vec2 uG; uniform float uF, uA, uK; uniform vec3 uFondo; varying vec3 p; void main(){ vec3 d = normalize(p - vec3(0., uA, 0.)); d.xz = vec2(d.x * uG.x - d.z * uG.y, d.x * uG.y + d.z * uG.x); vec2 q = vec2(atan(d.z, d.x) / 6.2831853 + .5, asin(clamp(d.y, -1., 1.)) / 3.14159265 + .5); vec3 c = pow(textureLod(uP, q, 0.).rgb, vec3(2.2)) * uF; gl_FragColor = vec4(mix(uFondo, c, smoothstep(0., 1., clamp(uK * 1.7 - .7, 0., 1.))), 1.); }' });
  const q = new THREE.Mesh(g, m); q.name = 'boveda'; q.renderOrder = -2; q.frustumCulled = false; return q;
}
/** Motas de polvo o copos de nieve que caen despacio. */
export function particulas(u, { nieve = false, n = nieve ? 900 : 140, caja = [900, 320, 900], centro = [0, 60, 0], color = 0xffffff, fuerza = nieve ? 0.9 : 0.3 } = {}) {
  const p = new Float32Array(n * 3), z = (i, j) => { const h = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return h - Math.floor(h); }; for (let i = 0; i < n * 3; i++) p[i] = z(i, i % 3) * caja[i % 3]; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); const V3 = (a) => ({ value: new THREE.Vector3(...a) });
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: nieve ? THREE.NormalBlending : THREE.AdditiveBlending, uniforms: { ...u, uC: { value: new THREE.Color(color).multiplyScalar(fuerza) }, uB: V3(caja), uO: V3(centro), uV: V3(nieve ? [9, -38, 5] : [2, -1.2, 1.4]) }, vertexShader: 'uniform float uT; uniform vec3 uB, uO, uV; varying float a; void main(){ vec3 q = mod(position + uV * uT + vec3(sin(uT * .6 + position.y), 0., cos(uT * .5 + position.x)) * 7., uB) - uB * .5 + uO; vec4 v = modelViewMatrix * vec4(q, 1.); gl_Position = projectionMatrix * v; float d = -v.z; gl_PointSize = clamp(' + (nieve ? '900.' : '420.') + ' / d, 1., ' + (nieve ? '9.' : '4.') + '); a = smoothstep(60., 170., d); }', fragmentShader: 'uniform float uK; uniform vec3 uC; varying float a; void main(){ gl_FragColor = vec4(uC, smoothstep(.5, .1, length(gl_PointCoord - .5)) * a * uK * .65); }' });
  const q = new THREE.Points(g, m); q.frustumCulled = false; q.renderOrder = 3; return q;
}
