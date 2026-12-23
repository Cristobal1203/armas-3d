// Comprueba que los textos se pueden quitar y recuperar en los tres modos (consola de `npm run dev`).
(async () => {
  window.app.cfg.fallos = 'nunca'; const a = window.app, $ = (s) => document.querySelector(s), R = {}, w = (n) => new Promise((r) => setTimeout(r, n)), ve = (s) => { const e = $(s); return !!e && e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }); };
  const pulsa = (k) => document.body.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true })), T = ['#barra', '#piezas', '#ficha', '#pie', '#etiquetas'], nada = () => T.every((s) => !ve(s));
  a.ui.etiquetas(true); a.despiece(); await w(2500); a.select(a.parts.get('gatillo')); await w(1200); R.todoVisible = T.every(ve) || T.filter((s) => !ve(s));
  $('#b-etiquetas').click(); await w(900); R.sinEtiquetas = !ve('#etiquetas') && ve('#ficha'); $('#b-etiquetas').click(); await w(900); R.conEtiquetas = ve('#etiquetas');
  $('#b-ficha').click(); await w(600); R.fichaCerrada = !ve('#ficha') && a.sel?.id === 'gatillo'; a.select(a.parts.get('canon')); await w(600); R.fichaVuelve = ve('#ficha');
  $('#b-limpio').click(); await w(900); R.limpio = nada() && ve('#b-mostrar'); $('#b-mostrar').click(); await w(900); R.vuelve = T.every(ve) && !ve('#b-mostrar');
  pulsa('o'); await w(900); R.teclaO = nada(); pulsa('Escape'); await w(900); R.escape = ve('#barra') && a.sel?.id === 'canon'; pulsa('t'); await w(900); R.teclaT = !ve('#etiquetas'); pulsa('t');
  a.cargadores(); a.coleccion.ver(a.coleccion.lista[0].spec.id); await w(600); a.coleccion.desarmar(); await w(2000); R.cargador = T.every(ve) || T.filter((s) => !ve(s)); $('#b-limpio').click(); await w(900); R.cargadorLimpio = nada(); $('#b-mostrar').click();
  a.exhibicion(); await w(900); $('#b-limpio').click(); await w(900); R.exhibicion = nada() && $('#b-etiquetas').hidden; a.menu(); await w(900); R.menu = !a.ui.limpio && ve('#menu');
  R.mal = Object.entries(R).filter(([, v]) => v !== true).map(([k]) => k); return R;
})()
