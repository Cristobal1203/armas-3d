// Doble acción, seguro que baja el martillo y martillo a mano. Abrir con `?arma=ppk` y `npm run dev`.
(async () => {
  const a = window.app, R = {}, D = a.disparo, st = a.stage; a.cfg.manual = true; a.cfg.fallos = 'nunca'; st.renderer.setAnimationLoop(null); const dibuja = st.composer.render; st.composer.render = () => {};
  const paso = (n = 1, ms = 16) => { for (let i = 0; i < n; i++) { a.last = performance.now() - ms; a.frame(); } }, { W } = await import('/src/data/activa.js'), z = () => D.martillo.rotation.z, cerca = (x) => Math.abs(z() - x) < 0.02, ARR = W.martillo * 0.88, tecla = (k) => dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true }));
  a.exhibicion(); a.auto = false; paso(150); a.setModo('semi'); paso(20); const b0 = a.balas; R.empiezaAtras = D.armado && cerca(ARR);
  a.setModo('seguro'); paso(60); R.seguroLoBaja = !D.armado && cerca(0) && a.balas === b0 && a.recamara === 1;
  D.apretar(); paso(20); D.soltar(); paso(10); R.seguroNoDispara = a.balas === b0; tecla('k'); paso(60); R.seguroNoAmartilla = !D.armado;
  a.setModo('semi'); paso(40); R.sigueAbajo = !D.armado; D.apretar(); paso(4); R.loLevanta = z() > 0.1 && a.balas === b0; paso(12); D.soltar(); paso(70); R.dobleAccionDispara = a.balas === b0 - 1 && D.armado && cerca(ARR);
  tecla('k'); paso(60); R.bajaAMano = !D.armado && a.balas === b0 - 1; tecla('k'); paso(60); R.subeAMano = D.armado; D.apretar(); paso(3); D.soltar(); paso(60); R.simpleDispara = a.balas === b0 - 2;
  a.setModo('seguro'); paso(60); a.manos.montar(); paso(120); R.conSeguroVuelve = !D.armado && cerca(0); a.setModo('semi'); paso(20); a.manos.montar(); paso(120); R.correderaAmartilla = D.armado;
  st.composer.render = dibuja; st.renderer.setAnimationLoop(() => a.frame()); a.cfg.manual = false; R.mal = Object.entries(R).filter(([, v]) => v === false).map(([x]) => x); return R;
})()
