// Cargar la recámara tirando con el ratón: con ella vacía entra un cartucho y no sale ninguno, aunque la mano se mueva atrás; con ella llena sale uno solo. Vale para todas las armas (`?arma=`).
(async () => {
  const a = window.app, R = {}, D = a.disparo, st = a.stage, { W } = await import('/src/data/activa.js'), V = st.camera.position.constructor; a.cfg.manual = true; a.cfg.fallos = 'nunca'; st.renderer.setAnimationLoop(null); const dibuja = st.composer.render; st.composer.render = () => {};
  const paso = (n = 1) => { for (let i = 0; i < n; i++) { a.last = performance.now() - 16; a.frame(); } st.scene.updateMatrixWorld(true); }, ev = (t, x, y) => a.canvas.dispatchEvent(new PointerEvent(t, { clientX: x, clientY: y, button: 0, buttons: t === 'pointerup' ? 0 : 1, bubbles: true, pointerId: 1 })), px = (v) => { const q = v.clone().project(st.camera); return (q.x / 2 + 0.5) * innerWidth; };
  a.exhibicion(); a.auto = false; paso(130); const cap = a.montaje.spec.cap, enteras = () => D.capsulas.filter((c) => c.entera && c.vida > 0).length;
  let g = null; const busca = () => { g = null; for (const lado of ['der', 'izq']) { a.vista(lado); paso(110); for (let y = 70; y < innerHeight - 150 && !g; y += 5) for (let x = 230; x < innerWidth - 20; x += 5) { const p = a.pick({ clientX: x, clientY: y }); if (p && W.tira.includes(p.id) && p.id !== 'selector') { g = [x, y]; break; } } if (g) break; } return !!g; }; R.alcanzable = busca();
  a.group.updateMatrixWorld(true); const signo = () => px(a.group.localToWorld(new V(-1, 0, 0))) < px(a.group.localToWorld(new V(0, 0, 0))) ? -1 : 1; let s = 1;
  /** Tira hasta el tope, tiembla allí como una mano real y suelta. Devuelve cuántos cartuchos enteros han salido. */
  const tira = () => { paso(400); if (!busca()) R.alcanzable = false; s = signo(); let n = 0; const mira = () => (n = Math.max(n, enteras())); ev('pointerdown', ...g); for (let i = 1; i <= 12; i++) { ev('pointermove', g[0] + s * i * 36, g[1]); paso(1); mira(); } for (let i = 0; i < 10; i++) { ev('pointermove', g[0] + s * (i % 2 ? 432 : 120), g[1]); ev('pointermove', g[0] + s * 432, g[1]); paso(1); mira(); if (a.recamara && D.saca.visible && !R.llena) R.seDibuja = true; } ev('pointerup', g[0] + s * 432, g[1]); for (let i = 0; i < 50; i++) { paso(1); mira(); } return n; };
  if (W.abierto) { R.noAplica = true; } else {
    a.setCargador(false); paso(80); if (a.recamara) { a.manos.montar(); paso(80); } R.vacia = a.recamara === 0 && a.balas === 0 && !D.abierta;
    a.setCargador(true); paso(120); const n0 = a.montaje.n; let n = tira(); R.entraUno = a.recamara === 1 && a.montaje.n === n0 - 1; R.noSaleNinguno = n === 0; R.noSeDibuja = !R.seDibuja; delete R.seDibuja;
    R.llena = true; const b = a.balas; n = tira(); R.saleUno = n === 1 && a.balas === b - 1 && a.recamara === 1;
    a.setCargador(false); paso(80); a.manos.montar(); paso(80); a.ponerCargador(W.CARGADORES[1].id); paso(260); const c = a.montaje.n; n = tira(); R.conOtro = n === 0 && a.recamara === 1 && a.montaje.n === c - 1;
  }
  st.composer.render = dibuja; st.renderer.setAnimationLoop(() => a.frame()); a.cfg.manual = false; R.mal = Object.entries(R).filter(([, v]) => v === false).map(([x]) => x); return R;
})()
