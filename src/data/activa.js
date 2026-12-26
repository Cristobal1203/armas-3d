// Arma abierta ahora mismo, según `?arma=` en la dirección. Todas ofrecen la misma forma de datos.
import { GLOCK } from '../../19x/datos/arma.js';
import { KUNA } from '../../kuna/datos/arma.js';
import { SCORPION } from '../../scorpion/datos/arma.js';
import { FIVESEVEN } from '../../fiveseven/datos/arma.js';
import { M82 } from '../../m82/datos/arma.js';
import { PITVIPER } from '../../pitviper/datos/arma.js';
import { GLOCK18 } from '../../glock18/datos/arma.js';
import { GLOCK19G6 } from '../../glock19g6/datos/arma.js';
import { GLOCK17G6 } from '../../glock17g6/datos/arma.js';
import { GLOCK17G5 } from '../../glock17g5/datos/arma.js';
import { PPSH41 } from '../../ppsh41/datos/arma.js';
import { TTI34 } from '../../tti34/datos/arma.js';
import { GLOCK20 } from '../../glock20/datos/arma.js';
import { GLOCK22 } from '../../glock22/datos/arma.js';
import { MC9 } from '../../mc9/datos/arma.js';
import { TX22 } from '../../tx22/datos/arma.js';
import { FNX45 } from '../../fnx45/datos/arma.js';
import { SHADOW2 } from '../../shadow2/datos/arma.js';
import { P211 } from '../../p211/datos/arma.js';
import { STACCATO } from '../../staccato/datos/arma.js';
import { M4A1 } from '../../m4a1/datos/arma.js';
import { SCAR } from '../../scar/datos/arma.js';
import { BERETTA93R } from '../../beretta93r/datos/arma.js';
import { COLT1911 } from '../../colt1911/datos/arma.js';
import { DEAGLE } from '../../deagle/datos/arma.js';
import { MP40 } from '../../mp40/datos/arma.js';
import { PPK } from '../../ppk/datos/arma.js';
import { AK47 } from '../../ak47/datos/arma.js';
import { DRACO } from '../../draco/datos/arma.js';
import { KIMBER } from '../../kimber/datos/arma.js';
import { LUGER } from '../../luger/datos/arma.js';
import { conCargas } from './cargas.js';
export { GLOCK };
/** Pasa las medidas de las armas nuevas, en centímetros, a unidades de la escena. */
function escena(a) {
  const k = a.E, loc = ([x, y, z]) => [x * k - a.pivote[0], y * k - a.pivote[1], z * k - a.pivote[2]];
  return { ...a, CULOTE: a.calibres['50bmg'] ? 2 : 1, INCL: a.incl ?? 0, curva: true, corre: a.corre ?? 'cerrojo', recorrido: a.recorrido * k, boca: loc(a.boca), bocaLarga: loc(a.bocaLarga), ventana: loc(a.ventana), rodilla: a.rodilla && { ...a.rodilla, ...Object.fromEntries(['atras', 'medio', 'delante'].map((n) => [n, loc([...a.rodilla[n], 0])])) }, gases: a.gases?.map(([x, y]) => loc([x, y, 0])), vaina: k, ojo: loc([a.miras.ojo, a.miras.y, 0]), agarre: loc(a.agarre ?? [5, -8, 0]) };
}
const id = new URLSearchParams(globalThis.location?.search ?? '').get('arma');
const NUEVAS = { kuna: KUNA, scorpion: SCORPION, fiveseven: FIVESEVEN, m82: M82, pitviper: PITVIPER, glock18: GLOCK18, glock17g6: GLOCK17G6, glock19g6: GLOCK19G6, glock17g5: GLOCK17G5, glock22: GLOCK22, glock20: GLOCK20, tti34: TTI34, ppsh41: PPSH41, kimber: KIMBER, luger: LUGER, staccato: STACCATO, fnx45: FNX45, p211: P211, m4a1: M4A1, scar: SCAR, beretta93r: BERETTA93R, colt1911: COLT1911, deagle: DEAGLE, mp40: MP40, ppk: PPK, ak47: AK47, draco: DRACO, tx22: TX22, mc9: MC9, shadow2: SHADOW2 };
export const W = conCargas(Object.hasOwn(NUEVAS, id ?? '') ? escena(NUEVAS[id]) : GLOCK);
