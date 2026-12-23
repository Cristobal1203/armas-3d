// Portada: el catálogo de armas. No carga la escena 3D hasta elegir una.
import { ruta } from '../core/ruta.js';
import { ARMAS } from '../data/armas.js';
export function catalogo() {
  document.title = 'Catálogo de armas en 3D'; document.body.dataset.modo = 'catalogo'; document.getElementById('escena').hidden = true;
  document.getElementById('ui').innerHTML = `<main id="catalogo"><header><h1>Elige un arma</h1><p>Ábrela para girarla, separarla en piezas, cambiarle el cargador y dispararla en el juego.</p></header>
<ul>${ARMAS.map((a) => `<li><a href="?arma=${a.id}"><span class="nombre${a.nombre.length > 8 ? ' largo' : ''}">${a.nombre}</span><img src="${ruta(`/${a.id}/recursos/portada.webp`)}" alt="${a.marca} ${a.nombre}" width="1200" height="520"><span class="ficha-arma"><b>${a.marca}, ${a.tipo.toLowerCase()}</b><span>${a.nota}</span><span>${a.calibres.join(' y ')}. ${a.cargadores} cargadores.</span></span></a></li>`).join('')}</ul></main>`;
  const f = () => document.getElementById('carga').classList.add('fuera'); f(); document.querySelector('#catalogo a').focus({ preventScroll: true });
}
