// Panel del estudio fotográfico y ventana de la foto.
import { W } from '../data/activa.js';
import { FONDOS, SUPERFICIES, LUCES_FOTO, POSES, FORMATOS, TAMANOS, CALIDAD_FOTO, PRESETS, RANGOS, nombreArchivo } from '../data/estudio.js';
const $ = (s, r = document) => r.querySelector(s), limpia = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const MODOS = { menu: 'al menú', exhibicion: 'a Exhibición', mira: 'a Primera persona', despiece: 'a Despiece 3D', cargadores: 'a Cargadores', reconstruccion: 'a Reconstrucción' };

export class PanelEstudio {
  constructor(app, dialogo) { this.app = app; this.dialogo = dialogo; this.abiertas = new Set(['fondo', 'luz']); this.el = $('#estudio'); this.el.addEventListener('toggle', (e) => { const k = e.target.dataset?.parte; if (k) e.target.open ? this.abiertas.add(k) : this.abiertas.delete(k); }, true); }
  get foto() { return this.app.foto; }
  get botones() { return `<button data-foto="capturar" class="tirar" title="Tecla Espacio">Capturar PNG</button><button data-foto="previa" title="Tecla Intro">Vista previa</button><button data-foto="volver" title="Escape">Volver ${MODOS[this.foto.antes?.modo] ?? 'a Exhibición'}</button>`; }
  pintar() {
    if (this.app.mode !== 'estudio' || !this.foto) return; const { cfg: c, sesiones, vistas } = this.foto, y = this.el.scrollTop, pared = FONDOS[c.fondo].tipo === 3, nada = c.fondo === 'nada';
    const seg = (k, o) => `<div class="seg" role="group">${o.map(([v, n]) => `<button data-foto="poner" data-k="${k}" data-v="${v}" aria-pressed="${String(c[k]) === String(v)}">${n}</button>`).join('')}</div>`, l = (o) => Object.entries(o).map(([k, v]) => [k, v.nombre ?? v[0]]);
    const des = (k, n, u = '') => { const [a, b, s] = RANGOS[k]; return `<label class="desl"><span>${n}</span><input type="range" data-foto-in="${k}" min="${a}" max="${b}" step="${s}" value="${c[k]}" ${u ? `data-u="${u}"` : ''}><output>${this.#cifra(k, c[k], u)}</output></label>`; };
    const color = (k, n) => `<label class="color"><input type="color" data-foto-in="${k}" value="${c[k]}"><span>${n}</span></label>`, parte = (k, n, h) => `<details data-parte="${k}" ${this.abiertas.has(k) ? 'open' : ''}><summary>${n}</summary>${h}</details>`;
    const fila = (x, i, q) => `<li><button data-foto="${q}-usar" data-i="${i}">${limpia(x.nombre)}</button><button data-foto="${q}-borrar" data-i="${i}" aria-label="Borrar ${limpia(x.nombre)}">Borrar</button></li>`, nuevo = (q, p) => `<form data-form="${q}"><input type="text" name="n" maxlength="60" placeholder="${p}" aria-label="${p}" autocomplete="off"><button>Guardar</button></form>`;
    this.el.innerHTML = `<h2>Estudio fotográfico</h2>
<div class="ambientes" role="group" aria-label="Ambientes">${Object.entries(PRESETS).map(([k, p]) => `<button data-foto="preset" data-v="${k}" aria-pressed="${c.preset === k}" style="--a:${p.v.color1};--b:${p.v.color2}"><i class="${p.v.fondo}"></i>${p.nombre}</button>`).join('')}</div>
${parte('fondo', 'Fondo y superficie', `${seg('fondo', l(FONDOS))}${nada ? '<p>El PNG sale recortado, solo con el arma y su sombra.</p>' : `<div class="colores">${color('color1', pared ? 'Tinte de la pared' : c.fondo === 'liso' ? 'Color' : c.fondo === 'halo' ? 'Centro' : 'Arriba')}${pared || c.fondo === 'liso' ? '' : color('color2', c.fondo === 'halo' ? 'Bordes' : 'Abajo')}</div>${des('luzFondo', 'Luz del fondo')}${des('vineta', 'Viñeta')}<h3>Superficie</h3>${seg('superficie', l(SUPERFICIES))}${des('reflejo', 'Reflejo')}`}${c.superficie === 'infinita' || nada ? des('sombra', 'Sombra') : ''}`)}
${parte('luz', 'Iluminación', `${seg('luz', l(LUCES_FOTO))}${des('intensidad', 'Intensidad', '%')}${des('exposicion', 'Exposición')}${des('giro', 'Dirección', '°')}${des('alto', 'Altura de la luz', '°')}${des('clave', 'Luz principal')}${des('lateral', 'Luz lateral')}${des('contra', 'Contraluz')}${des('relleno', 'Relleno y brillos')}${des('suave', 'Sombra suave')}<label class="op"><input type="checkbox" data-foto-in="sigue" ${c.sigue ? 'checked' : ''}><span>Las luces acompañan a la cámara</span></label>`)}
${parte('arma', 'Colocación del arma', `${seg('pose', l(POSES))}${des('rota', 'Girar', '°')}${c.pose === 'flota' ? des('inclina', 'Inclinar', '°') + des('altura', 'Altura') : ''}`)}
${parte('camara', 'Cámara y favoritas', `${des('lente', 'Lente', ' mm')}${vistas.length ? `<ul class="guardadas">${vistas.map((x, i) => fila(x, i, 'vista')).join('')}</ul>` : '<p>Guarda un encuadre y úsalo después con cualquier arma.</p>'}${nuevo('vista', 'Nombre de la perspectiva')}`)}
${parte('imagen', 'Imagen', `<h3>Formato</h3>${seg('formato', l(FORMATOS))}<h3>Resolución</h3>${seg('tamano', Object.entries(TAMANOS))}<p id="foto-medidas"></p><h3>Calidad</h3>${seg('calidad', Object.entries(CALIDAD_FOTO))}`)}
${parte('sesiones', 'Mis configuraciones', `${sesiones.length ? `<ul class="guardadas">${sesiones.map((x, i) => fila(x, i, 'sesion')).join('')}</ul>` : '<p>Guarda fondo, luces, cámara y formato con un nombre.</p>'}${nuevo('sesion', 'Nombre de la configuración')}`)}
<button data-foto="serie" class="texto">Restablecer el estudio</button>`;
    this.el.scrollTop = y; this.medidas();
  }
  #cifra(k, v, u) { return u === '%' ? `${Math.round(v * 100)} %` : u ? `${Math.round(v)}${u}` : (+v).toLocaleString('es-ES', { maximumFractionDigits: 2 }); }
  medidas() { const p = $('#foto-medidas'); if (p && this.foto.activo) { const [w, h] = this.foto.tamano; p.textContent = `${w} × ${h} píxeles`; } }
  entrada(t) {
    const k = t.dataset.fotoIn; if (t.type === 'checkbox') return this.foto.poner(k, t.checked); this.foto.poner(k, t.type === 'color' ? t.value : +t.value); const o = t.parentElement.querySelector('output'); if (o) o.textContent = this.#cifra(k, +t.value, t.dataset.u);
    this.el.querySelectorAll('.ambientes [aria-pressed=true]').forEach((b) => { if (!this.foto.cfg.preset) b.setAttribute('aria-pressed', false); });
  }
  enviar(f) {
    const q = f.dataset.form, i = f.elements.n, n = i.value.trim(); if (q === 'archivo') return this.#guardarImagen(n); const lista = q === 'vista' ? this.foto.vistas : this.foto.sesiones; let nombre = n; if (!nombre) for (let k = lista.length + 1; !nombre || lista.some((x) => x.nombre === nombre); k++) nombre = `${q === 'vista' ? 'Perspectiva' : 'Configuración'} ${k}`;
    const habia = q === 'vista' ? this.foto.guardarVista(nombre) : this.foto.guardarSesion(nombre); this.pintar(); this.app.ui.aviso(habia ? `«${nombre}» actualizada.` : `«${nombre}» guardada.`);
  }
  clic(d) {
    const F = this.foto, k = d.foto, i = +d.i; if (k === 'volver') return F.volver(); if (k === 'capturar') return this.capturar(true); if (k === 'previa') return this.capturar(false); if (k === 'guardar') return this.enviar($('#dialogo form')); if (F.ocupado) return;
    if (k === 'poner') { F.poner(d.k, RANGOS[d.k] || ['tamano', 'calidad'].includes(d.k) ? +d.v : d.v); this.pintar(); return this.el.querySelector(`[data-k="${d.k}"][data-v="${d.v}"]`)?.focus({ preventScroll: true }); }
    if (k === 'preset') { F.preset(d.v); this.pintar(); return this.el.querySelector(`[data-foto=preset][data-v="${d.v}"]`)?.focus({ preventScroll: true }); }
    if (k === 'serie') { F.deSerie(); this.pintar(); this.app.ui.aviso('Estudio restablecido. Tus perspectivas y configuraciones siguen guardadas.', 4500); return; }
    if (k === 'vista-usar') return F.mirar(F.vistas[i]?.vista); if (k === 'sesion-usar') { F.usarSesion(i); return this.pintar(); }
    if (k === 'vista-borrar' || k === 'sesion-borrar') { const l = k === 'vista-borrar' ? F.vistas : F.sesiones, [x] = l.splice(i, 1); F.guardar(); this.pintar(); this.app.ui.aviso(`«${x.nombre}» borrada.`); }
  }
  tecla(k, e) { const en = e.target.closest?.('input, textarea, select, button, summary'); if (en && (k === ' ' || k === 'enter')) return; if (en?.matches('input[type=text]')) return; const F = this.foto; if (k === ' ') { e.preventDefault(); this.capturar(true); } if (k === 'enter') this.capturar(false); if (k === 'r') F.reiniciar(); if (k === 'o') this.app.ui.limpiar(); if (k === '+' || k === '=') this.app.rig.escalar(0.8, 2); if (k === '-') this.app.rig.escalar(1.25, 2); }
  get #serie() { const n = PRESETS[this.foto.cfg.preset]?.nombre ?? 'Estudio'; return `${W.titulo} - ${n}`; }
  /** Hace la foto. Con `directo` se guarda sin preguntar; si no, se enseña antes. */
  async capturar(directo) {
    const F = this.foto, { ui } = this.app; if (F.ocupado) return; document.body.classList.add('capturando'); const el = $('#revelado'); el.hidden = false; const barra = $('b', el); barra.style.transform = 'scaleX(0)';
    try { const lienzo = await F.capturar(null, (k) => (barra.style.transform = `scaleX(${k})`)); if (!lienzo) return; const blob = await new Promise((r) => lienzo.toBlob(r, 'image/png')); if (!blob) throw new Error('imagen vacía'); this.imagen = blob; if (directo) return this.#guardarImagen(this.#serie); this.#previa(lienzo, blob); }
    catch (e) { console.warn('No se pudo hacer la foto', e); ui.aviso('No se pudo crear la imagen. Prueba con una resolución menor.', 5000); }
    finally { el.hidden = true; document.body.classList.remove('capturando'); }
  }
  #previa(lienzo, blob) {
    const mb = blob.size / 1048576; this.dialogo(`<div class="foto"><div class="hoja ${this.foto.cfg.fondo === 'nada' ? 'cuadros' : ''}"></div><form data-form="archivo"><label for="foto-nombre">Nombre del archivo</label><div><input id="foto-nombre" type="text" name="n" maxlength="100" value="${limpia(this.#serie)}" autocomplete="off"><span>.png</span></div></form><p>${lienzo.width} × ${lienzo.height} píxeles, ${mb.toLocaleString('es-ES', { maximumFractionDigits: 1 })} MB</p><div class="acciones"><button data-foto="guardar" class="fuerte">Guardar imagen</button><button data-d="seguir">Seguir ajustando</button></div></div>`);
    lienzo.setAttribute('role', 'img'); lienzo.setAttribute('aria-label', 'Vista previa de la foto'); $('#dialogo .hoja').append(lienzo);
  }
  #guardarImagen(n) {
    if (!this.imagen) return; const a = document.createElement('a'), u = URL.createObjectURL(this.imagen); a.href = u; a.download = nombreArchivo(n, nombreArchivo(this.#serie).slice(0, -4)); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); this.imagen = null; this.app.ui.cerrar(); this.app.ui.aviso(`Guardada como «${a.download}» en tus descargas.`, 4500);
  }
}
