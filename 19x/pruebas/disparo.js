// Comprueba el disparo en los dos modos, avanzando fotogramas fijos de 16 ms (consola de `npm run dev`).
(async () => {
  window.app.cfg.fallos = 'nunca'; const a = window.app, D = a.disparo, R = {}, w = (ms) => new Promise((r) => setTimeout(r, ms)), paso = (n) => { for (let i = 0; i < n; i++) { a.last = performance.now() - 16; a.frame(); } };
  const quieta = () => { a.group.updateMatrixWorld(true); const q = a.group.localToWorld(a.parts.get('cargador').home.clone().set(a.centro.x, a.centro.y, a.centro.z)); return Math.hypot(q.x, q.z) < 0.02; };
  const casa = () => [...a.parts.values()].every((p) => p.root.position.distanceTo(p.home) < 1e-6) && Math.abs(a.group.rotation.z) < 1e-4 && quieta();
  const tecla = (t) => dispatchEvent(new KeyboardEvent(t, { key: ' ', bubbles: true })), boton = (t) => document.querySelector('[data-tirar]').dispatchEvent(new PointerEvent(t, { bubbles: true, button: 0 }));
  a.stage.renderer.setAnimationLoop(null); a.exhibicion(); paso(120); let n = D.total, max = 0;
  const usa = (m) => { a.recargar(); paso(160); if (!a.recamara) { a.manos.montar(); paso(60); } a.setModo(m); paso(60); n = D.total; };
  usa('rafaga'); tecla('keydown'); for (let i = 0; i < 90; i++) { paso(1); max = Math.max(max, a.parts.get('corredera').home.x - a.parts.get('corredera').root.position.x); } R.rafagaMantenida = D.total - n === 3; R.vaiven = max > 2.5; tecla('keyup'); paso(150); R.reposo = casa();
  boton('pointerdown'); boton('pointerup'); paso(60); R.boton = D.total - n === 6;
  usa('rafaga'); boton('pointerdown'); boton('pointerup'); paso(120); R.rafaga = D.total - n === 3; R.rafagaReposo = (paso(60), casa());
  usa('auto'); tecla('keydown'); paso(40); const k = D.total - n; tecla('keyup'); paso(60); R.auto = k >= 12 && k <= 14 && D.total - n <= k + 1; R.tirosAuto = k; R.casquillos = D.vainas.visible; paso(100); R.autoReposo = casa();
  tecla('keydown'); paso(20); a.despiece(); const t = D.total; paso(100); R.cortaAlSalir = D.total === t && !D.activo && a.group.rotation.z === 0; tecla('keyup');
  tecla('keydown'); paso(20); R.soloExhibicion = D.total === t; tecla('keyup'); a.exhibicion(); paso(150); R.vuelve = casa();
  a.recargar(); paso(160); if (!a.recamara) { a.manos.montar(); paso(60); } a.select(a.parts.get('visor')); paso(60); tecla('keydown'); tecla('keyup'); paso(60); R.toqueAuto = D.total === t + 1; paso(60); R.conPiezaFuera = D.total === t + 1 && !a.sel && casa();
  a.cfg.destello = false; tecla('keydown'); paso(2); R.sinDestello = D.total === t + 2 && D.brillo === 0; tecla('keyup'); a.cfg.destello = true; paso(400); R.limpio = !D.vainas.visible && D.humo.every((s) => !s.visible);
  // sin selector: un tiro por pulsación, aunque se mantenga; recarga y vuelta a ponerlo
  a.recargar(); paso(160); if (!a.recamara) { a.manos.montar(); paso(60); } const S = a.parts.get('selector'), bs = () => document.querySelector('[data-c=selector]'); bs().click(); paso(60); R.quitado = !a.conSelector && !S.root.visible && a.tiro === 'semi' && !!document.querySelector('#semi') && !a.visibles.includes(S);
  n = D.total; tecla('keydown'); let g = 0; for (let i = 0; i < 90; i++) { paso(1); g = Math.max(g, a.group.rotation.z); } tecla('keyup'); R.semiMantenido = D.total - n === 1; R.retroceso = g > 0.07 && g < 0.18; R.grados = +(g * 57.3).toFixed(1);
  for (let i = 0; i < 4; i++) { tecla('keydown'); paso(3); tecla('keyup'); paso(12); } R.semiRepetido = D.total - n === 5; paso(100); R.semiReposo = casa() && a.group.rotation.x === 0;
  for (let i = 0; i < 14; i++) { tecla('keydown'); paso(3); tecla('keyup'); paso(12); } R.semiVacia = a.balas === 0 && D.abierta && D.total - n === 18; a.recargar(); paso(160); a.manos.montar(); paso(60); R.semiRecarga = a.balas === 17 && !D.abierta && !S.root.visible;
  a.setModo('auto'); R.sinModo = a.tiro === 'semi'; a.despiece(); paso(120); R.ocultoDespiece = !S.root.visible; a.prepararReto(); paso(60); R.enReto = S.root.visible; document.querySelector('#velo').classList.remove('on'); a.exhibicion(); paso(150); R.sigueQuitado = !S.root.visible;
  dispatchEvent(new KeyboardEvent('keydown', { key: 'z' })); paso(60); R.puesto = a.conSelector && S.root.visible && a.tiro === a.modo && casa(); usa('rafaga'); tecla('keydown'); tecla('keyup'); paso(60); R.vuelveRafaga = D.total - n === 3; paso(100);
  // los botones responden aunque las piezas aún se estén moviendo
  a.despiece(); paso(20); a.exhibicion(); paso(3); bs().click(); document.querySelector('[data-c=quitamag]').click(); paso(150); R.enMovimiento = !S.root.visible && !a.parts.get('cargador').root.visible && !a.parts.get('base').root.visible; bs().click(); document.querySelector('[data-c=quitamag]').click(); paso(4); bs().click(); bs().click(); paso(150); R.vuelven = S.root.visible && a.parts.get('base').root.visible && casa();
  a.stage.renderer.setAnimationLoop(() => a.frame()); R.mal = Object.entries(R).filter(([, v]) => v === false).map(([k]) => k); return R;
})()
