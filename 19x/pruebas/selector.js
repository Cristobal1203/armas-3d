// Comprueba el selector fijo: siempre automático, sin partes móviles, y semiautomático al quitarlo (consola de `npm run dev`).
(async () => {
  const a = window.app, R = {}, st = a.stage, D = a.disparo; a.cfg.manual = true; a.cfg.fallos = 'nunca'; st.renderer.setAnimationLoop(null); const paso = (n = 1) => { for (let i = 0; i < n; i++) { a.last = performance.now() - 16; a.frame(); } }, tecla = (k) => dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true })), tira = (n) => { const t = D.total; D.apretar(); paso(n); D.soltar(); paso(80); return D.total - t; };
  a.exhibicion(); a.auto = false; paso(130); const S = a.parts.get('selector'); R.fijo = !a.pasador && !document.querySelector('[data-modo-tiro]') && document.querySelector('#fijo')?.textContent === 'Automático' && a.tiro === 'auto';
  tecla('x'); paso(10); R.sigueAuto = a.modo === 'auto'; R.seguido = tira(40) > 5; document.querySelector('[data-c=selector]').click(); paso(80); R.quitado = !S.root.visible && a.tiro === 'semi' && !!document.querySelector('#semi');
  a.recargar(); paso(200); if (!a.recamara) { a.manos.montar(); paso(80); } R.semi = tira(40) === 1; tecla('z'); paso(80); R.puesto = S.root.visible && a.tiro === 'auto'; a.despiece(); paso(120); R.despiece = S.root.visible;
  st.renderer.setAnimationLoop(() => a.frame()); a.cfg.manual = false; R.mal = Object.entries(R).filter(([, v]) => v === false).map(([k]) => k); return R;
})()
