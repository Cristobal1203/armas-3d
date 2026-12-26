// METE MC9: cada versión, color y cargador; disparo, puzle y versión guardada al volver a abrir. Pégalo en la consola con `npm run dev`.
(async () => {
  const a = window.app, E = a.equipo, { W } = await import('/src/data/activa.js'), R = { mal: [], fallos: [], combinaciones: 0 }, w = (ms) => new Promise((r) => setTimeout(r, ms)); addEventListener('error', (e) => R.fallos.push(e.message));
  const ve = (id) => a.parts.get(id).root.visible, uno = (l) => l.filter(ve).length, op = (id) => W.equipo.find((e) => e.id === id).opciones.map(([v]) => v), ids = (p) => W.piezas.map((x) => x.id).filter((x) => x.startsWith(p));
  a.cfg.fallos = 'nunca'; a.exhibicion(); await w(600);
  for (const v of op('version')) {
    E.elegir('version', v); await w(80); if (!E.cabe(a.montaje.spec)) R.mal.push(`cargador al pasar a ${v}`); if (E.valor.gatillo !== ({ prime: 'plano', radian: 'radian' }[v] ?? 'curvo')) R.mal.push(`gatillo ${v}`);
    for (const c of op('acabado')) for (const g of W.CARGADORES) {
      if (c !== 'arena' && g.solo && !g.solo.includes(v)) continue; // el salto a otra versión se mira una vez, no en cada color
      E.elegir('version', v); E.elegir('acabado', c); a.montar(g.id); await w(30); R.combinaciones++; const q = `${E.valor.version} ${c} ${g.id}`;
      if (a.cargador !== g.id || !E.cabe(g)) R.mal.push(`monta ${q}`); if (E.cabe(g) && v === E.valor.version && E.valor.acabado !== c) R.mal.push(`color ${q}`); const tono = (id) => a.parts.get(id).meshes.find((m) => m.material.name === 'arm_mc')?.material.color.getHexString(), arm = tono(ids('armazon').find(ve)); if (g.id[4] !== 'r' && tono('base') !== arm) R.mal.push(`base ${q}`);
      for (const p of ['armazon', 'corredera', 'canon', 'muelle', 'mira_delantera', 'mira_trasera', 'placa', 'dorso']) if (uno(ids(p)) !== 1) R.mal.push(`${p} ${q}: ${uno(ids(p))}`);
    }
    E.elegir('version', v); await w(200); a.recargar?.(); await w(2600); if (!a.recamara) { a.manos.montar(); await w(1200); } const n = a.balas; a.disparo.apretar(); a.disparo.soltar(); await w(500); if (a.balas !== n - 1) R.mal.push(`disparo ${v}: ${n} a ${a.balas}`); const x = a.disparo.boca.x; (R.boca ??= {})[v] = +x.toFixed(2);
  }
  if (!(R.boca.mc9ls > R.boca.mc9 && R.boca.prime > R.boca.mc9l && R.boca.radian > R.boca.prime)) R.mal.push('boca');
  E.elegir('version', 'radian'); await w(80); for (const p of ['compensador_ra', 'embudo_ra', 'dorso_ra']) if (!ve(p)) R.mal.push(p); const color = (id) => a.parts.get(id).meshes[0].material.color.getHexString(); R.bronce = color('reten'); E.elegir('version', 'mc9'); E.elegir('acabado', 'negro'); E.elegir('version', 'radian'); if (E.valor.acabado !== 'negro') R.mal.push('no respeta el negro'); E.elegir('version', 'mc9'); E.elegir('acabado', 'arena'); E.elegir('version', 'radian'); if (E.valor.acabado !== 'gris') R.mal.push('color de fábrica'); E.elegir('version', 'mc9'); await w(80); for (const p of ['compensador_ra', 'embudo_ra', 'dorso_ra']) if (ve(p)) R.mal.push(`${p} se queda`); if (color('reten') === R.bronce) R.mal.push('mandos de bronce fuera de la Radian');
  for (const b of ['compensador', 'silenciador']) { E.elegir('version', 'prime'); E.elegir('boca', b); await w(150); if (!ve(b) || !ve('canon_r') || E.valor.version === 'prime') R.mal.push(b); E.elegir('version', 'mc9ls'); await w(80); if (ve(b)) R.mal.push(`${b} se queda`); }
  E.elegir('version', 'prime'); E.elegir('acabado', 'negro'); await w(200); a.prepararReto(); await w(500); if (!ve('armazon') || ve('armazon_prime') || a.cargador !== 'mc12') R.mal.push('puzle'); a.exhibicion(); await w(900); if (!ve('armazon_prime') || !E.cabe(a.montaje.spec)) R.mal.push('vuelta del puzle');
  const f = document.createElement('iframe'); f.style.cssText = 'position:fixed;width:600px;height:400px;left:0;top:0;opacity:.01'; f.src = location.href; document.body.append(f); let b; for (let i = 0; i < 80 && !(b = f.contentWindow.app)?.disparo; i++) await w(250); await w(800); if (b?.equipo?.valor.version !== 'prime' || b.cargador !== 'mc17' || !b.equipo.cabe(b.montaje.spec)) R.mal.push(`al volver: ${b?.equipo?.valor.version} ${b?.cargador}`); f.remove();
  for (const e of W.equipo) E.elegir(e.id, e.valor); if (R.fallos.length) R.mal.push('errores'); return R;
})()
