// El tiro de la recámara se conserva al cambiar de cargador, y el retén suelta la corredera o el cerrojo con su sonido. Vale para todas las armas (`?arma=`).
(async () => {
  const a = window.app, R = {}, D = a.disparo, st = a.stage; await a.sonidos; a.cfg.manual = true; a.cfg.fallos = 'nunca'; st.renderer.setAnimationLoop(null); const dibuja = st.composer.render; st.composer.render = () => {};
  const paso = (n = 1, ms = 16) => { for (let i = 0; i < n; i++) { a.last = performance.now() - ms; a.frame(); } st.scene.updateMatrixWorld(true); }, W = (await import('/src/data/activa.js')).W, tiro = () => { D.apretar(); paso(2); D.soltar(); paso(30); }, espera = (ms) => new Promise((r) => setTimeout(r, ms));
  const lista = () => { if (a.disparo.fallo || !a.recamara) { a.manos.montar(); paso(60); } }; 
  // Anota cada sonido con el momento en que se oye su golpe
  const oidos = [], ini = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function (t = 0, desde = 0) { const d = this.buffer.getChannelData(0); let m = 0, n = 0; for (let i = 0; i < d.length; i++) if (Math.abs(d[i]) > m) { m = Math.abs(d[i]); n = i; } oidos.push({ t: t - this.context.currentTime + n / this.buffer.sampleRate - desde, dur: this.buffer.duration, pico: m }); return ini.call(this, t, desde); };
  a.exhibicion(); a.auto = false; paso(130); if (W.quitaSelector) a.setSelector(false); else a.setModo('semi'); paso(60); a.ponerCargador(W.primero); paso(260); const cap = a.montaje.spec.cap, texto = () => document.querySelector('#balas').textContent;
  R.inicio = a.balas === cap && a.recamara === 1; tiro(); R.gasta = a.balas === cap - 1; a.recargar(); paso(260); R.masUno = a.balas === cap + 1 && a.montaje.n === cap; R.marcador = texto() === `${cap + 1} / ${cap}+1`; a.recargar(); paso(260); R.noAcumula = a.balas === cap + 1;
  const atras = () => !!D.abierta === !W.cierraVacia, t0 = D.total; for (let i = 0; i < cap + 1; i++) tiro(); R.disparaTodos = D.total - t0 === cap + 1 && a.balas === 0 && atras();
  R.boton = document.querySelector('[data-c=montar]').textContent.startsWith(W.cierraVacia ? 'Mover' : 'Soltar'); a.recargar(); paso(260); R.noSeCargaSola = atras() && a.recamara === 0 && a.balas === cap; { const t = D.total; D.apretar(); D.soltar(); paso(5); R.abiertaNoDispara = D.total === t; } a.manos.montar(); R.sube = D.subiendo; for (let i = 0; i < (W.cierraVacia ? 40 : 12); i++) { if (W.cierraVacia) R.sube ||= D.subiendo; paso(1); if (D.sube.visible) R.seVe = true; } R.seVe ??= false; paso(40); R.vacioSinMas = a.balas === cap && a.recamara === 1 && !D.abierta && !D.sube.visible;
  // Quitar y poner: los del cargador y el de la recámara siguen siendo los mismos
  tiro(); a.manos.expulsar(); paso(40); R.quedaUno = a.balas === 1 && a.recamara === 1 && texto().startsWith('1 en la recámara'); a.setCargador(true); paso(260); R.vuelve = a.balas === cap - 1;
  a.manos.expulsar(); paso(40); a.manos.montar(); paso(60); R.vaciaMano = a.balas === 0 && a.recamara === 0; a.setCargador(true); paso(300); R.cerradaSinCargar = !a.recamara && !D.abierta && a.balas === cap - 2; { const t = D.total; D.apretar(); D.soltar(); paso(10); R.vaciaNoDispara = D.total === t && a.balas === cap - 2; } a.manos.montar(); paso(60); R.tiraYCarga = a.recamara === 1 && a.balas === cap - 2 && !D.abierta;
  const otro = W.CARGADORES.find((c) => c.cal !== a.montaje.spec.cal); if (otro) { a.ponerCargador(otro.id); paso(320); R.otroCalibre = a.balas === otro.cap && a.recamara === 0; lista(); a.ponerCargador(W.primero); paso(320); lista(); }
  // Clic real sobre el retén con el cargador vacío: suelta, suena el clic y después el golpe, y se ve cerrar
  a.recargar(); paso(260); lista(); while (a.balas) tiro(); paso(40); const ret = [...a.parts.values()].filter((p) => /^reten/.test(p.id)); let punto = null;
  if (!ret.length) { // sin retén a la vista (la Luger): se suelta con el botón de la interfaz
    oidos.length = 0; a.manos.montar(); paso(20); R.suelta = !D.abierta; paso(W.cierraVacia ? 40 : 0); R.cerrada = D.corrida === 0; R.suena = oidos.some((o) => o.pico > 0.5);
  } else {
  for (const lado of ['izq', 'der']) { a.vista(lado); paso(110); for (let y = 40; y < innerHeight - 130 && !punto; y += 4) for (let x = 250; x < innerWidth - 10; x += 4) if (ret.includes(a.pick({ clientX: x, clientY: y }))) { punto = [x, y]; break; } if (punto) break; }
  R.seAlcanza = !!punto; const ev = (t) => a.canvas.dispatchEvent(new PointerEvent(t, { clientX: punto[0], clientY: punto[1], button: 0, buttons: 1, pointerId: 1, bubbles: true })); await espera(300); oidos.length = 0; ev('pointerdown'); ev('pointerup'); R.sonidos = oidos.map((o) => [+o.t.toFixed(3), +o.pico.toFixed(2)]);
  R.dosSonidos = oidos.length === 2 && oidos.every((o) => o.pico > 0.5) && oidos[0].t < 0.03 && Math.abs(oidos[1].t - 0.125) < 0.012; R.suelta = !D.abierta && !a.sel; paso(20); R.cerrada = D.corrida === 0;
  }
  D.apretar(); D.soltar(); paso(5); R.noDispara = a.balas === 0; a.recargar(); paso(320); lista(); R.listaOtraVez = a.recamara === 1 && a.balas === cap; const n = D.total; tiro(); R.vuelveADisparar = D.total === n + 1;
  oidos.length = 0; for (let i = 0; i < 8; i++) { (await import('/src/core/audio.js')).sonido.atras(); } R.atras = oidos.map((o) => +o.pico.toFixed(2)); R.atrasSuena = oidos.length >= 8 && oidos.every((o) => o.pico > 0.5);
  AudioBufferSourceNode.prototype.start = ini; paso(60); R.sitio = [...a.parts.values()].filter((p) => p.root.visible).every((p) => p.root.position.distanceTo(p.home) < 1e-5);
  st.composer.render = dibuja; st.renderer.setAnimationLoop(() => a.frame()); a.cfg.manual = false; R.mal = Object.entries(R).filter(([, v]) => v === false).map(([x]) => x); return R;
})()
