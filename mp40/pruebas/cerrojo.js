// Cerrojo abierto de la MP40: espera atrás, avanza al disparar y se queda delante si no hay cartuchos. Abrir ?arma=mp40 con `npm run dev`.
(async () => {
  const a = window.app, D = a.disparo, R = {}, w = (t) => new Promise((r) => setTimeout(r, t)); a.cfg.manual = true; a.cfg.fallos = 'nunca'; a.exhibicion(); a.auto = false; await w(400); a.stage.renderer.setAnimationLoop(null);
  const T = (n = 1) => { for (let i = 0; i < n; i++) { a.last = performance.now() - 16; a.frame(); } }, seg = async (s) => { for (let t = 0; t < s * 1000; t += 40) { T(3); await w(30); } };
  await seg(0.8); const L = a.cargador === 'mp32' ? 32 : a.balas;
  R.montada = D.abierta && a.balas === L && a.recamara === 0;
  // Un toque corto: un solo tiro, y vuelve a quedarse atrás
  D.apretar(); T(1); D.soltar(); R.avanza = !D.abierta; await seg(0.6); R.unTiro = a.balas === L - 1; R.vuelveAtras = D.abierta && D.t < 0;
  // Mantener apretado: ráfaga, y para montada
  D.apretar(); for (let i = 0; i < 60; i++) T(1); D.soltar(); await seg(0.6); const g = L - 1 - a.balas; R.rafaga = g >= 6 && g <= 10; R.gastadas = g; R.quedaMontada = D.abierta;
  // Seguro
  a.setModo('seguro'); await seg(0.5); const b = a.balas; D.apretar(); T(10); D.soltar(); R.seguro = a.balas === b && D.abierta; const p = a.parts.get('selector'); let giro = 0; p.root.traverse((o) => { if (o.name === 'giro_montar') giro = o.rotation.x; }); R.palancaGira = Math.abs(giro) > 0.3; a.setModo('auto'); await seg(0.5);
  // Vaciar: el cerrojo se queda delante, sin tope de último cartucho
  a.magazine?.poner?.(3); a.montaje?.poner?.(3); if (a.balas === 3) { D.apretar(); for (let i = 0; i < 80; i++) T(1); D.soltar(); await seg(0.6); R.vacia = a.balas === 0; R.quedaDelante = !D.abierta; D.apretar(); T(2); D.soltar(); await seg(0.3); R.noDispara = a.balas === 0 && !D.abierta; } else R.pudoVaciar = false;
  // Montar vacía: avanza sin disparar
  a.manos.montar(); await seg(1.2); R.seMontaVacia = D.abierta; D.apretar(); T(2); D.soltar(); await seg(0.4); R.cierraVacia = !D.abierta;
  // Recargar y volver a montar
  a.recargar(); await seg(3.2); R.recarga = a.balas === L; if (!D.abierta) { a.manos.montar(); await seg(1.2); } R.remonta = D.abierta && a.recamara === 0; D.apretar(); T(1); D.soltar(); await seg(0.6); R.disparaOtraVez = a.balas === L - 1;
  // Fallos: cada uno detiene el arma y se despeja montándola
  for (const f of ['percusion', 'chimenea', 'alimentacion']) { a.cfg.fallos = 'nunca'; if (!D.abierta) { a.manos.montar(); await seg(1.2); } D.provocar(f); D.apretar(); T(1); D.soltar(); await seg(0.8); const c = !!D.fallo; a.manos.montar(); await seg(1.4); R[f] = c && !D.fallo && D.abierta; }
  // Doble alimentación: hay que sacar el cargador para despejarla
  D.provocar('doble'); D.apretar(); T(1); D.soltar(); await seg(0.8); const c = D.fallo?.tipo === 'doble'; a.setCargador(false); await seg(1); a.manos.montar(); await seg(1.4); const l = !D.fallo; a.setCargador(true); await seg(1.6); R.doble = c && l;
  a.stage.renderer.setAnimationLoop(() => a.frame()); a.cfg.manual = false; R.mal = Object.entries(R).filter(([, v]) => v === false).map(([k]) => k); return R;
})()
