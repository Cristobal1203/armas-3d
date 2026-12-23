// Solo para la 19X (`?arma=19x`). Comprueba colección, desarmado, armado a mano, cambio en el arma, munición y zoom (consola de `npm run dev`). No dibuja: solo avanza fotogramas.
(async () => {
  window.app.cfg.fallos = 'nunca'; const a = window.app, R = {}, $ = (s) => document.querySelector(s), C = a.coleccion, paso = (n, d = 33) => { for (let i = 0; i < n; i++) { a.last = performance.now() - d; a.frame(); } };
  const ev = (t, x, y, el = a.canvas) => el.dispatchEvent(new PointerEvent(t, { clientX: x, clientY: y, bubbles: true, button: 0, buttons: t === 'pointerup' ? 0 : 1, pointerId: 1 }));
  const px = (v) => { const p = v.clone().project(a.stage.camera); return [(p.x * 0.5 + 0.5) * innerWidth, (0.5 - p.y * 0.5) * innerHeight]; };
  a.stage.renderer.setAnimationLoop(null); const pinta = a.stage.composer.render; a.stage.composer.render = () => { a.stage.scene.updateMatrixWorld(); a.stage.camera.updateMatrixWorld(); };
  $('[data-ir=cargadores]').click(); paso(60); R.todosVisibles = C.lista.length === 9 && C.lista.every((c) => c.grupo.visible) && !a.group.visible;
  { const c = C.lista[1], [x, y] = px(c.partes.find((p) => p.id === 'cuerpo').world()); ev('pointerdown', x, y); ev('pointerup', x, y); paso(50); R.clicAbre = C.activo === c && !C.lista[0].grupo.visible; }
  for (const c of C.lista) {
    const id = c.spec.id; $(`[data-mag=${id}]`).click(); paso(50); $('[data-c=desarmar]').click(); paso(60);
    R[id + 'Separa'] = c.partes.filter((p) => p.id !== 'cuerpo').every((p) => p.root.position.distanceTo(p.home) > 1.5);
    const s = $('#n-mag'); s.value = c.spec.cap; s.dispatchEvent(new Event('input', { bubbles: true })); paso(5); R[id + 'Llena'] = c.m.n === c.spec.cap && $('#n-ver').textContent === String(c.spec.cap);
    for (const p of c.partes) { $(`[data-pieza-mag=${p.id}]`).click(); paso(2); if (a.sel !== p || !$('#ficha').classList.contains('on') || $('#ficha .funcion').textContent !== p.funcion || $('.datos').children.length < 2) R[id + p.id + 'Ficha'] = false; } a.select(null);
    // arma a mano: arrastra una pieza hasta su sitio
    const p = c.partes.find((q) => q.id === 'base'), de = px(p.world()), hasta = px(p.home.clone().applyMatrix4(c.grupo.matrixWorld)); ev('pointerdown', ...de); const l = !!a.libre; ev('pointermove', de[0] + 1, de[1]); ev('pointermove', ...hasta); ev('pointerup', ...hasta); paso(20); R[id + 'Mano'] = l && p.dentro && p.root.position.distanceTo(p.home) < 1e-6;
    $('[data-c=armar]').click(); paso(60); R[id + 'Arma'] = c.partes.every((q) => q.root.position.distanceTo(q.home) < 1e-6);
  }
  $('[data-c=todos]').click(); paso(50); R.todos = !C.activo && C.lista.every((c) => c.grupo.visible && c.grupo.scale.x > 0.99);
  for (const c of C.lista) { // cada modelo, puesto en el arma y disparado
    const id = c.spec.id; $(`[data-mag=${id}]`).click(); paso(40); $('[data-c=poner]').click(); paso(140); a.group.updateMatrixWorld(true); const m = a.montajes.get(id); let bajo = 99; for (const o of a.parts.get('base').meshes) { const q = o.geometry.attributes.position, v = a.group.position.clone(); for (let i = 0; i < q.count; i += 7) bajo = Math.min(bajo, v.fromBufferAttribute(q, i).applyMatrix4(o.matrixWorld).y); }
    R[id + 'Puesto'] = a.cargador === id && a.balas === c.spec.cap + 1 && m.n === c.spec.cap && a.mode === 'exhibicion' && bajo > 0.7; a.setModo('rafaga'); paso(20); a.disparo.apretar(); a.disparo.soltar(); paso(60, 16); R[id + 'Rafaga'] = a.balas === c.spec.cap - 2 && m.n === a.balas - 1;
    $('[data-ir=cargadores]').click(); paso(50);
  }
  // sin cargador solo dispara el de la recámara; al devolverlo conserva sus cartuchos
  $('[data-ir=exhibicion]').click(); paso(50); { a.ponerCargador('t33'); paso(60); a.setModo('rafaga'); paso(20); a.disparo.apretar(); a.disparo.soltar(); paso(60, 16); const b = a.balas, t = a.disparo.total; $('[data-c=quitamag]').click(); paso(40); a.disparo.apretar(); a.disparo.soltar(); paso(40, 16); R.sinCargador = a.disparo.total === t + 1 && a.balas === 0 && !a.parts.get('cargador').root.visible && !a.parts.get('base').root.visible; $('[data-c=quitamag]').click(); paso(40); R.devuelto = a.balas === b - 1 && b === 31 && a.parts.get('cargador').root.visible; a.manos.montar(); paso(60); a.disparo.apretar(); a.disparo.soltar(); paso(60, 16); R.disparaOtraVez = a.balas === b - 4; a.recargar(); paso(60); }
  a.setModo('auto'); paso(20); a.disparo.apretar(); paso(420, 16); a.disparo.soltar(); const n = a.disparo.total; R.vacia = a.balas === 0 && a.disparo.abierta; a.disparo.apretar(); a.disparo.soltar(); paso(40, 16); R.sinBalas = a.disparo.total === n;
  $('[data-c=recargar]').click(); paso(90); a.manos.montar(); paso(60); R.recarga = a.balas === 33 && !a.disparo.abierta && [...a.parts.values()].every((p) => p.root.position.distanceTo(p.home) < 1e-6);
  const sel = $('#cargador'); sel.value = 'g17'; sel.dispatchEvent(new Event('input', { bubbles: true })); paso(60); R.menu = a.cargador === 'g17' && a.balas === 18;
  // mismo manejo que el arma: abrir desde ella, asomar, girar, reto y vuelta con una pieza elegida
  $('[data-c=abrirmag]').click(); paso(60); const g = C.activo; R.abrirDesdeArma = a.mode === 'cargadores' && g?.spec.id === a.cargador;
  for (const p of g.partes) { a.select(p); paso(25); const d = p.root.position.distanceTo(p.home); if (p.id !== 'cuerpo' && (p.id !== 'cartuchos' || g.m.n) && d < 0.5) R['asoma_' + p.id] = false; a.select(null); paso(25); if (p.root.position.distanceTo(p.home) > 1e-6) R['vuelve_' + p.id] = false; }
  $('[data-c=auto]').click(); const r0 = g.grupo.rotation.y; paso(20); R.gira = g.grupo.rotation.y > r0 + 0.1; $('[data-c=auto]').click(); a.vista('iso'); paso(40);
  for (const c of C.lista) { C.ver(c.spec.id); paso(50); $('[data-c=reto]').click(); paso(60); const fuera = c.partes.filter((p) => p.id !== 'cuerpo'); let ok = !!C.reto && fuera.every((p) => { const [x, y] = px(p.world()); return x > 0 && x < innerWidth && y > 60 && y < innerHeight; });
    for (const p of fuera) { const q = px(p.world()); let de = null; for (let r = 0; r < 60 && !de; r += 3) for (let k = 0; k < 8; k++) { const o = [q[0] + r * Math.cos(k * 0.785), q[1] + r * Math.sin(k * 0.785)]; if (a.pick({ clientX: o[0], clientY: o[1] }) === p) { de = o; break; } }
      if (!de) { ok = false; continue; } const h = px(p.home.clone().applyMatrix4(c.grupo.matrixWorld)), f = [de[0] + h[0] - q[0], de[1] + h[1] - q[1]]; ev('pointerdown', ...de); ev('pointermove', de[0] + 1, de[1]); ev('pointermove', ...f); ev('pointerup', ...f); paso(12); }
    paso(40); R[c.spec.id + 'Reto'] = ok && !C.reto && c.partes.every((p) => p.root.position.distanceTo(p.home) < 1e-6); }
  a.select(C.activo.partes.find((p) => p.id === 'base')); $('[data-c=poner]').click(); paso(80); R.vuelta = a.parts.get('base').root.position.distanceTo(a.parts.get('base').home) < 1e-6; a.ponerCargador('g17'); paso(60);
  // zoom: cada pieza, desde las siete vistas, hasta casi tocarla
  const lejos = []; a.despiece(); paso(60);
  for (const p of a.parts.values()) for (const v of ['iso', 'frente', 'detras', 'izq', 'der', 'arriba', 'abajo']) {
    a.select(p); a.vista(v); paso(14, 90); p.world(); const [x, y] = px(p.world()); let h; for (let i = 0; i < 90; i++) { a.canvas.dispatchEvent(new WheelEvent('wheel', { clientX: x, clientY: y, deltaY: -100, bubbles: true, cancelable: true })); a.rig.update(); a.stage.camera.updateMatrixWorld(); }
    h = a.alcance({ clientX: x, clientY: y }); const d = h ? h.distance : a.stage.camera.position.distanceTo(a.rig.c.target); if (d > 1.6) lejos.push([p.id, v, +d.toFixed(1)]);
  }
  R.zoom = !lejos.length; if (lejos.length) R.lejos = lejos; a.select(null); a.rig.reset(0); paso(3); const d0 = a.stage.camera.position.distanceTo(a.rig.c.target); $('[data-z="1.4"]').click(); paso(15); R.alejar = a.stage.camera.position.distanceTo(a.rig.c.target) > d0 * 1.3;
  a.stage.composer.render = pinta; R.mal = Object.entries(R).filter(([, v]) => v === false).map(([k]) => k); return R;
})()
