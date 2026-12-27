import { ruta } from './ruta.js';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { SMAAPass } from 'three/examples/jsm/postprocessing/SMAAPass.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export const MESA = { ancho: 80, fondo: 52 };
const GRAFITO = 0x242527;

export const CALIDADES = {
  baja: { px: 1, sombra: 1024, ao: false, bloom: false, msaa: 0 },
  media: { px: 1.25, sombra: 2048, ao: false, bloom: true, msaa: 4 },
  alta: { px: 1.75, sombra: 4096, ao: true, bloom: true, msaa: 4 },
  ultra: { px: 2, sombra: 8192, ao: true, bloom: true, msaa: 8 },
};
export const LUCES = {
  estudio: { nombre: 'Estudio', clave: 3.6, relleno: 0.62, contra: 3.2, angulo: 38, color: 0xfff1e0 },
  contraluz: { nombre: 'Contraluz', clave: 1.2, relleno: 0.34, contra: 7, angulo: 200, color: 0xf2f4ff },
  calida: { nombre: 'Cálida', clave: 4, relleno: 0.46, contra: 2, angulo: 70, color: 0xffcf9a },
};

/** Entorno HDR de estudio: cajas de luz renderizadas a un mapa PMREM, sin archivos externos. */
export function entornoEstudio(renderer, { base = [[0.035, 0.037, 0.04], [0.2, 0.21, 0.225]], cajas, tinte = 0xffffff } = {}) {
  const s = new THREE.Scene();
  const T = new THREE.Color(tinte), g3 = (k) => `vec3(${T.toArray().map((c, i) => ((k[i] ?? k) * c).toFixed(4))})`;
  s.add(new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, vertexShader: 'varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec3 p; void main(){ vec3 c = mix(${g3(base[0])}, ${g3(base[1])}, smoothstep(-.3,1.,p.y)); gl_FragColor = vec4(c,1.); }`,
  })));
  const panel = (w, h, pos, k, tint = 0xffffff) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(tint).multiply(T).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(...pos); m.lookAt(0, 0, 0); s.add(m);
  };
  for (const c of cajas ?? [[26, 9, [0, 22, 4], 9], [5, 26, [-24, 8, 14], 7, 0xfff0dd], [5, 26, [25, 9, 10], 5, 0xe4edff], [34, 3, [0, 7, -26], 9], [30, 2, [0, 5, 28], 3.5]]) panel(...c);
  const g = new THREE.PMREMGenerator(renderer), rt = g.fromScene(s, 0.018), t = rt.texture; t.addEventListener('dispose', () => rt.dispose()); // soltar solo la textura dejaría ocupada la tarjeta gráfica
 
  g.dispose(); s.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
  return t;
}

