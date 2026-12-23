// Selector de fábrica: semi y automático. Abrir con ?arma=glock18 y `npm run dev`.
(async () => {
  const a = window.app, R = {}, D = a.disparo, st = a.stage; a.cfg.manual = true; a.cfg.fallos = 'nunca'; st.renderer.setAnimationLoop(null); const dibuja = st.composer.render; st.composer.render = () => {};
  const paso = (n = 1, ms = 16) => { for (let i = 0; i < n; i++) { a.last = performance.now() - ms; a.frame(); } st.scene.updateMatrixWorld(true); }, { W } = await import('/src/data/activa.js'), { sonido } = await import('/src/core/audio.js'), son = await a.sonidos;
  const oidos = [], f = sonido.disparo; sonido.disparo = (...x) => { oidos.push(JSON.stringify(x)); return f(...x); }; const palanca = a.equipo.palancas[0], z = () => palanca.rotation.z;
  a.exhibicion(); a.auto = false; paso(140); a.setModo('semi'); paso(30); a.ponerCargador('g18_33'); paso(260); R.sonidos = son.get('disparo_9mm')?.length > 0 && son.get('disparo_9mm_auto')?.length > 0; R.palanca = !!palanca && Math.abs(z()) < 0.01;
  let t = D.total; D.apretar(); paso(60); D.soltar(); paso(10); R.semiUnTiro = D.total - t === 1; R.semiSuena = oidos.length === 1 && !oidos[0].includes('"auto":true');
  a.setModo('auto'); paso(30); R.gira = Math.abs(z() - W.MODOS.auto.giro) < 0.01; oidos.length = 0; t = D.total; D.apretar(); paso(63); D.soltar(); const n = D.total - t; paso(20); R.tiros = n; R.veintePorSegundo = n >= 19 && n <= 22; R.para = D.total - t === n; R.autoSuena = oidos.length === n && oidos.every((o) => o.includes('"auto":true'));
  a.ciclarModo(); paso(30); R.vuelveSemi = a.modo === 'semi' && Math.abs(z()) < 0.01; R.botones = document.querySelectorAll('[data-modo-tiro]').length === 2;
  sonido.disparo = f; st.composer.render = dibuja; st.renderer.setAnimationLoop(() => a.frame()); a.cfg.manual = false; R.mal = Object.entries(R).filter(([, v]) => v === false).map(([x]) => x); return R;
})()
