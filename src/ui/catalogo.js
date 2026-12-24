// Portada: el catálogo de armas. No carga la escena 3D hasta elegir una.
import { ruta } from '../core/ruta.js';
import { ARMAS, CATEGORIAS } from '../data/armas.js';
const GRUPOS = CATEGORIAS.map((c) => ({ ...c, armas: ARMAS.filter((a) => c.tipos.includes(a.tipo)) })).filter((g) => g.armas.length);
export function catalogo() {
  document.title = 'Catálogo de armas en 3D'; document.body.dataset.modo = 'catalogo'; document.getElementById('escena').hidden = true;
  document.getElementById('ui').innerHTML = `<main id="catalogo"><header><h1>Elige un arma</h1><p>Ábrela para girarla, separarla en piezas, cambiarle el cargador y dispararla en el juego.</p></header>
<nav aria-label="Categorías">${GRUPOS.map((g) => `<a href="#${g.id}">${g.nombre} <span>${g.armas.length}</span></a>`).join('')}</nav>
<div class="grupos">${GRUPOS.map((g) => `<section id="${g.id}"><h2>${g.nombre}</h2><ul>${g.armas.map((a) => `<li><a href="?arma=${a.id}"><span class="nombre${a.nombre.length > 8 ? ' largo' : ''}">${a.nombre}</span><img src="${ruta(`/${a.id}/recursos/portada.webp`)}" alt="${a.marca} ${a.nombre}" width="1200" height="520"><span class="ficha-arma"><b>${a.marca} ${a.nombre}</b><span class="tipo">${a.tipo}</span><span class="desc">${a.desc}</span><span>Origen: ${a.origen}.</span><span>En 3D: ${a.nota[0].toLowerCase()}${a.nota.slice(1)} ${a.calibres.join(', ').replace(/, (?!.*, )/, ' y ')}, ${a.cargadores} cargadores.</span></span></a></li>`).join('')}</ul></section>`).join('')}</div></main>`;
  const f = () => document.getElementById('carga').classList.add('fuera'); f(); document.querySelector('#catalogo li a').focus({ preventScroll: true });
}
