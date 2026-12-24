// Dejar atrás la corredera o el cerrojo con el retén, sin munición y con ella. Vale para todas las armas (`?arma=`).
(async () => {
  const a = window.app, R = {}, st = a.stage, M = a.manos, D = a.disparo; a.cfg.manual = true; a.cfg.fallos = 'nunca'; st.renderer.setAnimationLoop(null); const dibuja = st.composer.render; st.composer.render = () => {};
  const paso = (n = 1) => { for (let i = 0; i < n; i++) { a.last = performance.now() - 16; a.frame(); } st.scene.updateMatrixWorld(true); }, W = (await import('/src/data/activa.js')).W, tecla = (k) => dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true })), boton = () => document.querySelector('[data-c="fijar"]');
  a.exhibicion(); a.auto = false; paso(130); const p = a.parts.get(W.tira[0]), atras = () => p.home.x - p.root.position.x;
  if (!M.conReten) { const n = a.balas; tecla('j'); paso(60); R.noTiene = a.balas === n && !boton(); }
  else {
    // Sin cargador ni cartucho: con la tecla queda atrás, y el mismo mando la suelta
    M.expulsar(); paso(90); M.montar(); paso(90); R.vacia = a.balas === 0 && !D.abierta && atras() < 1e-6;
    tecla('j'); paso(120); R.queda = !!D.abierta && atras() > W.recorrido * 0.5; tecla('j'); paso(90); R.suelta = !D.abierta && atras() < 1e-6;
    boton().click(); paso(120); R.conBoton = !!D.abierta && !boton(); M.montar(); paso(90); R.conB = !D.abierta;
    // A medio tirar con el ratón
    const w = p.world(), q = w.clone().project(st.camera); M.cogerCorredera(p, { x: q.x, y: q.y }, w); const T = M.tiron, d = w.clone().addScaledVector(T.dir, W.recorrido * 1.1).project(st.camera); M.tirar({ x: d.x, y: d.y }); paso(2); M.fijar(); paso(90); R.tirando = !!D.abierta && !M.tiron && atras() > W.recorrido * 0.5;
    // Con cargador lleno: al soltarla sube el primero
    a.recargar(); paso(260); R.sigue = !!D.abierta; tecla('j'); paso(90); R.carga = !D.abierta && !!a.recamara; const n = a.balas; tecla('j'); paso(120); R.saca = !!D.abierta && a.balas === n - 1; tecla('j'); paso(90); D.apretar(); paso(2); D.soltar(); paso(90); R.dispara = a.balas <= n - 2;
  }
  st.composer.render = dibuja; st.renderer.setAnimationLoop(() => a.frame()); a.cfg.manual = false; R.mal = Object.entries(R).filter(([, v]) => v === false).map(([x]) => x); return R;
})();
