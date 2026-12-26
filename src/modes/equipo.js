// Accesorios, calibre y munición de las armas que los admiten.
import { guardar } from '../core/guardado.js';
import * as THREE from 'three';
import { W } from '../data/activa.js';
import { tween, cancel, ease } from '../core/tween.js';
import { sonido } from '../core/audio.js';
import { LATON } from '../core/model.js';
const K = `sim19x.equipo.${W.id}`;
export class Equipo {
  constructor(app) {
    this.app = app; this.valor = Object.fromEntries(W.equipo.map((e) => [e.id, e.valor])); this.bala = {}; this.calibre = null; this.marcas = [];
    try { const g = JSON.parse(localStorage.getItem(K)) ?? {}; for (const e of W.equipo) if (e.opciones.some(([v]) => v === g[e.id])) this.valor[e.id] = g[e.id]; } catch { /* sin ajustes guardados */ }
    // Las piezas que se pliegan giran juntas alrededor de la bisagra
    this.ejes = (W.pliegue?.piezas ?? []).map((id) => { const p = app.parts.get(id), g = new THREE.Group(), n = p.nodo; g.position.set(...W.pliegue.eje).multiplyScalar(W.E); for (const c of [...n.children]) { g.add(c); c.position.sub(g.position); } n.add(g); return { p, g }; });
    // La culata deslizante corre por su tubo
    this.corren = (W.desliza?.piezas ?? []).map((id) => { const p = app.parts.get(id), g = new THREE.Group(), n = p.nodo; g.add(...n.children); n.add(g); return { p, g }; });
    this.hojas = Object.entries(W.hojas).map(([id, [nodo, giro, eq = 'miras', plegado = 'plegadas', eje = 'z']]) => ({ p: app.parts.get(id), g: app.parts.get(id).root.getObjectByName(nodo), giro, eq, plegado, eje }));
    this.palancas = ['giro_der', 'giro_izq', 'giro_seguro', 'giro_montar'].map((n) => app.parts.get('selector')?.root.getObjectByName(n)).filter(Boolean);
    app.group.traverse((o) => { if (/^cal_/.test(o.name) && !/_malla$/.test(o.name)) this.marcas.push(o); });
  }
  get opcionales() { return W.piezas.filter((p) => p.opcional).map((p) => p.id); }
  get silenciado() { return this.valor.boca === 'silenciador'; }
  /** Munición elegida para el calibre del cargador puesto. */
  get municion() { const l = W.municion?.[this.calibre]; return l?.find((m) => m.id === this.bala[this.calibre]) ?? l?.[0] ?? { golpe: 1, tono: 1, vol: 1, nombre: '9 mm' }; }
  /** Una pieza está montada si no es intercambiable o si es la elegida. */
  montada(id) { const ex = W.exige?.[id]; if (ex) return Object.entries(ex).every(([k, l]) => l.includes(this.valor[k])); /* pieza propia de una versión */ const con = W.juntas?.[id]; if (con) return this.montada(con); /* pieza que va siempre con otra */ for (const e of W.equipo) if (e.opciones.some(([v]) => v === id && this.app.parts.has(id))) return this.valor[e.id] === id; return true; }
  mostrar() { for (const p of this.app.parts.values()) if (!['selector', 'cargador', 'base'].includes(p.id)) p.root.visible = this.montada(p.id); }
  /** Lo que se adelanta la boca en las versiones de cañón más largo. */
  get alarga() { return (W.alarga?.[this.valor.version] ?? 0) * W.E; }
  /** Un cargador corto solo sirve en su versión. */
  cabe(s) { return !s.solo || s.solo.includes(this.valor.version); }
  /** Primer cargador que entra en la versión elegida, si no sirve el pedido. */
  apto(id) { const l = W.CARGADORES, s = l.find((c) => c.id === id); return !s || this.cabe(s) ? id : l.find((c) => this.cabe(c)).id; }
  /** Accesorios que trae o que necesita la última elección. */
  #casar(id) { if (W.trae && id === 'version') { Object.assign(this.valor, W.trae[this.valor.version]); const t = W.tonos?.[this.valor.version]; if (t && !t.includes(this.valor.acabado)) this.valor.acabado = t[0]; /* color de fábrica de esa versión */ } for (const [a, v, b, l] of W.necesita ?? []) if (this.valor[a] === v && !l.includes(this.valor[b])) { if (id === a) { this.valor[b] = l[0]; if (b === 'version') Object.assign(this.valor, W.trae[l[0]], { [a]: v }); } else this.valor[a] = ''; } }
  /** Cambia a la versión en la que entra el cargador. */
  paraCargador(s) { if (this.cabe(s)) return; this.valor.version = s.solo[0]; this.#casar('version'); this.guardar(); this.aplicar(0); }
  /** Coloca culata y miras según lo elegido. */
  aplicar(dur = 0) {
    this.mostrar(); this.#pintar(); for (const [n, [eq, v]] of Object.entries(W.nodosDe ?? {})) this.app.group.traverse((o) => { if (o.name === n) o.visible = this.valor[eq] === v; }); this.app.lanza?.revisar(); const pl = this.valor.culata === 'plegada' ? Math.PI : 0, gira = W.pliegue?.gira ?? 'y';
    if (this.ejes.length && Math.abs(this.ejes[0].g.rotation[gira] - pl) > 1e-3) { const a = this.ejes[0].g.rotation[gira], fin = () => { for (const { p } of this.ejes) p.recentrar(); this.app.medir(); }; const pon = (k) => { for (const { g } of this.ejes) g.rotation[gira] = a + (pl - a) * k; }; if (dur) { sonido.pliegue(); tween(dur, pon, { key: 'pliegue', onDone: fin }); } else { cancel('pliegue'); pon(1); fin(); } }
    if (this.corren.length) { const b = this.valor[W.desliza.eq] === W.desliza.valor ? W.desliza.dx * W.E : 0, a = this.corren[0].g.position.x, fin = () => { for (const { p } of this.corren) p.recentrar(); this.app.medir(); }, pon = (k) => { for (const { g } of this.corren) g.position.x = a + (b - a) * k; }; cancel('desliza'); if (Math.abs(a - b) > 1e-3) { if (dur) { sonido.pliegue(); tween(dur, pon, { key: 'desliza', onDone: fin }); } else { pon(1); fin(); } } }
    for (const h of this.hojas) { const a = h.g.rotation[h.eje], b = this.valor[h.eq] !== h.plegado ? 0 : h.giro, key = `hoja:${h.g.name}`; cancel(key); if (Math.abs(a - b) < 1e-3) continue; const grande = h.eq !== 'miras', fin = () => { if (grande) { h.p.recentrar(); this.app.medir(); } }; if (dur && grande) sonido.pliegue(); if (dur) tween(dur * 0.7, (k) => (h.g.rotation[h.eje] = a + (b - a) * k), { key, easing: grande ? ease.inOut : ease.back, onDone: fin }); else { h.g.rotation[h.eje] = b; fin(); } }
  }
  /** Color del acabado elegido. El de serie es el del propio modelo: no se toca. */
  #pintar() { const A = W.acabados; if (!A) return; const v = this.valor.acabado, serie = W.equipo.find((e) => e.id === 'acabado').valor; if (!A.material) return this.#pintarVarios(A, v); for (const p of this.app.parts.values()) for (const { material: m } of p.meshes) { if (m.name !== A.material) continue; const c = (m.userData.serie ??= m.color.clone()); v === serie ? m.color.copy(c) : m.color.setHex(A[v]).multiplyScalar(/_uso$/.test(m.name) ? 1.5 : 1); } }
  /** Acabados que cambian varios materiales, o uno distinto según la pieza: [color, metal, rugosidad]. */
  #pintarVarios(A, v) {
    for (const p of this.app.parts.values()) for (const { material: m } of p.meshes) { const n = m.name, e = W.tintes?.[this.valor.version]?.[n]?.[p.id] ?? W.piezasAcabado?.[v]?.[n]?.[p.id] ?? A[v]?.[n]; if (!e && !m.userData.serie) continue; const c = (m.userData.serie ??= [m.color.clone(), m.metalness, m.roughness]); if (e) m.color.setHex(e[0]); else m.color.copy(c[0]); [m.metalness, m.roughness] = (e ?? c).slice(1); }
  }
  elegir(id, v) {
    const e = W.equipo.find((q) => q.id === id); if (!e?.opciones.some(([o]) => o === v) || this.valor[id] === v) return; const { app } = this; if (app.sel) app.select(null); app.disparo.parar(true); /* cambiar un accesorio ni desatasca ni carga */ this.valor[id] = v; if ((W.mirilla || W.mirasAuto) && id === 'visor') this.valor.miras = v ? 'plegadas' : 'levantadas'; /* sin mira telescópica se apunta con las de hierro */ this.#casar(id); this.guardar(); this.aplicar(0.5); if (app.montaje && !this.cabe(app.montaje.spec)) app.montar(this.apto(app.cargador));
    for (const [base, l] of Object.entries(W.pide ?? {})) { // accesorios que necesitan los carriles de otra pieza
      const g = W.equipo.find((q) => q.opciones.some(([o]) => o === base)); if (l.includes(v)) this.valor[g.id] = base; else if (id === g.id && v !== base) for (const q of W.equipo) if (l.includes(this.valor[q.id])) this.valor[q.id] = ''; this.guardar(); this.aplicar(0.5);
    }
    const p = app.parts.get(v); if (p) { sonido.encaje(); p.flash(LATON, 0.9); } else if (!v) sonido.sacar(); else if (W.exige && id !== 'acabado') sonido.encaje(); if (app.linterna && !this.montada('linterna')) app.setLinterna(false); app.medir(); app.encuadreSuave(); app.mira?.revisar(); app.lanza?.revisar(); app.ui.refresh();
  }
  guardar() { guardar(K, JSON.stringify(this.valor)); }
  /** El cargador manda sobre el calibre: cambia los rótulos y la munición. */
  calibrar(spec) { const c = spec.cal ?? '9mm'; this.calibre = c; for (const o of this.marcas) o.visible = o.name.slice(4).split('_').includes(c); this.app.disparo?.vestir(); if (W.acabados && !W.acabados.material) this.#pintar(); /* el cargador recién puesto toma el color del arma */ }
  cargarBala(id, cal = this.calibre) { this.bala[cal] = id; for (const m of [...this.app.montajes.values(), ...(this.app.coleccion?.lista.map((c) => c.m) ?? [])]) if (m.tipo && m.spec.cal === cal) { const b = W.municion[cal].find((q) => q.id === id); m.tipo(b.tipo, b); }; this.app.disparo.vestir(); this.app.ui.refresh(); }
  /** Desamartillador: la palanca baja un momento más allá de su posición de fuego y vuelve sola. */
  abatir() { const l = this.palancas, z = W.MODOS[this.app.modo].giro; tween(0.42, (k) => { for (const g of l) g.rotation.z = z + W.abatible * Math.sin(Math.PI * Math.min(1, k)); }, { key: 'abatir', onDone: () => { for (const g of l) g.rotation.z = z; } }); }
  girar(modo, dur = 0) { const { giro, giros } = W.MODOS[modo], eje = W.ejeGiro ?? 'z'; for (const g of this.palancas) { const a = g.rotation[eje], b = giros ? giros[g.name] : giro; if (b === undefined) continue; /* en la Beretta 93R, selector y seguro son palancas distintas */ tween(dur, (k) => (g.rotation[eje] = a + (b - a) * k), { key: `palanca:${g.name}`, easing: ease.back }); } }
  /** Para el rompecabezas: solo las piezas de serie y desplegadas. */
  deSerie(v) { if (v) { this.app.visor?.reponer(); this.antes ??= this.valor; this.valor = Object.fromEntries(W.equipo.map((e) => [e.id, e.valor])); } else if (this.antes) { this.valor = this.antes; this.antes = null; } else return; this.aplicar(0); if (!v && !this.cabe(this.app.montaje.spec)) this.app.montar(this.apto(this.app.cargador)); }
}
