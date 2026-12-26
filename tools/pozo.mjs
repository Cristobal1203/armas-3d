// Comprueba que, sin cargador, se ve a través de la empuñadura. Uso: node tools/pozo.mjs [arma…]
// Lanza rayos por el eje del cargador y dice qué piezas los cortan entre el suelo de la corredera y la boca de la empuñadura.
import { pathToFileURL } from 'node:url';
import { hu, medio } from '../src/data/curvo.js';
export const PISTOLAS = ['19x', 'fiveseven', 'pitviper', 'glock18', 'glock17g6', 'glock19g6', 'glock17g5', 'glock22', 'glock20', 'tti34', 'kimber', 'luger', 'staccato', 'fnx45', 'p211', 'beretta93r', 'colt1911', 'deagle', 'ppk', 'tx22', 'mc9', 'shadow2'];
export async function pozo(id) {
  const m = await import(`../${id}/modelado/arma.mjs`), d = id === '19x' ? { INCL: 0.2532, ORIGEN: [4.16, -1.08] } : await import(`../${id}/datos/arma.js`), A = Object.values(d).find((v) => v?.CARGADORES), c0 = d.CARGADORES?.[0], cal = c0?.tubo ?? c0?.cal ?? '9mm';
  const I = d.INCL, O = d.ORIGEN ?? m.ORIGEN ?? A?.origenMag, CI = Math.cos(I), SI = Math.sin(I), fuera = new Set(A?.moviles ?? ['corredera']); if (!O) return { id, falta: 'origen' };
  const H = hu(cal) - 0.45, Z = medio(cal, 9) - 0.25, por = {}; let libres = 0, n = 0;
  for (let i = 0; i <= 10; i++) for (let j = 0; j <= 4; j++) { n++; const u = -H + (2 * H * i) / 10, z = -Z + (2 * Z * j) / 4; let ok = true;
    for (const p of m.PARTS) { if (fuera.has(p.id) || /^(cargador|base)$|visor|linterna|mira|silenc/.test(p.id)) continue; const [x0, x1, y0, y1, z0, z1] = p.b; for (let s = -1.2; s < 14; s += 0.05) { const x = O[0] + u * CI - s * SI, y = O[1] - u * SI * 1 - s * CI; if (x < x0 || x > x1 || y < y0 || y > y1 || z < z0 || z > z1) continue; if (p.sdf(x, y, z) < 0) { (por[p.id] ??= []).push(+s.toFixed(2)); ok = false; break; } } }
    if (ok) libres++; }
  return { id, libres: Math.round((100 * libres) / n), por: Object.fromEntries(Object.entries(por).map(([k, v]) => [k, `${v.length} rayos, desde ${Math.min(...v)} hasta ${Math.max(...v)}`])) };
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) for (const id of process.argv.length > 2 ? process.argv.slice(2) : PISTOLAS) console.log(JSON.stringify(await pozo(id)));
