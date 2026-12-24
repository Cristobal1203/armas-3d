// Juega una partida completa con eventos de puntero reales sobre el lienzo (pegar en la consola de `npm run dev`).
(async (dif = 'estandar') => {
  window.app.cfg.fallos = 'nunca'; const a = window.app, P = a.puzzle, c = a.canvas, w = (ms) => new Promise((r) => setTimeout(r, ms)), malas = [];
  const px = (v) => { const p = v.clone().project(a.stage.camera); return { clientX: (p.x * 0.5 + 0.5) * innerWidth, clientY: (0.5 - p.y * 0.5) * innerHeight }; };
  const ev = (t, o, b = 1) => c.dispatchEvent(new PointerEvent(t, { ...o, bubbles: true, button: 0, buttons: b, pointerId: 1, pointerType: 'mouse', isPrimary: true }));
  const agarre = (p) => { const b = px(p.world()); for (let r = 0; r < 150; r += 3) for (let k = 0; k < 16; k++) { const o = { clientX: b.clientX + r * Math.cos(k * 0.3927), clientY: b.clientY + r * Math.sin(k * 0.3927) }; if (a.pick(o) === p) return o; } for (let y = -160; y <= 160; y += 4) for (let x = -160; x <= 160; x += 4) { const o = { clientX: b.clientX + x, clientY: b.clientY + y }; if (o.clientX > 230 && a.pick(o) === p) return o; } return null; };
  const vistas = new Set(); for (let g = 0; g < 80 && P.estado === 'jugando'; g++) {
    while (P.uniendo) await w(200); const p = P.activas.filter((q) => !P.colocada(q) && !vistas.has(q) && P.toca(q)).sort((x, y) => x.radius - y.radius)[0]; if (!p) break; vistas.add(p);
    a.select(p); await w(30);
    if (!P.d.autogiro) for (let n = 0; n < 40 && P.angulo(p) > 12; n++) { let m = [1e9]; for (const e of ['x', 'y', 'z']) for (const g of [15, -15]) { const q = p.root.quaternion.clone(); p.root.quaternion.premultiply(q.clone().setFromAxisAngle({ x: +(e === 'x'), y: +(e === 'y'), z: +(e === 'z') }, g * Math.PI / 180)); const v = P.angulo(p); p.root.quaternion.copy(q); if (v < m[0]) m = [v, e, g]; } P.girar(m[1], m[2]); await w(205); }
    const s = agarre(p); if (!s) { malas.push(`${p.id}: tapada`); a.select(null); await w(300); continue; }
    ev('pointerdown', s); const c0 = px(p.world()), m = px(P.info.get(p.id).meta), f = { clientX: s.clientX + m.clientX - c0.clientX, clientY: s.clientY + m.clientY - c0.clientY };
    for (let i = 1; i <= 12; i++) { if (P.arrastre) ev('pointermove', { clientX: s.clientX + (f.clientX - s.clientX) * i / 12, clientY: s.clientY + (f.clientY - s.clientY) * i / 12 }); await w(16); }
    await w(200); ev('pointerup', f, 0); await w(700); if (!P.colocada(p)) malas.push(`${p.id}: ${JSON.stringify(P.lectura)}`);
  }
  while (P.uniendo) await w(200); await w(300); return { estado: P.estado, unido: P.unido, puestas: P.puestas, de: P.activas.length, fallos: P.errores, malas };
})()
