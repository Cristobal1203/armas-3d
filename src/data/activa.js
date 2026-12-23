// Arma abierta ahora mismo, según `?arma=` en la dirección. Todas ofrecen la misma forma de datos.
import { GLOCK } from '../../19x/datos/arma.js';
import { KUNA } from '../../kuna/datos/arma.js';
import { SCORPION } from '../../scorpion/datos/arma.js';
import { FIVESEVEN } from '../../fiveseven/datos/arma.js';
import { M82 } from '../../m82/datos/arma.js';
import { PITVIPER } from '../../pitviper/datos/arma.js';
import { GLOCK18 } from '../../glock18/datos/arma.js';
import { GLOCK17G6 } from '../../glock17g6/datos/arma.js';
export { GLOCK };
/** Pasa las medidas de las armas nuevas, en centímetros, a unidades de la escena. */
function escena(a) {
  const k = a.E, loc = ([x, y, z]) => [x * k - a.pivote[0], y * k - a.pivote[1], z * k - a.pivote[2]];
  return { ...a, CULOTE: a.calibres['50bmg'] ? 2 : 1, INCL: a.incl ?? 0, curva: true, corre: a.corre ?? 'cerrojo', recorrido: a.recorrido * k, boca: loc(a.boca), bocaLarga: loc(a.bocaLarga), ventana: loc(a.ventana), vaina: a.vainaReal ? k : 0.56, ojo: loc([a.miras.ojo, a.miras.y, 0]), agarre: loc(a.agarre ?? [5, -8, 0]) };
}
const id = new URLSearchParams(globalThis.location?.search ?? '').get('arma');
const NUEVAS = { kuna: KUNA, scorpion: SCORPION, fiveseven: FIVESEVEN, m82: M82, pitviper: PITVIPER, glock18: GLOCK18, glock17g6: GLOCK17G6 };
export const W = Object.hasOwn(NUEVAS, id ?? '') ? escena(NUEVAS[id]) : GLOCK;
