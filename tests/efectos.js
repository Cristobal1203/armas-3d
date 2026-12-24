// Munición: cada carga se dispara en primera persona, llega al blanco y deja su marca y su rastro, sin errores. Pégalo en la consola con `npm run dev`.
(async () => {
  const a = window.app, { W } = await import('/src/data/activa.js'), { efectoDe } = await import('/src/data/efectos.js'), R = { mal: [], fallos: [], tiros: 0 }, w = (ms) => new Promise((r) => setTimeout(r, ms)); addEventListener('error', (e) => R.fallos.push(e.message)); a.cfg.fallos = 'nunca'; a.primera(); await w(900); a.mira.apuntar(true); await w(400);
  const modo = Object.keys(W.MODOS ?? {}).find((m) => m === 'semi') ?? Object.keys(W.MODOS ?? {}).find((m) => m !== 'seguro'); if (modo && a.modo !== modo) a.setModo(modo);
  for (const cal of [a.equipo.calibre]) for (const b of W.municion[cal]) {
    a.equipo.cargarBala(b.id); a.montaje.poner(a.montaje.spec.cap); if (!W.abierto) a.recamara = 1; await w(160); const e = efectoDe(cal, b), n = a.mira.iHueco, t = a.efectos.iT; if (!e.sale || !e.da || !(e.fuerza > 0)) R.mal.push(`ficha ${b.id}`);
    a.disparo.apretar(); a.disparo.soltar(); await w(W.abierto ? 520 : 330); R.tiros++; if (a.mira.iHueco === n) R.mal.push(`sin marca ${b.id}`); if (!!e.traza !== a.efectos.iT > t) R.mal.push(`rastro ${b.id}`); await w(120); a.disparo.parar(true);
  }
  await w(400); R.marcas = [a.mira.huecos.count, a.mira.cercos.count]; if (R.marcas[0] !== R.marcas[1]) R.mal.push('cercos'); a.exhibicion(); await w(500); if (R.fallos.length) R.mal.push('errores'); return R;
})()
