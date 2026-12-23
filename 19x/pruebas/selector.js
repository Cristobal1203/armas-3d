// Comprueba el selector: botones, tecla X, clic sobre la pieza y deslizamiento real del pasador (consola de `npm run dev`).
(async () => {
  window.app.cfg.fallos = 'nunca'; const a = window.app, R = {}, w = (ms) => new Promise((r) => setTimeout(r, ms)), lado = () => +a.pasador.position.z.toFixed(2);
  a.exhibicion(); await w(1300);
  for (const [k, g] of [['auto', -0.24], ['rafaga', 0.24]]) { document.querySelector(`[data-modo-tiro=${k}]`).click(); await w(1300); R[k] = a.modo === k && lado() === g && document.querySelector(`[data-modo-tiro=${k}]`).getAttribute('aria-pressed') === 'true'; }
  dispatchEvent(new KeyboardEvent('keydown', { key: 'x' })); await w(1300); R.tecla = a.modo === 'auto' && lado() === -0.24;
  const p = a.parts.get('selector').world().project(a.stage.camera), o = { clientX: (p.x * 0.5 + 0.5) * innerWidth, clientY: (0.5 - p.y * 0.5) * innerHeight, bubbles: true, button: 0, pointerId: 1 };
  a.canvas.dispatchEvent(new PointerEvent('pointerdown', o)); a.canvas.dispatchEvent(new PointerEvent('pointerup', o)); await w(900); R.clic = a.modo === 'rafaga' && lado() === 0.24; R.dosModos = document.querySelectorAll('[data-modo-tiro]').length === 2;
  a.despiece(); await w(1500); document.querySelector('[data-modo-tiro=auto]').click(); await w(900); R.despiece = lado() === -0.24;
  R.mal = Object.entries(R).filter(([, v]) => v === false).map(([k]) => k); return R;
})()
