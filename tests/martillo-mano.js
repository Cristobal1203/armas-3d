// El martillo se baja y se echa atrás a mano con el seguro puesto. Abrir con un arma de martillo visible (pitviper, kimber, staccato, p211, beretta93r, colt1911, deagle) y `npm run dev`.
(async () => {
  const a = window.app, R = {}, D = a.disparo, st = a.stage; a.cfg.manual = true; a.cfg.fallos = 'nunca'; st.renderer.setAnimationLoop(null); const dibuja = st.composer.render; st.composer.render = () => {};
  const paso = (n = 1, ms = 16) => { for (let i = 0; i < n; i++) { a.last = performance.now() - ms; a.frame(); } st.scene.updateMatrixWorld(true); }, z = () => D.martillo.rotation.z, { W } = await import('/src/data/activa.js'), el = a.canvas, cerca = (x) => Math.abs(z() - x) < 0.02, ARR = W.martillo * 0.88, tecla = (k) => dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true }));
  a.exhibicion(); a.auto = false; paso(150); a.setModo('semi'); paso(20); const b0 = a.balas;
  tecla('k'); paso(60); R.sinSeguroNo = D.armado && cerca(ARR);
  a.setModo('seguro'); paso(30); tecla('k'); paso(60); R.baja = !D.armado && cerca(0) && a.balas === b0 && a.recamara === 1;
  D.apretar(); paso(10); D.soltar(); paso(10); R.seguroNoDispara = a.balas === b0; a.setModo('semi'); paso(30); D.apretar(); paso(20); D.soltar(); paso(20); R.abajoNoDispara = a.balas === b0 && cerca(0);
  tecla('k'); paso(60); R.sube = D.armado && cerca(ARR); D.apretar(); paso(3); D.soltar(); paso(60); R.dispara = a.balas === b0 - 1 && D.armado;
  // Con el ratón: arrastrarlo hacia la boca lo acompaña y se queda abajo
  a.setModo('seguro'); paso(30); const V = a.group.position.constructor, m = D.martillo, c = st.camera; m.updateWorldMatrix(true, true); const caja = new (await import('/node_modules/.vite/deps/three.js')).Box3().setFromObject(m), w = caja.getCenter(new V());
  let p = null; for (const [d, l] of [[[0.35, 0.3, 1], 7], [[0.1, 0.5, 1], 14], [[-0.5, 0.6, 1], 14], [[-0.5, 0.6, -1], 14]]) { if (p) break; a.rig.fly(w.clone(), new V(...d), l, 0); paso(20); for (let i = -6; i <= 6 && !p; i++) for (let j = -6; j <= 6 && !p; j++) { const q = w.clone().project(c), X = ((q.x + 1) / 2) * innerWidth + i * 7, Y = ((1 - q.y) / 2) * innerHeight + j * 7; if (a.pick({ clientX: X, clientY: Y })?.id === 'martillo') p = [X, Y]; } } R.seVe = !!p;
  if (p) { const ev = (t, x, y, o = el) => o.dispatchEvent(new PointerEvent(t, { bubbles: true, button: 0, buttons: 1, pointerId: 1, clientX: x, clientY: y })), s = new V(1.15, 0, 0).add(w).project(c), dx = ((s.x + 1) / 2) * innerWidth - ((w.clone().project(c).x + 1) / 2) * innerWidth; ev('pointerdown', ...p); paso(2); ev('pointermove', p[0] + dx * 0.5, p[1]); paso(2); R.acompana = z() > 0.15 && z() < ARR - 0.1; ev('pointermove', p[0] + dx * 0.95, p[1]); paso(2); ev('pointerup', p[0] + dx * 0.95, p[1]); paso(60); R.arrastrado = !D.armado && cerca(0) && !a.manos.ocupado && a.balas === b0 - 1; }
  a.manos.montar(); paso(90); R.correderaAmartilla = D.armado && cerca(ARR); a.setModo('semi'); paso(20);
  st.composer.render = dibuja; st.renderer.setAnimationLoop(() => a.frame()); a.cfg.manual = false; R.mal = Object.entries(R).filter(([, v]) => v === false).map(([x]) => x); return R;
})()
