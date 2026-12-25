// Panel de la misión en primera persona: metas, puntos, tiempo, pausa y resultado. Lee la misión; no decide nada.
import * as THREE from 'three';
import { W } from '../data/activa.js';
import { MISIONES } from '../data/misiones.js';
import { CAMPOS } from '../campos/index.js';
import { reloj } from '../modes/score.js';
import { sonido } from '../core/audio.js';
const $ = (s) => document.querySelector(s), num = (n) => Math.round(n).toLocaleString('es-ES'), DEF = MISIONES[W.id], CLAVE = 'sim19x.misiones', V = new THREE.Vector3(), MEDALLA = { oro: 'Oro', plata: 'Plata', bronce: 'Bronce' };
const marcas = () => { try { return JSON.parse(localStorage.getItem(CLAVE)) ?? {}; } catch { return {}; } };
export class PanelMision {
  constructor(app, dialogo) {
    this.app = app; this.dialogo = dialogo; $('#mision').innerHTML = `<h2>${DEF.nombre}</h2><p class="sitio">${CAMPOS[W.id]?.nombre ?? ''}</p><h3>Objetivo principal</h3><ul id="mi-prin"></ul><h3>Extras <span id="mi-n"></span></h3><ul id="mi-sec"></ul><button data-c="pausa" title="Tecla P">Pausa</button>`;
  }
  get m() { return this.app.mira.mision; }
  nueva() { this.aviso = null; const f = (l) => l.map((q) => `<li data-meta="${q.id}"><i></i><span>${q.d.texto}</span><b></b>${q.tipo === 'principal' ? '<em><u></u></em>' : ''}</li>`).join(''); $('#mi-prin').innerHTML = f(this.m.principales); $('#mi-sec').innerHTML = f(this.m.secundarias); $('#logro').classList.remove('on'); this.pinta(); }
  pinta() {
    const { m } = this; for (const q of m.metas) { const e = $(`[data-meta="${q.id}"]`); if (!e) return; e.classList.toggle('hecha', q.hecha); e.querySelector('b').textContent = q.hecha ? (q.d.bono ? `+${q.d.bono}` : '') : `${q.n}/${q.pide}`; const u = e.querySelector('u'); if (u) u.style.transform = `scaleX(${Math.min(1, q.n / q.pide)})`; }
    $('#mi-n').textContent = `${m.extras} de ${m.secundarias.length}`; this.reloj(true);
  }
  reloj(ya) { const { m } = this, c = this.app.cfg.cronometro !== false, t = c ? reloj(m.t) : ''; if (!ya && t === this.t0) return; this.t0 = t; $('#blanco').innerHTML = `<b>${num(m.puntos)}</b> puntos${c ? `<span>${t}</span>` : ''}<small>${m.tiros} ${m.tiros === 1 ? 'tiro' : 'tiros'}</small>`; }
  /** Puntos que suben desde donde ha dado el tiro. */
  suma(t, p, tipo) { const c = this.app.stage.camera, v = V.copy(p).project(c), e = document.createElement('span'); e.className = `suma ${tipo}`; e.textContent = t; e.style.left = `${(v.x * 0.5 + 0.5) * innerWidth}px`; e.style.top = `${(0.5 - v.y * 0.5) * innerHeight}px`; $('#sumas').append(e); setTimeout(() => e.remove(), 900); while ($('#sumas').childElementCount > 8) $('#sumas').firstChild.remove(); }
  #logro(t, x, ms, boton) { const e = $('#logro'); e.innerHTML = `<b>${t}</b><span>${x}</span>${boton ?? ''}`; e.classList.add('on'); clearTimeout(this.tl); if (ms) this.tl = setTimeout(() => e.classList.remove('on'), ms); }
  hecha(q) { sonido.meta(); if (!this.m.cumplida || q.tipo === 'secundaria') this.#logro(q.tipo === 'principal' ? 'Objetivo cumplido' : `Extra conseguido, +${q.d.bono}`, q.d.texto, 2600); }
  cumplida(m) { sonido.final(); const f = m.secundarias.length - m.extras; this.#logro('Misión completada', f ? `Te ${f === 1 ? 'queda 1 extra' : `quedan ${f} extras`} por conseguir.` : 'Con todos los extras.', f ? 9000 : 1600, f ? '<button data-c="terminar" class="fuerte" title="Tecla Intro">Ver resultado</button>' : ''); }
  pausa() { const { m } = this; this.dialogo(`<h2>Pausa</h2><p>${DEF.nombre}. ${DEF.lema}</p><dl class="cuentas"><div><dt>Puntos</dt><dd>${num(m.puntos)}</dd></div><div><dt>Objetivo principal</dt><dd>${Math.round(m.progreso * 100)} %</dd></div><div><dt>Extras</dt><dd>${m.extras} de ${m.secundarias.length}</dd></div></dl><label class="op"><input type="checkbox" data-op="cronometro" ${this.app.cfg.cronometro !== false ? 'checked' : ''}><span>Jugar con cronómetro</span></label><div class="acciones"><button data-d="seguir" class="fuerte">Seguir</button><button data-d="remision">Reiniciar misión</button>${m.tiros ? '<button data-d="resultado">Terminar</button>' : ''}<button data-d="menu">Menú principal</button></div>`); }
  final(r) {
    const l = marcas(), antes = l[W.id]?.total ?? 0, record = r.medalla && r.total > antes; if (record) { l[W.id] = { total: r.total, medalla: r.medalla, t: Math.round(r.t) }; try { localStorage.setItem(CLAVE, JSON.stringify(l)); } catch { /* sin guardar */ } } $('#logro').classList.remove('on'); this.pinta(); if (r.medalla) sonido.final();
    const fila = (n, v) => `<div><dt>${n}</dt><dd>${v}</dd></div>`; this.dialogo(`<h2>${r.medalla ? 'Misión completada' : 'Misión sin terminar'}</h2><p>${DEF.nombre}${r.medalla ? `. Medalla de ${MEDALLA[r.medalla].toLowerCase()}.` : '. Cumple el objetivo principal para ganar una medalla.'}</p><div class="nota ${r.medalla ?? ''}"><i></i><b>${num(r.total)}</b><span>puntos${record ? ', tu mejor marca' : antes ? `. Tu mejor marca: ${num(antes)}` : ''}</span></div><dl class="cuentas">${fila('Blancos', num(r.blancos))}${fila(`Extras, ${r.extras} de ${r.de}`, `+${num(r.bonos)}`)}${this.app.cfg.cronometro !== false ? fila(`Tiempo, ${reloj(r.t)}`, `+${num(r.tiempo)}`) : ''}${fila(`Aciertos, ${Math.round(r.precision * 100)} % de ${r.tiros} tiros`, `+${num(r.punteria)}`)}</dl><ul class="lista">${this.m.metas.map((q) => `<li class="${q.hecha ? 'hecha' : ''}"><i></i>${q.d.texto}</li>`).join('')}</ul><div class="acciones"><button data-d="remision" class="fuerte">Repetir misión</button><button data-d="ver">Ir a exhibición</button><button data-d="menu">Menú principal</button></div>`, true);
  }
  frame() { if (this.app.mode === 'mira' && this.m.fase === 'jugando') this.reloj(); }
}
