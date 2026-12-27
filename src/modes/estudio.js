// Estudio fotográfico: decorado, luces y capturas. Usa el arma ya cargada y las luces que ya existen en la escena, y al salir lo deja todo como estaba.
import * as THREE from 'three';
import { FullScreenQuad, Pass } from 'three/examples/jsm/postprocessing/Pass.js';
import { W } from '../data/activa.js';
import { ruta } from '../core/ruta.js';
import { guardar } from '../core/guardado.js';
import { cancel, isActive } from '../core/tween.js';
import { entornoEstudio } from '../core/stage.js';
import { FONDOS, SUPERFICIES, LUCES_FOTO, POSES, FORMATOS, PRESETS, BASE, RANGOS, sanear, medidas, trozos } from '../data/estudio.js';

const RADIO = 210, PLANO = 130, G = THREE.MathUtils.degToRad, V = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0), X = new THREE.Vector3(1, 0, 0), Z = new THREE.Vector3(0, 0, 1), CLAVE = 'sim19x.estudio';
const tras = (s) => s.replace('void main', `uniform float uExpo;
const mat3 A = mat3(.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859);
const mat3 B = mat3(1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405);
const mat3 R2 = mat3(.6274,.0691,.0164,.3293,.9195,.088,.0433,.0113,.8956), R7 = mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187);
vec3 curva(vec3 x){ vec3 a=x*x,b=a*a; return 15.5*b*a-40.14*b*x+31.96*b-6.868*a*x+.4298*a+.1191*x-.00232; }
// Color de pantalla -> luz de la escena: así el fondo sale del color elegido aunque la imagen lleve revelado de cine
vec3 alReves(vec3 s){ vec3 c=pow(clamp(s,0.,.96),vec3(2.2)); c=inverse(B)*pow(max(R2*c,0.),vec3(1./2.2)); vec3 a=vec3(0.),b=vec3(1.); for(int i=0;i<16;i++){ vec3 m=(a+b)*.5,k=step(curva(m),c); a=mix(a,m,k); b=mix(m,b,k); } c=exp2(a*16.5-12.47393); return max(R7*(inverse(A)*c),0.)/uExpo; }
void main`);
/** Quita el fondo negro mezclado en los bordes de una imagen transparente antes del revelado. */
class Despega extends Pass { constructor() { super(); this.q = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: { t: { value: null } }, vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: 'uniform sampler2D t; varying vec2 u; void main(){ vec4 c=texture2D(t,u); gl_FragColor=vec4(c.a>0.?c.rgb/c.a:vec3(0.),c.a); }', depthTest: false, depthWrite: false, blending: THREE.NoBlending })); } render(r, w, l) { this.q.material.uniforms.t.value = l.texture; r.setRenderTarget(this.renderToScreen ? null : w); this.q.render(r); } dispose() { this.q.material.dispose(); this.q.dispose(); } }

