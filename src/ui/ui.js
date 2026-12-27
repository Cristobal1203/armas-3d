import { efectoDe } from '../data/efectos.js';
import { VISTAS } from '../core/camera.js';
import { LUCES } from '../core/stage.js';
import { DIFICULTADES, reloj } from '../modes/score.js';
import { leerRecords, guardarRecord } from '../core/records.js';
import { setSound } from '../core/audio.js';
import { FALLOS } from '../modes/disparo.js';
import { W } from '../data/activa.js';
import { PLAN } from '../modes/orden.js';
import { fichaMunicion } from './municion.js';
import { PanelMision } from './mision.js';
import { PanelEstudio } from './estudio.js';
import { gramos, energia } from '../data/municiones.js';
const { MODOS, CARGADORES } = W;

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const num = (n) => Math.round(n).toLocaleString('es-ES');

export class UI {
  constructor(app) {
    this.app = app; this.root = $('#ui'); this.dif = 'aprendiz'; document.title = `${W.titulo} en 3D`; const parts = [...app.parts.values()], grupos = [...new Set(parts.map((p) => p.grupo))];
    this.root.innerHTML = `
<main id="menu">
  <h1 style="--n:${W.titulo.split(' ')[0].length}">${W.titulo.split(' ')[0]}</h1>
  <p>${W.lema}</p>
  <nav>
    <button data-ir="exhibicion"><b>Exhibición</b><span>El modelo completo, con cámara libre</span></button>
    <button data-ir="mira"><b>Primera persona</b><span>Su campo de tiro, con misión y extras</span></button>
    <button data-ir="despiece"><b>Despiece 3D</b><span>${parts.filter((p) => !(W.exige && p.opcional)).length} piezas suspendidas y etiquetadas</span></button>
    <button data-ir="cargadores"><b>Cargadores</b><span>${CARGADORES.length} modelos que se desarman y se ponen en el arma</span></button>
    <button data-ir="reconstruccion"><b>Reconstrucción</b><span>Encaja cada pieza en su silueta</span></button>
    <button data-ir="estudio"><b>Estudio fotográfico</b><span>Luces, fondos y fotos en PNG</span></button>
  </nav>
  <div class="enlaces"><button class="texto" data-c="catalogo">Cambiar de arma</button><button class="texto" data-panel="ajustes">Ajustes de imagen y luz</button></div>
</main>
<div id="marco" aria-hidden="true"></div>
<header id="barra">
  <button id="volver" title="Volver al menú">${W.titulo}</button>
  <nav aria-label="Modo">${[['exhibicion', 'Exhibición'], ['mira', 'Primera persona'], ['despiece', 'Despiece 3D'], ['cargadores', 'Cargadores'], ['reconstruccion', 'Reconstrucción'], ['estudio', 'Estudio']].map(([k, n]) => `<button data-ir="${k}">${n}</button>`).join('')}</nav>
  <div><button data-c="catalogo">Cambiar de arma</button><button data-panel="ajustes">Ajustes</button><button id="completa">Pantalla completa</button></div>
</header>
<section id="paso" aria-live="polite" hidden></section>
<aside id="piezas" aria-label="Componentes"><h2></h2><div id="lista-mag"></div><div id="lista-arma">${grupos.map((g) => `<section><h3>${g}</h3>${parts.filter((p) => p.grupo === g).map((p) => `<button data-pieza="${p.id}"><i></i>${p.nombre}</button>`).join('')}</section>`).join('')}</div></aside>
<section id="marcador" aria-label="Progreso"><div class="pista"><b></b></div><dl><div><dt>Piezas</dt><dd id="m-piezas"></dd></div><div id="m-reloj"><dt>Tiempo</dt><dd></dd></div><div><dt>Puntos</dt><dd id="m-puntos"></dd></div><div><dt>Fallos</dt><dd id="m-fallos"></dd></div></dl></section>
<button id="b-mostrar" title="Tecla O o Escape">Mostrar texto</button>
<aside id="ficha" aria-live="polite"><button id="b-ficha" title="Cerrar la ficha">Cerrar</button><h2></h2><p class="acabado"></p><p class="desc"></p><div class="mas"><h3>Para qué sirve</h3><p class="funcion"></p><h3>Datos</h3><dl class="datos"></dl></div><div id="lectura"><div><span>Distancia</span><b></b></div><div><span>Giro</span><b></b></div></div><div class="acciones"><button data-f="enderezar" class="fuerte">Enderezar</button><button data-f="colocar">Colócala por mí</button><button data-f="seguro" title="Empuja el gatillo sin tocar la lengüeta">Probar el seguro</button><button data-f="centrar">Centrar cámara</button><button data-f="devolver">Devolver a la mesa</button><button data-f="soltar">Soltar</button></div></aside>
<aside id="estudio" aria-label="Estudio fotográfico"></aside><div id="revelado" role="status" hidden><span>Haciendo la foto</span><i><b></b></i></div>
<footer id="pie">
  <div id="controles"></div>
  <div id="vistas" role="group" aria-label="Vistas de cámara">${Object.entries(VISTAS).map(([k, [n]]) => `<button data-vista="${k}">${n}</button>`).join('')}<button data-vista="canon" id="b-canon" title="Mira por la boca: con un cartucho en la recámara se ve la bala">Por el cañón</button><button data-z="0.72" title="Tecla +, o la rueda sobre el punto que quieras ver">Acercar</button><button data-z="1.4" title="Tecla −">Alejar</button><button data-vista="reset" class="fuerte">Vista original</button><button id="b-etiquetas" title="Tecla T">Etiquetas</button><button id="b-limpio" title="Tecla O">Ocultar texto</button></div>
</footer>
<div id="mano" hidden><i></i><span>Arrástrala hasta su silueta</span></div><section id="equipo" aria-label="Accesorios y munición"></section><section id="mision" aria-label="Misión"></section><div id="sumas" aria-hidden="true"></div><div id="logro" role="status"></div><div id="blanco"></div><div id="globo"></div><div id="aviso" role="status"></div>
<div id="velo"><section id="dialogo" role="dialog" aria-modal="true"></section></div>
<aside id="ajustes" aria-label="Ajustes"></aside>`;
    this.root.addEventListener('click', (e) => this.#click(e)); this.root.addEventListener('dblclick', (e) => { const b = e.target.closest('[data-pieza]'); if (b) app.focus(app.parts.get(b.dataset.pieza)); const m = e.target.closest('[data-pieza-mag]'), q = m && app.coleccion.activo?.partes.find((x) => x.id === m.dataset.piezaMag); if (q) app.focus(q); });
    this.root.addEventListener('pointerdown', (e) => { app.arrastroLista = false; if (e.button === 0 && e.target.closest('[data-tirar]')) return app.disparo.apretar(); const b = e.target.closest('[data-pieza]'); if (b && !b.disabled && app.mode === 'reconstruccion') { e.preventDefault(); app.lista = { p: app.parts.get(b.dataset.pieza), x: e.clientX, y: e.clientY }; } });
    new ResizeObserver(() => this.#hueco()).observe($('#pie')); addEventListener('resize', () => this.#hueco());
    this.root.addEventListener('input', (e) => this.#input(e)); this.mision = new PanelMision(app, (h, f) => this.#dialogo(h, f)); this.estudio = new PanelEstudio(app, (h, f) => this.#dialogo(h, f)); this.root.addEventListener('submit', (e) => { e.preventDefault(); this.estudio.enviar(e.target); }); document.addEventListener('fullscreenchange', () => ($('#completa').textContent = document.fullscreenElement ? 'Salir de pantalla completa' : 'Pantalla completa')); this.#ajustes();
  }
  get modal() { return $('#velo').classList.contains('on'); }

  #click(e) {
    const b = e.target.closest('button'), { app } = this; if (e.target.id === 'velo' && !this.fijo) return this.escape(); if (!b) return; const d = b.dataset, P = app.puzzle;
    if (d.ir) return this.#ir(d.ir); if (b.id === 'volver') return this.#salir(() => app.menu());
    if (d.foto) return this.estudio.clic(d); if (d.panel) { $('#ajustes').classList.toggle('on'); return this.#ajustes(); }
    if (b.id === 'completa') return this.#completa();
    if (b.id === 'b-etiquetas') return this.etiquetas(); if (b.id === 'b-limpio' || b.id === 'b-mostrar') return this.limpiar(); if (b.id === 'b-ficha') { this.cerrada = this.dato; return this.refresh(); }
    if (d.mag) return app.coleccion.ver(d.mag); if (d.piezaMag) { const p = app.coleccion.activo?.partes.find((q) => q.id === d.piezaMag); return p && app.select(app.sel === p ? null : p); } if (d.z) return app.mode === 'estudio' ? app.rig.escalar(+d.z, 2) : app.acercar(+d.z);
    if (d.pieza) { if (app.arrastroLista) { app.arrastroLista = false; return; } const p = app.parts.get(d.pieza); return app.select(app.sel === p ? null : p); }
    if (d.vista) return app.mode === 'estudio' ? (d.vista === 'reset' ? app.foto.reiniciar() : app.foto.vista(d.vista)) : d.vista === 'reset' ? (app.mode === 'cargadores' ? app.coleccion.ver(app.coleccion.activo?.spec.id) : app.rig.reset()) : app.vista(d.vista);
    if (d.f) { const p = app.sel; if (!p) return; if (d.f === 'seguro') return app.disparo.probarSeguro(); if (d.f === 'centrar') app.focus(p); if (d.f === 'enderezar') P.enderezar(p); if (d.f === 'colocar') P.colocar(p); if (d.f === 'devolver') P.devolver(p); if (d.f === 'soltar') P.soltar(p); return; }
    if (d.tirar !== undefined) { if (!e.detail) { app.disparo.apretar(); app.disparo.soltar(); } return; }   // teclado: Intro
    if (d.modoTiro) return app.setModo(d.modoTiro, true); if (d.eq) { const [k, v] = d.eq.split(':'); return app.equipo.elegir(k, v ?? ''); } if (d.bala) return app.equipo.cargarBala(d.bala);
    if (d.mun) { app.equipo.cargarBala(d.mun, this.munCal); return this.municion(this.munCal); } if (d.munCal) return this.municion(d.munCal);
    if (d.c) return ({ verarmado: () => app.armado.empezar(false), verdesarmado: () => app.armado.empezar(true), pararmado: () => app.armado.parar(), municion: () => this.municion(), lanza: () => app.lanza.disparar(), cargalanza: () => app.lanza.recargar(), laser: () => app.accesorios.encender(), zoom: () => app.accesorios.cambiar(), catalogo: () => this.#salir(() => (location.href = location.pathname)), bandeja: () => { if (app.coleccion.puesta) { app.bandeja(false); app.encuadreSuave(); } else { app.select(null); app.bandeja(true); this.aviso('Tira del cargador del arma hacia abajo y sube otro de la mesa.', 5000); } this.refresh(); }, montar: () => app.manos.montar(), fijar: () => app.manos.fijar(), lento: () => { const v = (app.disparo.lento = !app.disparo.lento); this.aviso(v ? 'Cámara lenta: mantén pulsado el gatillo y mira cómo la corredera lo devuelve hacia delante en cada tiro.' : 'Velocidad normal.', 5000); this.refresh(); }, martillo: () => app.manos.alternarMartillo(), equipo: () => { this.eq = !this.eq; this.refresh(); }, apuntar: () => app.mira.apuntar(), blanco: () => app.mira.limpiar(), pausa: () => this.mision.pausa(), terminar: () => app.mira.terminar(), quitamag: () => app.setCargador(!app.conCargador), selector: () => app.setSelector(!app.conSelector), abrirmag: () => { const id = app.cargador; app.cargadores(); app.coleccion.ver(id); }, reto: () => app.coleccion.empezarReto(), auto: () => { if (app.mode === 'cargadores') app.coleccion.gira = !app.coleccion.gira; else app.auto = !app.auto; this.refresh(); }, luz: () => app.setLinterna(!app.linterna), tapas: () => app.visor.tapar(), punto: () => app.visor.encender(), brillomas: () => app.visor.brillo(1), brillomenos: () => app.visor.brillo(-1), juntar: () => app.juntar(), recargar: () => app.recargar(), desarmar: () => app.coleccion.desarmar(), armar: () => app.coleccion.armar(), todos: () => app.coleccion.ver(null), poner: () => { app.ponerCargador(app.coleccion.activo.spec.id); app.exhibicion(); }, abrir: () => app.abrir(), mano: () => P.setTool('mano'), mover: () => P.setTool('mover'), girar: () => P.setTool('girar'), pista: () => P.pista(), camara: () => { this.cam = !this.cam; this.refresh(); }, reiniciar: () => this.#salir(() => app.empezar(app.dif), 'Reiniciar'), ayuda: () => this.#ayuda() })[d.c]();
    if (d.g) { const [x, g] = d.g.split(','); return P.girar(x, +g); }
    if (d.dif) { this.dif = d.dif; return this.#preparar(); }
    if (d.d) return ({ empezar: () => { this.cerrar(); app.empezar(this.dif); }, cancelar: () => { this.cerrar(); app.exhibicion(); }, seguir: () => this.cerrar(), remision: () => { this.cerrar(); app.mira.limpiar(); }, resultado: () => { this.cerrar(); app.mira.terminar(); }, menu: () => { this.cerrar(); app.menu(); }, otra: () => { this.cerrar(); app.empezar(app.dif); }, nivel: () => { this.cerrar(); app.prepararReto(); }, ver: () => { this.cerrar(); app.exhibicion(); }, si: () => { const f = this.pend; this.cerrar(); f?.(); } })[d.d]();
    if (d.fallos) { app.cfg.fallos = d.fallos; app.save(); return this.#ajustes(); } if (d.provoca) { $('#ajustes').classList.remove('on'); if (!app.tirando) app.exhibicion(); return app.disparo.provocar(d.provoca); }
    if (d.q) { app.cfg.calidad = d.q; app.cfg.manual = true; app.applyQuality(); app.save(); return this.#ajustes(); }
    if (d.l) { app.setLight(d.l); return this.#ajustes(); }
    if (d.cerrar !== undefined) $('#ajustes').classList.remove('on');
  }
  get limpio() { return document.body.classList.contains('limpio'); }
  /** Oculta todos los textos y paneles para mirar solo las piezas. */
  limpiar(v = !this.limpio) { if (v === this.limpio) return; document.body.classList.toggle('limpio', v); if (v) $('#ajustes').classList.remove('on'); this.app.foto.medir(); $(v ? '#b-mostrar' : '#b-limpio').focus({ preventScroll: true }); }
  /** Muestra u oculta los nombres flotantes; se recuerda. */
  etiquetas(v = this.app.cfg.etiquetas === false) { this.app.cfg.etiquetas = v; this.app.save(); this.refresh(); }
  /** Algunos visores integrados ignoran la petición sin dar error: si en un momento no ha entrado, se explica. */
  #completa() {
    if (document.fullscreenElement) return document.exitFullscreen(); const no = () => { if (!document.fullscreenElement) this.aviso(`Aquí no se puede. Abre ${location.host} en tu navegador para usar la pantalla completa.`, 6000); };
    if (!document.documentElement.requestFullscreen) return no(); document.documentElement.requestFullscreen().catch(no); setTimeout(no, 1500);
  }
  #hueco() { this.app.foto?.medir(); $('#piezas').style.bottom = innerWidth > 760 ? `${$('#pie').offsetHeight + 28}px` : ''; }
  #input(e) {
    const t = e.target, { app } = this;
    if (t.dataset.fotoIn) return this.estudio.entrada(t); if (t.id === 'sep') return app.setSep(+t.value); if (t.id === 'cargador') { app.ponerCargador(t.value); return t.blur(); } if (t.id === 'sep-mag') return app.coleccion.separar(+t.value, 0); if (t.id === 'n-mag') { app.coleccion.cartuchos(+t.value); $('#n-ver').textContent = t.value; return this.#panel(); } if (t.dataset.luz) { app.stage.aplicarLuz({ [t.dataset.luz]: +t.value }); return app.save(); }
    if (t.dataset.op) { const k = t.dataset.op; app.cfg[k] = t.checked; if (k === 'sonido') setSound(t.checked); if (['sombras', 'ao', 'bloom'].includes(k)) app.applyQuality(); app.save(); this.refresh(); }
  }
  #ir(m) { const { app } = this; if (m === app.mode || (m === 'reconstruccion' && app.mode === 'preparar')) return; this.#salir(() => (m === 'reconstruccion' ? app.prepararReto() : m === 'mira' ? app.primera() : app[m]())); }
  #salir(f, verbo = 'Abandonar') {
    const P = this.app.puzzle; if (this.app.mode !== 'reconstruccion' || P.estado !== 'jugando' || !P.puestas) { this.cerrar(); return f(); }
    this.pend = f; this.#dialogo(`<h2>¿${verbo} el desafío?</h2><p>Perderás las ${P.puestas} piezas que ya has colocado.</p><div class="acciones"><button data-d="seguir" class="fuerte">Seguir jugando</button><button data-d="si">${verbo}</button></div>`);
  }
  /** Ficha del cartucho del cargador puesto, o de otro calibre del arma. */
  municion(cal) { const { app } = this, act = app.mode === 'cargadores' ? app.coleccion.activo?.spec.cal : null, c = cal ?? act ?? app.equipo.calibre; if (!['exhibicion', 'mira', 'despiece', 'cargadores'].includes(app.mode)) return; this.munCal = c; const l = W.municion[c]; const otra = $('#velo').classList.contains('on'), y = $('#velo').scrollTop, foco = document.activeElement?.dataset?.mun; this.#dialogo(fichaMunicion(c, l.find((b) => b.id === app.equipo.bala[c]) ?? l[0])); $('#velo').scrollTop = otra ? y : 0; if (foco) $(`[data-mun="${foco}"]`)?.focus({ preventScroll: true }); }
  #dialogo(html, fijo = false) { this.app.disparo?.soltar(); /* con un aviso delante no se sigue disparando */ this.fijo = fijo; $('#dialogo').innerHTML = html; $('#velo').classList.add('on'); $('#dialogo .fuerte')?.focus({ preventScroll: true }); }
  cerrar() { $('#velo').classList.remove('on'); this.pend = null; }
  escape() { if (this.limpio && !this.modal) return this.limpiar(false); if ($('#ajustes').classList.contains('on')) return $('#ajustes').classList.remove('on'); if (this.modal) { if (this.app.mode === 'preparar') { this.cerrar(); return this.app.exhibicion(); } if (!this.fijo) this.cerrar(); return; } this.app.select(null); }

  async #preparar() {
    const pinta = (r) => { const m = r?.filter((x) => x.dif === this.dif).slice(0, 3); this.#dialogo(`<h2>Reconstrucción</h2><p>Arrastra cada pieza hasta su silueta flotante. Si te atascas, pide una pista o deja que se coloque sola. ${this.app.cfg.orden !== false ? 'El orden y la forma de entrar de cada pieza siguen el manual del arma.' : 'En orden libre puedes empezar por la que quieras.'}</p>
<div class="niveles">${Object.entries(DIFICULTADES).map(([k, d]) => `<button data-dif="${k}" aria-pressed="${k === this.dif}"><b>${d.nombre}</b><span>${d.detalle}</span></button>`).join('')}</div>
<label class="op"><input type="checkbox" data-op="cronometro" ${this.app.cfg.cronometro ? 'checked' : ''}><span>Jugar con cronómetro</span></label>
<label class="op"><input type="checkbox" data-op="orden" ${this.app.cfg.orden !== false ? 'checked' : ''}><span>Seguir el orden del manual</span></label>
<h3>Mejores marcas en ${DIFICULTADES[this.dif].nombre}</h3>${this.#tabla(m)}
<div class="acciones"><button data-d="empezar" class="fuerte">Empezar</button><button data-d="cancelar">Cancelar</button></div>`); };
    pinta(this.recs); this.recs = await leerRecords(); if (this.app.mode === 'preparar') pinta(this.recs);
  }
  #tabla(m) { return m?.length ? `<ol class="marcas">${m.map((x) => `<li><b>${num(x.puntos)}</b><span>${x.tiempo == null ? 'sin cronómetro' : reloj(x.tiempo)}</span><span>${Math.round(x.precision * 100)} % de precisión</span></li>`).join('')}</ol>` : '<p class="vacio">Todavía no hay marcas. La primera será la tuya.</p>'; }
  #ayuda() {
    this.#dialogo(`<h2>Controles</h2><dl class="teclas"><dt>Arrastrar una pieza</dt><dd>Moverla, desde la mesa o desde la lista</dd><dt>Rueda al arrastrar</dt><dd>Girarla; con Mayús la inclinas</dd><dt>Espacio</dt><dd>Enderezarla (máximo la mitad de su precisión)</dd><dt>H</dt><dd>Pedir una pista, sin penalización</dd><dt>Q E · W S · A D</dt><dd>Girarla 15° en cada eje, también mientras la arrastras</dd><dt>1 · 2 · 3</dt><dd>Mano, mover por ejes, girar libremente</dd><dt>Clic izquierdo en el fondo</dt><dd>Rotar la cámara</dd><dt>Rueda</dt><dd>Acercar y alejar</dd><dt>Clic derecho</dt><dd>Desplazar la cámara</dd><dt>Doble clic o F</dt><dd>Centrar en la pieza</dd><dt>R</dt><dd>Vista original</dd><dt>O</dt><dd>Ocultar o mostrar todo el texto</dd><dt>L</dt><dd>Encender la linterna</dd><dt>Y</dt><dd>Encender o apagar el láser, si lo lleva</dd>${W.lanza ? '<dt>I · Mayús + I</dt><dd>Disparar y recargar el M203</dd>' : ''}<dt>M</dt><dd>Abrir o cerrar las tapas del visor, si las tiene</dd><dt>N · , · .</dt><dd>Encender el punto del visor, bajar y subir su brillo</dd><dt>Clic en el botón del cargador, o V</dt><dd>Soltar el cargador</dd><dt>B</dt><dd>Tirar de la corredera o del cerrojo; también despeja un fallo</dd><dt>Tirar de la corredera o del tirador</dt><dd>En exhibición, moverla a mano; al soltarla vuelve sola</dd><dt>Tirar del cargador</dt><dd>Sacarlo; coge otro de la mesa y súbelo hasta que encaje</dd><dt>G</dt><dd>Entrar o salir de primera persona; clic derecho para apuntar o bajar</dd><dt>B</dt><dd>Mover ${W.curva ? 'el cerrojo' : 'la corredera'}</dd>${W.martillo ? '<dt>K, o arrastrar el martillo</dt><dd>Con el seguro puesto, bajarlo sin disparar; también echarlo atrás</dd>' : ''}<dt>C · V</dt><dd>Recargar, y quitar o poner el cargador</dd><dt>Espacio (en exhibición)</dt><dd>Disparar; mantenlo pulsado en automático</dd><dt>X</dt><dd>Cambiar el modo de tiro</dd></dl><div class="acciones"><button data-d="seguir" class="fuerte">Entendido</button></div>`);
  }
  async resultados(r, P) {
    const rec = { dif: P.dif, puntos: r.total, tiempo: P.cronometro ? Math.round(P.t) : null, precision: +r.media.toFixed(3) }, fila = (n, v) => `<div><dt>${n}</dt><dd>${v}</dd></div>`;
    this.recs = await guardarRecord(rec); if (P.estado !== 'completo') return; const mejor = this.recs.filter((x) => x.dif === P.dif)[0];
    this.#dialogo(`<h2>Reconstrucción completa</h2><p class="total">${num(r.total)}<small>${!mejor || mejor.puntos <= r.total ? 'Tu mejor marca en este nivel' : `La mejor marca es ${num(mejor.puntos)}`}</small></p>
<dl class="desglose">${fila('Piezas colocadas', `+${num(r.montaje)}`)}${fila(`Precisión del ${Math.round(r.media * 100)} %`, `+${num(r.exactitud)}`)}${fila(P.cronometro ? `Tiempo de ${reloj(P.t)}` : 'Sin cronómetro', `+${num(r.tiempo)}`)}${fila(`Fallos: ${P.errores}`, `−${num(r.penal)}`)}${fila(`Nivel ${DIFICULTADES[P.dif].nombre}`, `×${r.factor.toLocaleString('es-ES')}`)}</dl>
<div class="acciones"><button data-d="otra" class="fuerte">Jugar otra vez</button><button data-d="nivel">Cambiar nivel</button><button data-d="ver">Ver el modelo</button></div>`, true);
  }

  #ajustes() {
    const { app } = this, c = app.cfg, L = app.stage.luz, seg = (o, a, k) => `<div class="seg">${o.map(([v, n]) => `<button data-${k}="${v}" aria-pressed="${v === a}">${n}</button>`).join('')}</div>`;
    const op = (k, n, off) => `<label class="op"><input type="checkbox" data-op="${k}" ${c[k] ? 'checked' : ''} ${off ? 'disabled' : ''}><span>${n}</span></label>`, sl = (k, n, a, b, s) => `<label class="desl"><span>${n}</span><input type="range" data-luz="${k}" min="${a}" max="${b}" step="${s}" value="${L[k]}"></label>`;
    $('#ajustes').innerHTML = `<h2>Ajustes <button data-cerrar>Cerrar</button></h2><h3>Calidad gráfica</h3>${seg([['baja', 'Baja'], ['media', 'Media'], ['alta', 'Alta'], ['ultra', 'Ultra']], c.calidad, 'q')}
${op('escenario', 'Escenario en exhibición')}${op('sombras', 'Sombras dinámicas')}${op('ao', 'Oclusión ambiental (Alta y Ultra)', c.calidad === 'baja' || c.calidad === 'media')}${op('bloom', 'Resplandor', c.calidad === 'baja')}
<h3>Iluminación</h3>${seg(Object.entries(LUCES).map(([k, l]) => [k, l.nombre]), L.preset, 'l')}${sl('clave', 'Luz principal', 0, 9, 0.1)}${sl('angulo', 'Dirección', 0, 360, 1)}${sl('relleno', 'Luz de relleno', 0, 1.6, 0.02)}${sl('contra', 'Contraluz', 0, 10, 0.1)}${sl('exposicion', 'Exposición', 0.6, 2.6, 0.05)}
<h3>Fallos al disparar</h3>${seg([['nunca', 'Nunca'], ['pocas', 'Pocas veces'], ['muchas', 'A menudo']], c.fallos, 'fallos')}<p>Provocar uno en el próximo tiro:</p><div class="seg">${Object.entries(FALLOS).map(([k, f]) => `<button data-provoca="${k}">${f.nombre}</button>`).join('')}</div>
<h3>Otros</h3>${op('sonido', 'Efectos de sonido')}${op('destello', 'Destello al disparar')}${op('cronometro', 'Cronómetro en el próximo desafío')}${op('orden', 'Orden del manual en el próximo desafío')}${op('fps', 'Mostrar rendimiento')}<p id="fps"></p>
<h3>Créditos de sonido</h3><p>Grabaciones reales, recortadas y mezcladas. Scorpion EVO 3 A1: vídeo de tvarmycz, Ministerio de Defensa y Ejército de la República Checa, <a href="https://commons.wikimedia.org/wiki/File:CZ_Scorpion_EVO_3_A1.ogv" target="_blank" rel="noopener">Wikimedia Commons</a>, licencia <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a>. De dominio público (CC0): areniporgen, jackthemurray, qubodup y Stoniac, AnthonyChan0, GryffDavid, vabadus y ajhartman42295, en Freesound, y The Free Firearm Sound Library.</p>`;
  }

  setMode(m) { if (m === 'menu' || m === 'preparar') document.body.classList.remove('limpio'); document.body.dataset.modo = m; this.app.mode = m; $('#ajustes').classList.remove('on'); if (m === 'preparar') this.#preparar(); const act = m === 'preparar' ? 'reconstruccion' : m; $$('#barra nav button').forEach((b) => b.setAttribute('aria-current', b.dataset.ir === act)); this.refresh(); }
  /** Lista de la izquierda en el modo Cargadores. */
  #panel() {
    const c = this.app.coleccion, a = c.activo; if (this.app.mode !== 'cargadores') return;
    $('#lista-mag').innerHTML = `<section><h3>Modelos</h3>${c.lista.map((m) => `<button data-mag="${m.spec.id}" aria-pressed="${m === a}"><i></i>${m.spec.nombre}</button>`).join('')}</section>${a ? `<section><h3>Piezas</h3>${a.partes.map((p) => `<button data-pieza-mag="${p.id}" aria-pressed="${p === this.app.sel}" ${p.id === 'cartuchos' && !a.m.n ? 'disabled title="Añade cartuchos primero"' : ''}><i></i>${p.nombre}</button>`).join('')}</section>` : ''}`;
  }
  /** Rótulo del paso de armado: lo usan la demostración y el rompecabezas. */
  paso(s) { const el = $('#paso'); el.hidden = !s; if (!s) return; const t = `<b>${s.inverso ? 'Desarmado, paso' : 'Paso'} ${s.n} de ${s.de}</b><strong>${s.titulo}</strong>${s.texto ? `<p>${s.texto}</p>` : ''}<small>Según: ${PLAN.fuentes.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener noreferrer">${n}</a>`).join(', ')}</small>`; if (this.pasoT !== t) el.innerHTML = this.pasoT = t; }
  #pasoReto() { const { app } = this, P = app.puzzle; if (app.mode !== 'reconstruccion') { if (!app.armado?.activo) this.paso(null); return; } const i = P.estado === 'jugando' ? P.paso : -1; this.paso(i < 0 ? null : { n: i + 1, de: PLAN.pasos.length, titulo: PLAN.pasos[i].t, texto: PLAN.pasos[i].x }); }
  balas() { const { app } = this, el = $('#balas'); if (!el) return; const cap = CARGADORES.find((c) => c.id === app.cargador).cap; el.innerHTML = app.conCargador ? `<b>${app.balas}</b> / ${cap}${W.abierto ? '' : '+1'}` : app.recamara ? '<b>1</b> en la recámara, sin cargador' : '<b>0</b> sin cargador'; el.classList.toggle('pocas', !app.conCargador || app.balas <= cap * 0.2); }
  refresh() {
    const { app } = this, m = app.mode, P = app.puzzle, s = app.sel; if (!P) return; const rec = m === 'reconstruccion', b = (c, n, on) => `<button data-c="${c}" ${on === undefined ? '' : `aria-pressed="${on}"`}>${n}</button>`;
    for (const el of $$('[data-pieza]')) { const p = app.parts.get(el.dataset.pieza); el.setAttribute('aria-pressed', p === s); el.classList.toggle('puesta', rec && P.colocada(p)); el.disabled = (rec && P.colocada(p)) || !p.root.visible || (!rec && m !== 'preparar' && ((p.id === 'selector' && !app.conSelector) || (['cargador', 'base'].includes(p.id) && !app.conCargador))); }
    const mag = m === 'cargadores', act = mag ? app.coleccion.activo : null; $('#piezas h2').innerHTML = mag ? `Cargadores <span>${CARGADORES.length}</span>` : `Componentes <span>${rec ? `${P.puestas}/${P.activas.length}` : [...app.parts.values()].filter((p) => p.root.visible).length}</span>`; for (const el of $$('[data-pieza]')) el.hidden = !app.equipo.montada(el.dataset.pieza); for (const s of $$('#lista-arma section')) s.hidden = ![...s.children].some((e) => e.dataset.pieza && !e.hidden); $('#lista-mag').hidden = !mag; $('#lista-arma').hidden = mag; this.#panel();
    const elige = `<label class="elige"><span>Cargador</span><select id="cargador">${CARGADORES.map((c) => `<option value="${c.id}" ${c.id === app.cargador ? 'selected' : ''}>${c.nombre}</option>`).join('')}</select></label>${b('quitamag', app.conCargador ? 'Quitar cargador' : 'Poner cargador')}`;
    const lim = W.limites?.[app.equipo.calibre], sel = Object.keys(MODOS).length < 2 && !W.quitaSelector ? '<span class="pie-texto" id="semi">Semiautomático</span>' : !app.conSelector ? `<span class="pie-texto" id="semi">Semiautomático</span>${b('selector', 'Poner selector')}` : W.quitaSelector && Object.keys(MODOS).length < 2 ? `<span class="pie-texto" id="fijo">Automático</span>${b('selector', 'Quitar selector')}` : `<div class="seg" role="group" aria-label="Selector de modo">${Object.entries(MODOS).map(([k, o]) => `<button data-modo-tiro="${k}" aria-pressed="${app.modo === k}" ${lim && !lim.includes(k) ? 'disabled title="No existe en este calibre"' : ''}>${o.nombre}</button>`).join('')}</div>${W.quitaSelector ? b('selector', 'Quitar selector') : ''}`;
    const correr = `<button data-c="montar" title="Tecla B. También puedes tirar con el ratón">${W.abierto ? (app.disparo.abierta ? 'Cerrojo montado' : 'Montar el cerrojo') : `${app.disparo.abierta ? 'Soltar' : 'Mover'} ${W.corre}`}</button>${app.manos?.conReten && !app.disparo.abierta ? '<button data-c="fijar" title="Tecla J. También pulsando el retén, o con el botón derecho mientras tiras con el ratón">Dejar atrás</button>' : ''}`, equipo = (W.lento && app.equipo.valor.gatillo === 'frt' ? `<span class="pie-texto" title="Un tiro por cada movimiento del gatillo; mantén pulsado y él vuelve solo">Gatillo ${W.avisoVariante}</span>${b('lento', 'Cámara lenta', !!app.disparo?.lento)}` : '') + (W.equipo.length ? b('equipo', 'Accesorios', !!this.eq) : ''), tirar = `<button class="tirar" data-tirar title="También con Espacio o sobre el gatillo">Disparar</button><span id="balas" title="Cartuchos: los del cargador más el de la recámara"></span><button data-c="recargar" title="Tecla C">Recargar</button>`;
    const mart = W.martillo ? `<button data-c="martillo" title="Tecla K. También arrastrándolo con el ratón" ${app.disparo.armado && app.tiro !== 'seguro' && !W.abatible ? 'disabled' : ''}>${app.disparo.armado ? 'Bajar martillo' : 'Echar atrás el martillo'}</button>` : '';
    const lan = app.lanza?.hay ? `<button data-c="lanza" title="Tecla I" ${app.lanza.ocupado || !app.lanza.cargado ? 'disabled' : ''}>Disparar M203</button><button data-c="cargalanza" title="Mayús + I" ${app.lanza.ocupado || app.lanza.cargado ? 'disabled' : ''}>Cargar M203</button>` : '', las = app.accesorios?.hayLaser ? `<button data-c="laser" title="Tecla Y" aria-pressed="${app.accesorios.laser}">Láser</button>` : '', zum = m === 'mira' && app.accesorios?.aumentos?.length > 1 ? `<button data-c="zoom" title="Cambia el aumento de la mira">${app.accesorios.zoom}×</button>` : '', mun = lan + las + zum + b('municion', 'Munición'), luz = app.parts.has('linterna') ? b('luz', 'Linterna', app.linterna) : '', tele = m === 'mira' && app.mira.telescopio ? `<div class="seg" role="group" aria-label="Aumento de la mira"><button data-c="brillomenos" title="Tecla ," aria-label="Menos aumento">−</button><span class="valor">${app.mira.aumento.toLocaleString('es-ES')}×</span><button data-c="brillomas" title="Tecla ." aria-label="Más aumento">+</button></div>` : '';
    const vis = app.visor?.hay || app.visor?.conTapas || tele ? `${app.visor.conTapas ? b('tapas', app.visor.abiertas ? 'Cerrar tapas' : 'Abrir tapas') : ''}${!app.visor.hay ? tele : `<div class="seg" role="group" aria-label="Punto del visor">${b('punto', 'Punto rojo', app.visor.encendido)}<button data-c="brillomenos" title="Tecla ," aria-label="Bajar el brillo del punto">−</button><button data-c="brillomas" title="Tecla ." aria-label="Subir el brillo del punto">+</button></div>`}` : '';
    this.#equipo(m); this.#pasoReto();
    $('#controles').innerHTML = m === 'exhibicion' ? tirar + correr + mart + elige + b('bandeja', 'Cambiar a mano', !!app.coleccion.puesta) + b('abrirmag', 'Abrir cargador') + b('auto', 'Rotación automática', app.auto) + luz + vis + sel + mun + equipo : m === 'mira' ? tirar + correr + mart + elige + sel + b('apuntar', app.mira.apuntando ? 'Bajar el arma' : 'Apuntar') + b('blanco', 'Reiniciar misión') + luz + vis + mun + equipo : m === 'despiece' ? `<label class="desl"><span>Separación</span><input id="sep" type="range" min="0" max="1.4" step="0.01" value="${app.sep}"></label>${app.sep > 0.05 ? b('juntar', 'Reunir piezas') : b('abrir', 'Separar piezas')}${app.armado?.activo ? b('pararmado', 'Detener') : b('verarmado', 'Ver cómo se arma') + b('verdesarmado', 'Ver cómo se desarma')}${elige}${b('abrirmag', 'Abrir cargador')}${luz}${vis}${sel}${mun}${equipo}`
      : mag ? (act && app.coleccion.reto ? `<span class="pie-texto">Tiempo <b id="t-reto">0:00</b></span>${b('reto', 'Repartir de nuevo')}${b('armar', 'Terminar reto')}` : act ? `${app.coleccion.sep > 0.05 ? b('armar', 'Armar') : `<button data-c="desarmar" class="tirar">Desarmar</button>`}<label class="desl"><span>Separación</span><input id="sep-mag" type="range" min="0" max="1.4" step="0.01" value="${app.coleccion.sep}"></label><label class="desl"><span>Cartuchos <b id="n-ver">${act.m.n}</b></span><input id="n-mag" type="range" min="0" max="${act.spec.cap}" step="1" value="${act.m.n}"></label>${b('poner', 'Poner en el arma')}${mun}${b('reto', 'Reto de armado')}${b('auto', 'Rotación automática', app.coleccion.gira)}${b('todos', 'Ver todos')}` : `<span class="pie-texto">Pulsa un cargador para abrirlo</span>${b('auto', 'Rotación automática', app.coleccion.gira)}`)
      : rec ? `<div class="seg">${b('mano', 'Mano', P.herramienta === 'mano')}${b('mover', 'Mover por ejes', P.herramienta === 'mover')}${b('girar', 'Girar', P.herramienta === 'girar')}</div>${b('pista', 'Pista')}${b('camara', 'Cámara', !!this.cam)}${b('ayuda', 'Controles')}${b('reiniciar', 'Reiniciar')}` : '';
    if (m === 'estudio') { $('#controles').innerHTML = this.estudio.botones; this.estudio.pintar(); } $('#b-canon').hidden = m !== 'exhibicion' && m !== 'cargadores' && m !== 'despiece';
    this.#hueco(); // la lista termina donde empiezan los botones
    this.balas(); $('#vistas').hidden = (rec && !this.cam) || m === 'mira'; if (rec && P.estado === 'jugando' && !P.puestas && !this.visto) $('#mano').hidden = false;
    const f = $('#ficha'), dato = s ?? act?.spec, ver = !!dato && !['menu', 'preparar', 'mira', 'estudio'].includes(m); if (dato !== this.cerrada) this.cerrada = null; f.classList.toggle('on', ver && !this.cerrada); $('#b-etiquetas').hidden = m !== 'despiece' && !act; $('#b-etiquetas').setAttribute('aria-pressed', app.cfg.etiquetas !== false); $('[data-f=centrar]').hidden = !s; $('[data-f=seguro]').hidden = !(s?.id === 'gatillo' && app.disparo.lengua && !rec);
    if (ver && dato !== this.dato) { this.dato = dato; f.scrollTop = 0; $('.funcion', f).textContent = dato.funcion ?? ''; $('.funcion', f).hidden = $('.mas h3', f).hidden = !dato.funcion; $('.datos', f).innerHTML = (dato.datos ?? []).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join(''); }
    if (ver && !s) { $('h2', f).textContent = dato.nombre; $('.acabado', f).textContent = dato.acabado; $('.desc', f).textContent = dato.texto; for (const q of ['[data-f=devolver]', '[data-f=colocar]', '[data-f=enderezar]', '[data-f=soltar]', '#lectura']) $(q).hidden = true; const g = $('.giros', f); if (g) g.hidden = true; }
    $('.mas', f).hidden = rec;
    if (ver && s) { $('h2', f).textContent = s.nombre; $('.acabado', f).textContent = s.acabado; $('.desc', f).textContent = s.texto; const libre = rec && P.estado === 'jugando' && !P.colocada(s); $('[data-f=devolver]').hidden = !libre; $('[data-f=colocar]').hidden = !libre; $('[data-f=enderezar]').hidden = !libre || P.d.autogiro; $('[data-f=soltar]').hidden = !(libre && P.suspendida(s)); $('#lectura').hidden = !libre;
      let g = $('.giros', f); if (!g) { g = document.createElement('div'); g.className = 'giros'; $('#lectura').after(g); } g.hidden = !libre || P.d.autogiro; g.innerHTML = [['y', 'Horizontal', 'Q', 'E'], ['x', 'Inclinar', 'S', 'W'], ['z', 'Ladear', 'A', 'D']].map(([x, n, k1, k2]) => `<span>${n}</span><button data-g="${x},15" title="Tecla ${k1}">−15°</button><button data-g="${x},-15" title="Tecla ${k2}">+15°</button>`).join(''); }
    this.#marcador();
  }
  #marcador() {
    const P = this.app.puzzle; if (this.app.mode !== 'reconstruccion' || !P.previas) return; const n = P.activas.length, r = P.resultado(); $('#marcador .pista b').style.transform = `scaleX(${P.puestas / n})`; $('#m-piezas').textContent = `${P.puestas} / ${n}`; $('#m-puntos').textContent = num(r.total); $('#m-fallos').textContent = P.errores; $('#m-reloj').hidden = !P.cronometro;
  }
  /** Mano que enseña el primer movimiento hasta que se coloca una pieza. */
  #ensenar(dt) {
    const { app } = this, P = app.puzzle, el = $('#mano'); if (el.hidden) return; if (app.mode !== 'reconstruccion' || P.estado !== 'jugando') { if (app.mode !== 'reconstruccion') el.hidden = true; return; }
    if (P.puestas) { el.hidden = true; this.visto = true; P.guia = null; return this.aviso(P.orden ? '¡Encajada! Arriba tienes el paso que toca.' : '¡Encajada! Sigue con las demás en el orden que quieras.', 4000); }
    const p = P.orden ? P.activas.filter((q) => P.toca(q) && !P.colocada(q)).sort((a, b) => b.radius - a.radius)[0] : app.parts.get('cargador'); if (!p) return; el.classList.toggle('quieta', !!P.arrastre); if (P.arrastre) { P.guia = P.arrastre.part; return; } P.guia = p; this.tm = ((this.tm ?? 0) + dt / 2.6) % 1;
    const q = (v) => { const s = v.clone().project(app.stage.camera); return [(s.x * 0.5 + 0.5) * innerWidth, (0.5 - s.y * 0.5) * innerHeight]; }, a = q(p.root.position), b = q(P.info.get(p.id).meta), t = Math.min(1, Math.max(0, (this.tm - 0.15) / 0.6)), k = t * t * (3 - 2 * t);
    el.style.transform = `translate(${a[0] + (b[0] - a[0]) * k}px,${a[1] + (b[1] - a[1]) * k}px)`; el.style.opacity = this.tm > 0.88 ? (1 - this.tm) / 0.12 : 1;
  }
  /** Panel de accesorios, munición y cadencia. */
  #equipo(m) {
    const el = $('#equipo'), { app } = this, ver = !!this.eq && W.equipo.length && ['exhibicion', 'despiece', 'mira'].includes(m); el.classList.toggle('on', !!ver); if (!ver) return; const E = app.equipo, l = W.municion[E.calibre], bala = E.municion, fila = (n, o, a, k) => `<h3>${n}</h3><div class="seg">${o.map(([v, t]) => `<button data-${k}${v}" aria-pressed="${v === a}">${t}</button>`).join('')}</div>`;
    el.innerHTML = `<h2>Accesorios</h2><p class="efecto">${app.accesorios.resumen}.</p>${W.equipo.map((e) => fila(e.nombre, e.opciones, E.valor[e.id], `eq="${e.id}:`)).join('')}<h2>Munición ${W.calibres[E.calibre]}</h2>${fila('Cartucho', l.map((x) => [x.id, x.nombre]), bala.id, 'bala="')}<dl class="datos">${[['Bala', `${gramos(bala.gr).toLocaleString('es-ES', { maximumFractionDigits: 1 })} g`], ['Velocidad', `≈ ${num(bala.vel)} m/s`], ['Energía', `≈ ${num(energia(bala))} J`], ['Al disparar', efectoDe(E.calibre, bala).sale], ['Al dar', efectoDe(E.calibre, bala).da], ['Cadencia', W.rpm ? `${W.rpm.toLocaleString('es-ES')} disparos por minuto. ${W.rpmNota}.` : `${W.rpmNota}.`]].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
  }
  /** Lo que acaba de disparar y a qué ritmo. */
  ritmo(n, rpm) { this.aviso(`${n} disparos, a ${num(rpm)} por minuto.`, 2200); }
  frame(dt) {
    this.#ensenar(dt); this.mision.frame(); const { app } = this, P = app.puzzle; if (app.mode === 'reconstruccion') {
      const t = reloj(P.t); if (t !== this.t0) $('#m-reloj dd').textContent = this.t0 = t; const l = P.lectura, [a, g] = $$('#lectura b');
      if (app.sel) { a.textContent = l ? (l.dist < P.d.radio ? 'En zona' : l.dist.toFixed(0)) : 'Lejos'; g.textContent = P.d.autogiro ? 'Automático' : `${Math.round(l ? l.ang : P.angulo(app.sel))}°`; a.className = l && l.dist < P.d.radio ? 'ok' : ''; g.className = P.d.autogiro || (l ? l.ang : P.angulo(app.sel)) <= P.d.angulo ? 'ok' : ''; }
    }
    this.tf = (this.tf ?? 0) + dt; if (this.tf > 0.5 && app.cfg.fps) { this.tf = 0; const i = app.stage.renderer.info.memory, tr = [...app.parts.values()].reduce((s, p) => s + p.tris, 0); const el = $('#fps'); if (el) el.textContent = `${Math.round(app.fps)} imágenes por segundo. ${num(tr)} triángulos en el modelo y ${i.textures} texturas.`; } else if (!app.cfg.fps && $('#fps')?.textContent) $('#fps').textContent = '';
  }
  tip(p, e) { const g = $('#globo'); g.classList.toggle('on', !!p); if (p) { g.textContent = p.nombre; g.style.transform = `translate(${e.clientX + 14}px,${e.clientY + 16}px)`; } }
  aviso(t, ms = 3200) { const a = $('#aviso'); a.textContent = t; a.classList.add('on'); clearTimeout(this.ta); this.ta = setTimeout(() => a.classList.remove('on'), ms); }
}
