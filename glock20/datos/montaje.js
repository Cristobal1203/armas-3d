// Orden de armado de la Glock 20 Gen4. Tiene las piezas de la 18C menos el selector, y el mismo desmontaje de limpieza: usa sus pasos.
import { MONTAJE as G18 } from '../../glock18/datos/montaje.js';
const sin = (l) => l.filter((i) => i !== 'selector');
export const MONTAJE = { ...G18, aparte: { ...G18.aparte, piezas: sin(G18.aparte.piezas) }, pasos: G18.pasos.map((s) => (s.p ? { ...s, p: sin(s.p), ...(s.via?.selector && { via: Object.fromEntries(Object.entries(s.via).filter(([k]) => k !== 'selector')) }) } : s)) };