export class Stage {
  constructor(canvas) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
    const r = this.renderer;
    r.toneMapping = THREE.AgXToneMapping; r.toneMappingExposure = 1;
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
    this.scene = new THREE.Scene(); this.scene.background = new THREE.Color(GRAFITO); this.scene.fog = new THREE.Fog(GRAFITO, 170, 420);
    this.scene.environment = this.entorno = entornoEstudio(r);
    this.camera = new THREE.PerspectiveCamera(30, 1, 1, 900);
    this.luz = { ...LUCES.estudio, preset: 'estudio', exposicion: 1.5 };
    this.foco = 0; // 0..1: atenúa el estudio para destacar la pieza seleccionada
    this.#luces(); this.postReady = false; this.noAO = new Set();
  }

  #luces() {
    const key = (this.key = new THREE.SpotLight(0xffffff, 1, 0, 0.62, 0.75, 0));
    key.castShadow = true; key.shadow.camera.near = 25; key.shadow.camera.far = 130; key.shadow.bias = -0.00025; key.shadow.normalBias = 0.035; key.shadow.radius = 5;
    this.rim = new THREE.DirectionalLight(0xdfe8ff, 1); this.rim.position.set(-20, 24, -40);
    this.spot = new THREE.SpotLight(0xffffff, 0, 0, 0.16, 0.9, 0); // luz independiente de selección
    for (const l of [key, this.rim, this.spot]) this.scene.add(l, l.target);
    key.target.position.set(0, 5, 2); this.aplicarLuz();
  }
  aplicarLuz(cambios) {
    Object.assign(this.luz, cambios); const L = this.luz, a = THREE.MathUtils.degToRad(L.angulo), k = 1 - this.foco * 0.62;
    this.key.position.set(Math.sin(a) * 40, 52, Math.cos(a) * 40); this.key.color.set(L.color); this.key.intensity = L.clave * k;
    this.rim.intensity = L.contra * 0.45 * k; this.scene.environmentIntensity = L.relleno * (1 - this.foco * 0.45);
    this.renderer.toneMappingExposure = L.exposicion;
  }

  async build(manager) {
    const L = new THREE.TextureLoader(manager), an = this.renderer.capabilities.getMaxAnisotropy();
    const tex = async (n, rx, ry, srgb) => { const t = await L.loadAsync(ruta(`/recursos/texturas/${n}.jpg`)); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = an; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
    const [tc, to, tn, ao, an2] = await Promise.all([tex('tapete_color', 4.5, 2.75, true), tex('tapete_orm', 4.5, 2.75), tex('tapete_normal', 4.5, 2.75), tex('aluminio_orm', 4, 1), tex('aluminio_normal', 4, 1)]);
    const mesa = (this.mesa = new THREE.Group());
    const canto = new THREE.Mesh(new RoundedBoxGeometry(MESA.ancho, 2.4, MESA.fondo, 6, 0.5), new THREE.MeshStandardMaterial({ color: 0x5d6167, metalness: 1, roughness: 0.5, roughnessMap: ao, normalMap: an2, normalScale: new THREE.Vector2(0.3, 0.3) }));
    canto.position.y = -1.24; canto.receiveShadow = true;
    const W = MESA.ancho - 3.5, H = MESA.fondo - 3.5, R = 1.4, sh = new THREE.Shape();
    sh.moveTo(-W / 2 + R, -H / 2); sh.lineTo(W / 2 - R, -H / 2); sh.absarc(W / 2 - R, -H / 2 + R, R, -Math.PI / 2, 0); sh.lineTo(W / 2, H / 2 - R); sh.absarc(W / 2 - R, H / 2 - R, R, 0, Math.PI / 2); sh.lineTo(-W / 2 + R, H / 2); sh.absarc(-W / 2 + R, H / 2 - R, R, Math.PI / 2, Math.PI); sh.lineTo(-W / 2, -H / 2 + R); sh.absarc(-W / 2 + R, -H / 2 + R, R, Math.PI, 1.5 * Math.PI);
    const g = new THREE.ExtrudeGeometry(sh, { depth: 0.06, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.04, bevelSegments: 2 });
    const uv = g.attributes.uv, p = g.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) / W + 0.5, p.getY(i) / H + 0.5);
    const tapete = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0x15171a, map: tc, roughnessMap: to, normalMap: tn, normalScale: new THREE.Vector2(0.6, 0.6), envMapIntensity: 0.45 }));
    tapete.rotation.x = -Math.PI / 2; tapete.position.y = -0.1; tapete.receiveShadow = true;
    mesa.add(canto, tapete); this.scene.add(mesa);
    // Plato giratorio del modo exhibición
    const plato = (this.plato = new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [11, 0], [11.4, 0.08], [11.5, 0.2], [11.5, 0.42], [11.4, 0.52], [11.1, 0.56], [10.7, 0.56], [10.6, 0.5], [0, 0.5]].map((q) => new THREE.Vector2(...q)), 128), new THREE.MeshStandardMaterial({ color: 0x0d0e10, metalness: 0.5, roughness: 0.6, side: THREE.DoubleSide })));
    plato.receiveShadow = plato.castShadow = true; mesa.add(plato);
    // Suelo que se funde con el fondo
    const suelo = (this.suelo = new THREE.Mesh(new THREE.CircleGeometry(420, 64), new THREE.MeshStandardMaterial({ color: 0x2a2d31, roughness: 0.95 })));
    suelo.rotation.x = -Math.PI / 2; suelo.position.y = -46; this.scene.add(suelo);
  }

  setQuality(q, extra = {}) {
    const c = (this.q = { ...CALIDADES[q], ...extra }); this.escala = 1;
    this.key.shadow.mapSize.set(c.sombra, c.sombra); this.key.shadow.map?.dispose(); this.key.shadow.map = null;
    this.key.castShadow = extra.sombras !== false;
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, c.px));
    this.composer?.dispose(); this.passes?.forEach((p) => p.dispose?.());
    const size = this.renderer.getDrawingBufferSize(new THREE.Vector2());
    const comp = (this.composer = this.cadena(size.x, size.y, c)); this.resplandor = comp.passes.find((p) => p instanceof UnrealBloomPass);
    if (!c.msaa) comp.addPass(new SMAAPass());
    this.passes = comp.passes; this.resize();
  }
  /** Pasos de una imagen: escena, oclusión, resplandor y revelado. La usan la pantalla y las fotos del estudio. */
  cadena(w, h, c, camara = this.camera) {
    const size = { x: w, y: h }, comp = new EffectComposer(this.renderer, new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: c.msaa })); comp.setPixelRatio(1);
    comp.addPass(new RenderPass(this.scene, camara));
    if (c.ao) {
      const ao = new GTAOPass(this.scene, camara, size.x, size.y);
      ao.updateGtaoMaterial({ radius: 1.1, distanceExponent: 1.4, thickness: 1.2, scale: 1.25, samples: 16 });
      ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 5, rings: 2, samples: 12 });
      const render = ao.render.bind(ao); // siluetas y ayudas no deben oscurecer la escena
      ao.render = (...a) => { const f = [...this.noAO].filter((o) => o.visible); f.forEach((o) => (o.visible = false)); render(...a); f.forEach((o) => (o.visible = true)); };
      comp.addPass(ao);
    }
    if (c.bloom) comp.addPass(new UnrealBloomPass(new THREE.Vector2(size.x / 2, size.y / 2), 0.08, 0.5, 1.0));
    comp.addPass(new OutputPass()); return comp;
  }
  /** Si el equipo va justo, baja un poco la resolución: se nota mucho menos que los tirones. Devuelve falso si ya no puede más. */
  aligerar() { if (this.escala <= 0.6) return false; this.escala = Math.max(0.6, this.escala * 0.86); this.renderer.setPixelRatio(Math.min(devicePixelRatio, this.q.px) * this.escala); this.resize(); return true; }
  /** Dibuja una vez todo lo que aún está oculto (fogonazo, humo, casquillos, ayudas) para que su primera aparición no congele la imagen. */
  calentar() {
    const ocultos = [], sueltos = []; this.scene.traverse((o) => { if (o.isLight) return; if (!o.visible) { ocultos.push(o); o.visible = true; } if (o.frustumCulled) { sueltos.push(o); o.frustumCulled = false; } });
    this.renderer.compile(this.scene, this.camera); this.render(0.016); for (const o of ocultos) o.visible = false; for (const o of sueltos) o.frustumCulled = true;
  }
  /** Tras perder y recuperar el contexto gráfico, los mapas dibujados en la tarjeta están vacíos. */
  rehacer() { this.entorno?.dispose(); this.scene.environment = this.entorno = entornoEstudio(this.renderer); }
  resize() {
    if (this.q) this.renderer.setPixelRatio(Math.min(devicePixelRatio, this.q.px) * this.escala); /* la ventana puede haber pasado a otra pantalla */ const w = innerWidth, h = innerHeight; this.renderer.setSize(w, h, false); this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
    this.composer?.setPixelRatio(this.renderer.getPixelRatio()); this.composer?.setSize(w, h);
  }
  /** Ilumina de forma independiente un punto; null apaga la luz. */
  spotlight(point, radius = 3) {
    this.spotTarget = point && point.clone(); if (point) this.spotRadius = radius;
  }
  render(dt) {
    if (this.ajeno) { this.ajeno(dt); return this.composer.render(dt); } // el estudio fotográfico pone su propia luz
    const k = 1 - Math.exp(-dt * 6), on = this.spotTarget ? 1 : 0; this.foco += (on - this.foco) * k;
    if (this.spotTarget) {
      this.spot.target.position.lerp(this.spotTarget, this.foco < 0.05 ? 1 : k * 1.6);
      const t = this.spot.target.position; this.spot.position.set(t.x + 6, t.y + 26, t.z + 20); this.spot.angle = THREE.MathUtils.clamp(Math.atan((this.spotRadius * 1.25 + 0.8) / 33), 0.05, 0.5);
    }
    this.spot.intensity = this.foco * 3.2; this.aplicarLuz();
    if (this.mesa) this.mesa.visible = !this.sinMesa && this.camera.position.y > 0.2; // la vista inferior mira a través de la mesa
    this.composer.render(dt);
  }
}
