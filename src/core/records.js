// Récords: en el servidor (volumen Docker) y, si no responde, en el navegador.
import { guardar } from './guardado.js';
import { W } from '../data/activa.js';
// La web pública no tiene servidor: cada jugador guarda sus récords en su navegador
const API = import.meta.env.MODE === 'web' ? null : '/api/records';
const K = 'sim19x.records', suyos = (l) => l.filter((r) => (r.arma ?? '19x') === W.id);
const local = () => { try { return JSON.parse(localStorage.getItem(K)) ?? []; } catch { return []; } };
/** Los 20 mejores de cada arma y nivel: ninguna echa las marcas de otra. */
const mejores = (l) => { const n = {}; return l.filter((r) => { const k = `${r.arma ?? '19x'}|${r.dif}`; return (n[k] = (n[k] ?? 0) + 1) <= 20; }); };
const orden = (l) => l.sort((a, b) => b.puntos - a.puntos);
export async function leerRecords() {
  if (API) try { const r = await fetch(API); if (r.ok && r.headers.get('content-type')?.includes('json')) return orden(suyos(await r.json())); } catch { /* sin servidor */ }
  return orden(suyos(local()));
}
export async function guardarRecord(rec) {
  rec = { ...rec, arma: W.id };
  if (API) try { const r = await fetch(API, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(rec) }); if (r.ok && r.headers.get('content-type')?.includes('json')) return orden(suyos(await r.json())); } catch { /* sin servidor */ }
  const l = mejores(orden([...local(), { ...rec, fecha: new Date().toISOString() }])); guardar(K, JSON.stringify(l)); return suyos(l);
}