export class Estudio {
  constructor(app) {
    this.app = app; this.activo = false; this.luces = new Map(); this.cajas = new Map(); let g = null; try { g = JSON.parse(localStorage.getItem(CLAVE)); } catch { /* datos ilegibles: se empieza de cero */ }
    this.cfg = sanear(g?.cfg); const lista = (l) => (Array.isArray(l) ? l.filter((x) => x && typeof x.nombre === 'string') : []); this.sesiones = lista(g?.sesiones).map((s) => ({ nombre: s.nombre.slice(0, 60), cfg: sanear(s.cfg), vista: this.#vale(s.vista) })); this.vistas = lista(g?.vistas).map((s) => ({ nombre: s.nombre.slice(0, 60), vista: this.#vale(s.vista) })).filter((s) => s.vista); this.marco = { x: 0, y: 0, w: innerWidth, h: innerHeight };
  }
  #vale(v) { return v && [v.d, v.t].every((a) => Array.isArray(a) && a.length === 3 && a.every(Number.isFinite)) && v.k > 0 && Number.isFinite(v.k) ? { d: v.d, t: v.t, k: v.k } : null; }
  guardar() { guardar(CLAVE, JSON.stringify({ cfg: this.cfg, sesiones: this.sesiones, vistas: this.vistas })); }

  // ---- Entrar y salir ----
  /** Recuerda de dónde se viene, para volver al mismo sitio. */
  anotar() { const { app } = this, r = app.rig; this.antes = { modo: app.mode === 'preparar' ? 'reconstruccion' : app.mode, auto: app.auto, giro: app.group.rotation.y, pos: app.stage.camera.position.clone(), eje: r.c.target.clone(), foco: r.foco, mag: app.coleccion.activo?.spec.id, equipo: app.ui.eq }; }
  entrar() {
    const { app } = this, { stage, rig } = app, c = stage.camera, s = stage.scene; this.activo = true; app.escenario.cortar(); this.#montar();
    this.base = { lejos: app.escenario.base.lejos, max: app.escenario.base.max, near: app.escenario.base.near, far: app.escenario.base.far, radio: stage.key.shadow.radius, angulo: stage.key.angle, penumbra: stage.key.penumbra, spot: [stage.spot.angle, stage.spot.penumbra, stage.spot.color.clone()], borde: [stage.rim.position.clone(), stage.rim.color.clone()], meta: stage.key.target.position.clone() };
    this.#aislar(); rig.quieto = true; rig.c.enabled = true; s.add(this.plato); this.plato.add(app.group); app.group.position.y = -app.centro.y; app.group.rotation.set(0, 0, 0); stage.ajeno = (dt) => this.#antesDeDibujar(dt); this.aplicar(); this.medir(); this.lente(true); this.reiniciar(0);
  }
  /** Aparta lo de los otros modos. Se repite en cada imagen porque el escenario puede terminar de cargar con el estudio abierto y reponer lo suyo. */
  #aislar() { const { stage, rig } = this.app, f = stage.scene.fog; stage.sinMesa = true; stage.suelo.visible = stage.mesa.visible = false; f.near = 1e5; f.far = 2e5; stage.camera.far = 3000; rig.c.maxDistance = 900; }
  salir() {
    if (!this.activo) return; this.activo = false; const { app } = this, { stage, rig } = app, c = stage.camera, s = stage.scene, b = this.base; stage.ajeno = null; s.add(app.group); this.plato.removeFromParent(); this.decorado.removeFromParent();
    stage.sinMesa = false; stage.suelo.visible = true; s.fog.near = b.near; s.fog.far = b.far; s.environment = stage.entorno; s.environmentRotation.set(0, 0, 0); c.far = b.lejos; c.fov = 30; c.updateProjectionMatrix(); rig.c.maxDistance = b.max; rig.quieto = false; rig.cuadro = null; cancel('camara');
    const K = stage.key; K.shadow.radius = b.radio; K.angle = b.angulo; K.penumbra = b.penumbra; K.target.position.copy(b.meta); [stage.spot.angle, stage.spot.penumbra] = b.spot; stage.spot.color.copy(b.spot[2]); stage.spot.intensity = 0; stage.rim.position.copy(b.borde[0]); stage.rim.color.copy(b.borde[1]); stage.rim.target.position.set(0, 0, 0); if (stage.resplandor) stage.resplandor.enabled = true; stage.aplicarLuz(); this.#soltar();
  }
  /** Regresa al modo del que se vino, con su cámara y sus opciones. */
  volver() {
    const { app } = this, a = this.antes; if (!a || a.modo === 'estudio') return app.exhibicion(); if (a.modo === 'mira') return app.primera(); if (a.modo === 'reconstruccion') return app.prepararReto(); app[a.modo](); if (a.modo === 'menu') return;
    if (a.modo === 'cargadores') { if (a.mag) app.coleccion.ver(a.mag); return; } cancel('camara'); cancel('grupo'); app.auto = a.auto; app.group.rotation.y = a.giro; app.group.position.y = app.alto; app.rig.c.target.copy(a.eje); app.stage.camera.position.copy(a.pos); app.rig.foco = a.foco; app.rig.vuelve = 0; app.stage.camera.lookAt(a.eje); app.ui.eq = a.equipo; app.ui.refresh();
  }

  // ---- Decorado ----
  #montar() {
    const { stage } = this.app; this.plato ??= Object.assign(new THREE.Group(), { name: 'plato_foto' }); this.tex = new Map(); this.piel = null; this.decorado = Object.assign(new THREE.Group(), { name: 'estudio' }); stage.scene.add(this.decorado);
    this.u = { uExpo: { value: 1 }, uTipo: { value: 0 }, uC1: { value: new THREE.Color() }, uC2: { value: new THREE.Color() }, uLuz: { value: 1 }, uVin: { value: 0 }, uCaja: { value: new THREE.Vector4(0, 0, 1, 1) }, uInv: { value: new THREE.Matrix4() }, uOjo: { value: new THREE.Vector3() }, uDif: { value: null }, uNor: { value: null }, uRep: { value: 8 }, uCm: { value: 100 }, uGris: { value: 0 }, uFoco: { value: new THREE.Vector3() } };
    // El fondo se dibuja por píxel, sin geometría: no choca con la cámara al girar ni al alejarse
    this.fondo = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: this.u, depthTest: false, depthWrite: false, fog: false, toneMapped: false, vertexShader: 'varying vec4 vRayo; uniform mat4 uInv; void main(){ vRayo=uInv*vec4(position.xy,1.,1.); gl_Position=vec4(position.xy,1.,1.); }', fragmentShader: tras(`
varying vec4 vRayo; uniform int uTipo; uniform vec3 uC1,uC2,uOjo,uFoco; uniform float uLuz,uVin,uRep,uCm,uGris; uniform vec4 uCaja; uniform sampler2D uDif,uNor;
float azar(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
void main(){ vec2 q=(gl_FragCoord.xy-uCaja.xy)/uCaja.zw; float asp=uCaja.z/uCaja.w, vin=1.-uVin*smoothstep(.35,1.25,length((q-.5)*vec2(min(asp,1.6),1.)*1.7));
 if(uTipo==4){ vec2 z=floor(gl_FragCoord.xy/14.); gl_FragColor=vec4(alReves(vec3(mod(z.x+z.y,2.)<.5?.3:.36)),1.); return; }
 if(uTipo<3){ float k=uTipo==0?0.:uTipo==1?1.-clamp(q.y,0.,1.):smoothstep(0.,1.,length((q-vec2(.5,.54))*vec2(min(asp,1.8),1.))/.92);
  vec3 s=mix(uC1,uC2,k)*(uTipo==0?uLuz:mix(uLuz,1.,k))*vin+(azar(gl_FragCoord.xy)-.5)/255.; gl_FragColor=vec4(alReves(s),1.); return; }
 vec3 o=uOjo, d=normalize(vRayo.xyz/vRayo.w-uOjo); float a=dot(d.xz,d.xz), b=dot(o.xz,d.xz), c=dot(o.xz,o.xz)-${(RADIO * RADIO).toFixed(1)}, t=(-b+sqrt(max(b*b-a*c,0.)))/max(a,1e-5); vec3 p=o+d*t; float y=clamp(p.y,-400.,400.), g=atan(p.z,p.x)/6.2831853;
 vec2 w=vec2(g*uRep,y/uCm), dx=dFdx(w), dy=dFdy(w); if(abs(dx.x)>.5*uRep){dx.x=0.;} if(abs(dy.x)>.5*uRep){dy.x=0.;} vec3 al=textureGrad(uDif,w,dx,dy).rgb, m=textureGrad(uNor,w,dx,dy).xyz*2.-1.; al=mix(al,vec3(dot(al,vec3(.2126,.7152,.0722))),uGris)*uC1; { float lejos=smoothstep(.55,.88,abs(d.y)); al=mix(al,textureLod(uDif,vec2(.5),9.).rgb*uC1*3.,lejos); m=mix(m,vec3(0.,0.,1.),lejos); } /* mirando casi en vertical la pared sería solo rayas */
 vec3 n=normalize(vec3(-p.x,0.,-p.z)), tg=vec3(-n.z,0.,n.x), N=normalize(n+(-tg*m.x+vec3(0.,1.,0.)*m.y)*.9), L=uFoco-p; float D=length(L); vec3 l=L/D; float sube=max(smoothstep(-6.,60.,p.y),step(uOjo.y,.05));
 gl_FragColor=vec4(al*(.10+uLuz*3.1*max(dot(N,l),0.)/(1.+pow(D/85.,2.)*.9))*mix(.45,1.,sube)*vin,1.); }`) }));
    this.fondo.frustumCulled = false; this.fondo.renderOrder = -10; const geo = new THREE.CircleGeometry(PLANO, 96); geo.rotateX(-Math.PI / 2); { const p = geo.attributes.position, uv = geo.attributes.uv, u1 = uv.clone(); for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i), -p.getZ(i)); geo.setAttribute('uv1', u1); }
    const borde = (a, b) => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, '#fff'); g.addColorStop(a, '#fff'); for (let i = 1; i <= 8; i++) { const k = i / 8, v = Math.round(255 * (1 - k * k * (3 - 2 * k))); g.addColorStop(a + (b - a) * k, `rgb(${v},${v},${v})`); } x.fillStyle = g; x.fillRect(0, 0, 256, 256); const t = new THREE.CanvasTexture(c); t.channel = 1; return t; };
    this.bordes = [borde(0.3, 0.97), borde(0.98, 1)]; this.suelo = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ transparent: true, fog: false, alphaMap: this.bordes[0], specularIntensity: 0.22 /* sin velo blanco del contraluz */ })); this.suelo.receiveShadow = true; this.suelo.renderOrder = -4;
    this.recoge = new THREE.Mesh(geo, new THREE.ShadowMaterial({ transparent: true, fog: false })); this.recoge.receiveShadow = true; this.recoge.renderOrder = -4;
    // Reflejo real del arma en la superficie: una imagen desde el otro lado, más borrosa cuanto más mate
    this.rt = new THREE.WebGLRenderTarget(16, 16, { type: THREE.HalfFloatType, samples: 4, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); this.gemela = new THREE.PerspectiveCamera();
    this.ur = { uImg: { value: this.rt.texture }, uMat: { value: new THREE.Matrix4() }, uK: { value: 0.5 }, uB: { value: 0.2 }, uSemilla: { value: 0 }, uOjo: this.u.uOjo };
    this.espejo = new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms: this.ur, transparent: true, premultipliedAlpha: true, depthWrite: false, fog: false, vertexShader: 'uniform mat4 uMat; varying vec4 vP; varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vP=uMat*w; gl_Position=projectionMatrix*viewMatrix*w; }', fragmentShader: `
uniform sampler2D uImg; uniform float uK,uB,uSemilla; uniform vec3 uOjo; varying vec4 vP; varying vec3 vW; void main(){ vec2 p=vP.xy/vP.w; float giro=fract(sin(dot(gl_FragCoord.xy+uSemilla*17.,vec2(12.9898,78.233)))*43758.5453)*6.2832, r=uB*.05; vec2 tam=vec2(textureSize(uImg,0)); float lod=max(0.,log2(r*tam.y*.34+1.)-.6); vec4 c=vec4(0.); vec2 e=vec2(tam.y/tam.x,1.);
 for(int i=0;i<18;i++){ float f=float(i); vec2 o=sqrt((f+.5)/18.)*vec2(cos(f*2.39996+giro),sin(f*2.39996+giro)); c+=textureLod(uImg,p+o*r*e,lod); } c/=18.; vec3 v=normalize(uOjo-vW); float fr=mix(.5,1.,pow(1.-clamp(v.y,0.,1.),2.5)), borde=1.-smoothstep(70.,120.,length(vW.xz)); gl_FragColor=c*uK*fr*borde; }` }));
    this.espejo.position.y = 0.015; this.espejo.renderOrder = -3; this.decorado.add(this.fondo, this.suelo, this.recoge, this.espejo); for (const o of [this.fondo, this.espejo]) stage.noAO.add(o);
  }
  #soltar() {
    const { stage } = this.app; for (const o of [this.fondo, this.espejo]) stage.noAO.delete(o); for (const o of [this.fondo, this.suelo, this.recoge, this.espejo]) { o.geometry.dispose(); o.material.dispose(); } for (const t of this.bordes) t.dispose(); for (const p of this.tex.values()) p.then((t) => t?.forEach((x) => x.dispose())); this.tex = new Map(); this.rt.dispose(); for (const t of this.cajas.values()) t.dispose(); this.cajas.clear(); this.decorado = null;
  }
  /** Texturas de un material, una sola vez: color, relieve y brillo. */
  #texturas(id, comun) {
    if (!this.tex.has(id)) { const L = new THREE.TextureLoader(), an = Math.min(8, this.app.stage.renderer.capabilities.getMaxAnisotropy()), una = async (f, srgb) => { const t = await L.loadAsync(ruta(f)); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = an; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
      this.tex.set(id, Promise.all(comun ? [una(`/recursos/texturas/${id}_normal.jpg`), una(`/recursos/texturas/${id}_orm.jpg`)] : [una(`/recursos/escenarios/${id}_nor.webp`), una(`/recursos/escenarios/${id}_arm.webp`), una(`/recursos/escenarios/${id}_dif.webp`, true)]).catch((e) => { console.warn('No se pudo cargar una textura del estudio', e); this.tex.delete(id); return null; })); }
    return this.tex.get(id);
  }
  /** Lleva la configuración a la escena. */
  aplicar() {
    if (!this.activo) return; const { cfg: c, u } = this, F = FONDOS[c.fondo], S = SUPERFICIES[c.superficie], pared = F.tipo === 3, nada = F.tipo === 4, E = W.E ?? 1; const pinta = (o, h) => o.setStyle(h, pared ? THREE.SRGBColorSpace : THREE.LinearSRGBColorSpace); /* los fondos lisos se mezclan en color de pantalla */ pinta(u.uC1.value, c.color1); pinta(u.uC2.value, c.color2); u.uLuz.value = c.luzFondo; u.uVin.value = c.vineta; u.uTipo.value = F.tipo; u.uGris.value = F.gris ?? 0; this.fondo.visible = !pared;
    if (pared) { this.#texturas(F.tex).then((t) => { if (!t || !this.activo || FONDOS[this.cfg.fondo] !== F) return; [u.uNor.value, , u.uDif.value] = t; u.uRep.value = Math.max(1, Math.round((2 * Math.PI * RADIO) / (F.cm * E))); u.uCm.value = F.cm * E; this.fondo.visible = true; this.app.despertar(); }); }
    const inf = c.superficie === 'infinita' || nada, m = this.suelo.material, k = pared ? RADIO / PLANO : 1; this.recoge.visible = inf; this.suelo.visible = !inf; this.recoge.material.opacity = c.sombra; this.suelo.scale.set(k, 1, k); m.alphaMap = this.bordes[pared ? 1 : 0]; this.ur.uK.value = nada ? 0 : c.reflejo; this.ur.uB.value = S.difuso; this.espejo.visible = !nada && c.reflejo > 0.005;
    if (!inf && this.piel !== S) { this.piel = S; const pon = (t) => { const [n, a, d] = t ?? []; m.normalMap = n ?? null; m.roughnessMap = m.metalnessMap = a ?? null; m.map = d ?? null; m.normalScale.setScalar(S.relieve ?? 1); m.color.set(S.color); m.metalness = S.metal ?? 1; m.roughness = S.rug; m.envMapIntensity = S.entorno ?? 0.55; m.needsUpdate = true; this.#repite(); this.app.despertar(); }; if (!S.tex && !S.comun) pon(); else { this.suelo.visible = false; this.#texturas(S.tex ?? S.comun, !!S.comun).then((t) => { if (this.activo && this.piel === S) { pon(t); this.suelo.visible = this.cfg.superficie !== 'infinita' && this.cfg.fondo !== 'nada'; } }); } } else this.#repite();
    this.app.stage.key.intensity = 0; this.posar(); this.app.despertar();
  }
  #repite() { const S = this.piel, m = this.suelo?.material; if (!S?.cm || !m) return; const r = this.suelo.scale.x / (S.cm * (W.E ?? 1)); for (const t of [m.map, m.normalMap, m.roughnessMap]) t?.repeat.setScalar(r); }
  /** Coloca el arma sobre la superficie y calcula lo que ocupa. */
  posar() {
    const { app, cfg: c } = this, P = POSES[c.pose], q = this.plato.quaternion.setFromAxisAngle(Y, G(c.rota)); if (P.tumba) q.multiply(new THREE.Quaternion().setFromAxisAngle(X, P.tumba * Math.PI / 2)); else if (c.pose === 'flota') q.multiply(new THREE.Quaternion().setFromAxisAngle(Z, G(c.inclina)));
    const b = app.caj, m = new THREE.Vector3(); for (let i = 0; i < 8; i++) { V.set(i & 1 ? b.min.x : b.max.x, i & 2 ? b.min.y : b.max.y, i & 4 ? b.min.z : b.max.z).sub(app.centro).applyQuaternion(q); m.set(Math.max(m.x, Math.abs(V.x)), Math.max(m.y, Math.abs(V.y)), Math.max(m.z, Math.abs(V.z))); }
    this.mitad = m; this.plato.position.set(0, m.y + (c.pose === 'flota' ? c.altura : 0.02), 0);
  }

  // ---- Cámara ----
  get razon() { return FORMATOS[this.cfg.formato][1] || this.marco.w / this.marco.h; }
  /** Recuadro que saldrá en la foto: ocupa el hueco que dejan los paneles. */
  medir() {
    if (!this.activo) return; const w = innerWidth, h = innerHeight, limpio = this.app.ui.limpio, $ = (s) => document.querySelector(s)?.getBoundingClientRect(), p = $('#estudio'), pie = $('#pie'), ancha = w > 760; let x0 = 0, y0 = 0, x1 = w, y1 = h; if (!limpio) { x0 = ancha ? 18 : 6; y0 = ancha ? 70 : 96; x1 = ancha ? (p?.left ?? w) - 16 : w - 6; y1 = (ancha ? pie?.top ?? h : Math.min(p?.top ?? h, pie?.top ?? h)) - 12; }
    const W0 = Math.max(80, x1 - x0), H0 = Math.max(80, y1 - y0), r = FORMATOS[this.cfg.formato][1] || W0 / H0, fw = Math.min(W0, H0 * r), fh = fw / r; this.marco = { x: x0 + (W0 - fw) / 2, y: y0 + (H0 - fh) / 2, w: fw, h: fh }; this.app.rig.cuadro = r; const m = document.querySelector('#marco'); if (m) { m.style.cssText = `left:${this.marco.x}px;top:${this.marco.y}px;width:${fw}px;height:${fh}px`; m.classList.toggle('entero', fw > w - 2 && fh > h - 2); } this.app.despertar();
  }
  /** La altura del recuadro equivale siempre al ángulo de la lente: la composición no depende del tamaño de la ventana. */
  encajar(c = this.app.stage.camera) { const { x, y, w, h } = this.marco, W0 = innerWidth, H0 = innerHeight, tot = h * (W0 / H0); c.setViewOffset(tot, h, tot / 2 - (x + w / 2), h / 2 - (y + h / 2), W0, H0); }
  #casa() { const { rig } = this.app, m = this.mitad, d = POSES[this.cfg.pose].tumba ? [0.12, 1.15, -0.75] : [0.62, 0.2, -1]; rig.encuadrar([0, this.plato.position.y - (POSES[this.cfg.pose].tumba ? 0 : m.y * 0.1), 0], Math.hypot(m.x, m.z), m.y, d); rig.home.dist *= (POSES[this.cfg.pose].tumba ? 1.14 : 1) * Math.tan(G(15)) / Math.tan(G(this.app.stage.camera.fov / 2)); }
  /** Cambia la lente sin que el arma cambie de tamaño en la imagen. */
  lente(sin) { const { stage, rig } = this.app, c = stage.camera, f = THREE.MathUtils.radToDeg(2 * Math.atan(12 / this.cfg.lente)), k = Math.tan(G(c.fov / 2)) / Math.tan(G(f / 2)); c.fov = f; c.updateProjectionMatrix(); this.#casa(); if (!sin) { cancel('camara'); c.position.sub(rig.c.target).multiplyScalar(k).add(rig.c.target); } }
  reiniciar(dur) { this.#casa(); this.app.rig.reset(dur); }
  vista(id) { this.#casa(); this.app.rig.view(id); }
  /** Al mover el arma, la cámara la acompaña. */
  acompanar(y0) { const { rig, stage } = this.app, d = this.plato.position.y - y0; this.#casa(); if (!isActive('camara')) { rig.c.target.y += d; stage.camera.position.y += d; } }
  /** La perspectiva se guarda en relación con el arma y la lente, y así vale para todas. */
  get perspectiva() { const { rig, stage } = this.app; this.#casa(); const R = Math.max(this.mitad.x, this.mitad.y, this.mitad.z), o = stage.camera.position.clone().sub(rig.c.target), t = rig.c.target.clone().sub(rig.home.target).divideScalar(R), n = (v) => +v.toFixed(4), k = o.length() * Math.tan(G(stage.camera.fov / 2)) / R; return { d: o.normalize().toArray().map(n), t: t.toArray().map(n), k: n(k) }; }
  mirar(v, dur = 1) { if (!v) return; this.#casa(); const { rig, stage } = this.app, R = Math.max(this.mitad.x, this.mitad.y, this.mitad.z), t = new THREE.Vector3(...v.t).multiplyScalar(R).add(rig.home.target), q = rig.cuadro; rig.foco = null; rig.cuadro = 99; /* ya lleva su distancia */ rig.fly(t, v.d, (v.k * R) / Math.tan(G(stage.camera.fov / 2)), dur); rig.cuadro = q; }

  // ---- Ajustes ----
  poner(k, v) {
    const c = this.cfg, y = this.plato.position.y, previo = c[k]; if (RANGOS[k]) { const [a, b] = RANGOS[k]; v = Math.min(b, Math.max(a, +v)); } c[k] = v; const camara = ['lente', 'pose', 'altura', 'rota', 'inclina', 'formato', 'tamano', 'calidad', 'sigue']; if (!camara.includes(k)) c.preset = null;
    if (k === 'fondo' && (FONDOS[v].tipo === 3) !== (FONDOS[previo].tipo === 3) && v !== 'nada') c.color1 = FONDOS[v].tipo === 3 ? '#ffffff' : BASE.color1; /* el tinte de una pared no vale para un fondo liso, ni al revés */ if (k === 'luz') Object.assign(c, LUCES_FOTO[v].v); if (k === 'superficie') c.reflejo = SUPERFICIES[v].reflejo; this.aplicar(); if (k === 'lente') this.lente(); else if (k === 'pose') this.reiniciar(); else if (['altura', 'rota', 'inclina'].includes(k)) this.acompanar(y); else if (k === 'formato') { this.medir(); this.reiniciar(0.6); } this.guardar();
  }
  preset(id) { Object.assign(this.cfg, PRESETS[id].v, { preset: id }); this.aplicar(); this.guardar(); }
  /** Todo a como estaba el primer día; las configuraciones y perspectivas guardadas se conservan. */
  deSerie() { this.cfg = { ...BASE }; this.aplicar(); this.medir(); this.lente(true); this.reiniciar(); this.guardar(); }
  guardarSesion(nombre) { const s = { nombre, cfg: { ...this.cfg }, vista: this.perspectiva }, i = this.sesiones.findIndex((x) => x.nombre === nombre); i < 0 ? this.sesiones.push(s) : (this.sesiones[i] = s); this.guardar(); return i >= 0; }
  usarSesion(i) { const s = this.sesiones[i]; if (!s) return; this.cfg = { ...s.cfg }; this.aplicar(); this.medir(); this.lente(true); s.vista ? this.mirar(s.vista) : this.reiniciar(); this.guardar(); }
  guardarVista(nombre) { const s = { nombre, vista: this.perspectiva }, i = this.vistas.findIndex((x) => x.nombre === nombre); i < 0 ? this.vistas.push(s) : (this.vistas[i] = s); this.guardar(); return i >= 0; }

  // ---- Luz y dibujo ----
  #caja() {
    const c = this.cfg, L = LUCES_FOTO[c.luz]; if (!this.cajas.has(c.luz)) this.cajas.set(c.luz, entornoEstudio(this.app.stage.renderer, L)); return this.cajas.get(c.luz);
  }
  /** Sustituye a la luz de la aplicación mientras se está en el estudio. `mueve` desplaza la lámpara para las sombras suaves de la captura. */
  luzar(mueve) {
    const { app, cfg: c } = this, { stage } = app, L = LUCES_FOTO[c.luz], t = this.plato.position, o = V.copy(stage.camera.position).sub(app.rig.c.target), cam = Math.hypot(o.x, o.z) > 1e-3 ? Math.atan2(o.x, o.z) : Math.PI, frente = c.sigue ? cam : Math.PI, a = frente - G(c.giro), bajo = stage.camera.position.y < 0.05 ? -1 : 1 /* desde abajo no hay suelo: las luces también bajan */, h = G(c.alto) * bajo, K = stage.key, k = c.intensidad;
    const pon = (l, az, el, d) => { l.position.set(Math.sin(az) * Math.cos(el) * d, Math.sin(el) * d, Math.cos(az) * Math.cos(el) * d).add(t); l.target.position.copy(t); };
    pon(K, a, h, 68); if (mueve) { const d = V.copy(K.position).sub(t).normalize(), u = new THREE.Vector3().crossVectors(d, Y).normalize(), w = new THREE.Vector3().crossVectors(u, d), r = 1 + c.suave * 17; K.position.addScaledVector(u, mueve[0] * r).addScaledVector(w, mueve[1] * r); } K.color.set(L.color); K.intensity = c.clave * k; K.angle = 0.7; K.penumbra = 0.9; K.shadow.radius = mueve ? 1.5 + c.suave * 3 : 1.5 + c.suave * 7;
    pon(stage.spot, frente + G(62), G(22) * bajo, 60); stage.spot.angle = 0.8; stage.spot.penumbra = 1; stage.spot.color.set(L.lado); stage.spot.intensity = c.lateral * k; pon(stage.rim, frente + Math.PI - G(24), G(34) * bajo, 60); stage.rim.color.set(L.borde); stage.rim.intensity = c.contra * 0.45 * k;
    stage.scene.environment = this.#caja(); stage.scene.environmentRotation.y = frente; stage.scene.environmentIntensity = c.relleno * k; stage.renderer.toneMappingExposure = this.u.uExpo.value = c.exposicion; this.u.uFoco.value.set(-Math.sin(cam) * (RADIO - 62), 74 * bajo, -Math.cos(cam) * (RADIO - 62));
  }
  /** Lo que hay que preparar antes de cada imagen: fondo, reflejo y visibilidad del suelo. `caja` es el sitio de la foto en píxeles del lienzo. */
  preparar(c, caja, alto) {
    const { stage } = this.app, r = stage.renderer, u = this.u; c.updateMatrixWorld(); u.uCaja.value.set(...caja); u.uOjo.value.copy(c.position); u.uInv.value.copy(c.matrixWorld).multiply(c.projectionMatrixInverse); const sobre = c.position.y > 0.05; this.decorado.children.forEach((o) => { if (o !== this.fondo) o.layers.set(sobre ? 0 : 31); }); if (!sobre || !this.espejo.visible) return;
    const w = Math.max(2, Math.round(alto * c.aspect * 0.5)), h = Math.max(2, Math.round(alto * 0.5)); if (this.rt.width !== w || this.rt.height !== h) this.rt.setSize(w, h);
    const g = this.gemela, f = c.getWorldDirection(new THREE.Vector3()), up = new THREE.Vector3(0, 1, 0).applyQuaternion(c.quaternion); g.position.copy(c.position); g.position.y *= -1; f.y *= -1; up.y *= -1; g.up.copy(up); g.lookAt(V.copy(g.position).add(f)); g.near = c.near; g.far = c.far; g.projectionMatrix.copy(c.projectionMatrix); g.projectionMatrix.elements[8] *= -1; g.projectionMatrixInverse.copy(g.projectionMatrix).invert(); g.updateMatrixWorld(); g.matrixWorldInverse.copy(g.matrixWorld).invert();
    this.ur.uMat.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(g.projectionMatrix).multiply(g.matrixWorldInverse);
    const fondo = stage.scene.background, antes = r.getRenderTarget(), auto = r.shadowMap.autoUpdate, col = r.getClearColor(new THREE.Color()), al = r.getClearAlpha(); this.decorado.visible = false; stage.scene.background = null; r.shadowMap.autoUpdate = false; r.setClearColor(0, 0); r.setRenderTarget(this.rt); r.clear(); r.render(stage.scene, g); r.setRenderTarget(antes); r.setClearColor(col, al); r.shadowMap.autoUpdate = auto; stage.scene.background = fondo; this.decorado.visible = true;
  }
  #antesDeDibujar() {
    const { stage } = this.app, c = stage.camera, pr = stage.renderer.getPixelRatio(), m = this.marco; if (stage.resplandor) stage.resplandor.enabled = false; this.#aislar(); this.luzar(); this.preparar(c, [m.x * pr, (innerHeight - m.y - m.h) * pr, m.w * pr, m.h * pr], innerHeight * pr);
  }
  update() { if (!this.activo) return; const g = this.app.group; g.position.y = -this.app.centro.y; g.rotation.y = 0; this.encajar(); }
  /** Tras recuperar la tarjeta gráfica, los reflejos se dibujan de nuevo. */
  rehacer() { for (const t of this.cajas.values()) t.dispose(); this.cajas.clear(); }

  // ---- Captura ----
  get tamano() { return medidas(this.razon, this.cfg.tamano); }
  /**
   * Dibuja la foto aparte de la pantalla y la devuelve en un lienzo. Promedia varias pasadas moviendo un poco cámara y lámpara
   * (bordes limpios y sombras que se difuminan con la distancia) y, si es muy grande, la hace por trozos.
   */
  async capturar(ancho, avance) {
    if (this.ocupado) return null; this.ocupado = true; const { app, cfg } = this, { stage } = app, r = stage.renderer, cam = stage.camera, [w, h] = ancho ? medidas(this.razon, ancho) : this.tamano, nada = cfg.fondo === 'nada', n = cfg.calidad, max = Math.min(3840, r.capabilities.maxTextureSize - 512), lienzo = document.createElement('canvas'), M = trozos(w, h, max).length > 1 ? 96 : 0; lienzo.width = w; lienzo.height = h; const x = lienzo.getContext('2d'); if (!x) { this.ocupado = false; throw new Error('Sin memoria para la imagen'); }
    const copia = cam.clone(), espera = () => new Promise((f) => setTimeout(f)); copia.position.copy(cam.position); copia.quaternion.copy(cam.quaternion); await this.listo(); let suma, sale, comp, q;
    try {
      const lista = trozos(w, h, max), tw = Math.max(...lista.map((t) => t[2])) + 2 * M, th = Math.max(...lista.map((t) => t[3])) + 2 * M, op = { depthBuffer: false, type: THREE.HalfFloatType }; suma = new THREE.WebGLRenderTarget(tw, th, op); sale = new THREE.WebGLRenderTarget(tw, th, { depthBuffer: false });
      comp = stage.cadena(tw, th, { ao: !!stage.q.ao && !nada, bloom: false, msaa: n > 1 ? 0 : 4 }, copia); if (nada) comp.insertPass(new Despega(), comp.passes.length - 1); comp.renderToScreen = false; q = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: { t: { value: null }, k: { value: 1 } }, vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: `uniform sampler2D t; uniform float k; varying vec2 u; void main(){ vec4 c=texture2D(t,u); gl_FragColor=${nada ? 'vec4(c.rgb*c.a,c.a)' : 'vec4(c.rgb,1.)'}*k; }`, depthTest: false, depthWrite: false, transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor }));
      const fin = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: { t: { value: suma.texture } }, vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: `uniform sampler2D t; varying vec2 u; void main(){ vec4 c=texture2D(t,u); gl_FragColor=${nada ? 'vec4(c.a>.0005?c.rgb/c.a:vec3(0.),c.a)' : 'vec4(c.rgb,1.)'}; }`, depthTest: false, depthWrite: false, blending: THREE.NoBlending })), tot = h * copia.aspect, col = r.getClearColor(new THREE.Color()), al = r.getClearAlpha();
      let hechas = 0; for (const [ox, oy, lw, lh] of lista) {
        r.setRenderTarget(suma); r.setClearColor(0, 0); r.clear(); r.setClearColor(col, al);
        for (let i = 0; i < n; i++) {
          const j = (b) => { let f = 1, s = 0, v = i + 1; while (v) { f /= b; s += f * (v % b); v = Math.floor(v / b); } return s; }, dx = n > 1 ? j(2) - 0.5 : 0, dy = n > 1 ? j(3) - 0.5 : 0, rr = Math.sqrt((i + 0.5) / n), aa = i * 2.39996; copia.setViewOffset(tot, h, tot / 2 - w / 2 + ox - M + dx, oy - M + dy, tw, th);
          const fondo = stage.scene.background, luz = r.getClearAlpha(); this.luzar(n > 1 ? [Math.cos(aa) * rr, Math.sin(aa) * rr] : null); this.ur.uSemilla.value = i; const aspecto = copia.aspect; copia.aspect = tw / th; copia.updateMatrixWorld(); this.preparar(copia, [M - ox, th - M - (h - oy), w, h], th); copia.aspect = aspecto; if (nada) { stage.scene.background = null; this.fondo.visible = false; r.setClearColor(0, 0); }
          this.#aislar(); comp.render(0); stage.scene.background = fondo; if (nada) this.fondo.visible = true; r.setClearColor(col, luz); q.material.uniforms.t.value = comp.readBuffer.texture; q.material.uniforms.k.value = 1 / n; r.setRenderTarget(suma); const auto = r.autoClear; r.autoClear = false; q.render(r); r.autoClear = auto; r.setRenderTarget(null); hechas++; avance?.(hechas / (n * lista.length)); if (i % 2) await espera(); if (!this.activo) return null;
        }
        r.setRenderTarget(sale); fin.render(r); r.setRenderTarget(null); const datos = new Uint8ClampedArray(lw * lh * 4); await r.readRenderTargetPixelsAsync(sale, M, th - M - lh, lw, lh, datos); if (!this.activo) return null; const fila = lw * 4, img = new ImageData(lw, lh); for (let y = 0; y < lh; y++) img.data.set(datos.subarray((lh - 1 - y) * fila, (lh - y) * fila), y * fila); x.putImageData(img, ox, oy); await espera();
      }
      fin.material.dispose(); fin.dispose(); return lienzo;
    } finally { r.setRenderTarget(null); q?.material.dispose(); q?.dispose(); suma?.dispose(); sale?.dispose(); if (comp) { comp.passes.forEach((p) => p.dispose?.()); comp.dispose(); } this.ur.uSemilla.value = 0; this.ocupado = false; app.last = performance.now(); app.fps = 60; app.justo = app.lento = 0; app.despertar(); }
  }
  /** Espera a que estén puestas las texturas elegidas. */
  async listo() { await Promise.all(this.tex.values()); await new Promise((f) => setTimeout(f)); }
}
