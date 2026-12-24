// Ficha de munición: el cartucho dibujado con sus medidas, los datos de cada carga y la comparación con los demás calibres.
import { W } from '../data/activa.js';
import { MUNICIONES, gramos, energia } from '../data/municiones.js';
import { efectoDe } from '../data/efectos.js';
import { perfiles } from '../data/curvo.js';
const n = (v, d = 0) => v.toLocaleString('es-ES', { minimumFractionDigits: d, maximumFractionDigits: d });
let serie = 0;
/** Cartucho tumbado, con la punta a la derecha. `e`: unidades de dibujo por milímetro. */
export function cartucho(cal, b, e, x, y) {
  const p = perfiles(cal, b?.tipo ?? 'fmj', b), h = -p.vaina[0][1], k = 10 * e, id = `mu${serie++}`, P = (l) => { const a = l.map(([r, v]) => [x + (v + h) * k, r * k]); return `M${a.map(([u, r]) => `${u.toFixed(2)},${(y - r).toFixed(2)}`).join('L')}L${a.toReversed().map(([u, r]) => `${u.toFixed(2)},${(y + r).toFixed(2)}`).join('L')}Z`; };
  const R = Math.max(...p.vaina.map(([r]) => r)) * k, g = (s, l) => `<linearGradient id="${id}${s}" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${y - R}" y2="${y + R}">${l.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`, corte = b?.punta && Math.max(...p.bala.map(([, v]) => v)) - (b.largoPunta ?? 0.42);
  return `<defs>${g('v', [[0, '#7c5a22'], [0.28, '#f0cf86'], [0.5, '#c79a4b'], [1, '#5e4218']])}${g('b', b?.camisa ? [[0, '#2a1a14'], [0.02, b.camisa], [1, b.camisa]] : b?.plomo || (cal === '22lr' && !b?.cobre) ? [[0, '#55585c'], [0.3, '#c9ccd0'], [1, '#3c3e42']] : [[0, '#6d3818'], [0.3, '#eaa275'], [0.55, '#b4683c'], [1, '#4f2811']])}</defs><path d="${P(p.bala)}" fill="url(#${id}b)"/>${corte ? `<path d="${P(p.bala.filter(([, v]) => v >= corte))}" fill="${b.punta}"/>` : ''}${b?.aro ? `<path d="${P(p.bala.filter(([, v]) => v >= corte - 0.22 && v <= corte + 0.05))}" fill="${b.aro}"/>` : ''}<path d="${P(p.vaina)}" fill="url(#${id}v)"/>`;
}
function plano(cal, b) {
  const m = MUNICIONES[cal], total = b?.bala?.total ?? m.total, e = Math.min(7, 420 / m.total), w = total * e, x = 40, y = 34 + (m.base * e) / 2, alto = m.base * e, y1 = y + alto / 2 + 18, cota = (a, z, v, t) => `<path d="M${a} ${v - 5}v10M${z} ${v - 5}v10M${a} ${v}H${z}"/><text x="${(a + z) / 2}" y="${v + 15}">${t}</text>`;
  return `<svg class="plano" viewBox="0 0 500 ${(y1 + 58).toFixed(0)}" role="img" aria-label="Dibujo a escala del ${m.nombre}">${cartucho(cal, b, e, x, y)}<g class="cotas">${cota(x, x + m.vaina * e, y1, `Vaina ${n(m.vaina, 1)} mm`)}${cota(x, x + w, y1 + 30, `Total ${n(total, 1)} mm`)}</g></svg>`;
}
function comparar(cal) {
  const l = Object.entries(MUNICIONES).sort((a, b) => a[1].total - b[1].total), e = 2.55; let y = 0; const f = l.map(([k, m]) => { const h = Math.max(24, m.base * e + 10), c = y + h / 2; y += h; return `<g class="${k === cal ? 'este' : W.calibres[k] ? 'suyo' : ''}">${cartucho(k, null, e, 108, c)}<text x="96" y="${c + 4}">${m.nombre.replace(' Parabellum', '').replace(' Long Rifle', ' LR').replace(' AAC', '').replace(' mm Creed', ' Creed')}</text></g>`; }).join('');
  return `<svg class="escala" viewBox="0 0 470 ${y.toFixed(0)}" role="img" aria-label="Todos los cartuchos del catálogo, a la misma escala">${f}</svg>`;
}
export function fichaMunicion(cal, bala) {
  const m = MUNICIONES[cal], l = W.municion[cal], otros = Object.keys(W.calibres), filas = (d) => `<dl class="datos">${d.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
  return `<div class="municion"><h2>${m.nombre}</h2><p>${m.uso}</p>${otros.length > 1 ? `<div class="seg" role="group" aria-label="Calibre">${otros.map((k) => `<button data-mun-cal="${k}" aria-pressed="${k === cal}">${W.calibres[k]}</button>`).join('')}</div>` : ''}${plano(cal, bala)}
<h3>Carga</h3><div class="cargas">${l.map((b) => `<button data-mun="${b.id}" aria-pressed="${b.id === bala.id}">${b.nombre}</button>`).join('')}</div>${bala.texto ? `<p>${bala.texto}</p>` : ''}
${filas([['Peso de la bala', `${n(gramos(bala.gr), 1)} g (${bala.gr} gr)`], ['Velocidad', `≈ ${n(bala.vel)} m/s`], ['Energía', `≈ ${n(energia(bala))} J`]])}
<h3>Lo que se ve</h3>${filas([['Al disparar', efectoDe(cal, bala).sale], ['Al dar en el blanco', efectoDe(cal, bala).da]])}
<h3>El cartucho</h3>${filas([['También se llama', m.otros], ['Origen', m.origen], ['Diseño', m.autor], ['Diámetro de la bala', `${n(m.bala, 2)} mm`], ['Diámetro de la base', `${n(m.base, 2)} mm`], ['Forma', m.forma]])}
<h3>A la misma escala</h3>${comparar(cal)}<p class="nota">Velocidad en la boca, aproximada: cambia con la marca y el largo del cañón. Medidas: <a href="${m.fuente}" target="_blank" rel="noopener">Wikipedia</a>.</p><div class="acciones"><button data-d="seguir" class="fuerte">Cerrar</button></div></div>`;
}
