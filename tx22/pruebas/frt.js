// Gatillo FRT de la TX22: ritmo, vaivén del gatillo, cámara lenta y vuelta al gatillo normal. Lista vacía en `mal` = correcto
(async () => {
  const a = window.app, D = a.disparo, st = a.stage, R = {};
  a.cfg.fallos = 'nunca'; st.renderer.setAnimationLoop(null); const dibuja = st.composer.render; st.composer.render = () => {};
  const paso = (s) => { for (let i = Math.max(1, Math.round(s * 120)); i > 0; i--) { a.last = performance.now() - 1000 / 120; a.frame(); } }; a.exhibicion(); a.auto = false; paso(2.2); a.setModo('semi'); paso(0.5);
  R.tiroFrt = a.tiro === 'frt'; const n0 = a.balas; let min = 1, idas = 0, antes = 1; D.apretar(); for (let i = 0; i < 60; i++) { paso(1 / 120); if (i > 4) { min = Math.min(min, D.dedo); if (antes > 0.3 && D.dedo <= 0.3) idas++; antes = D.dedo; } } const enMedio = n0 - a.balas; D.soltar(); paso(0.6);
  R.gastaVarios = enMedio >= 6 && enMedio <= 9; R.vuelveSolo = min < 0.3 && idas >= 5; R.paraAlSoltar = n0 - a.balas <= enMedio + 1; R.sueltaElDedo = D.dedo < 0.05;
  a.equipo.elegir('gatillo', ''); paso(0.3); R.tiroSemi = a.tiro === 'semi'; const n1 = a.balas; D.apretar(); paso(0.6); D.soltar(); paso(0.5); R.unoPorPulsacion = n1 - a.balas === 1;
  a.equipo.elegir('gatillo', 'frt'); paso(0.2); D.lento = true; const n2 = a.balas; D.apretar(); paso(0.5); R.lenta = n2 - a.balas === 1; D.soltar(); paso(6); R.sigueLenta = D.lento === true; a.despiece(); paso(1); R.acabaAlCambiar = D.lento === false; a.exhibicion(); paso(2);
  st.composer.render = dibuja; st.renderer.setAnimationLoop(() => a.frame()); R.datos = { enMedio, min: +min.toFixed(2), idas }; R.mal = Object.entries(R).filter(([, v]) => v === false).map(([k]) => k); return R;
})()
